// features/sensors/components/AnalysisSensors/AnalysisSensors.tsx
import React from 'react';
import { AnalysisSensorsStyle, DivCardStyle, PaginationDiv } from './styles';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@shared/store/store';
import { setSensorCurrentPage } from '@features/sensors/sensorsSlice';
import SensorsCard from '../SensorsCard/SensorsCard';
import SensorsPagination from '../SensorsPagination/SensorsPagination';
import SensorsTable from '../SensorsTable/SensorsTable';


interface AnalysisSensorsProps {
    onSensorSelect: (item: any) => void;
}
const AnalysisSensors: React.FC<AnalysisSensorsProps> = ({ onSensorSelect }) => {

    const dispatch = useDispatch();
    const { sensorCurrentPage, sensorCurrentPageData } = useSelector((state: RootState) => state.sensors);

    const handlePageChange = (page: number) => {
        dispatch(setSensorCurrentPage(page));
    };

    return (
        <AnalysisSensorsStyle>
            <DivCardStyle>
                <SensorsCard title='Normal Readings' value={30} />
                <SensorsCard title='Critical Reading' value={30} bgColor='var(--color-error)' />
                <SensorsCard title='Requires attention' value={30} bgColor='var(--color-orange)' />
                <SensorsCard title='Turned off' value={30} bgColor='var(--color-dark)' />
            </DivCardStyle>

            <SensorsTable tableData={sensorCurrentPageData} onSensorSelect={onSensorSelect} />
            <PaginationDiv>
                <SensorsPagination 
                    total={4} 
                    value={sensorCurrentPage} 
                    onChange={handlePageChange}
                    siblings={1} 
                    boundaries={1}
                />
            </PaginationDiv>
        </AnalysisSensorsStyle>
    );
};

export default AnalysisSensors;

