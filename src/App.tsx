import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/Login";
import Warehouse from "./pages/Warehouse";
import Dashboard from "./pages/Dashboard";
import Shuttle from "./pages/Shuttle";
import Users from "./pages/Users";

function HomeRedirect() {
  const { user } = useAuth();
  return <Navigate to={user?.role === "ADMIN" || user?.role === "AUDITOR" ? "/dashboard" : "/warehouse"} replace />;
}
export default function App() {
  return <BrowserRouter><Routes>
    <Route path="/login" element={<Login/>}/>
    <Route element={<ProtectedRoute/>}><Route element={<AppLayout/>}>
      <Route index element={<HomeRedirect/>}/>
      <Route path="/warehouse" element={<Warehouse/>}/>
      <Route element={<ProtectedRoute roles={["ADMIN","AUDITOR"]}/>}>
        <Route path="/dashboard" element={<Dashboard/>}/>
      </Route>
      <Route path="/shuttle" element={<Shuttle/>}/>
      <Route element={<ProtectedRoute roles={["ADMIN"]}/>}>
        <Route path="/users" element={<Users/>}/>
      </Route>
    </Route></Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></BrowserRouter>;
}
