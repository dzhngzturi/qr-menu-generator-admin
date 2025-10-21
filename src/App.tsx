// src/App.tsx
import { Route, Routes, Navigate } from "react-router-dom";
import Protected from "./components/Protected";
import PlatformProtected from "./components/PlatformProtected";
import AdminShell from "./components/AdminShell";
import Login from "./pages/Login";
import Categories from "./pages/Categories";
import Dishes from "./pages/Dishes";
import PlatformRestaurants from "./pages/PlatformRestaurants";
import PlatformRestaurantUsers from "./pages/PlatformRestaurantUsers";
import MenuRouter from "./pages/MenuRouter";
import NotFound from "./pages/NotFound";

// ⬇️ НОВО
import Allergens from "./pages/Allergens";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Платформа – само супер админ */}
      <Route
        path="/admin/platform"
        element={
          <PlatformProtected>
            <AdminShell />
          </PlatformProtected>
        }
      >
        <Route path="restaurants" element={<PlatformRestaurants />} />
        <Route path="restaurants/:id/users" element={<PlatformRestaurantUsers />} />
      </Route>

      {/* Ресторантски контекст */}
      <Route
        path="/admin/r/:slug"
        element={
          <Protected>
            <AdminShell />
          </Protected>
        }
      >
        <Route index element={<Navigate to="categories" replace />} />
        <Route path="categories" element={<Categories />} />
        <Route path="dishes" element={<Dishes />} />
        {/* ⬇️ НОВО */}
        <Route path="allergens" element={<Allergens />} />
      </Route>

      {/* Публично меню */}
      <Route path="/menu/:slug" element={<MenuRouter />} />
      <Route path="/menu/:slug/c/:cid" element={<MenuRouter />} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
