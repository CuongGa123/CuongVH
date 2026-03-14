import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { FieldMonitoring } from "./pages/FieldMonitoring";
import { AutomationControl } from "./pages/AutomationControl";
import { GISMapping } from "./pages/GISMapping";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "monitoring", Component: FieldMonitoring },
      { path: "automation", Component: AutomationControl },
      { path: "gis", Component: GISMapping },
    ],
  },
], { basename: import.meta.env.BASE_URL });

