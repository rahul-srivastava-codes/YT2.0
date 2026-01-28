import { IoIosNotificationsOutline } from "react-icons/io";

function Notification() {
  return (
    <div className={`p-0.5  hover:bg-zinc-300 rounded-lg`}>
      <button className="hover:cursor-pointer">
        <IoIosNotificationsOutline />
      </button>
    </div>
  );
}

export default Notification;
