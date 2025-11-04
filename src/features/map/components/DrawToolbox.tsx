import React from 'react';
import styled from 'styled-components';
import { Paper, Text, Button, Group, AppShell, Flex } from '@mantine/core';
import { TbX } from 'react-icons/tb';
import { useSelector } from 'react-redux';
import { RootState } from '@shared/store/store';
import { polygon, area } from '@turf/turf';
import type { Position } from 'geojson';
import { TbCheck } from 'react-icons/tb';
type DrawToolboxProps = {
    onFinalize: () => void;
    onClose: () => void;
};

const StyledToolbox = styled.div`
  position: absolute;
  top: 60px; /* Moved even more down */
  left: 50%;
  transform: translateX(-50%);
  z-index: 999;
  padding: 6px 12px; /* Smaller and more compact */
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(200, 200, 200, 0.3);
  min-width: 300px;
  display:flex;
  justify-content:space-around;
`;

const Label = styled(Text)`
  font-size: 12.5px;
  color: #333;
  font-weight: 500;
  display: flex;
  align-items: center;
`;

const Value = styled.span`
  font-weight: 600;
  color: #0077cc;
  margin-left: 4px;
`;



const DrawToolbox: React.FC<DrawToolboxProps> = ({ onFinalize, onClose }) => {
    const points = useSelector((state: RootState) => state.map.coordinates.points);

    // Calculate area if there are 3 or more points
    const calculatedArea = points.length >= 3
        ? area(
            polygon([
                points
                    .map(p => [p.lng, p.lat] as Position)
                    .concat([[points[0].lng, points[0].lat] as Position]) // Convert points[0] to Position
            ])
        )
        : 0;

    return (
        <StyledToolbox>
            <Group wrap='nowrap'>
                <Label>
                    Points:
                    <Value>{points.length}</Value>
                </Label>
                <Label>
                    Area:
                    <Value>{(calculatedArea / 1000).toFixed(2)} km²</Value>
                </Label>
                <Flex gap={"xs"}>
                    <Button
                        size="xs"
                        variant="light"
                        color="dark"
                        onClick={onFinalize}
                        disabled={points.length < 3}
                    >
                        <TbCheck />
                    </Button>
                    <Button
                        size="xs"
                        variant="light"
                        color="dark"
                        onClick={onClose}
                        px={8}
                    >
                        <TbX size={14} />
                    </Button>
                </Flex>
            </Group>
        </StyledToolbox>
    );
};

export default DrawToolbox;