import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { DashBoard } from "./pages/Dashboard";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import { store } from "./components/ui/store";
import { SharedBrain } from "./pages/SharedBrain";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="signup" element={<Signup />} />
          <Route path="signin" element={<Signin />} />
          <Route path="dashboard" element={<DashBoard />} />
          <Route path="/brain/:shareLink" element={<SharedBrain />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
