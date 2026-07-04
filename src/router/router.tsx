import { createBrowserRouter } from "react-router";
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";
import VerifyOtp from "../pages/auth/VerifyOtp";
import SetNewPassword from "../pages/auth/SetNewPassword";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import DashboardHome from "../pages/dashboard/DashboardHome";
import Notifications from "../pages/dashboard/Notifications";
import Insurance from "../pages/dashboard/Insurance";
import Notary from "../pages/dashboard/Notary";
import FuneralInsurance from "../pages/dashboard/Funeral";
import AssignPoints from "../pages/dashboard/AssignPoints";
import RewardPoints from "../pages/dashboard/RewordPoints";
import PaymentOverview from "../pages/dashboard/PaymentOverview";
import ConvertRequests from "../pages/dashboard/ConvertRequests";
import Users from "../pages/dashboard/Users";
import Profile from "../pages/dashboard/settings/Profile";
import PrivacyPolicy from "../pages/dashboard/settings/PrivacyPolicy";
import TermsConditions from "../pages/dashboard/settings/TermsConditions";
import AboutUs from "../pages/dashboard/settings/AboutUs";
import PrivateRoute from "../privateRoutes/PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/verify-otp",
    element: <VerifyOtp />,
  },
  {
    path: "/set-new-password",
    element: <SetNewPassword />,
  },
  {
    path: "/dashboard",
    element: <PrivateRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { index: true, element: <DashboardHome /> },
          { path: "users", element: <Users /> },
          { path: "notifications", element: <Notifications /> },
          { path: "insurance", element: <Insurance /> },
          { path: "notary", element: <Notary /> },
          { path: "funeral-insurance", element: <FuneralInsurance /> },
          { path: "assign-points", element: <AssignPoints /> },
          { path: "convert-requests", element: <ConvertRequests /> },
          { path: "reward-points", element: <RewardPoints /> },
          { path: "payment-overview", element: <PaymentOverview /> },
          { path: "settings/profile", element: <Profile /> },
          { path: "settings/privacy-policy", element: <PrivacyPolicy /> },
          { path: "settings/terms-conditions", element: <TermsConditions /> },
          { path: "settings/about-us", element: <AboutUs /> },
        ],
      },
    ],
  },
]);
