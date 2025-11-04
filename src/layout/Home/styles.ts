import styled from 'styled-components';
import { Button, TextInput } from '@mantine/core';

export const LeftSection = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  width: 300px;
  height: 100vh;
  border-right: 1px solid #e0e0e0;
  padding: 5px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: white;
  z-index: 2;
  transition: transform 0.3s ease-in-out;
  transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(-300px)')};
`;


export const RightSectionWrapper = styled.div<{ $isOpen: boolean }>`
  display: flex;
  flex-grow: 1;
  height: 100vh;
  padding: 0px;
  z-index: 1;
  transition: padding-left 0.3s ease-in-out;
  padding-left:${({ $isOpen }) => ($isOpen ? '300px' : null)};
`;

export const SearchInput = styled(TextInput)`
  & .mantine-TextInput-input {
    background-color: var(--color-background);
    color: var(--color-text); /* Change text color */
    border: none; /* Remove border */
    outline: none; /* Remove outline */
    border-radius:10px;
    padding: 13px;
  }

  & .mantine-TextInput-input::placeholder {
    color: var(--color-dark); /* Change placeholder color */
    opacity: 1; /* Ensure placeholder color is fully visible */
  }
`;


export const SeasonTextContainer = styled.span`
  display: flex;
  align-items: center;
  cursor: pointer;
  width:150px;
  
`;

export const ButtonWrapper = styled.div`
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
`;

export const CloseButton = styled.span<{ $isOpen: boolean }>`
  position: absolute;
  top: 8px;
  right: 10px;
  cursor:pointer;
  transition: transform 0.3s ease-in-out;
  transform: ${({ $isOpen }) => ($isOpen ? 'translateX(0)' : 'translateX(50px)')};
  height: 25px;
  padding: 5px;
  background-color: var(--color-third);
  display: flex;
  justify-content: center;
  align-items: center;
  color: var(--color-dark);
  border-radius: 6px;
  &:hover{
    background-color: var(--color-primary);
  }
`