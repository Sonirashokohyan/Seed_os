import React from 'react';
import { AnalysisGreenStyle, DivCardStyle , PaginationDiv } from './styles';
import AnalysisCard from '../AnalysisCard/AnalysisCard';
import AnalysisTable from '../AnalysisTable/AnalysisTable';
import AnalysisPagination from '../AnalysisPagination/AnalysisPagination';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@shared/store/store';
import { setCurrentPage } from '@features/analysis/analysisSlice';
import { EntityType } from '@features/analysis/types';
import { cardConfig } from '@features/analysis/data/analysisData';

interface AnalysisGreenhouseProps {
    onRowSelect: (item: any) => void;
    entityType:EntityType
}
const AnalysisGreenhouse: React.FC<AnalysisGreenhouseProps> = ({ onRowSelect ,entityType }) => {

    const dispatch = useDispatch()
    const { currentPage, currentPageData} = useSelector((state:RootState) => state.analysis)
    const handlePageChange = (page:number)=>{
        dispatch(setCurrentPage(page))
    }       

    const config = cardConfig[entityType]

    return (
        <AnalysisGreenStyle>
            <DivCardStyle>
                {config.cards.map((card, index) => (
                        <AnalysisCard key={index} title={card.title} value={card.value} image={card.image}
                            unit={card.unit} bgColor={card.bgColor} 
                        />
                    ))}  
            </DivCardStyle>

            <AnalysisTable tableData={currentPageData} analysisName='GreenHouse'
                onRowSelect={onRowSelect} entityType={entityType} />
            <PaginationDiv>
                <AnalysisPagination total={4} value={currentPage} onChange={handlePageChange}
                    siblings={1}  boundaries={1}
                 />
            </PaginationDiv>
        </AnalysisGreenStyle>
    );
};

export default AnalysisGreenhouse;