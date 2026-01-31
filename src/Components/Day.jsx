import { MdOutlineWbSunny } from "react-icons/md";
import { FaMoon } from "react-icons/fa";
import useDayStore from "../Store/Day";

function Day() {
  const day = useDayStore((state) => state.day);
  const setday = useDayStore((state) => state.changeDay);

  return (
    <div
      className={`p-1 ${day ? "text-yellow-500 hover:bg-zinc-400" : "text-gray-800 hover:bg-zinc-200"} hover:cursor-pointer rounded-lg`}
    >
      <button onClick={setday} className="hover:cursor-pointer">
        {day ? <MdOutlineWbSunny /> : <FaMoon />}
      </button>
    </div>
  );
}

export default Day;
