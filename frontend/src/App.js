import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layout";
import PrivateRoute from "./routes/Privateroute";

import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ResumeForm from "./pages/ResumeForm";
import ResumePreview from "./pages/ResumePreview";
import LiveEditor from "./pages/LiveEditor";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/resume/edit" element={<PrivateRoute><ResumeForm /></PrivateRoute>} />
            <Route path="/resume/live" element={<PrivateRoute><LiveEditor /></PrivateRoute>} />
            <Route path="/resume/analyze" element={<PrivateRoute><ResumeAnalyzer /></PrivateRoute>} />
            <Route path="/resume/preview" element={<PrivateRoute><ResumePreview /></PrivateRoute>} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
