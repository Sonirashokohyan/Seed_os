// features/sensors/sensorsSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { sensors1,sensors2,sensors3,sensors4 } from './data/analysisData';
import { TableDataType2 } from './types';

interface SelectedSensor {
  id:number;
  name:string
}
interface SensorsState {
  selectedSensor: SelectedSensor | null;
  selectedSensorId:number | null;
  sensorCurrentPage: number;
  sensorCurrentPageData: TableDataType2[];
}

const initialState: SensorsState = {
  selectedSensor:null,
  selectedSensorId: null,
  sensorCurrentPage: 1,
  sensorCurrentPageData: sensors1,
};

const sensorsSlice = createSlice({
  name: 'sensors',
  initialState,
  reducers: {
    setSelectedSensor : (state, action:PayloadAction<SelectedSensor>)=>{
      state.selectedSensor = action.payload
    },
    setSelectedSensorId: (state, action: PayloadAction<number | null>) => {
      state.selectedSensorId = action.payload;
    },
    setSensorCurrentPage: (state, action: PayloadAction<number>) => {
      state.sensorCurrentPage = action.payload;
      switch (action.payload) {
        case 1: state.sensorCurrentPageData = sensors1; break;
        case 2: state.sensorCurrentPageData = sensors2; break;
        case 3: state.sensorCurrentPageData = sensors3; break;
        case 4: state.sensorCurrentPageData = sensors4; break;
        default: state.sensorCurrentPageData = sensors1;
      }
    },
    resetSensorSelection: (state) => {
      state.selectedSensorId = null;
      state.selectedSensor = null
    },
  },
});

export const { setSelectedSensorId, setSensorCurrentPage  , setSelectedSensor , resetSensorSelection} = sensorsSlice.actions;
export default sensorsSlice.reducer;