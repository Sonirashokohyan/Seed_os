import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@layout/Layout";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications"; // Updated import for Mantine v7+
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css'; // Add notifications styles
import '@mantine/charts/styles.css';
import { Provider } from "react-redux";
import { store } from "@shared/store/store";
import { theme } from "./themeProvider";
import { appRoutes } from "@shared/routes/AppRoutes";
import { renderWithLayout } from "@shared/routes/RenderRoute";
import { AuthProvider } from "@shared/contexts/AuthContext";

const App = () => {
  return (
    <Provider store={store}>
      <MantineProvider theme={theme}>
        <Notifications position="top-center" zIndex={2077} /> {/* Uncommented and updated */}
        <BrowserRouter>
          <AuthProvider>
            <Routes>
              <Route path="/" element={<Layout />}>
                {appRoutes.map(({ path, component: Component, layout }) => (
                  <Route
                    key={path}
                    path={path}
                    element={renderWithLayout(layout, <Component />)}
                  />
                ))}
              </Route>
            </Routes>
          </AuthProvider>
        </BrowserRouter>
      </MantineProvider>
    </Provider>
  );
};

export default App;