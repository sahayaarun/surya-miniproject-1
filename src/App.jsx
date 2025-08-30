import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register"
import ProtectedRoute from "./Components/ProtectedRoute"
import Dashboard from "./pages/Dashboard";
import Manager from "./pages/Manager";
import Employee from "./pages/Employee";


function App() {
  return (
    <Router>
      <Routes>
        {/* Public Route */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register/>}/>

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard/>
        
            </ProtectedRoute>
          }
        />

        <Route
          path="/manager"
          element={
            <ProtectedRoute>
              <Employee/>
              
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee"
          element={
            <ProtectedRoute>
              <Manager/>
              
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
