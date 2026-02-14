import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { bookingApi } from '../api/bookingApi';
import { SlotChips } from '../components/SlotChips';
import CalendarView from '../components/CalendarView';
import BookingForm from '../components/BookingForm';
import type { BookingSlot, CreateBookingData, LinkData } from '../types';
import './BookingPage.css';

export const BookingPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [link, setLink] = useState<LinkData | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [slots, setSlots] = useState<BookingSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<BookingSlot | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [countdown, setCountdown] = useState(5);

  const handleReset = () => {
    setBookingSuccess(false);
    setSelectedDate('');
    setSelectedSlot(null);
    setCountdown(5);
  };

  useEffect(() => {
    let timer: any;
    if (bookingSuccess) {
      setCountdown(5);
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            handleReset();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [bookingSuccess]);

  useEffect(() => {
    if (!slug) return;

    const fetchLink = async () => {
      try {
        const linkData = await bookingApi.getLink(slug);
        setLink(linkData);
      } catch (err) {
        setError('Invalid booking link. Redirecting...');
        setTimeout(() => navigate('/not-found'), 3000);
      }
    };

    fetchLink();
  }, [slug, navigate]);

  useEffect(() => {
    if (!slug || !selectedDate) return;

    const fetchSlots = async () => {
      try {
        const availableSlots = await bookingApi.getAvailableSlots(slug, selectedDate);
        const sortedSlots = availableSlots.sort((a, b) => a.startTime.localeCompare(b.startTime));
        setSlots(sortedSlots);
        setSelectedSlot(null);
      } catch (err) {
        setError('Failed to load available slots');
      }
    };

    fetchSlots();
  }, [slug, selectedDate]);

  const handleBook = async (data: CreateBookingData) => {
    setLoading(true);
    setError(null);
    try {
      await bookingApi.createBooking(data);
      setBookingSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  if (error && !link) {
    return (
      <div className="booking-page">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  if (bookingSuccess) {
    return (
      <div className="booking-page">
        <div className="success-message">
          <div className="success-icon">✓</div>
          <h2>Booking Confirmed!</h2>
          <p>Your appointment has been scheduled successfully.</p>
          <div className="auto-redirect">
            Returning to calendar in <strong>{countdown}s</strong>...
          </div>
          <button className="confirm-back-button" onClick={handleReset}>
            Go Back to Calendar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <h1>Book Your Appointment</h1>

      <div className={`booking-layout ${selectedSlot ? 'has-form' : ''}`}>
        {!selectedDate ? (
          <div className="calendar-section">
            <CalendarView
              availableDates={link ? [...new Set(link.availabilities.map((a: any) => a.date))] : []}
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
            />
          </div>
        ) : (
          <div className="slots-section">
            <div className="slots-header">
              <button
                className="back-button"
                onClick={() => {
                  setSelectedDate('');
                  setSelectedSlot(null);
                }}
              >
                ← Back to Calendar
              </button>
              <h3>Available Time Slots for {new Date(selectedDate).toLocaleDateString('en-GB')}</h3>
            </div>
            <SlotChips
              slots={slots}
              selectedSlot={selectedSlot}
              onSelect={setSelectedSlot}
            />
          </div>
        )}

        {selectedSlot && link && (
          <BookingForm
            selectedSlot={selectedSlot}
            selectedDate={selectedDate}
            onSubmit={(formData) => {
              if (!link || !selectedSlot) return;
              handleBook({
                linkId: link.id,
                date: selectedDate,
                startTime: selectedSlot.startTime,
                endTime: selectedSlot.endTime,
                name: formData.name,
                email: formData.email
              });
            }}
            isLoading={loading}
          />
        )}
      </div>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};
