// EntitySlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { EntityType, EntityCategory, SensorEntity, PolygonalEntity } from "./types";
import { handleApiError } from "@shared/api/authService";
import { showNotification } from "@mantine/notifications";
import { axiosInstance } from "@shared/api/axiosInstance";

interface EntityState {
    entities: EntityType[];
    loading: "idle" | "pending" | "succeeded" | "failed";
    error: string | null;
    selectedEntityType: EntityCategory;
    selectedEntity: EntityType | null;
    selectedSensor: SensorEntity | null;
    seasonName: string;
}

const initialState: EntityState = {
    entities: [],
    loading: "idle",
    error: null,
    selectedEntityType: "field",
    selectedEntity: null,
    selectedSensor: null,
    seasonName: "Spring 2025",
};

// Async Thunks
export const fetchEntities = createAsyncThunk(
    "entity/fetchEntities",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get<EntityType[]>("/field");
            console.log(response.data)
            return response.data;
        } catch (error) {
            const apiError = handleApiError(error);
            showNotification({
                title: "Fetch Failed",
                message: apiError.message || "Failed to fetch fields",
                color: "red",
            });
            return rejectWithValue(apiError);
        }
    }
);

export const addEntity = createAsyncThunk(
    "entity/addEntity",
    async (entity: Omit<EntityType, "id">, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post<EntityType>("/field", entity);
            return response.data;
        } catch (error) {
            const apiError = handleApiError(error);
            showNotification({
                title: "Create Failed",
                message: apiError.message || "Failed to create field",
                color: "red",
            });
            return rejectWithValue(apiError);
        }
    }
);

export const updateEntity = createAsyncThunk(
    "entity/updateEntity",
    async (entity: EntityType, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.put<EntityType>(`/field/${entity.id}`, entity);
            return response.data;
        } catch (error) {
            const apiError = handleApiError(error);
            showNotification({
                title: "Update Failed",
                message: apiError.message || "Failed to update field",
                color: "red",
            });
            return rejectWithValue(apiError);
        }
    }
);

export const removeEntity = createAsyncThunk(
    "entity/removeEntity",
    async (entityId: string, { rejectWithValue }) => {
        try {
            await axiosInstance.delete(`/field/${entityId}`);
            return entityId;
        } catch (error) {
            const apiError = handleApiError(error);
            showNotification({
                title: "Delete Failed",
                message: apiError.message || "Failed to delete field",
                color: "red",
            });
            return rejectWithValue(apiError);
        }
    }
);

const entitySlice = createSlice({
    name: "entity",
    initialState,
    reducers: {
        setSeasonName: (state, action: PayloadAction<string>) => {
            state.seasonName = action.payload;
        },
        selectEntityType: (state, action: PayloadAction<EntityCategory>) => {
            state.selectedEntityType = action.payload;
        },
        selectEntity: (state, action: PayloadAction<EntityType | null>) => {
            state.selectedEntity = action.payload;
            state.selectedSensor = null;
        },
        selectSensor: (state, action: PayloadAction<SensorEntity | null>) => {
            state.selectedSensor = action.payload;
        },
        // Sensor management (local until API endpoints are created)
        addSensor: (
            state,
            action: PayloadAction<{ entityId: string; sensor: SensorEntity }>
        ) => {
            const { entityId, sensor } = action.payload;
            const entity = state.entities.find((e) => e.id === entityId);
            if (entity && "sensors" in entity) {
                (entity as PolygonalEntity).sensors = [
                    ...((entity as PolygonalEntity).sensors || []),
                    {
                        ...sensor,
                        coordinates: [sensor.coordinates[1], sensor.coordinates[0]]
                    },
                ];
            }
        },
        updateSensor: (
            state,
            action: PayloadAction<{ entityId: string; sensor: SensorEntity }>
        ) => {
            const { entityId, sensor } = action.payload;
            const entity = state.entities.find((e) => e.id === entityId);
            if (entity && "sensors" in entity && entity.sensors) {
                const idx = entity.sensors.findIndex((s) => s.id === sensor.id);
                if (idx !== -1) entity.sensors[idx] = sensor;
            }
        },
        removeSensor: (
            state,
            action: PayloadAction<{ entityId: string; sensorId: string }>
        ) => {
            const { entityId, sensorId } = action.payload;
            const entity = state.entities.find((e) => e.id === entityId);
            if (entity && "sensors" in entity && entity.sensors) {
                entity.sensors = entity.sensors.filter((s) => s.id !== sensorId);
                if (state.selectedSensor?.id === sensorId) {
                    state.selectedSensor = null;
                }
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchEntities.pending, (state) => {
                state.loading = "pending";
            })
            .addCase(fetchEntities.fulfilled, (state, action) => {
                state.loading = "succeeded";
                state.entities = action.payload;
            })
            .addCase(fetchEntities.rejected, (state, action) => {
                state.loading = "failed";
                state.error = action.payload?.message || "Unknown error";
            })
            .addCase(addEntity.fulfilled, (state, action) => {
                state.entities.push(action.payload);
            })
            .addCase(updateEntity.fulfilled, (state, action) => {
                const index = state.entities.findIndex(
                    (e) => e.id === action.payload.id
                );
                if (index !== -1) {
                    state.entities[index] = action.payload;
                }
            })
            .addCase(removeEntity.fulfilled, (state, action) => {
                state.entities = state.entities.filter(
                    (e) => e.id !== action.payload
                );
                if (state.selectedEntity?.id === action.payload) {
                    state.selectedEntity = null;
                }
            });
    },
});

export const {
    setSeasonName,
    selectEntityType,
    selectEntity,
    selectSensor,
    addSensor,
    updateSensor,
    removeSensor,
} = entitySlice.actions;

export default entitySlice.reducer;