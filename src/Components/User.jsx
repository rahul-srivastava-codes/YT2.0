import { useState } from "react";

function User() {
  const [user, setuser] = useState(false);

  return (
    <button className="p-1 rounded-full hover:bg-zinc-400">
      <img src="" alt="User" />
    </button>
  );
}

export default User;
