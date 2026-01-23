import { lazy } from "react";

const Dashboard = lazy(() => import("@/app/dashboard/page"));
const Data = lazy(() => import("@/app/datas/page"));
const SyncLogs = lazy(() => import("@/app/synclogs/page"));
const Update = lazy(() => import("@/app/datas/Update"));
const Create = lazy(() => import("@/app/datas/Create"));

export interface RouteConfig {
  path: string;
  element: React.ReactNode;
  children?: RouteConfig[];
}

export const routes: RouteConfig[] = [
  {
    path: "/",
    element: <Dashboard />,
  },
  {
    path: "/data",
    element: <Data />,
  },
  {
    path: "/data/:id/update",
    element: <Update />,
  },
  {
    path: "/data/create",
    element: <Create />,
  },

  {
    path: "/sync-logs",
    element: <SyncLogs />,
  },
];
