import { Link } from "react-router-dom";
import useDataStore from "../Store/Data";

function RightSide() {
  const data = useDataStore((state) => state.data);

  return (
    <div className=" h-[90vh] overflow-y-scroll p-2">
      {/* filter buttons */}
      <div className="flex gap-2 mb-3">
        <button className="px-2 py-1 bg-zinc-400 rounded-lg">All</button>
        <button className="px-2 py-1 bg-zinc-400 rounded-lg">
          Recommended
        </button>
        <button className="px-2 py-1 bg-zinc-400 rounded-lg">Features</button>
      </div>

      {/* recommended videos list */}
      <div className="flex flex-col gap-3">
        {data.map((item) => (
          <Link
            to={`/detail/${item.id.videoId}`}
            key={item.id.videoId}
            className="flex gap-2 hover:bg-zinc-200 p-2 rounded-lg"
          >
            {/* thumbnail */}
            <img
              src={item.snippet.thumbnails.medium.url}
              alt={item.snippet.title}
              className="w-[160px] h-[90px] object-cover rounded"
            />

            {/* video info */}
            <div className="flex flex-col">
              <h4 className="text-sm font-semibold line-clamp-2">
                {item.snippet.title}
              </h4>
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

export default RightSide;
