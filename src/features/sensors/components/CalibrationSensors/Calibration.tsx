import React from 'react';
import LogoPic from '@shared/icons/logo.png';
import { CalibrationImageDiv, CalibrationMAin } from './styles';
import { Button } from '@mantine/core';
import { CloseIconStyle } from '../SensorSetting/style';
import CloseIcon from '@shared/icons/close.png';

interface CalibrationProps {
    onClose: () => void;
}

const Calibration: React.FC<CalibrationProps> = ({ onClose }) => {
    return (
        <CalibrationMAin>
            <CloseIconStyle onClick={onClose}>
                <img src={CloseIcon} alt="close icon" />
            </CloseIconStyle>
            <CalibrationImageDiv>
                <img src={LogoPic} alt="seed os logo" />
                <p><span>New version:</span> <span>SDB123_S_14.2.3.W6</span></p>
            </CalibrationImageDiv>
            <div>
                <Button>Download and install</Button>
            </div>
        </CalibrationMAin>
    );
};

export default Calibration;