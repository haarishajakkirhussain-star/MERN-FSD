import { Navigate, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import { ProtectedRoute, PublicOnlyRoute, RoleRoute } from "./components/Guards";
import { LoginPage, RegisterPage } from "./pages/AuthPages";
import DashboardPage from "./pages/DashboardPage";
import RequestsPage from "./pages/RequestsPage";
import RequestNewPage from "./pages/RequestNewPage";
import RequestDetailPage from "./pages/RequestDetailPage";
import { NotAllowedPage, NotFoundPage } from "./pages/InfoPages";
import { useAuth } from "./context/AuthContext";

function HomeRedirect(){const {user,loading}=useAuth();if(loading)return <p>Loading…</p>;return <Navigate to={user?"/dashboard":"/login"} replace/>;}
export default function App(){
 return <Routes><Route element={<Layout/>}>
   <Route path="/" element={<HomeRedirect/>}/>
   <Route element={<PublicOnlyRoute/>}><Route path="/login" element={<LoginPage/>}/><Route path="/register" element={<RegisterPage/>}/></Route>
   <Route element={<ProtectedRoute/>}>
     <Route path="/dashboard" element={<DashboardPage/>}/>
     <Route path="/requests" element={<RequestsPage/>}/>
     <Route path="/requests/:id" element={<RequestDetailPage/>}/>
     <Route element={<RoleRoute role="USER"/>}><Route path="/requests/new" element={<RequestNewPage/>}/></Route>
     <Route path="/not-allowed" element={<NotAllowedPage/>}/>
   </Route>
   <Route path="*" element={<NotFoundPage/>}/>
 </Route></Routes>;
}
