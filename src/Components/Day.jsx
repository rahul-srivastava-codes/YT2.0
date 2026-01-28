import { useDispatch } from "react-redux";
import { setDay } from "./../store/Day/DaySlice";
import { useState } from "react";
import { MdOutlineWbSunny } from "react-icons/md";
import { FaMoon } from "react-icons/fa";

function Day() {
  // const dispatch = useDispatch();
  const [day, setday] = useState(true);
  return (
    <div
      className={`p-1 ${day ? "text-yellow-500 hover:bg-zinc-400" : "text-gray-800 hover:bg-zinc-200"} hover:cursor-pointer rounded-lg`}
    >
      <button onClick={() => setday(!day)} className="hover:cursor-pointer">
        {day ? <MdOutlineWbSunny /> : <FaMoon />}
      </button>
    </div>
  );
}

export default Day;
