import LeftSide from "./LeftSide";
import { FaGithub } from "react-icons/fa";
import Notification from "./Notification";
import Search from "./Search";
import User from "./User";
import Day from "./Day";
import Create from "./Create";
import YTlogo from "./../../public/YT2.0.png";
import { Link } from "react-router-dom";
import useDayStore from "../Store/Day";
// import { Link } from "react-router-dom";
export default function Navbar() {
  const day = useDayStore((state) => state.day);
  return (
    <div
      className={`w-screen flex items-center justify-between py-8 p-5 h-5 border-b shadow-lg ${day ? "bg-white" : "bg-zinc-500"} z-40`}
    >
      <div className="flex items-center justify-start gap-2 scale-120">
        <div>
          <LeftSide></LeftSide>
        </div>
        <Link to={"/"} className="flex items-center gap-1">
          <img
            className="h-8 w-auto object-contain"
            src={YTlogo}
            alt="Loading.."
          />
          <div className="font-mono font-bold">YOUTUBE</div>
        </Link>
      </div>
      <div className="flex items-center justify-evenly gap-1 scale-120">
        <Search></Search>
      </div>
      <div className="flex items-center justify-between gap-5">
        <div className="flex items-center justify-between gap-5">
          <div className="scale-120">
            <Create />
          </div>
          <Link
            to="https://github.com/rahul-srivastava-codes/YT2.0"
            className="cursor-pointer p-1 scale-120 rounded-lg hover:bg-zinc-400"
            target="_blank"
          >
            <FaGithub></FaGithub>
          </Link>
          <div className="scale-120">
            <Day></Day>
          </div>
        </div>
        <div className="scale-120">
          <Notification></Notification>
        </div>
        <div className="scale-120">
          <User></User>
        </div>
      </div>
    </div>
  );
}
