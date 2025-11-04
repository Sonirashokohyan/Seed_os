import { Group, ThemeIcon, Text } from "@mantine/core";
import React from "react";
import { SelectionWrapper } from '@shared/styles/SelectionWrapper';
import { Link } from "react-router-dom";

interface NavLinkProps {
  icon: React.ReactNode;
  label: string;
  to?: string;
  onClick?: () => void;
  active?: boolean;
  isSubnav?: boolean;  // New prop to identify subnav items
}

const NavLink: React.FC<NavLinkProps> = ({
  icon,
  label,
  to,
  onClick,
  active = false,
  isSubnav = false
}) => {
  const content = (
    <Group>
      <ThemeIcon color={isSubnav ? "var(--color-dark)" : (active ? "var(--color-background)" : "var(--color-dark)")} variant="transparent">
        {icon}
      </ThemeIcon>
      <Text size="sm">{label}</Text>
    </Group >
  );

  return (
    <Link to={to ? to : '#'} style={{ textDecoration: 'none', color: 'inherit' }} >
      <SelectionWrapper
        onClick={onClick}
        $active={active ? 'true' : 'false'}
        $isSubnav={isSubnav ? 'true' : 'false'}  // New prop for styling
        $position={"start"}
        $borderRadius={'8px'}
      >
        {content}
      </SelectionWrapper>
    </Link >
  );
};

export default NavLink;

