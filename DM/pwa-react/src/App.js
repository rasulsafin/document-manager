import React from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
// eslint-disable-next-line import/extensions,import/no-unresolved
import ProjectProvider from "./components/ProjectProvider";
import { Users } from "./pages/UsersPage/Users";
import { Projects } from "./pages/ProjectsPage/Projects";
import { Records } from "./pages/RecordsPage/Records";
import { LoginPage } from "./pages/LoginPage/LoginPage";
import { ProfilePage } from "./pages/ProfilePage/ProfilePage";
import { RequireAuth } from "./components/RequireAuth/RequireAuth";
import { Layout } from "./components/layout/Layout";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";
import { Models } from "./pages/ModelPage/Models";
import { Templates } from "./pages/TemplatePage/Templates";
import { Roles } from "./pages/RolesPage/Roles";
import ResetPasswordPage from "./pages/ResetPasswordPage/index.tsx";

function App() {
  window.addEventListener("load", () => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("./service-worker.js")
        .then((registration) => {
          console.log("Service worker successfully registered", registration);
        })
        .catch((error) => {
          console.log("Service worker registration failed", error);
        });
    }
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route element={<RequireAuth />}>
            <Route index element={<Projects />} />
            <Route element={<ProjectProvider />}>
              <Route path="/users" element={<Users />} />
              <Route path="/roles" element={<Roles />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/records" element={<Records />} />
              <Route path="/models" element={<Models />} />
              <Route path="/templates" element={<Templates />} />
            </Route>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
        </Route>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
