// @shared/routes/RenderRoute.tsx
import { ReactNode } from "react";
import { AppLayout } from "@layout/AppLayout";
import NoSidebarLayout from "@layout/NoSidebarLayous";
import { ProtectedRoute } from "./ProtectedRoute";
import { appRoutes } from "./AppRoutes"; // Import appRoutes

// Add type for route component to help TypeScript understand component.type
// interface RouteComponentType {
//   type: React.ComponentType<any>;
// }

export const renderWithLayout = (layoutType: string, component: ReactNode) => {
  const LayoutComponent = layoutType === "noSidebar" ? NoSidebarLayout : AppLayout;
  
  // Type assertion for component
  const route = appRoutes.find(route => 
    route.component === (component as React.ReactElement).type
  );
  
  const content = (
    <LayoutComponent>
      {component}
    </LayoutComponent>
  );

  return route?.protected ? <ProtectedRoute>{content}</ProtectedRoute> : content;
};



