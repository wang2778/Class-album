import { HomeIcon, UserIcon } from "lucide-react";
import Index from "./pages/Index.jsx";
import UserDashboard from "./components/UserDashboard.jsx";

/**
 * Central place for defining the navigation items. Used for navigation components and routing.
 */
export const navItems = [
  {
    title: "Home",
    to: "/",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Index />,
  },
  {
    title: "Dashboard",
    to: "/dashboard",
    icon: <UserIcon className="h-4 w-4" />,
    page: <UserDashboard />,
  },
];
