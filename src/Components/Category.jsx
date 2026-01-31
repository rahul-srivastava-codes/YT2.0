import Card from "./Card";
import InfiniteScroll from "react-infinite-scroll-component";
import useDayStore from "../Store/Day";

function Category() {
  const day = useDayStore((state) => state.day);
  const category = [
    "Music",
    "Gaming",
    "News",
    "Movies",
    "Live",
    "Sports",
    "Learning",
    "Fashion",
  ];
  return (
    <div
      className={`space-y-8 -z-10 w-screen h-[90vh] overflow-scroll ${day ? "bg-white" : "bg-zinc-500"}`}
    >
      {category.map((item) => (
        <Card key={item} category={item} />
      ))}
    </div>
  );
}

export default Category;
