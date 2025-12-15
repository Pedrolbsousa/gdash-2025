import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/login/index";
import Register from "../pages/Register/index";
import Dashboard from "../pages/Dashboard";
import PrivateRoute from "./PrivateRoute";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}
