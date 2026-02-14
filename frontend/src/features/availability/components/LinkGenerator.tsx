import { useState, useMemo } from 'react';
import type { Availability, BookingLink } from '../types';
import { httpClient } from '../../../lib/http/client';
import './LinkGenerator.css';

interface LinkGeneratorProps {
  availabilities: Availability[];
  existingLinks: BookingLink[];
  onLinkGenerated: (link: BookingLink) => void;
}

const LinkGenerator: React.FC<LinkGeneratorProps> = ({ availabilities, existingLinks, onLinkGenerated }) => {
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Get all dates that are already associated with a link
  const linkedDates = useMemo(() => {
    const dates = new Set<string>();
    existingLinks.forEach(link => {
      link.availabilities.forEach(avail => {
        dates.add(avail.date);
      });
    });
    return dates;
  }, [existingLinks]);

  // Group availabilities by date to get unique dates
  const uniqueDates = useMemo(() => {
    const dates: { [key: string]: number } = {};
    availabilities.forEach((avail) => {
      // Only include dates that haven't been linked yet
      if (!linkedDates.has(avail.date)) {
        dates[avail.date] = (dates[avail.date] || 0) + 1;
      }
    });
    return Object.entries(dates).sort(([dateA], [dateB]) => dateA.localeCompare(dateB));
  }, [availabilities, linkedDates]);

  const handleToggleDate = (date: string) => {
    setSelectedDates(prev =>
      prev.includes(date) ? prev.filter(d => d !== date) : [...prev, date]
    );
  };

  const handleGenerateLink = async () => {
    if (selectedDates.length === 0) {
      setError('Please select at least one date');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const availabilityIds = availabilities
        .filter(a => selectedDates.includes(a.date))
        .map(a => a.id);

      const response = await httpClient.post<BookingLink>('/link', {
        availabilityIds
      });
      onLinkGenerated(response);
      setSelectedDates([]);
    } catch (err: any) {
      setError(err.message || 'Failed to generate link');
    } finally {
      setIsLoading(false);
    }
  };

  if (availabilities.length === 0) {
    return (
      <div className="link-generator">
        <h3>Generate Booking Link</h3>
        <p className="empty-state">No availability dates found. Add some slots first to generate links.</p>
      </div>
    );
  }

  return (
    <div className="link-generator">
      <h3>Generate Booking Link</h3>
      <p className="description">
        Select the dates you want to include in your booking link. Only dates that haven't been linked yet are shown here.
      </p>

      {uniqueDates.length === 0 ? (
        <p className="all-linked-message">All your current availability slots have already been assigned to booking links.</p>
      ) : (
        <div className="date-selection-grid">
          {uniqueDates.map(([date, count]) => {
            const isSelected = selectedDates.includes(date);
            const dateObj = new Date(date + 'T12:00:00');

            return (
              <div
                key={date}
                className={`date-card ${isSelected ? 'selected' : ''}`}
                onClick={() => handleToggleDate(date)}
              >
                <div className="date-card-header">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    readOnly
                  />
                </div>
                <div className="date-card-body">
                  <span className="day-name">
                    {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <span className="calendar-date">
                    {dateObj.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                  <span className="slots-preview">{count} time slot(s)</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      <button
        onClick={handleGenerateLink}
        disabled={isLoading || selectedDates.length === 0}
        className="generate-button"
      >
        {isLoading ? 'Generating Link...' : `Generate Link for ${selectedDates.length} Day(s)`}
      </button>
    </div>
  );
};

export default LinkGenerator;
