import useDataStore from "../Store/Data";

function RightSide() {
  const data = useDataStore((state) => state.data);
  console.log(data);
  return (
    <div className="border rounded-lg flex-col gap-2 p-1 ">
      <div className="flex items-center justify-between overflow-scroll">
        <button className="px-2 py-1 bg-zinc-400 rounded-lg hover:bg-zinc-300">
          All
        </button>
        <button className="px-2 py-1 bg-zinc-400 rounded-lg hover:bg-zinc-300">
          Recommended
        </button>
        <button className="px-2 py-1 bg-zinc-400 rounded-lg hover:bg-zinc-300">
          Features
        </button>
      </div>
      <div>
        <button className="flex gap-1 ">
          <div>
            <img src="" alt="img" className="w-[5vw]" />
          </div>
          <div>
            <div>Title</div>
            <div>Channel</div>
            <div>Views</div>
          </div>
        </button>
      </div>
    </div>
  );
}

export default RightSide;
