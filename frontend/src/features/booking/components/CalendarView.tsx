import { useState } from 'react';
import './CalendarView.css';

interface CalendarViewProps {
  availableDates: string[];
  selectedDate: string;
  onDateSelect: (date: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({
  availableDates,
  selectedDate,
  onDateSelect,
}) => {
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    
    return days;
  };

  const formatDate = (year: number, month: number, day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const isDateAvailable = (dateString: string) => {
    return availableDates.includes(dateString);
  };

  const isDateInPast = (dateString: string) => {
    return new Date(dateString) < new Date(new Date().toDateString());
  };

  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = getDaysInMonth(currentDate);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1));
  };

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <button onClick={handlePrevMonth} className="nav-button">‹</button>
        <h3>{monthNames[month]} {year}</h3>
        <button onClick={handleNextMonth} className="nav-button">›</button>
      </div>

      <div className="calendar-grid">
        {dayNames.map(day => (
          <div key={day} className="day-header">
            {day}
          </div>
        ))}

        {days.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="empty-day"></div>;
          }

          const dateString = formatDate(year, month, day);
          const isAvailable = isDateAvailable(dateString);
          const isPast = isDateInPast(dateString);
          const isSelected = selectedDate === dateString;

          return (
            <button
              key={dateString}
              onClick={() => isAvailable && !isPast && onDateSelect(dateString)}
              className={`day-cell ${
                isAvailable ? 'available' : ''
              } ${
                isPast ? 'past' : ''
              } ${
                isSelected ? 'selected' : ''
              }`}
              disabled={!isAvailable || isPast}
            >
              {day}
            </button>
          );
        })}
      </div>

      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-color available"></div>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <div className="legend-color selected"></div>
          <span>Selected</span>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
