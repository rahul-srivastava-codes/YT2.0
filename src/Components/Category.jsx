import { useState } from "react";
import Card from "./Card";

function Category() {
  const [category, setcategory] = useState([
    "Music",
    "Gaming",
    "News",
    "Movies",
    "Live",
    "Sports",
    "Learning",
    "Fashion",
  ]);
  return (
    <div>
      {category.map((item) => (
        <Card key={item} category={item} />
      ))}
    </div>
  );
}

export default Category;
