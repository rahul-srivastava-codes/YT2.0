import { Routes, Route } from "react-router-dom";
import Home from "../Components/Home";
import Detail from "../Components/Detail";
import Subscription from "../Components/Subscription";
import YTKids from "../Components/YTKids";
import YTPremium from "../Components/YTPremium";
import Shorts from "../Components/Shorts";
import Uploadvideo from "../Components/Uploadvideo";
import CreatePost from "../Components/CreatePost";
import GoLive from "../Components/GoLive";
function Router() {
  debugger;
  return (
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/detail/:id" element={<Detail></Detail>}></Route>
      <Route
        path="/subscription"
        element={<Subscription></Subscription>}
      ></Route>
      <Route path="/kids" element={<YTKids></YTKids>}></Route>
      <Route path="/premium" element={<YTPremium></YTPremium>}></Route>
      <Route path="/shorts" element={<Shorts></Shorts>}></Route>
      <Route path="/upload" element={<Uploadvideo></Uploadvideo>}></Route>
      <Route path="/create_post" element={<CreatePost></CreatePost>}></Route>
      <Route path="/go_live" element={<GoLive></GoLive>}></Route>
    </Routes>
  );
}

export default Router;
