import styled from 'styled-components';
import { AppShell } from '@mantine/core';

export const StyledNavbar = styled(AppShell.Navbar)`
  background-color: var(--color-background);
  padding: 16px;
`;

export const StyledNavSection = styled(AppShell.Section)`
  margin-top: 3rem;
`;

export const StyledDashboardTitle = styled.div`
  text-align: center;
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

export const SubNavContainer = styled.div`
  padding-left: 1.5rem;
`;
