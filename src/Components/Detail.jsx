import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AiOutlineLike } from "react-icons/ai";
import Navbar from "./Navbar";
import RightSide from "./RightSide";
import { url, API_KEY } from "../utils/Url";
import useDataStore from "../Store/Data";

function Detail() {
  const { id } = useParams();
  const { data } = useDataStore();

  const [videoData, setVideoData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [comments, setComments] = useState([]);
  const [like, setLike] = useState(0);

  useEffect(() => {
    async function fetchVideo() {
      const res = await axios.get(
        `${url}videos?part=snippet,statistics&id=${id}&key=${API_KEY}`,
      );

      const video = res.data.items[0];
      setVideoData(video);
      setLike(parseInt(video.statistics.likeCount));

      fetchChannel(video.snippet.channelId);
      fetchComments();
    }

    async function fetchChannel(channelId) {
      const res = await axios.get(
        `${url}channels?part=snippet,statistics&id=${channelId}&key=${API_KEY}`,
      );
      setChannelData(res.data.items[0]);
    }

    async function fetchComments() {
      const res = await axios.get(
        `${url}commentThreads?part=snippet&videoId=${id}&maxResults=20&key=${API_KEY}`,
      );
      setComments(res.data.items);
    }

    fetchVideo();
  }, [id]);
  console.log(data);

  return (
    <>
      <Navbar />
      <div className="w-screen min-h-screen flex gap-4 p-4">
        {/* LEFT */}
        <div className="w-[70%]">
          {/* Video */}
          <div className="relative pt-[56.25%]">
            <iframe
              className="absolute top-0 left-0 w-full h-full rounded-xl"
              src={`https://www.youtube.com/embed/${id}`}
              allowFullScreen
            />
          </div>

          {/* Title */}
          {videoData && (
            <h1 className="text-xl font-bold mt-3">
              {videoData.snippet.title}
            </h1>
          )}

          {/* Channel + Like */}
          {channelData && (
            <div className="flex justify-between items-center mt-4">
              <div className="flex items-center gap-4">
                <img
                  src={channelData.snippet.thumbnails.default.url}
                  className="rounded-full w-12 h-12"
                />
                <div>
                  <p className="font-semibold">{channelData.snippet.title}</p>
                  <p className="text-sm text-gray-400">
                    {channelData.statistics.subscriberCount} subscribers
                  </p>
                </div>
                <button className="bg-black text-white px-4 py-2 rounded-full">
                  Subscribe
                </button>
              </div>

              <button
                onClick={() => setLike((prev) => prev + 1)}
                className="flex items-center gap-2 bg-gray-200 px-4 py-2 rounded-full"
              >
                <AiOutlineLike />
                {like}
              </button>
            </div>
          )}

          {/* Description */}
          {videoData && (
            <div className="bg-gray-100 p-4 rounded-xl mt-4">
              <p className="text-sm whitespace-pre-line">
                {videoData.snippet.description}
              </p>
            </div>
          )}

          {/* Comments */}
          <div className="mt-6">
            <h2 className="font-semibold mb-4">{comments.length} Comments</h2>

            {comments.map((c) => (
              <div key={c.id} className="flex gap-3 mb-4">
                <img
                  src={c.snippet.topLevelComment.snippet.authorProfileImageUrl}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-semibold text-sm">
                    {c.snippet.topLevelComment.snippet.authorDisplayName}
                  </p>
                  <p className="text-sm">
                    {c.snippet.topLevelComment.snippet.textDisplay}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-[30%]">
          <RightSide />
        </div>
      </div>
    </>
  );
}

export default Detail;
