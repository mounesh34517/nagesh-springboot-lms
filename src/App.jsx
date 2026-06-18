import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";
import TopicDetails from "./pages/TopicDetails";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/module/core"
          element={<ModulePage />}
        />

        <Route
          path="/spring-core/:id"
          element={<TopicDetails />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;