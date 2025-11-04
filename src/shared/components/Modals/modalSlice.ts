// features/modal/modalSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import EntityForm from './EntityForm';
import { SensorForm } from './SensorForm';
import { CoordinateForm } from './CoordinateForm';
import { EntityInfoModal } from './EntityInfoModal';
import { SeasonForm } from './SeasonForm';

// Define all possible modal types
export type ModalType =
    | 'entityForm'
    | 'sensor'
    | 'coordinates'
    | 'entityInfo'
    | 'season'
    | 'none';

// Configuration type for modal content
type ModalConfig = {
    component: React.ComponentType<any>;
};

// Modal content registry - maps modal types to components
export const modalComponents: Record<ModalType, ModalConfig> = {
    entityForm: {
        component: EntityForm,
    },
    sensor: {
        component: SensorForm,
    },
    coordinates: {
        component: CoordinateForm,
    },
    entityInfo: {
        component: EntityInfoModal,
    },
    season: {
        component: SeasonForm,
    },
    none: {
        component: () => null,
    },
};

interface ModalState {
    isOpen: boolean;
    currentModalType: ModalType;
    modalProps: Record<string, unknown>;
}

const initialState: ModalState = {
    isOpen: false,
    currentModalType: 'none',
    modalProps: {},
};

const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        openModal: (
            state,
            action: PayloadAction<{
                type: ModalType;
                props?: Record<string, unknown>;
            }>
        ) => {
            state.currentModalType = action.payload.type;
            state.modalProps = action.payload.props || {};
            state.isOpen = true;
        },
        closeModal: (state) => {
            state.isOpen = false;
            state.currentModalType = 'none';
            state.modalProps = {};
        },
        updateModalProps: (
            state,
            action: PayloadAction<Record<string, unknown>>
        ) => {
            state.modalProps = { ...state.modalProps, ...action.payload };
        },
    },
});

export const { openModal, closeModal, updateModalProps } = modalSlice.actions;
export default modalSlice.reducer;
