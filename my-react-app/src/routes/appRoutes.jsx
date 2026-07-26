import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";

// Admin
import { AdminLayout } from "../layouts/adminLayout";
import Dashboard from "../admin/pages/dashboard";
import { Notifications } from "../admin/pages/notifications";
import Reports  from "../admin/pages/reports";
import { Profile } from "../admin/pages/profile";
import Assignment from "../admin/pages/assinment";
import { AdminSetting as AdminSetting } from "../admin/pages/adminSettings";

// Staff
import { StaffLayout } from "../layouts/staffLayout";
import StaffDashboard from "../staff/dashboard";
import StaffNotifications from "../staff/StaffNotifications";
import StaffAssignments from "../staff/staffAssignments";
import { staffReport as StaffReport } from "../staff/staffReport.jsx";
import StaffProfile from "../staff/staffProfile";
import { Staffsettings } from "../staff/Staffsettings";

import Authlayout from "../layouts/authLayout";
import Signin from "../auth/signin";
import Login from "../auth/login";
import ForgotPassword from "../layouts/forgotPassword";
import ReportUpload from "../staff/upload";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* ================= ADMIN ROUTES ================= */}

<Route path="/authLayout" element={<Authlayout />}>
  <Route path="signin" element={<Signin />} />
  <Route path="login" element={<Login />} />
  <Route path="forgot-password" element={<ForgotPassword />} />
</Route>



      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="reports" element={<Reports />} />
        <Route path="profile" element={<Profile />} />
        <Route path="assignment" element={<Assignment />} />
        <Route path="settings" element={<AdminSetting />} />
      </Route>

      {/* ================= STAFF ROUTES ================= */}
      <Route path="/staff" element={<StaffLayout />}>
        <Route index element={<StaffDashboard />} />
        <Route path="notifications" element={<StaffNotifications />} />
        <Route path="reports" element={<StaffReport />} />
        <Route path="staffAssignments" element={<StaffAssignments />} />
        <Route path="profile" element={<StaffProfile />} />
        <Route path="settings" element={<Staffsettings />} />
        <Route path="upload" element={<ReportUpload />} />
      </Route>


    </>
  )
);

export default router;

