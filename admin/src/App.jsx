import {BrowserRouter, Route, Routes} from "react-router-dom"
import Login from "../src/pages/Login"
import Dashboard from "./pages/Dashboard"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/login" element={<Login/>}/>
        <Route path="/admin/dashboard" element={<Dashboard/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App