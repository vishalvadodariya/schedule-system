import type { BookingLink, Availability } from '../types';
import './GeneratedLinks.css';

interface GeneratedLinksProps {
  links: BookingLink[];
}

const GeneratedLinks: React.FC<GeneratedLinksProps> = ({ links }) => {
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // Helper to group availabilities by date
  const groupAvailabilitiesByDate = (availabilities: Availability[]) => {
    const groups: { [key: string]: Availability[] } = {};
    availabilities.forEach((avail) => {
      if (!groups[avail.date]) {
        groups[avail.date] = [];
      }
      groups[avail.date].push(avail);
    });
    return Object.entries(groups).sort(([dateA], [dateB]) => dateA.localeCompare(dateB));
  };

  return (
    <div className="generated-links">
      <h3>Your Booking Links</h3>
      <p className="section-description">
        Each slot is a 30-minute block for booking meetings. This allows users to select and book a 30-minute time slot while navigating to generate the URL.
      </p>

      {links.length === 0 ? (
        <p className="empty-state">No links generated yet. Create your first booking link above!</p>
      ) : (
        <div className="links-list">
          {links.map((link) => (
            <div key={link.id} className="link-item">
              <div className="link-info">
                <div className="link-url">
                  <strong>Link:</strong> {link.url}
                </div>
                <div className="link-date">
                  Created: {new Date(link.createdAt).toLocaleString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
                <div className="link-availabilities">
                  <strong>Available on:</strong>
                  <div className="grouped-slots">
                    {groupAvailabilitiesByDate(link.availabilities).map(([date, slots]) => {
                      const dateObj = new Date(date + 'T12:00:00');
                      return (
                        <div key={date} className="date-group">
                          <span className="group-date">
                            {dateObj.toLocaleDateString('en-US', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric'
                            })}:
                          </span>
                          <div className="group-slots-list">
                            {slots
                              .sort((a, b) => a.startTime.localeCompare(b.startTime))
                              .map((slot) => (
                                <span key={slot.id} className="slot-badge">
                                  {slot.startTime} - {slot.endTime}
                                </span>
                              ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <div className="link-actions">
                <button
                  className="copy-button"
                  onClick={() => copyToClipboard(link.url)}
                >
                  Copy Link
                </button>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="open-button"
                >
                  Open Link
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GeneratedLinks;
