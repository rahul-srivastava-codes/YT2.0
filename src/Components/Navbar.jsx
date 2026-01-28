import LeftSide from "./LeftSide";
import { FaGithub } from "react-icons/fa";
import Notification from "./Notification";
import Search from "./Search";
import User from "./User";
import Day from "./Day";
import Create from "./Create";
import YTlogo from "./../../public/YT2.0.png";
import { Link } from "react-router-dom";
// import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <div className="w-screen flex items-center justify-between py-8 p-5 h-5 border-b shadow-lg bg-white">
      <div className="flex items-center justify-start gap-2">
        <div>
          <LeftSide></LeftSide>
        </div>
        <Link to={"/"} className="flex items-center ">
          <img
            className="h-8 w-auto object-contain"
            src={YTlogo}
            alt="Loading.."
          />
        </Link>
      </div>
      <div className="flex items-center justify-evenly gap-1">
        <Search></Search>
      </div>
      <div className="flex items-center justify-between gap-5">
        <div className="flex items-center justify-between gap-5">
          <div>
            <Create />
          </div>
          <div>
            <FaGithub></FaGithub>
          </div>
          <div>
            <Day></Day>
          </div>
        </div>
        <div>
          <Notification></Notification>
        </div>
        <div>
          <User></User>
        </div>
      </div>
    </div>
  );
}
