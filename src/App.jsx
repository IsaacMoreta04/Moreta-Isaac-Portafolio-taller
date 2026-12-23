import { Routes, Route } from "react-router-dom"
import About from "./components/About/About"
import Contacts from "./components/Contacts/Contacts"
import Header from "./components/Header/Header"
import Proyects from "./components/Proyects/Proyects"
import Login from "./components/pages/Login" 
import Register from "./components/pages/Register"
import Dashboard from "./components/pages/Dashboard"

const Portafolio = () => {
  return (
    <>
      <Header />
      <About />
      <Proyects />
      <Contacts />
    </>
  )
}

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Portafolio />} />
      <Route path="/login" element={<Login />} />
      <Route path="/registro" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App