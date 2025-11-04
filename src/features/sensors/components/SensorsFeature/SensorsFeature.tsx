// features/sensors/components/SensorsFeature/SensorsFeature.tsx
import React from "react";
import AnalysisSensors from "../AnalysisSensors/AnalysisSensors";
import { GreenHouse } from "./styles";
import SensorsTableItem from "../SensorsTableItem/SensorsTableItem";
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@shared/store/store';
import { resetSensorSelection, setSelectedSensor } from "@features/sensors/sensorsSlice";

const SensorsFeature: React.FC = () => {
    const dispatch = useDispatch()
    const selectedSensor = useSelector((state:RootState) => state.sensors.selectedSensor)

    const handleRowSelect = (item:any)=>{
        if(item){
            dispatch(setSelectedSensor({
                id:item.id,
                name:item.location
            }))
        }
        else{
            dispatch(resetSensorSelection())
        }
    }


        const handleClose = () => {
                dispatch(resetSensorSelection());
            };

    return (
        <GreenHouse>
            <AnalysisSensors onSensorSelect={handleRowSelect} />
            
            <SensorsTableItem  selectedSensor={selectedSensor} onClose={handleClose} />
            
        </GreenHouse>
    );
};

export { SensorsFeature };




