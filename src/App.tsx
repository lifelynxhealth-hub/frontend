import { Toaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landingpage";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import HospitalDashboard from "./pages/HospitalDashboard";
import PatientDashboard from "./pages/patientdashboard";
import Chat from "./pages/Chat";
import React from "react";
import MedicalReport from "./pages/MedicalReport";
import HospitalSignup from "./pages/hospitalSignup";
import HospitalLogin from "./pages/hospitalLogin";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      {/* Only Sonner here */}
      <Toaster richColors position="top-right" />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<SignIn />} />
          <Route path="/hospitaldashboard" element={<HospitalDashboard />} />
             <Route path="/patientdashboard" element={<PatientDashboard />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/medicalreport" element={<MedicalReport />} /> 
              <Route path="/hospitalsignup" element={<HospitalSignup />} />
               <Route path="/hospitallogin" element={<HospitalLogin />} />

        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
