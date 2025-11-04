import styled from "styled-components";
interface ControlButttonProps {
  $fontSize?: string;
  $borderRadius?: string;
}

interface MarkerProps {
  lat: number;
  lng: number;
  text: string;
}
const ControlsContainer = styled.div`
position: absolute;
right: 10px;
bottom: 5%;
z-index: 3;
display: flex;
flex-direction:column;
justify-content: space-between;
height:50vh;
`
const MiddleControlsContainer = styled.div`
display: flex;
flex-direction: column;
gap:10px;
`

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 4px;
  overflow: hidden;
  `;
const ControlButton = styled.span<ControlButttonProps>`
display:flex;
justify-content: center;
align-items: center;
cursor: pointer;
height: 30px; 
width: 30px; 
background-color: white;
cursor:pointer;
font-size:${({ $fontSize }) => $fontSize || "1rem"};
border-radius: ${({ $borderRadius }) => $borderRadius || "4px"} ;
  &:hover{
    background-color: var(--color-background);
  }
`
const StatusContainer = styled.div`
  position: absolute;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 4px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid #ddd;
  transition: opacity 0.3s ease;
`;

const ErrorMessage = styled.div`
  position: absolute;
  top: 60px;
  right: 10px;
  z-index: 1;
  background-color: #ff4444;
  color: white;
  padding: 8px;
  border-radius: 4px;
`;

const MapContainer = styled.div`
  height: 100vh;
  width: 100%;
  position: relative;
`;

const MapWrapper = styled.div`
  position:relative;
  height: 100%;
  width: 100%;
`;

const Marker = styled.div<MarkerProps>`
  color: red;
  background-color: white;
  padding: 5px;
  border-radius: 50%;
  text-align: center;
  font-size: 16px;
  font-weight: bold;
`;

const HeatLine = styled.div`
    position: absolute;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent 0%, #ff0000 50%, transparent 100%);
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
`;

const DistanceInfo = styled.div`
    position: absolute;
    background: white;
    padding: 4px 8px;
    border-radius: 4px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
    font-size: 12px;
    pointer-events: none;
`;



export { DistanceInfo, HeatLine, Marker, MapWrapper, MapContainer, ErrorMessage, StatusContainer, ControlsContainer, MiddleControlsContainer, ButtonGroup, ControlButton }