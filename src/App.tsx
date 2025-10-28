
import { BrowserRouter, Routes, Route } from "react-router"
import { DashBoard } from "./pages/Dashboard"
import Signin from "./pages/Signin"
import Signup from "./pages/Signup"


function App() {

  return <div>
    <BrowserRouter>
      <Routes>
        <Route path="signup" element={<Signup /> } />
        <Route path="signin" element={<Signin /> } />
        <Route path="dashboard" element={<DashBoard /> } />
      </Routes>
    </BrowserRouter>
  </div>

}


export default App
