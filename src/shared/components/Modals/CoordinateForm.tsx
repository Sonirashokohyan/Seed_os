import { ButtonComponent } from '@shared/styles/Button';
import { useState } from 'react';
import { ButtonDiv } from '@shared/styles/Modals';
import { ChangeEvent } from 'react';
import { FaStarOfLife } from "react-icons/fa";
import { StyledInput2, SensorDiv } from '@shared/styles/Modals';
import { useDispatch } from 'react-redux';
import { addCoordinatePoint } from '@features/map/mapSlice'

interface CoordinateFormProps {
    onClose: () => void;
}

const CoordinateForm: React.FC<CoordinateFormProps> = ({ onClose }) => {
    const dispatch = useDispatch();
    const [points, setPoints] = useState(['', '', '', '']);
    const [error, setError] = useState('');

    // Add this handler
    const handleInputChange = (index: number, value: string) => {
        const newPoints = [...points];
        newPoints[index] = value;
        setPoints(newPoints);
    };

    const handleSave = () => {
        const parsedPoints = points.map(point => {
            const [latStr, lngStr] = point.split(',').map(coord => coord.trim());
            const lat = parseFloat(latStr);
            const lng = parseFloat(lngStr);
            if (isNaN(lat) || isNaN(lng)) return null;
            return { lat, lng };
        });

        // Check for invalid coordinates
        if (parsedPoints.some(point => !point)) {
            setError('Invalid coordinates format. Use "lat,lng"');
            return;
        }

        // Dispatch each valid point individually
        (parsedPoints as Array<{ lat: number; lng: number }>).forEach(point => {
            dispatch(addCoordinatePoint(point));
        });

        onClose();
    };

    return (
        <SensorDiv>
            <h3>Coordinate Form</h3>
            {error && <div style={{ color: 'red' }}>{error}</div>}

            {points.map((point, index) => (
                <div key={index}>
                    <label>Point {String.fromCharCode(65 + index)}</label>
                    <StyledInput2
                        placeholder="e.g., 34.0522, -118.2437"
                        value={point}
                        onChange={(e) => handleInputChange(index, e.target.value)}
                    />
                </div>
            ))}

            <ButtonDiv>
                <ButtonComponent
                    $backgroundColor='var(--color-third)'
                    $height='3rem'
                    $borderRadius='20px'
                    $textColor='var(--color-black)'
                    $width='48%'
                    onClick={onClose}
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


export { CoordinateForm }