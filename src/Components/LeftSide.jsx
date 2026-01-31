import { FiAlignJustify } from "react-icons/fi";
import { FaHome } from "react-icons/fa";
import { useState } from "react";
import { SiYoutubeshorts } from "react-icons/si";
import { Link } from "react-router-dom";
import { MdOutlineSubscriptions } from "react-icons/md";
import { CiSettings } from "react-icons/ci";
import { TbMoodKid } from "react-icons/tb";
import { TbPremiumRights } from "react-icons/tb";

function Content() {
  return (
    <div className="absolute -left-4  top-6 rounded-lg shadow-lg p-2 h-[50vh] overflow-scroll bg-white text-xl">
      <Link
        to="/"
        className="flex p-1 items-center font-bold gap-5 hover:bg-zinc-200"
      >
        <div className="text-2xl">
          <FaHome></FaHome>
        </div>
        <div>Home</div>
      </Link>
      <Link
        to={"/shorts"}
        className="flex p-1 items-center font-bold gap-5 hover:bg-zinc-200"
      >
        <div>
          <SiYoutubeshorts></SiYoutubeshorts>
        </div>
        <div>Shorts</div>
      </Link>
      <Link
        to="/subscription"
        className="flex p-1 items-center font-bold gap-5 hover:bg-zinc-200"
      >
        <div>
          <MdOutlineSubscriptions></MdOutlineSubscriptions>
        </div>
        <div>Subscriptions</div>
      </Link>
      <Link
        to="/"
        className="flex p-1 items-center font-bold gap-5 hover:bg-zinc-200"
      >
        <div className="text-2xl">
          <CiSettings></CiSettings>
        </div>
        <div>Setting</div>
      </Link>
      <Link
        to="/"
        className="flex p-1 items-center font-bold gap-5 hover:bg-zinc-200"
      >
        <div className="text-2xl">
          <TbMoodKid></TbMoodKid>
        </div>
        <div>Kids</div>
      </Link>
      <Link
        to="/"
        className="flex p-1 items-center font-bold gap-5 hover:bg-zinc-200"
      >
        <div className="text-2xl">
          <TbPremiumRights />
        </div>
        <div>Premium</div>
      </Link>
    </div>
  );
}
function LeftSide() {
  const [leftside, setleftside] = useState(false);
  return (
    <div className="flex flex-col  scale-125 rounded-lg hover:bg-zinc-200 p-0.5">
      <button onClick={() => setleftside(!leftside)} className="cursor-pointer">
        <FiAlignJustify></FiAlignJustify>
      </button>
      <div className="absolute z-10">
        {!leftside ? <></> : <Content></Content>}
      </div>
    </div>
  );
}

export default LeftSide;
