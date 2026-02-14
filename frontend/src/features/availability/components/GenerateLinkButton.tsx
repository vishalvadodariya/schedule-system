import { useState } from 'react';
import type { Availability } from '../types';

interface GenerateLinkButtonProps {
  availabilities: Availability[];
  onGenerate: (availabilityIds: string[]) => Promise<string>;
}

export const GenerateLinkButton = ({ availabilities, onGenerate }: GenerateLinkButtonProps) => {
  const [link, setLink] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (availabilities.length === 0) return;

    setLoading(true);
    try {
      const generatedLink = await onGenerate(availabilities.map(a => a.id));
      setLink(generatedLink);
    } catch (err) {
      console.error('Failed to generate link:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="generate-link-section">
      <button
        onClick={handleGenerate}
        disabled={availabilities.length === 0 || loading}
        className="generate-link-btn"
      >
        {loading ? 'Generating...' : 'Generate Booking Link'}
      </button>

      {link && (
        <div className="generated-link">
          <p>Your booking link:</p>
          <a href={link} target="_blank" rel="noopener noreferrer">
            {link}
          </a>
        </div>
      )}
    </div>
  );
};
