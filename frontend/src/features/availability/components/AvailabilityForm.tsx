import { useState } from 'react';
import { ERROR_MESSAGES } from '../../../shared/constants';
import type { CreateAvailabilityData } from '../types';

interface AvailabilityFormProps {
  onSave: (data: CreateAvailabilityData) => void;
  loading: boolean;
}

export const AvailabilityForm = ({ onSave, loading }: AvailabilityFormProps) => {
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [error, setError] = useState<string | null>(null);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const now = new Date();
    const selectedDateTime = new Date(`${date}T${startTime}:00`);

    if (selectedDateTime <= now) {
      setError(ERROR_MESSAGES.AVAILABILITY.FUTURE_TIME_ONLY);
      return;
    }

    if (endTime <= startTime) {
      setError(ERROR_MESSAGES.AVAILABILITY.END_AFTER_START);
      return;
    }

    onSave({ date, startTime, endTime });
    setDate('');
    setStartTime('');
    setEndTime('');
  };

  return (
    <form onSubmit={handleSubmit} className="availability-form">
      {error && <div className="error-message" style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.875rem' }}>{error}</div>}
      <div className="form-group">
        <label htmlFor="date">Date</label>
        <input
          type="date"
          id="date"
          value={date}
          min={today}
          onChange={(e) => {
            setDate(e.target.value);
            setError(null);
          }}
          required
        />
      </div>
      <div className="time-range">
        <div className="form-group">
          <label htmlFor="startTime">Start Time</label>
          <input
            type="time"
            id="startTime"
            value={startTime}
            onChange={(e) => {
              setStartTime(e.target.value);
              setError(null);
            }}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="endTime">End Time</label>
          <input
            type="time"
            id="endTime"
            value={endTime}
            onChange={(e) => {
              setEndTime(e.target.value);
              setError(null);
            }}
            required
          />
        </div>
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Save Availability'}
      </button>
    </form>
  );
};
