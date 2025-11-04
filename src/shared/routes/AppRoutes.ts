// @shared/routes/AppRoutes.ts
import ChartsLayout from "@layout/Charts/ChartsLayout";
import DevicesLayout from "@layout/Devices/DevicesLayout";
import SensorsChartsLayout from "@layout/SensorsChartsLayout/SensorsChartsLayout";
import TablesLayout from "@layout/Tables/TablesLayout";
import { Home, Calendar, Control, Management, Sensors, Fields, Support, Profile, Login, Register, Greenhouses } from "@pages/index";
// import { ProtectedRoute } from "./ProtectedRoute"; // Add this import


// const protectedRoutes = [
//   "/",
//   "/calendar",
//   "/control",
//   "/management",
//   "/analysis/sensors",
//   "/analysis/sensors/device-data/:id",
//   "/analysis/sensors/notification-setting/:id",
//   "/analysis/sensors/sensor-setting/:id",
//   "/analysis/sensors/delete-device/:id",
//   "/analysis/fields",
//   "/analysis/fields/charts/:id",
//   "/analysis/fields/devices/:id",
//   "/analysis/fields/tables/:id",
//   "/analysis/greenhouses",
//   "/analysis/greenhouses/charts/:id",
//   "/analysis/greenhouses/devices/:id",
//   "/analysis/greenhouses/tables/:id",
//   "/support",
//   "/profile"
// ];

export const appRoutes = [
  { path: "/", component: Home, layout: "app", protected: true },
  { path: "/calendar", component: Calendar, layout: "app", protected: true },
  { path: "/control", component: Control, layout: "app", protected: true },
  { path: "/management", component: Management, layout: "app", protected: true },

  { path: "/analysis/sensors", component: Sensors, layout: "app", protected: true },
  { path: "/analysis/sensors/device-data/:id", component: SensorsChartsLayout, layout: "app", protected: true },
  { path: "/analysis/sensors/notification-setting/:id", component: Sensors, layout: "app", protected: true },
  { path: "/analysis/sensors/sensor-setting/:id", component: Sensors, layout: "app", protected: true },
  { path: "/analysis/sensors/delete-device/:id", component: Sensors, layout: "app", protected: true },

  { path: "/analysis/fields", component: Fields, layout: "app", protected: true },
  { path: "/analysis/fields/charts/:id", component: ChartsLayout, layout: "app", protected: true },
  { path: "/analysis/fields/devices/:id", component: DevicesLayout, layout: "app", protected: true },
  { path: "/analysis/fields/tables/:id", component: TablesLayout, layout: "app", protected: true },

  { path: "/analysis/greenhouses", component: Greenhouses, layout: "app", protected: true },
  { path: "/analysis/greenhouses/charts/:id", component: ChartsLayout, layout: "app", protected: true },
  { path: "/analysis/greenhouses/devices/:id", component: DevicesLayout, layout: "app", protected: true },
  { path: "/analysis/greenhouses/tables/:id", component: TablesLayout, layout: "app", protected: true },

  { path: "/support", component: Support, layout: "app", protected: true },
  { path: "/profile", component: Profile, layout: "app", protected: true },
  { path: "/login", component: Login, layout: "noSidebar", protected: false },
  { path: "/signup", component: Register, layout: "noSidebar", protected: false },
];

