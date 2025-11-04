import React, { useState } from "react"
import { GreenHouse } from "./styles";
import AnalysisGreenhouse from "../AnalysisGreenhouse/AnalysisGreenhouse";
import AnalysisTableItem from "../AnalysisTableItem/AnalysisTableItem";
import { setSelectedItem, resetSelection } from "@features/analysis/analysisSlice";
import { RootState } from "@shared/store/store";
import { useDispatch, useSelector } from "react-redux";
import { EntityType } from "@features/analysis/types";


interface AnalysisFeatureProps {
    entityType: EntityType;
  }
const AnalysisFeature:React.FC<AnalysisFeatureProps> = ({ entityType }) => {
    const dispatch = useDispatch()
    const selectedItem = useSelector((state:RootState) => state.analysis.selectedItem)
   
    const handleRowSelect = (item: any) => {
        if (item) {
            dispatch(setSelectedItem({
                id: item.id,
                name: item?.placement || 'unnamed',
                type: entityType
            }));
        } else {
            dispatch(resetSelection());
        }
    };

    const handleClose = () => {
        dispatch(resetSelection());
    };

    return (
        <GreenHouse>
            <AnalysisGreenhouse onRowSelect={handleRowSelect} entityType={entityType} />
            <AnalysisTableItem selectedItem={selectedItem} onClose={handleClose} entityType={entityType} />
        </GreenHouse>
    );
};

export { AnalysisFeature };




