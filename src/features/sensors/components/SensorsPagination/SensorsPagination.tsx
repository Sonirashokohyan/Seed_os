import React from 'react';
import { Pagination } from '@mantine/core';

interface SensorsPaginationProps {
    total: number;
    value: number;
    onChange: (page: number) => void;
    siblings?: number;
    boundaries?: number;
    mt?: string;
}

const SensorsPagination: React.FC<SensorsPaginationProps> = ({ 
    total, 
    value, 
    onChange,
    siblings = 1,
    boundaries = 1,
    mt = "sm"
}) => {
    return (
        <Pagination
            total={total}
            value={value}
            onChange={onChange}
            siblings={siblings}
            boundaries={boundaries}
            mt={mt}
        />
    );
};

export default SensorsPagination;