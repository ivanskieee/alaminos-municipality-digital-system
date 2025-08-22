import { Routes, Route } from "react-router-dom";
import EntryPage from "./pages/EntryPage";
import AlaminosLanding from "./pages/AlaminosLanding";

import LoginPage from "./authentication/LoginPage";
import RegisterPage from "./authentication/RegisterPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminPage from "./authentication/Admin-SuperAdminPage";
import VerifyEmailPage from "./authentication/VerifyEmailPage";

const App = () => {
  return (
    <>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<EntryPage />} />
        <Route path="/alaminos" element={<AlaminosLanding />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/verify" element={<VerifyEmailPage />} />
      </Routes>
    </>
  );
};

export default App;
