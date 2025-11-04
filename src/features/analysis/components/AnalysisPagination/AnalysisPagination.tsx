import React from 'react';
import { Pagination } from '@mantine/core';

interface AnalysisPaginationProps {
    total: number;
    value: number;
    onChange: (page: number) => void;
    siblings?: number;
    boundaries?: number;
    mt?: string;
}

const AnalysisPagination: React.FC<AnalysisPaginationProps> = ({ 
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

export default AnalysisPagination;