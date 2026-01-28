import { API_KEY, url } from "../utils/Url";
import { useEffect, useState } from "react";
import axios from "axios";
function Card() {
  const [videoData, setVideoData] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(
        `${url}videoCategories?part=snippet&maxResults=5&key=${API_KEY}&regionCode=IN`,
      );
      setVideoData(res.data.items);
      console.log(videoData);
    }
    fetchData();
  }, []);
  return (
    <div className="flex  items-center justify-center flex-wrap gap-5">
      {videoData.map((item) => {
        return (
          <div
            key={item.id}
            className=" p-3 border-0.5 bg-zinc-300 w-[25vw] h-[35vh] hover:rounded-lg shadow-amber-30"
          >
            <h1 className="font-bold">{item.snippet.title}</h1>
          </div>
        );
      })}
    </div>
  );
}

export default Card;
