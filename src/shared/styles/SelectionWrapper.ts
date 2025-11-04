import styled from 'styled-components';

interface SelectionWrapperProps {
  $active?: string;
  $position?: string;
  $borderRadius?: string;
  $padding?: string;
  $isSubnav?: string;
}

export const SelectionWrapper = styled.button<SelectionWrapperProps>`
  display: flex;
  width: 100%;
  border-radius: ${({ $borderRadius }) => $borderRadius};
  border: none;
  color: ${({ $active, $isSubnav }) =>
    $isSubnav === 'true'
      ? "var(--color-dark)"
      : ($active === 'true' ? "var(--color-background)" : "var(--color-dark)")};
  background-color: ${({ $active, $isSubnav }) =>
    $active === 'true'
      ? ($isSubnav === 'true' ? "var(--color-primary-transparent)" : "var(--color-primary)")
      : "transparent"};
  font-weight: ${({ $active }) => ($active == 'true' ? "bold" : "normal")};
  cursor: ${({ $active }) => ($active == 'true' ? "default" : "pointer")};
  transition: background-color 0.2s ease, transform 0.2s ease;
  justify-content: ${({ $position }) => ($position)};
  Padding: ${({ $padding }) => $padding || '10px'};
  &:hover {
    background-color: ${({ $active }) =>
    $active == 'true' ? "" : "var(--color-dark-transparent)"};
    transform: ${({ $active }) => ($active == 'true' ? "none" : "scale(1.05)")};
  }
`;
