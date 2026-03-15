/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ProductionLogCRUD from "./components/ProductionLogCRUD";
import Inventory from "./components/Inventory";
import Finance from "./components/Finance";
import SeasonPlanning from "./components/SeasonPlanning";
import UserManagement from "./components/UserManagement";
import WorkflowManagement from "./components/WorkflowManagement";
import NotFound from "./components/NotFound";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="production-log" element={<ProductionLogCRUD />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="finance" element={<Finance />} />
          <Route path="season-planning" element={<SeasonPlanning />} />
          <Route path="users" element={<UserManagement />} />
          <Route path="workflows" element={<WorkflowManagement />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
