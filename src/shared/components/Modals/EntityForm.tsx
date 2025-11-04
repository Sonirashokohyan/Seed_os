import React, { useState, useEffect } from 'react';
import { ColorPicker, Popover, Button, TextInput, Select } from '@mantine/core';
import { FaStarOfLife } from 'react-icons/fa';
import { IoIosArrowDown } from 'react-icons/io';
import { StyledDateInput } from '@shared/styles/Modals';
import {
    FieldDiv,
    FieldTitlediv,
    FieldHectareDiv,
    FieldHectare,
    ColorDisplayWrapper,
    ButtonDiv,
} from '@shared/styles/Modals';
import { ENTITY_COLORS } from '@features/entity/data/Entity';
import type { FieldEntity, GreenhouseEntity, SensorEntity } from '@features/entity/types';
import { useDispatch } from 'react-redux';
import { addEntity, selectEntity, updateEntity } from '@features/entity/EntitySlice';
import { closeModal } from '@shared/components/Modals/modalSlice';
import { lineString } from '@turf/helpers';
import length from '@turf/length';

export type EntityFormMode = 'create' | 'edit';
import type { Position } from 'geojson';

interface EntityFormProps {
    mode: EntityFormMode;
    entityType?: 'field' | 'greenhouse';
    initialColor?: string;
    area?: number;
    points?: Array<{ lat: number; lng: number }>;
    entity?: FieldEntity | GreenhouseEntity;
}

const calculatePerimeter = (points: Array<{ lat: number; lng: number }>): number => {
    if (points.length < 2) return 0;

    const coordinates: Position[] = points
        .map(p => [p.lng, p.lat] as Position)
        .concat([[points[0].lng, points[0].lat]]); // close the loop

    const line = lineString(coordinates);
    const perimeterInKilometers = length(line, { units: 'kilometers' });

    return perimeterInKilometers * 1000; // convert to meters
};

const EntityForm: React.FC<EntityFormProps> = ({
    mode,
    entityType = 'field',
    initialColor = ENTITY_COLORS[0],
    area: initialArea = 0,
    points = [],
    entity
}) => {
    const dispatch = useDispatch();
    const defaultColor = entity?.color ?? initialColor;
    const defaultCoords = entity?.coordinates ?? points.map(p => [p.lng, p.lat]);
    const defaultPerim = entity?.perimeter ?? calculatePerimeter(points);

    const [hectares, setHectares] = useState(
        ((entity?.area ?? initialArea) / 10000).toFixed(2)
    );
    const defaultDate = entity ? new Date(entity.createdAt) : new Date();
    const [color, setColor] = useState(defaultColor);
    const [name, setName] = useState(entity?.name ?? '');
    const [culture, setCulture] = useState(entity && 'culture' in entity ? entity.culture ?? '' : '');
    const [variety, setVariety] = useState(entity && 'variety' in entity ? entity.variety ?? '' : '');
    const [temperature, setTemperature] = useState(entity && 'temperature' in entity ? entity.temperature ?? '' : '');
    const [showingDate, setShowingDate] = useState<Date | null>(defaultDate);
    const [inputError, setInputError] = useState<string | null>(null);

    useEffect(() => {
        if (!entity) return;
        setColor(entity.color);
        setName(entity.name ?? '');
        if ('culture' in entity) setCulture(entity.culture ?? '');
        if ('variety' in entity) setVariety(entity.variety ?? '');
        if ('temperature' in entity) setTemperature(entity.temperature ?? '');
        setShowingDate(new Date(entity.createdAt));
        setHectares(((entity.area ?? initialArea) / 10000).toFixed(2));
        setInputError(null);
    }, [entity, initialArea]);

    const validateHectares = (value: string) => {
        const n = parseFloat(value);
        if (isNaN(n) || n <= 0) {
            setInputError('Enter a valid number > 0');
            return false;
        }
        setInputError(null);
        return true;
    };

    const handleSave = () => {
        if (!name) {
            setInputError('Name is required');
            return;
        }
        if (entityType === 'field' && hectares && !validateHectares(hectares)) return;

        // Transform coordinates to points format expected by API
        const pointsData = defaultCoords.map(([lng, lat]) => ({
            lat,
            lon: lng,
        }));

        if (pointsData.length === 0) {
            setInputError('At least one point is required');
            return;
        }

        const id = entity?.id ?? Date.now().toString();
        const createdAt = showingDate?.toISOString() ?? new Date().toISOString();
        const areaValue = entityType === 'field' ? parseFloat(hectares) * 10000 : undefined;
        const entityTypeToUse = entity?.type ?? entityType;

        const baseEntity = {
            id,
            color,
            area: areaValue,
            perimeter: defaultPerim,
            createdAt,
            name,
            sensors: entity?.sensors ?? [],
            points: pointsData,
        };

        const newEntity = entityTypeToUse === 'greenhouse'
            ? {
                ...baseEntity,
                type: 'greenhouse' as const,
                temperature,
            }
            : {
                ...baseEntity,
                type: 'field' as const,
                culture,
                variety,
            };

        if (mode === 'edit') {
            dispatch(updateEntity(newEntity as unknown as GreenhouseEntity | FieldEntity));
        } else {
            dispatch(addEntity(newEntity as unknown as GreenhouseEntity | FieldEntity));
            dispatch(selectEntity(newEntity));
        }

        dispatch(closeModal());
    };

    const handleClose = () => {
        dispatch(closeModal());
    };

    const isGreenhouse = (entity?.type ?? entityType) === 'greenhouse';

    return (
        <FieldDiv>
            <FieldTitlediv>
                <h3>{mode === 'edit' ? 'Edit ' : 'New '}{isGreenhouse ? 'Greenhouse' : 'Field'}</h3>
                <ColorDisplayWrapper>
                    <Popover position="bottom" withArrow shadow="md">
                        <Popover.Target>
                            <div style={{
                                width: 24,
                                height: 24,
                                borderRadius: 12,
                                background: color,
                                cursor: 'pointer',
                            }} />
                        </Popover.Target>
                        <Popover.Dropdown>
                            <ColorPicker
                                format="hex"
                                value={color}
                                onChange={setColor}
                                swatches={ENTITY_COLORS}
                            />
                        </Popover.Dropdown>
                    </Popover>
                </ColorDisplayWrapper>
            </FieldTitlediv>

            <div>
                <label htmlFor="name"><FaStarOfLife size={10} /> Name</label>
                <TextInput
                    id="name"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={inputError && !name ? 'Name is required' : null}
                />
            </div>

            {isGreenhouse ? (
                <div>
                    <label htmlFor="temperature"><FaStarOfLife size={10} /> Temperature (°C)</label>
                    <TextInput
                        id="temperature"
                        placeholder="Enter temperature"
                        value={temperature}
                        onChange={(e) => setTemperature(e.target.value)}
                    />
                </div>
            ) : (
                <>
                    <div>
                        <label htmlFor="culture"><FaStarOfLife size={10} /> Culture</label>
                        <Select
                            id="culture"
                            data={['Cucumber', 'Rice', 'Wheat']}
                            value={culture}
                            onChange={(val) => setCulture(val!)}
                            placeholder="Select culture"
                            rightSection={<IoIosArrowDown />}
                        />
                    </div>
                    <div>
                        <label htmlFor="hectares"><FaStarOfLife size={10} /> Area (ha)</label>
                        <TextInput
                            id="hectares"
                            placeholder="Enter area in hectares"
                            value={hectares}
                            onChange={(e) => {
                                setHectares(e.target.value);
                                validateHectares(e.target.value);
                            }}
                            error={inputError}
                        />
                    </div>
                    <div>
                        <label htmlFor="variety"><FaStarOfLife size={10} /> Variety</label>
                        <TextInput
                            id="variety"
                            placeholder="Enter variety"
                            value={variety}
                            onChange={(e) => setVariety(e.target.value)}
                        />
                    </div>
                </>
            )}

            <div>
                <label htmlFor="showingDate">Showing Date</label>
                <StyledDateInput
                    id="showingDate"
                    value={showingDate}
                    onChange={setShowingDate}
                    placeholder="Select date"
                />
            </div>

            <ButtonDiv>
                <Button variant="outline" onClick={handleClose}>
                    Cancel
                </Button>
                <Button onClick={handleSave}>
                    {mode === 'edit' ? 'Update' : 'Create'}
                </Button>
            </ButtonDiv>
        </FieldDiv>
    );
};

export default EntityForm;