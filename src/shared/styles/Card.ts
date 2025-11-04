import styled from 'styled-components';
import { Card } from '@mantine/core';

export const StyledFieldCard = styled(Card)`
  cursor: pointer;
  transition: box-shadow 0.2s ease;
  background-color: transparent;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  width: 100%;
  flex-wrap: nowrap;
  padding: 0;
`;

export const FieldImage = styled.div`
  width: 75px;
  height: 45px;
  background-color: #ddd;
  border-radius: 8px;
  flex-shrink: 0;
`;

export const FieldText = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
`;