import React, { useEffect, useState } from 'react';
import { bookingApi } from '../api/bookingApi';
import './BookingsPage.css';

export const BookingsPage: React.FC = () => {
    const [bookings, setBookings] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const data = await bookingApi.getUserBookings();
                setBookings(data);
            } catch (err) {
                setError('Failed to load bookings');
            } finally {
                setIsLoading(false);
            }
        };

        fetchBookings();
    }, []);

    return (
        <div className="bookings-page">
            <div className="container">
                <header className="page-header">
                    <h1>Your Bookings</h1>
                    <p>Manage and view all appointments scheduled with you.</p>
                </header>

                {isLoading ? (
                    <div className="loading">Loading bookings...</div>
                ) : error ? (
                    <div className="error-message">{error}</div>
                ) : bookings.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">📅</div>
                        <h3>No Bookings Yet</h3>
                        <p>Share your booking link to start getting appointments.</p>
                    </div>
                ) : (
                    <div className="bookings-grid">
                        {bookings.map((booking) => (
                            <div key={booking.id} className="booking-card">
                                <div className="booking-date">
                                    <span className="month">
                                        {new Date(booking.date).toLocaleString('default', { month: 'short' })}
                                    </span>
                                    <span className="day">{new Date(booking.date).getDate()}</span>
                                </div>
                                <div className="booking-info">
                                    <h3>{booking.name}</h3>
                                    <p className="email">{booking.email}</p>
                                    <div className="time-tag">
                                        {booking.startTime} - {booking.endTime}
                                    </div>
                                </div>
                                <div className="booking-status">
                                    <span className="status-badge">Confirmed</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
