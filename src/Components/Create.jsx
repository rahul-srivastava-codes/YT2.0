import { useState } from "react";
import { FaPlus } from "react-icons/fa";
import { IoMdCloudUpload } from "react-icons/io";
import { MdOutlinePostAdd } from "react-icons/md";
import { FcEnteringHeavenAlive } from "react-icons/fc";
function Create() {
  const [open, setopen] = useState(false);
  return (
    <div className="p-1">
      <button
        onClick={() => setopen(!open)}
        className="flex items-center justify-between gap-2 hover:cursor-pointer hover:bg-zinc-400 p-1 rounded-lg"
      >
        <div className={`${open ? "rotate-45" : "rotate-0"} transition-all`}>
          <FaPlus></FaPlus>
        </div>
        <div>Create</div>
      </button>
      <div>
        {!open ? (
          <></>
        ) : (
          <div className="absolute shadow-lg bg-zinc-300 rounded-lg w-[9vw] ">
            <button className="flex items-center justify-between gap-3   p-1">
              <div>
                <IoMdCloudUpload></IoMdCloudUpload>
              </div>
              <div>Upload</div>
            </button>
            <button className="flex items-center justify-between gap-3 p-2">
              <div>
                <MdOutlinePostAdd />
              </div>
              <div>Create Post</div>
            </button>
            <button className="flex items-center justify-between gap-3   p-1">
              <div>
                <FcEnteringHeavenAlive></FcEnteringHeavenAlive>
              </div>
              <div>Go Live</div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Create;
