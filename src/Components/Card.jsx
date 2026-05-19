import { API_KEY, url } from "../utils/Url";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import useDataStore from "../Store/Data";

function Card({ category }) {
  const [videoData, setVideoData] = useState([]);
  const { data, setdata } = useDataStore();

  useEffect(() => {
    const CACHE_KEY = `yt_cache_${category}`;
    const CACHE_TTL = 1000 * 60 * 60 * 6; // 6 hours

    async function fetchData() {
      const cached = localStorage.getItem(CACHE_KEY);

      if (cached) {
        const parsed = JSON.parse(cached);
        const isValid = Date.now() - parsed.timestamp < CACHE_TTL;

        if (isValid) {
          setVideoData(parsed.items);
          setdata(parsed.items);
          return;
        }
      }

      const res = await axios.get(`${url}search`, {
        params: {
          part: "snippet",
          q: category,
          type: "video",
          maxResults: 6,
          regionCode: "IN",
          key: API_KEY,
        },
      });

      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          items: res.data.items,
          timestamp: Date.now(),
        }),
      );

      setVideoData(res.data.items);
      setdata(res.data.items);
    }

    fetchData();
  }, [category]);
  useEffect(() => {
    console.log("GLOBAL DATA:", data);
  }, [data]);

  return (
    <div className="w-screen my-5">
      {/* Category title */}
      {/* <h2 className="text-xl font-bold mb-4 px-2">{category}</h2> */}

      {/* Video cards */}
      <div className="flex flex-wrap items-center justify-start gap-5  px-2">
        {videoData.map((item) => (
          <Link
            to={`/detail/${item.id.videoId}`}
            key={item.id.videoId}
            className="w-[32%]  flex flex-col items-center p-2 hover:bg-zinc-300  cursor-pointer hover:rounded-lg"
          >
            {/* Thumbnail */}
            <img
              src={item.snippet.thumbnails.medium.url}
              alt={item.snippet.title}
              className="hover:bg-zinc-400 rounded-lg w-[90%]   object-cover"
            />

            {/* Video info */}
            <div className="mt-1 h-[15%] px-4 overflow-hidden ">
              <h3 className="font-semibold text-sm  line-clamp-2">
                {item.snippet.title}
              </h3>
              <p className="text-xs text-gray-600">
                {item.snippet.channelTitle}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Card;
