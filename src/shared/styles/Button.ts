import styled from 'styled-components';

interface ButtonProps {
  $textColor?: string;
  $backgroundColor?: string;
  $height?: string;
  $width?: string;
  $borderRadius?: string;
  disabled?: boolean; // Add disabled prop
  loading?: boolean; // Add loading prop
}

export const ButtonComponent = styled.div<ButtonProps>`
  display: flex;
  justify-content: center;
  align-items: center !important;
  height: ${(props) => props.$height || '30px'};
  width: ${(props) => props.$width || '100px'};
  border-radius: ${(props) => props.$borderRadius || '10px'};
  cursor: ${(props) => (props.disabled || props.loading ? 'not-allowed' : 'pointer')};
  color: ${(props) => props.$textColor || 'var(--color-background)'};
  background-color: ${(props) => props.$backgroundColor || 'var(--color-background)'};
  opacity: ${(props) => (props.disabled || props.loading ? 0.6 : 1)};
  
  &:hover {
    color: ${(props) => props.$textColor || 'var(--color-background)'};
    background-color: ${(props) => props.$backgroundColor || 'var(--color-background)'};
    scale: ${(props) => (props.disabled || props.loading ? 1 : 1.02)};
    transition: scale 0.1s ease;
  }
`;
