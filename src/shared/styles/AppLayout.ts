import styled from 'styled-components';
import { AppShell } from '@mantine/core';

export const StyledAppShell = styled(AppShell)`
  display: flex;
  background-color: var(--color-background);
`;

export const StyledAppShellMain = styled(AppShell.Main)`
  display: flex;
  background-color: var(--color-background);
  flex-grow: 1;
`;

export const StyledSectionWrapper = styled.div`
  flex: 1;
`;
