// analysisSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableDataType } from '@shared/types/GreenHouseTypes';
import { GreenHouseSensors, GreenHouseSensors2, GreenHouseSensors3, GreenHouseSensors4 } from '@shared/store/data/GreehouseList';


interface SelectedItem {
    id: string;
    name: string;
    type: 'fields' | 'greenhouses';
  }

interface AnalysisState {
  selectedItem: SelectedItem | null;
  selectedRowId: number | null;
  currentPage: number;
  currentPageData: TableDataType[];
}


const initialState: AnalysisState = {
  selectedItem: null,
  selectedRowId: null,
  currentPage: 1,
  currentPageData: GreenHouseSensors,
};

const analysisSlice = createSlice({
  name: 'analysis',
  initialState,
  reducers: {
    setSelectedItem: (state, action: PayloadAction<SelectedItem>) => {
      state.selectedItem = action.payload;
    },
    setSelectedRowId: (state, action: PayloadAction<number | null>) => {
      state.selectedRowId = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
      switch (action.payload) {
        case 1:
          state.currentPageData = GreenHouseSensors;
          break;
        case 2:
          state.currentPageData = GreenHouseSensors2;
          break;
        case 3:
          state.currentPageData = GreenHouseSensors3;
          break;
        case 4:
          state.currentPageData = GreenHouseSensors4;
          break;
        default:
          state.currentPageData = GreenHouseSensors;
      }
    },
    resetSelection: (state) => {
      state.selectedItem = null;
      state.selectedRowId = null;
    },
  },
});

export const { 
  setSelectedItem, 
  setSelectedRowId, 
  setCurrentPage, 
  resetSelection 
} = analysisSlice.actions;

export default analysisSlice.reducer;