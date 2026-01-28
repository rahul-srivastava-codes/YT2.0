import { CiSearch } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { useState, useEffect } from "react";
import { url, API_KEY } from "../utils/Url";
import axios from "axios";
import { Link } from "react-router-dom";

function SearchCard({ data }) {
  return (
    <div className="absolute flex flex-col items-center justify-start gap-2 h-[30vh] overflow-scroll">
      {data.map((item) => {
        return (
          <button
            key={item.id}
            className="flex items-center gap-2 p-2 hover:bg-zinc-200 w-[25vw] border-b-1"
          >
            <img
              className="w-20 h-12"
              src={item.snippet.thumbnails.default.url}
              alt="thumbnail"
            />
            <div>
              <h1 className="font-semibold text-sm">{item.snippet.title}</h1>
              <h2 className="text-xs text-zinc-600">
                {item.snippet.channelTitle}
              </h2>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function Search() {
  const [width, setwidth] = useState(true);
  const [input, setinput] = useState("");
  const [data, setdata] = useState(null);
  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(
        `${url}search?part=snippet&maxResults=1000&q=${input}&key=${API_KEY}`,
      );
      console.log(res.data.items);
      setdata(res.data.items);
    }
    fetchData();
  }, [input]);

  return (
    <div className="p-1">
      <form
        action=""
        className={`flex items-center justify-start min-w-[12vw] ${width ? "w-[25vw]" : "w-[20vw]"} p-1`}
      >
        <input
          value={input}
          type="text"
          className={`rounded-l-lg px-1`}
          placeholder="Search"
          onClick={() => setwidth(!width)}
          onChange={(e) => setinput(e.target.value)}
        />
        <div className="bg-zinc-400 p-1 rounded-r-lg">
          <CiSearch></CiSearch>
        </div>

        {input.length == 0 ? (
          <></>
        ) : (
          <div className="bg-red-200 px-1" onClick={() => setinput("")}>
            <IoMdClose />
          </div>
        )}
      </form>
      {input.length == 0 ? <></> : <SearchCard data={data}></SearchCard>}
    </div>
  );
}

export default Search;
