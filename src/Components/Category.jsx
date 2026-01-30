import Card from "./Card";
import InfiniteScroll from "react-infinite-scroll-component";

function Category() {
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
    <div className="space-y-8 -z-10 w-screen h-[90vh] overflow-scroll">
      {category.map((item) => (
        <Card key={item} category={item} />
      ))}
    </div>
  );
}

export default Category;
