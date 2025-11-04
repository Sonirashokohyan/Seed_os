import { ButtonComponent } from '@shared/styles/Button';
import { useEffect, useState } from 'react';
import { ButtonDiv } from '@shared/styles/Modals';
import { FaStarOfLife } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import {
    StyledInput2,
    StyledSelect,
    SensorDiv,
    CoordinatesDiv
} from '@shared/styles/Modals';
import { closeModal } from './modalSlice';
import { EntityType, SensorEntity } from '@features/entity';
import { useSelector } from 'react-redux';
import { RootState } from '@shared/store/store';
import { useDispatch } from 'react-redux';
import { addSensor } from '@features/entity/EntitySlice';
import { ColorPicker, Popover } from '@mantine/core';
import { ColorCircle } from '@shared/styles/Modals';
import { ENTITY_COLORS } from '@shared/store/data/Entity';

interface SensorFormProps {
    entity?: EntityType;
    coordinates: {
        lat: number;
        lng: number;
    };
}

const SensorForm: React.FC<SensorFormProps> = ({ entity, coordinates }) => {
    const dispatch = useDispatch();
    const selectedEntity = useSelector((state: RootState) => state.entity.selectedEntity);
    const [selectedEntityId, setSelectedEntityId] = useState(selectedEntity?.id || '');
    const entities = useSelector((state: RootState) => state.entity.entities);
    const [coords, setCoords] = useState(`${coordinates.lat.toFixed(4)}, ${coordinates.lng.toFixed(4)}`);
    const [color, setColor] = useState(entity?.color || ENTITY_COLORS[0]);
    const [sensorName, setSensorName] = useState('');
    const createdAt = new Date().toISOString();

    // Convert entities to {value, label} format for select
    const entityOptions = entities.map(e => ({
        value: e.id.toString(),
        label: e.name
    }));

    useEffect(() => {
        setSelectedEntityId(selectedEntity?.id || '');
    }, [selectedEntity]);

    // Handle save action
    const handleSave = () => {
        if (!sensorName) {
            alert("Please enter a sensor name");
            return;
        }

        if (!selectedEntityId) {
            alert("Please select an entity!");
            return;
        }

        // Parse coordinates
        const [latStr, lngStr] = coords.split(',').map(s => s.trim());
        const lat = parseFloat(latStr);
        const lng = parseFloat(lngStr);
        if (isNaN(lat) || isNaN(lng)) {
            alert("Invalid coordinates");
            return;
        }

        const newSensor: SensorEntity = {
            id: Date.now().toString(),
            name: sensorName,
            type: 'sensor' as const,
            color: color,
            coordinates: [lat, lng] as [number, number],
            createdAt,
        };

        dispatch(addSensor({
            entityId: selectedEntityId,
            sensor: newSensor
        }));

        dispatch(closeModal());
    };

    return (
        <SensorDiv>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Sensor</h3>
                <Popover position="bottom" withArrow shadow="md">
                    <Popover.Target>
                        <ColorCircle color={color} />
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
            </div>
            <div>
                <label htmlFor="sensorName"><FaStarOfLife size={10} /> Sensor Name</label>
                <StyledInput2
                    id="sensorName"
                    placeholder="Enter sensor name"
                    value={sensorName}
                    onChange={(e) => setSensorName(e.target.value)}
                />
            </div>
            <CoordinatesDiv>
                <label htmlFor="coords">Sensor Coordinates (enter manually)</label>
            </CoordinatesDiv>
            <StyledInput2
                id="coords"
                value={coords}
                onChange={(e) => setCoords(e.target.value)}
            />
            <label htmlFor="entitySelect">Bind to Entity</label>
            <StyledSelect
                id="entitySelect"
                data={entityOptions}
                value={selectedEntityId.toString()}
                onChange={(value) => setSelectedEntityId(value ? value : '')}
                rightSection={<IoIosArrowDown size={20} />}
            />
            <ButtonDiv>
                <ButtonComponent
                    $backgroundColor='var(--color-third)'
                    $height='3rem'
                    $borderRadius='20px'
                    $textColor='var(--color-black)'
                    $width='48%'
                    onClick={() => dispatch(closeModal())}
                >
                    Cancel
                </ButtonComponent>
                <ButtonComponent
                    $backgroundColor='var(--color-dark)'
                    $height='3rem'
                    $borderRadius='20px'
                    $textColor='var(--color-background)'
                    $width='48%'
                    onClick={handleSave}
                >
                    Save
                </ButtonComponent>
            </ButtonDiv>
        </SensorDiv>
    );
};

export { SensorForm };