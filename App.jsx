
import { Route, Routes, BrowserRouter } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./pages/Home";
import Movie from "./pages/Movie";
import { useState } from "react";

const App = (properties) => {
  const [prop, setProp] = useState(0);
  const { loading } = useState(0);

  return loading ? (
    <Loading />
  ) : (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          title="home"
          element={<Home setProp={setProp} />} >
        </Route>
        <Route
          path="/movie"
          title="movie"
          element={<Movie setProp={setProp} />} >
        </Route>
      </Routes>
    </BrowserRouter>

  );
};
export default App;