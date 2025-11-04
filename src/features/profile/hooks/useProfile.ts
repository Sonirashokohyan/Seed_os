// @shared/hooks/useProfile.ts
import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/hooks'
import { fetchAndSaveProfile } from '../profileSlice';

export const useProfile = () => {
  const dispatch = useAppDispatch();
  const profile = useAppSelector((state) => state.profile.data);
  const loading = useAppSelector((state) => state.profile.loading);
  const error = useAppSelector((state) => state.profile.error);

  useEffect(() => {
    if (!profile && !loading) {
      dispatch(fetchAndSaveProfile());
    }
  }, [dispatch, profile, loading]);

  return {
    profile,
    isLoading: loading,
    error,
    refetch: () => dispatch(fetchAndSaveProfile()),
  };
};