
import styled from 'styled-components';
import { SegmentedControl  } from '@mantine/core';

const StyledButton = styled.button.attrs({ type: 'submit' })`
 && {
   border-radius: 20px;
   margin-top: 1rem;
   background: #fff;
   color: #000;
   width: 100%;
   height: 3rem;
   border: 2px solid #fff;
 }
`;


const RegisterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  /* padding: 20px; */
`;

 const CardRegister = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(16px) saturate(180%);
  -webkit-backdrop-filter: blur(16px) saturate(180%);
  border-radius: 20px;
  padding:1rem 1.5rem;
  width: 100%;
  max-width: 400px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1), 0 8px 40px rgba(0, 0, 0, 0.2);
  z-index: 1;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 40px rgba(0, 0, 0, 0.2), 0 12px 50px rgba(0, 0, 0, 0.3);
  }

  @media (max-width: 600px) {
    padding: .8rem;
    border-radius: 15px;
  }
`;

 const FormTitle = styled.h1`
  text-align: center;
  margin-bottom: 1rem;
  color: #fff;
`;

 const StyledSegmentedControl = styled(SegmentedControl)`
  && {
    background: none;
    border: none;
    gap: 0;
    justify-content: space-between;
    
    .mantine-SegmentedControl-control {
      background: none;
      border: none;
      position: relative;
      padding: 8px 0;
      margin: 0;
      flex: 1;
      text-align: center;
      
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 2px;
        background: transparent;
        transition: all 0.2s ease;
      }
      
      &[data-active] {
        background: none !important;
        &::after {
          background: white;
        }
      }
    }
    
    .mantine-SegmentedControl-label {
      color: rgba(255, 255, 255, 0.7);
      font-weight: 300;
      transition: all 0.2s ease;
      
      &[data-active] {
        color: white;
        font-weight: 400;
      }
    }
    
    .mantine-SegmentedControl-indicator {
      display: none !important;
    }
  }
`;

 const InputWrapper = styled.div`
  .mantine-Input-input {
    border-radius: 20px;
    background-color: transparent;
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: white;
    transition: all 0.2s ease;
    
    &::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }
    
    &:hover {
      border-color: white;
    }
  }
  & p{
    color: red;
    padding-left: 1rem;
    font-size: .7rem;
  }
  margin-bottom: .8rem;
`;

 const PasswordWrapper = styled.div`
  .mantine-PasswordInput-input {
    border-radius: 20px;
    background-color: transparent;
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: white;
    transition: all 0.2s ease;
    
    &::placeholder {
      color: rgba(255, 255, 255, 0.5);
    }
    
    &:hover {
      border-color: white;
    }
  }
  margin-bottom: .8rem;
  
  .mantine-PasswordInput-innerInput {
    color: white;
  }
  
  .mantine-PasswordInput-visibilityToggle {
    color: rgba(255, 255, 255, 0.5);
    &:hover {
      color: white;
    }
  }
  & p{
    color: red;
    padding-left: 1rem;
    font-size: .7rem;
  }
`;


 const CustomRadio = styled.div`
  display: flex;
  align-items: center;
  margin: .3rem 0;
  gap: .5rem;
  cursor: pointer;
  width: 100%;
  justify-content: start;
  padding-left: .5rem;

  input[type="radio"] {
    display: none;
    
    &:checked + .radio-custom {
      border-color: white;
      &::after {
        opacity: 1;
      }
    }
  }

  .radio-custom {
    width: 18px;
    height: 18px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: 4px;
    position: relative;
    margin-right: 8px;
    transition: all 0.2s ease;

    &::after {
      content: "✓";
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: white;
      font-size: 12px;
      opacity: 0;
      transition: opacity 0.2s ease;
    }
  }

  .radio-label {
    color: white;
    font-weight: 300;
    padding-bottom: .2rem;
  }
`;

 const LoginText = styled.p`
  text-align: center;
  margin-top: .5rem;
  color: #fff;
  font-weight: 100;

  span {
    color: #fff;
    cursor: pointer;
    text-decoration: underline;
    &:hover {
      color: #d5caca;
    }
  }
`;

 const RegisterContainerStyle = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  background-image: url("./src/shared/Images/green-land.jpg");
  background-position: center;
  background-repeat: no-repeat;
  position: relative;

  &:before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 0;
  }
`;

 export {RegisterContainerStyle , LoginText , CustomRadio , StyledButton , PasswordWrapper , InputWrapper , StyledSegmentedControl , FormTitle , CardRegister , RegisterContainer}




// Styled component for the notification wrapper
export const NotificationWrapper = styled.div<{ status: number }>`
  background: ${({ status }) =>
    status === 422
      ? 'linear-gradient(180deg, #f5d33f 0%, #e0a900 100%)'
      : 'linear-gradient(180deg, #f44336 0%, #c62828 100%)'};
  border-radius: 10px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  padding: 3px 3px;
  min-width: 300px;
  max-width: 500px;
  position: relative;
  color: #181818;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', sans-serif;
  animation: slideDown 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  z-index: 1000;

  @keyframes slideDown {
    0% {
      opacity: 0;
      transform: translateY(-100%);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  // Subtle sheen effect
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: rgba(255, 255, 255, 0.3);
    pointer-events: none;
  }

  // Style the notification title
  .mantine-Notification-title {
    font-size: 16px;
    font-weight: 500;
    color: #000;
    margin-bottom: 8px;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
  }

  // Style the notification description (message)
  .mantine-Notification-description {
    font-size: 14px;
    font-weight: 400;
    color: #000;
    line-height: 1.5;
    opacity: 0.95;
  }

  // Style the close button
  .mantine-Notification-close {
    position: absolute;
    top: 5px;
    right: 5px;
    background-color: rgba(0, 0, 0, 0.2);
    color: #ffffff;
    width: 26px;
    height: 26px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    cursor: pointer;

    &:hover {
      background-color: rgba(0, 0, 0, 0.4);
      transform: rotate(90deg);
    }

    &:active {
      transform: scale(0.9);
    }

    // Style the SVG icon inside the close button
    svg {
      width: 16px;
      height: 16px;
    }
  }

  // Responsive adjustments
  @media (max-width: 600px) {
    min-width: 260px;
    padding: 12px 16px;
    .mantine-Notification-title {
      font-size: 14px;
    }
    .mantine-Notification-description {
      font-size: 13px;
    }
    .mantine-Notification-close {
      width: 22px;
      height: 22px;
      svg {
        width: 14px;
        height: 14px;
      }
    }
  }
`;

// Styled component for the notification container (for positioning)
export const NotificationContainer = styled.div`
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  width: 100%;
  display: flex;
  justify-content: center;
`;


const LabelStyle = styled.label<{ isLoading: boolean }>`
    color: #fff;
    font-weight: 200;
    padding-left: 0.5rem;
    cursor: ${({ isLoading }) => (isLoading ? "not-allowed" : "pointer")};
    `;

    const AgreementErrStyle = styled.div`
        color: red;
        font-size: .75rem;
        padding-left: 1rem;
        text-align: left;
        width: 100%;
    `;

    const RadioDiv = styled.div`
        display: flex;
        align-items: center;
    `;

    export { LabelStyle, AgreementErrStyle , RadioDiv}