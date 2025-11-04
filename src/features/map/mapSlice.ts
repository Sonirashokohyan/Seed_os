import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ToolMode } from "./types"
interface MapState {
  coordinates: {
    points: Array<{ lat: number; lng: number }>;
    center: { lat: number; lng: number };
  };
  interaction: {
    mode: ToolMode;
    status: { title: string; message: string };
  };
  ruler: {
    perimeter: number,
    area: number
  }
}
const initialState: MapState = {
  coordinates: {
    points: [],
    center: { lat: 38.5598, lng: 68.7870 },
  },
  interaction: {
    mode: 'normal',
    status: { title: 'Map', message: 'loading...' },
  },
  ruler: {
    perimeter: 0,
    area: 0
  }
};

const mapSlice = createSlice({
  name: 'map',
  initialState,
  reducers: {
    // Coordinate actions
    addCoordinatePoint: (state, action: PayloadAction<{ lat: number; lng: number }>) => {
      state.coordinates.points.push(action.payload);
    },
    resetCoordinatePoints: (state) => {
      state.coordinates.points = [];
    },
    setMapCenter: (state, action: PayloadAction<{ lat: number; lng: number }>) => {
      state.coordinates.center = action.payload;
    },

    setMode: (state, action: PayloadAction<ToolMode>) => {
      state.interaction.mode = action.payload;
    },
    // Status actions
    setStatus: (state, action: PayloadAction<{ title: string; message: string }>) => {
      state.interaction.status = action.payload;
    },
    resetStatus: (state) => {
      state.interaction.status = initialState.interaction.status;
    },
    // In mapSlice.ts
    setRulerCalc: (state, action: PayloadAction<{
      area?: number;
      perimeter?: number;
    }>) => {
      if (action.payload.area !== undefined) {
        state.ruler.area = action.payload.area;
      }
      if (action.payload.perimeter !== undefined) {
        state.ruler.perimeter = action.payload.perimeter;
      }
    },
  },
});

export const {
  addCoordinatePoint,
  resetCoordinatePoints,
  setMapCenter,
  setStatus,
  resetStatus,
  setMode,
  setRulerCalc
} = mapSlice.actions;

export default mapSlice.reducer;