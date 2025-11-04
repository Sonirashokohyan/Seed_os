import styled from 'styled-components';
import { TextInput } from '@mantine/core';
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
export const MenuWrapper = styled.div`
    width:100%;
    display:flex;
    justify-content:center;
`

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