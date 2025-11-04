// src/layout/NoSidebarLayout.tsx
import React from 'react';

interface NoSidebarLayoutProps {
    children: React.ReactNode;
}

const NoSidebarLayout: React.FC<NoSidebarLayoutProps> = ({ children }) => {
    return <div className="no-sidebar-layout">{children}</div>;
};

export default NoSidebarLayout;
