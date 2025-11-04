import { TbPlus, TbMinus } from 'react-icons/tb';
import { FaMapPin } from "react-icons/fa6";
import { FaMapMarkerAlt } from "react-icons/fa";
import { LiaRulerSolid } from "react-icons/lia";
import { FaLayerGroup } from "react-icons/fa";
import { FaHandDots } from "react-icons/fa6";
import {
    ControlsContainer,
    MiddleControlsContainer,
    ControlButton, ButtonGroup,
    MapContainer, MapWrapper,
    Marker,
} from "@features/map/styles";
import { useSelector } from 'react-redux';
import { RootState } from '@shared/store/store';
import { FaDrawPolygon } from "react-icons/fa";


interface MapControlsProps {
    onZoomIn: () => void;
    onZoomOut: () => void;
    onGetLocation: () => void;
    onMapTypeChange: () => void;
    oncycleInteractionModes: () => void;
}

const MapControls: React.FC<MapControlsProps> = ({ onZoomIn, onZoomOut, onGetLocation, onMapTypeChange, oncycleInteractionModes }) => {
    const currentMode = useSelector((state: RootState) => state.map.interaction.mode);
    return (
        <ControlsContainer>
            <MiddleControlsContainer>
                <ButtonGroup>
                    <ControlButton onClick={onZoomIn} $borderRadius={'0px'} $fontSize={'1rem'}>
                        <TbPlus />
                    </ControlButton>
                    <ControlButton onClick={onZoomOut} $borderRadius={'0px'} $fontSize={'1rem'}>
                        <TbMinus />
                    </ControlButton>
                </ButtonGroup>
                <ControlButton onClick={onGetLocation} $borderRadius={'4px'} $fontSize={'.8rem'}>
                    <FaMapMarkerAlt />
                </ControlButton>
            </MiddleControlsContainer>
            <ButtonGroup>
                <ControlButton
                    onClick={oncycleInteractionModes}
                    $borderRadius={'0px'}
                    $fontSize={'1.3rem'}
                >
                    {currentMode == 'draw' ? <FaDrawPolygon /> : (currentMode == 'sensor' ? <FaMapPin /> : <FaHandDots />)}
                </ControlButton>
                <ControlButton onClick={onMapTypeChange} $borderRadius={'0px'} $fontSize={'.9rem'}>
                    <FaLayerGroup />
                </ControlButton>
            </ButtonGroup>
        </ControlsContainer>)
};

export default MapControls;