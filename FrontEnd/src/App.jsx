import { Routes, Route } from "react-router"

import Welcome from "./pages/Welcome"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import MainPage from "./pages/Dashboard"
import CatProfile from "./pages/CatProfile"
import Profile from "./pages/Profile"

function App() {

  return (
    <div>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<MainPage />} />
        <Route path="/cats/:id" element={<CatProfile />} />
        <Route path="/profile" element={<Profile />}/>
      </Routes>
    </div>
  )
}

export default App
