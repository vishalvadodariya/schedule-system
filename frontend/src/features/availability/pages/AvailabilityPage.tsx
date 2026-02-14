import { useState, useEffect } from 'react';
import { useAvailability } from '../hooks/useAvailability';
import { AvailabilityForm } from '../components/AvailabilityForm';
import { AvailabilityList } from '../components/AvailabilityList';
import LinkGenerator from '../components/LinkGenerator';
import GeneratedLinks from '../components/GeneratedLinks';
import type { BookingLink } from '../types';
import { httpClient } from '../../../lib/http/client';
import './AvailabilityPage.css';

export const AvailabilityPage = () => {
  const { availabilities, loading, error, createAvailability, fetchAvailabilities } = useAvailability();
  const [generatedLinks, setGeneratedLinks] = useState<BookingLink[]>([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        await fetchAvailabilities();
        const response = await httpClient.get<BookingLink[]>('/link');
        setGeneratedLinks(response);
      } catch (err) {
        console.error('Failed to load initial data:', err);
      } finally {
        setIsInitialLoad(false);
      }
    };

    loadData();
  }, [fetchAvailabilities]);

  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleAvailabilityCreated = async (data: { date: string; startTime: string; endTime: string }) => {
    try {
      const response = await createAvailability(data);
      // Backend now returns a message in the response
      setSuccessMessage(response?.message || 'Availability saved successfully!');

      // Clear success message after 5 seconds
      setTimeout(() => setSuccessMessage(null), 5000);

      // Refetch both to ensure everything is sorted and synced
      await fetchAvailabilities();
      const linksResponse = await httpClient.get<BookingLink[]>('/link');
      setGeneratedLinks(linksResponse);
    } catch (error) {
      console.error('Failed to create availability:', error);
    }
  };

  const handleLinkGenerated = (newLink: BookingLink) => {
    setGeneratedLinks(prev => [newLink, ...prev]);
  };

  if (isInitialLoad && loading) {
    return (
      <div className="availability-page">
        <div className="container" style={{ textAlign: 'center', padding: '5rem' }}>
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="availability-page">
      <div className="container">
        <h1>Manage Your Availability</h1>
        <p>Set your available time slots so others can book meetings with you.</p>

        {error && <div className="error-message">{error}</div>}
        {successMessage && (
          <div className="success-message-toast">
            <span className="success-icon">✓</span>
            {successMessage}
          </div>
        )}

        <div className="availability-form-section">
          <h3>Set Slot</h3>
          <AvailabilityForm onSave={handleAvailabilityCreated} loading={loading} />
        </div>

        <AvailabilityList availabilities={availabilities} />

        <LinkGenerator
          availabilities={availabilities}
          existingLinks={generatedLinks}
          onLinkGenerated={handleLinkGenerated}
        />

        <GeneratedLinks links={generatedLinks} />
      </div>
    </div>
  );
};
