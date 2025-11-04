import React from 'react'
import { AnaCArdDiv , AnaDiv , AnaDiv2 } from './styles';

interface AnalysisCardProps {
    title?:string;
    value?:string | number;
    unit?:string;
    image?:string;
    bgColor?:string;
}

const AnalysisCard :React.FC<AnalysisCardProps>= ({title, value, unit, image , bgColor}) => {
  return (
    <AnaCArdDiv bgColor={bgColor}>
        <AnaDiv>
            <h5>{title}</h5>
            <span>{value}</span>
            <p>{unit}</p>
        </AnaDiv>
        <AnaDiv2> <img src={image} alt="texture shape" /> </AnaDiv2>
    </AnaCArdDiv>
  )
}

export default AnalysisCard