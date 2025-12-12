import { createBrowserRouter } from "react-router-dom";
import Register from "./components/auth/Register";
import Login from "./components/auth/Login";
import AddWaterIntake from "./components/auth/AddWaterIntake";
import WaterIntakeList from "./components/auth/WaterIntakeList";

const router = createBrowserRouter([
  { path: "/", element: <Register /> },
  { path: "/register", element: <Register /> },
  { path: "/login", element: <Login /> },
  { path: "/addwater", element: <AddWaterIntake /> },
  { path: "/listwater", element: <WaterIntakeList /> },
]);

export default router;
