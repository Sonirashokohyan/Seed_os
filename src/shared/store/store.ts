// @shared/store/store.ts
import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import modalReducer from '@shared/components/Modals/modalSlice';
import mapReducer from '@features/map/mapSlice';
import entityReducer from '@features/entity/EntitySlice';
import analysisReducer from '@features/analysis/analysisSlice';
import sensorsReducer from '@features/sensors/sensorsSlice';
import profileReducer from '@features/profile/profileSlice'

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    entity: entityReducer,
    map: mapReducer,
    analysis: analysisReducer,
    sensors: sensorsReducer,
    profile: profileReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;