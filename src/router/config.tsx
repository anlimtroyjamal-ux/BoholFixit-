import Layout from "../components/feature/Layout";
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import AdminLoginPage from "../pages/admin/login/page";
import AdminDashboardPage from "../pages/admin/dashboard/page";
import IssuesPage from "../pages/issues/page";
import MapPage from "../pages/map/page";
import ReportPage from "../pages/report/page";
import ContactPage from "../pages/contact/page";
import AuthPage from "../pages/auth/AuthPage";
import DashboardPage from "../pages/Dashboard/page";

// 1️⃣ I-IMPORT ANG SETTINGS PAGE
import Settings from "../pages/settings/Settings"; 

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/issues", element: <IssuesPage /> },
      { path: "/map", element: <MapPage /> },
      { path: "/report", element: <ReportPage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/dashboard", element: <DashboardPage /> },

      // 2️⃣ I-DUGANG ANG SETTINGS DIRI
      { path: "/settings", element: <Settings /> },
    ],
  },

  { path: "/auth", element: <AuthPage /> },
  { path: "/admin", element: <AdminLoginPage /> },
  { path: "/admin/dashboard", element: <AdminDashboardPage /> },
  { path: "*", element: <NotFound /> },
];

export default routes;