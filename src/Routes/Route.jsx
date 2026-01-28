import { Routes, Route } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Category from "../Components/Category";
import Detail from "../Components/Detail";

function Router() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div>
            <Navbar></Navbar>
            <Category></Category>
          </div>
        }
      ></Route>
      <Route
        path="/detail"
        element={
          <div>
            <Detail></Detail>
          </div>
        }
      ></Route>
    </Routes>
  );
}

export default Router;
