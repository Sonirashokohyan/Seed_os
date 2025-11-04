import styled from "styled-components";
import PhoneInput from 'react-phone-number-input'
import { Input, PasswordInput, TextInput, Select } from "@mantine/core"
import { CiSearch } from "react-icons/ci";
import { DateInput } from '@mantine/dates';

export const MainDiv = styled.div`
    display: flex;
    flex-direction: column;
    & h3 {
      text-align: center;
      font-size: 1.4rem;
      padding-bottom: 1rem;
      color: var(--color-dark);
    }
    & p {
      padding-top: .5rem;
    }
`;

export const MainDiv2 = styled.div`
  display: flex;
  flex-direction: column;
  & h3 {
    text-align: center;
    font-size: 1.4rem;
    color: var(--color-dark);
  }
  & p {
    padding-top: .5rem;
    margin-bottom: 0.5rem;
  }
`;

export const SeasonDiv = styled.div`
  display: flex;
  flex-direction: column;
  & h3 {
    text-align: center;
    font-size: 1.4rem;
    color: var(--color-dark);

  }
  & p {
    padding-top: .5rem;
  }
  & .mantine-Input-input {
    border-radius: 20px;
    height: 3rem;
    padding: 0 1rem;
    font-size: 1rem;
    border: 1px solid #ced4da; /* Example border color */
    &:focus {
      outline: none;
      border-color: var(--color-primary);
    }
  } 

`;


export const ButtonDiv = styled.div`
  padding: 1rem 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  
`;

export const InputContainer = styled.div`
  margin-bottom: 1.5rem;
  
  & > p {
    margin-bottom: 0.5rem;
    font-size: 1rem;
    color: #495057;
  }
`;

export const StyledPhoneInput = styled(PhoneInput)`
  display: flex;
  align-items: center;
  height: 3rem;
  width: 100%;
  
  /* Flag styling */
  .PhoneInputCountry {
    margin-right: 8px;
    padding: 4px;
    border-radius: 4px;
    transition: background 0.2s;
    
    &:hover {
      background: rgba(0, 0, 0, 0.05);
    }
  }
  
  .PhoneInputCountrySelectArrow {
    color: #495057;
    margin-left: 4px;
  }
  
  /* Input styling - now with just border */
  .PhoneInputInput {
    flex: 1;
    height: 100%;
    padding: 0 16px;
    font-size: 1rem;
    background: transparent;
    border: 1px solid #ced4da; /* Gray border */
    border-radius: 20px;
    transition: all 0.2s;
    color: #495057;
    
    &:focus {
      outline: none;
      border-color: var(--color-primary);
    }
    
    &::placeholder {
      color: #adb5bd;
    }
  }
  
  /* Hide the country select (it's overlayed on the flag) */
  .PhoneInputCountrySelect {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
    opacity: 0;
    cursor: pointer;
  }
  
  /* Flag icon sizing */
  .PhoneInputCountryIcon {
    width: 24px;
    height: 18px;
  }
`;






export const PasswordText = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    & p {
      font-size: 1rem;
      cursor: pointer;
      margin-top: 0.5rem;
    }
`;

// Custom styled Input with consistent styling
export const StyledInput = styled(TextInput)`
  & .mantine-TextInput-input {
    border-radius: 20px;
    height: 3rem;
    padding: 0 1rem;
    font-size: 1rem;
    border: 1px solid #ced4da; /* Example border color */
    &:focus {
      outline: none;
      border-color: var(--color-primary);
    }
  }
`;

// Custom styled PasswordInput with consistent styling

export const StyledPasswordInput = styled(PasswordInput)`
  & .mantine-PasswordInput-input {
    border-radius: 20px;
    height: 3rem;
    padding: 0 1rem;
    font-size: 1rem;
    border: 1px solid #ced4da;
    transition: border-color 0.2s ease;
    
    &:focus-within {
      border-color: var(--color-primary);
    }
  }
  
  & .mantine-PasswordInput-innerInput {
    height: 100%;
    border-radius: 20px;
    
    &:focus {
      outline: none;
      border-color: transparent;
    }
  }
  
  & .mantine-PasswordInput-visibilityToggle {
    margin-right: 0.5rem;
    /* color: var(--color-primary); */
    
    &:hover {
      color: var(--color-primary);
      opacity: 0.8;
    }
  }
`;

export const WarningText = styled.p`
  color: var(--color-error);
  font-weight: 500;

`;

export const Description = styled.p`
  color: var(--color-text-secondary);
  margin-bottom: 1.5rem;
  line-height: 1.5;
`;

export const HiddenFileInput = styled.input`
  display: none;
`;

interface RoundedImageWrapperProps {
  $isGallery?: boolean;
  $hasUploadedImage?: boolean;
}

export const RoundedImageWrapper = styled.div<RoundedImageWrapperProps>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto;
  cursor: pointer;
  border: 2px solid transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    border-color: #228be6;
  }

  img {
    width: ${props => props.$isGallery && !props.$hasUploadedImage ? '60%' : '100%'};
    height: ${props => props.$isGallery && !props.$hasUploadedImage ? '60%' : '100%'};
    object-fit: ${props => props.$isGallery && !props.$hasUploadedImage ? 'contain' : 'cover'};
  }
`;



// ################ sensor , field modals 


export const SearchContainer = styled.div`
  position: relative;
  width: 100%;
  margin-bottom: 1rem;
`;

export const StyledInput2 = styled(TextInput)`
  & .mantine-Input-input {
    border-radius: 20px;
    height: 2rem;
    padding: 0 1rem;
    font-size: 1rem;
    border: 1px solid #ced4da;
    padding-right: 3rem;

    &:focus {
      border-color: var(--color-primary);
    }
    &::placeholder {
      color: var(--color-black);
      opacity: 1; /* Firefox reduces opacity by default */
    }
  }
`;
export const StyledSelect = styled(Select)`
  & .mantine-Select-input {
    border-radius: 20px;
    height: 2rem;
    padding: 0 1rem;
    font-size: 1rem;
    border: 1px solid #ced4da;

    &:focus {
      border-color: var(--color-primary);
    }
    &::placeholder {
      color: var(--color-black);
      opacity: 1; /* Firefox reduces opacity by default */
    }
  }

  & .mantine-Select-dropdown {
    border-radius: 10px;
    border: 1px solid #ced4da;
  }

  & .mantine-Select-item {
    padding: 8px 12px;
    font-size: 1rem;

    &[data-selected] {
      background-color: var(--color-primary);
      color: white;

      &:hover {
        background-color: var(--color-primary);
      }
    }

    &[data-hovered] {
      background-color: #f8f9fa;
    }
  }
`;

export const SearchIcon = styled(CiSearch)`
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  transition: all 0.2s ease;
  z-index: 2;
  
  &:hover {
    color: var(--color-primary);
    transform: translateY(-50%) scale(1.1);
  }
  
  &:active {
    transform: translateY(-50%) scale(0.95);
  }
`;

export const SensorDiv = styled.div`
    display: flex;
    flex-direction: column;
    & h3 {
      text-align: center;
      font-size: 1.4rem;
      padding-bottom: 1rem;
      color: var(--color-dark);

    }
    & p {
      padding-top: .5rem;
      display: flex;
      align-items:center;
      gap:.5rem;
      color: var(--color-dark);

      & span {
        color: var(--color-primary);
        font-size: .6rem;
      }
    }
`;
export const NblotDiv = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
`;
export const CoordinatesDiv = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
padding-right: .5rem;
`;

// @@@@@@@@@@@@@@@ FieldForm styles 
export const FieldDiv = styled.div`
    display: flex;
    flex-direction:column;
    padding: .5rem;
    & p{
        color: var(--color-dark);
        display: flex;
        align-items: center;
        gap:.5rem;
        padding-top: 1rem;
        & span{
            color: var(--color-primary);
        }
    }
`;

export const FieldTitlediv = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-block: 1rem;
    & h3{
        color: var(--color-dark);
    }
`;

export const FieldHectareDiv = styled.div`
    display: flex;
    align-items: center;
    gap: .5rem;
`;

export const FieldCulture = styled.div`
    display: flex;
    flex-direction: column;
    width: 60%;
`;
export const FieldHectare = styled.div`
    display: flex;
    flex-direction: column;
    width: 40%;
    & p{
        padding-left: .5rem;
    }
`;

export const ColorDisplayWrapper = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const ColorValueText = styled.span`
    font-size: 14px;
    color: var(--color-dark);
`;




export const StyledDateInput = styled(DateInput)`
  & .mantine-DateInput-input {
    height: 2rem;
    border-radius: 20px;
    border: 1px solid #ced4da;
    padding: 0 1rem;
    font-size: 1rem;
    color: var(--color-dark);
    background-color: white;
    
    &:focus {
      border-color: var(--color-primary);
      outline: none;
    }
  }
`;

export const ColorCircle = styled.div<{ color: string }>`
    width: 25px;
    height: 25px;
    border-radius: 50%;
    background-color: ${props => props.color};
    cursor: pointer;
    border: 1px solid #ccc;
    margin-left: 8px;
    transition: transform 0.2s;
    &:hover {
        transform: scale(1.1);
    }
`;