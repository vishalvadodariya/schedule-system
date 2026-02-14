import { useState, useCallback } from 'react';
import { availabilityApi } from '../api/availabilityApi';
import type { Availability, CreateAvailabilityData } from '../types';

export const useAvailability = () => {
  const [availabilities, setAvailabilities] = useState<Availability[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createAvailability = useCallback(async (data: CreateAvailabilityData) => {
    setLoading(true);
    setError(null);
    try {
      const newAvailability = await availabilityApi.create(data);
      setAvailabilities((prev) => [...prev, newAvailability]);
      return newAvailability;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create availability');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAvailabilities = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await availabilityApi.getAll();
      setAvailabilities(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch availabilities');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    availabilities,
    loading,
    error,
    createAvailability,
    fetchAvailabilities,
    setAvailabilities,
  };
};
