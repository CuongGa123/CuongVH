/**
 * Copyright (c) 2026 CÔNG TY TNHH TOLATECH
 * All rights reserved.
 */
import { createBrowserRouter } from 'react-router';
import { Root } from './components/Root';
import { Dashboard } from './components/Dashboard';
import { Products } from './components/Products';
import { ProductDetail } from './components/ProductDetail';
import { Suppliers } from './components/Suppliers';
import { Trace } from './components/Trace';
import { Reports } from './components/Reports';
import { ActivityLog } from './components/ActivityLog';
import { Users } from './components/Users';
import { SettingsPage } from './components/SettingsPage';
import { NotFound } from './components/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: 'products', Component: Products },
      { path: 'products/:id', Component: ProductDetail },
      { path: 'suppliers', Component: Suppliers },
      { path: 'trace', Component: Trace },
      { path: 'reports', Component: Reports },
      { path: 'activity', Component: ActivityLog },
      { path: 'users', Component: Users },
      { path: 'settings', Component: SettingsPage },
      { path: '*', Component: NotFound },
    ],
  },
], { basename: import.meta.env.BASE_URL });

