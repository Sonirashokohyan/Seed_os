import React from 'react'
import { AnaCArdDiv , AnaDiv , AnaDiv2 } from './styles';

interface SensorsCardProps {
    title?:string;
    value?:string | number;
    unit?:string;
    bgColor?:string;
}

const SensorsCard :React.FC<SensorsCardProps>= ({title, value, unit , bgColor}) => {
  return (
    <AnaCArdDiv bgColor={bgColor}>
        <AnaDiv>
            <h5>{title}</h5>
            <span>{value}</span>
            <p>{unit}</p>
        </AnaDiv>
        <AnaDiv2> <span></span> </AnaDiv2>
    </AnaCArdDiv>
  )
}

export default SensorsCard