import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Task13 from "./components/Task13";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Task13 />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;