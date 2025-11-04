// EntitySlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { EntityType } from "@shared/types/Entity";
import { DEFAULT_ENTITIES } from "./Entity";

interface EntityState {
    entities: EntityType[];
}

const initialState: EntityState = {
    entities: DEFAULT_ENTITIES,
};

export const entitySlice = createSlice({
    name: "entity",
    initialState,
    reducers: {
        addEntity: (state, action: PayloadAction<EntityType>) => {
            state.entities.push(action.payload);
        },
        updateEntity: (state, action: PayloadAction<EntityType>) => {
            const index = state.entities.findIndex(e => e.id === action.payload.id);
            if (index !== -1) {
                state.entities[index] = action.payload;
            }
        },
    },
});

export const { addEntity, updateEntity } = entitySlice.actions;
export default entitySlice.reducer;