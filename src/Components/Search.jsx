import { CiSearch } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { FaMicrophone } from "react-icons/fa";
import { useState, useEffect } from "react";
import { url, API_KEY } from "../utils/Url";
import axios from "axios";
import { Link } from "react-router-dom";

/* -------------------- Debounce Hook -------------------- */
function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

/* -------------------- Search Card -------------------- */
function SearchCard({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="absolute z-50 flex flex-col gap-2 h-[30vh] overflow-y-auto bg-white shadow-lg w-[25vw] rounded-lg">
      {data.map((item) => (
        <Link
          to={`/detail/${item.id.videoId}`}
          key={item.id.videoId}
          className="flex items-center gap-2 p-2 hover:bg-zinc-200 border-b"
        >
          <img
            className="w-20 h-12 rounded"
            src={item.snippet.thumbnails.default.url}
            alt="thumbnail"
          />
          <div>
            <h1 className="font-semibold text-sm line-clamp-1">
              {item.snippet.title}
            </h1>
            <h2 className="text-xs text-zinc-600">
              {item.snippet.channelTitle}
            </h2>
          </div>
        </Link>
      ))}
    </div>
  );
}

/* -------------------- Search Component -------------------- */
function Search() {
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [data, setData] = useState([]);

  const debouncedInput = useDebounce(input);

  useEffect(() => {
    if (!debouncedInput) {
      setData([]);
      return;
    }

    const CACHE_KEY = `yt_search_${debouncedInput.toLowerCase()}`;
    const CACHE_TTL = 1000 * 60 * 30; // 30 minutes

    async function fetchSearch() {
      // 1️⃣ Check cache
      const cached = localStorage.getItem(CACHE_KEY);

      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.timestamp < CACHE_TTL) {
          setData(parsed.items);
          return;
        }
      }

      try {
        // 2️⃣ API call
        const res = await axios.get(`${url}search`, {
          params: {
            part: "snippet",
            q: debouncedInput,
            maxResults: 5,
            type: "video",
            key: API_KEY,
          },
        });

        // 3️⃣ Save to cache
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            items: res.data.items,
            timestamp: Date.now(),
          }),
        );

        setData(res.data.items);
      } catch (err) {
        console.error("Search API error:", err);
      }
    }

    fetchSearch();
  }, [debouncedInput]);

  return (
    <div className="relative p-1">
      <form
        onSubmit={(e) => e.preventDefault()}
        className={`flex items-center gap-2 ${
          expanded ? "w-[18vw]" : "w-[14vw]"
        }`}
      >
        <div className="flex items-center w-full">
          <input
            value={input}
            type="text"
            placeholder="Search"
            onFocus={() => setExpanded(true)}
            onChange={(e) => setInput(e.target.value)}
            className="h-10 w-full px-2 border rounded-l-lg outline-none"
          />

          <button type="submit" className="h-10 px-3 bg-zinc-300 rounded-r-lg">
            <CiSearch />
          </button>
        </div>

        <button
          type="button"
          className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-zinc-300"
        >
          <FaMicrophone />
        </button>

        {input && (
          <button
            type="button"
            onClick={() => setInput("")}
            className="absolute left-42 cursor-pointer hover:bg-zinc-400 p-0.5 rounded-lg"
          >
            <IoMdClose />
          </button>
        )}
      </form>

      {input && <SearchCard data={data} />}
    </div>
  );
}

export default Search;
