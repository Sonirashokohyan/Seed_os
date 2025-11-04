import React, { useState } from 'react';
import { AppShell, Collapse, Modal, Button, Group } from '@mantine/core';
import NavLink from './Navlink';
import { mainNavLinks, subNavLinks, footerNavLinks, logoutNavLink } from '../constants/SidebarLinks';
import { SubNavContainer, StyledNavbar, StyledDashboardTitle } from '../styles';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDisclosure } from '@mantine/hooks';
import { useAuth } from '@shared/contexts';
import { useDispatch } from 'react-redux';
import { clearProfile } from '@features/profile/profileSlice';

const Sidebar: React.FC = () => {
    const location = useLocation();
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { logout } = useAuth()
    const [openSubNavs, setOpenSubNavs] = useState<{ [key: string]: boolean }>({});
    const [opened, { open, close }] = useDisclosure(false);
    // Get active section from route (remove leading/trailing slashes)
    const activeSection = location.pathname.replace(/^\/|\/$/g, '');

    const toggleSubNav = (section: string) => {
        setOpenSubNavs((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
        dispatch(clearProfile())
        close();

    };

    return (
        <StyledNavbar>
            <Modal
                opened={opened}
                onClose={close}
                title="Confirm Logout"
                centered
                overlayProps={{
                    blur: 3,
                }}
            >
                <p>Are you sure you want to logout?</p>
                <Group mt="xl" justify="flex-end">
                    <Button variant="default" onClick={close}>
                        Cancel
                    </Button>
                    <Button color="red" onClick={handleLogout}>
                        Logout
                    </Button>
                </Group>
            </Modal>
            <AppShell.Section>
                <StyledDashboardTitle>Dashboard</StyledDashboardTitle>
            </AppShell.Section>

            <AppShell.Section>
                {mainNavLinks.map((link) => {
                    const hasSubNav = subNavLinks[link.section as keyof typeof subNavLinks];
                    const isActive = hasSubNav
                        ? activeSection.startsWith(link.section)
                        : activeSection === link.section;

                    return (
                        <div key={link.section}>
                            <NavLink
                                icon={<link.icon size={16} />}
                                label={link.label}
                                to={hasSubNav ? undefined : `/${link.section}`}
                                onClick={() => hasSubNav && toggleSubNav(link.section)}
                                active={isActive}
                            />

                            {hasSubNav && (
                                <Collapse in={openSubNavs[link.section] || isActive}>
                                    <SubNavContainer>
                                        {subNavLinks[link.section as keyof typeof subNavLinks].map((subLink) => (
                                            <NavLink
                                                key={subLink.section}
                                                icon={<subLink.icon size={16} />}
                                                label={subLink.label}
                                                to={`/${subLink.section}`}
                                                active={activeSection === subLink.section}
                                                isSubnav={true}
                                            />
                                        ))}
                                    </SubNavContainer>
                                </Collapse>
                            )}
                        </div>
                    );
                })}
            </AppShell.Section>

            <AppShell.Section mt="3rem">
                {footerNavLinks.map((link) => (
                    <NavLink
                        key={link.section}
                        icon={<link.icon size={16} />}
                        label={link.label}
                        to={`/${link.section}`}
                        active={activeSection === link.section}
                    />
                ))}
            </AppShell.Section>

            <AppShell.Section mt="auto">
                <NavLink
                    icon={<logoutNavLink.icon size={16} />}
                    label={logoutNavLink.label}
                    onClick={open}
                />
            </AppShell.Section>
        </StyledNavbar>
    );
};

export default Sidebar;