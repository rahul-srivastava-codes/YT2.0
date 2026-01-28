import { url, API_KEY } from "../utils/Url";
import axios from "axios";
import RightSide from "./RightSide";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function Detail() {
  const [videoData, setVideoData] = useState(null);
  const id = useParams();

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(
        `${url}videos?part=snippet&id=${id}&key=${API_KEY}`,
      );

      setVideoData(res.data.items);
      console.log(res);
    }
    fetchData();
  }, [id]);

  return (
    <div className="w-screen h-screen flex items-center gap-4 bg-amber-300">
      <div className="w-[80%] ">Hi </div>
      <div className="bg-red-400">
        <RightSide></RightSide>
      </div>
    </div>
  );
}

export default Detail;
