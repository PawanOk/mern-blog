import { BrowserRouter, Routes, Route } from "react-router-dom"
import About from "./pages/About"
import Signin from "./pages/Signin"
import Dashboard from "./pages/Dashboard"
import Signup from "./pages/Signup"
import Home from "./pages/Home"

export default function Main() {
  return (
    <BrowserRouter>
     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/sign-in" element={<Signin/>}/>
      <Route path="/sign-up" element={<Signup/>}/>
      <Route path="/dashboard" element = {<Dashboard/>}/>
     </Routes>
    
    </BrowserRouter>
  )
}

