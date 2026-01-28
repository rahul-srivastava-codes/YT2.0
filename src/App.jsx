import { BrowserRouter } from "react-router-dom";
import Path from "./Routes/Route";

export default function App() {
  document.title = "Youtube";
  // const [day, setday] = useState(false);

  // const day = useSelector((state) => state.day.value);

  return (
    <div className={`w-screen h-screen  bg-white text-black`}>
      <BrowserRouter>
        <Path></Path>
      </BrowserRouter>
    </div>
  );
}
