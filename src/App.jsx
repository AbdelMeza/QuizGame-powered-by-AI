import { Routes, Route } from "react-router-dom"
import HomePage from "../Pages/HomePage/HomePage"
import LoginInPage from "../Pages/loginPage/Login"
import SignUpPage from "../Pages/SignUpPage/SignUp"
import ProfilePage from "../Pages/UserProfilePage/UserProfilePage"
import RouteProtection from "../Components/RouteProtection"
import AdminDashboard from "../Pages/AdminDashboard/AdminDashboard"
import UserDetails from "../Pages/UserDetails/UserDetails"

function App() {
  return <Routes>
    <Route path="/" element={
      <RouteProtection>
        <HomePage />
      </RouteProtection>
    }></Route>
    <Route path="/:id" element={
      <RouteProtection>
        <HomePage />
      </RouteProtection>
    }></Route>
    <Route path="/log-in" element={<LoginInPage />}></Route>
    <Route path="/sign-up" element={<SignUpPage />}></Route>
    <Route path="/user" element={
      <RouteProtection>
        <ProfilePage />
      </RouteProtection>
    }></Route>
    <Route path="user/:id" element={<UserDetails />}></Route>
    <Route path="/dashboard" element={<AdminDashboard />}></Route>
  </Routes>
}

export default App
