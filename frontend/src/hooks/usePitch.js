import { useState, useCallback } from 'react';
import api from '../services/api';

export const usePitch = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generatePitch = useCallback(async (formData) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/api/pitch/generate', formData);
      return res.data.pitch;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchHistory = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get('/api/pitch/history');
      return res.data.pitches;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const deletePitch = useCallback(async (id) => {
    try {
      await api.delete(`/api/pitch/${id}`);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, []);

  return { loading, error, generatePitch, fetchHistory, deletePitch };
};
