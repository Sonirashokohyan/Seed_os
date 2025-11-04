import Sidebar from '@features/sidebar/components/Sidebar';
import { StyledAppShell, StyledAppShellMain, StyledSectionWrapper } from '@shared/styles/AppLayout';

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <StyledAppShell navbar={{ width: 250, breakpoint: 'xs' }}>
      <Sidebar />
      <StyledAppShellMain>
        <StyledSectionWrapper>
          {children}
        </StyledSectionWrapper>
      </StyledAppShellMain>
    </StyledAppShell>
  );
};

export { AppLayout };
