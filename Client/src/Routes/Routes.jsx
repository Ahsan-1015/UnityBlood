import { createBrowserRouter } from "react-router-dom";
import { lazy } from "react";
import MainLayout from "../Layout/MainLayout";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";

const Home = lazy(() => import("../Pages/Home/Home"));
const Registration = lazy(() => import("../Pages/Registration/Registration"));
const Login = lazy(() => import("../Pages/Home/Login/Login"));
const Dashboard = lazy(() => import("../Pages/Dashboard/Dashboard"));
const Profile = lazy(() => import("../Pages/Shared/Profile"));
const DashboardHome = lazy(() => import("../Pages/Dashboard/DashboardHome"));
const CreateDonation = lazy(() => import("../Pages/Dashboard/CreateDonation"));
const EditRequest = lazy(() => import("../Pages/Dashboard/EditRequest"));
const MyDonationRequests = lazy(
  () => import("../Pages/Dashboard/MyDonationRequests"),
);
const AllDonationRequests = lazy(
  () => import("../Pages/Dashboard/AllDonationRequests"),
);
const AllUsers = lazy(() => import("../Pages/Dashboard/AllUsers"));
const ContentManagement = lazy(
  () => import("../Pages/Dashboard/ContentManagement"),
);
const AddBlog = lazy(() => import("../Pages/Dashboard/AddBlog"));
const Settings = lazy(() => import("../Pages/Dashboard/Settings"));
const Search = lazy(() => import("../Pages/Search/Search"));
const PendingDonationRequests = lazy(
  () => import("../Pages/PendingDonationRequests.jsx/PendingDonationRequests"),
);
const DonationRequestsDetails = lazy(
  () => import("../Pages/DonationRequestsDetails/DonationRequestsDetails"),
);
const PublishedBlogs = lazy(
  () => import("../Pages/PublishedBlogs/PublishedBlogs"),
);
const ErrorPage = lazy(() => import("../Pages/Shared/ErrorPage"));
const Payment = lazy(() => import("../Pages/Home/Payment"));
const About = lazy(() => import("../Pages/About/About"));
const Contact = lazy(() => import("../Pages/Contact/Contact"));
const FaqPage = lazy(() => import("../Pages/FAQ/FaqPage"));

export const router = createBrowserRouter([
  {
    path: "*",
    element: <ErrorPage />,
  },
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/faq", element: <FaqPage /> },
      { path: "/registration", element: <Registration /> },
      { path: "/login", element: <Login /> },
      { path: "/searchDonors", element: <Search /> },
      {
        path: "/pending-donation-requests",
        element: <PendingDonationRequests />,
      },
      {
        path: "/donation-request-details/:id",
        element: (
          <PrivateRoute>
            <DonationRequestsDetails />
          </PrivateRoute>
        ),
      },
      { path: "/blogs", element: <PublishedBlogs /> },
      {
        path: "/payment",
        element: (
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "profile", element: <Profile /> },
      { path: "createDonation", element: <CreateDonation /> },
      { path: "request/edit/:id", element: <EditRequest /> },
      { path: "request/view/:id", element: <DonationRequestsDetails /> },
      { path: "my-donation-requests", element: <MyDonationRequests /> },
      { path: "all-donation-requests", element: <AllDonationRequests /> },
      {
        path: "all-users",
        element: (
          <AdminRoute>
            <AllUsers />
          </AdminRoute>
        ),
      },
      { path: "content-management", element: <ContentManagement /> },
      { path: "content-management/add-blog", element: <AddBlog /> },
      { path: "settings", element: <Settings /> },
    ],
  },
]);
