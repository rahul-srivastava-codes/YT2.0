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
    <div className="spcae-y-8">
      {category.map((item) => (
        <Card key={item} category={item} />
      ))}
    </div>
  );
}

export default Category;
