import React from "react";
import { url, API_KEY } from "../utils/Url";
import axios from "axios";
import RightSide from "./RightSide";
import { useState, useEffect } from "react";

function Detail({ id }) {
  const [videoData, setVideoData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(
        `${url}videos?part=snippet&maxResults=5&id=${id}&key=${API_KEY}`,
      );
      console.log(res.data.items);
      setVideoData(res.data.items);
    }
    fetchData();
  }, [id]);

  return (
    <div className="w-screen h-screen flex items-center gap-4 bg-amber-300">
      <div className="w-[80%] "> HI</div>
      <div className="bg-red-400">
        <RightSide></RightSide>
      </div>
    </div>
  );
}

export default Detail;
