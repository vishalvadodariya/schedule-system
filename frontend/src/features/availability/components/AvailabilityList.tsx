import type { Availability } from '../types';

interface AvailabilityListProps {
  availabilities: Availability[];
}

export const AvailabilityList = ({ availabilities }: AvailabilityListProps) => {
  if (availabilities.length === 0) {
    return <p className="empty-state">No availabilities added yet.</p>;
  }

  return (
    <div className="availability-list">
      <h3>Your Availabilities</h3>
      <ul>
        {availabilities.map((avail) => (
          <li key={avail.id} className="availability-item">
            <span className="date">{avail.date}</span>
            <span className="time">
              {avail.startTime} - {avail.endTime}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
