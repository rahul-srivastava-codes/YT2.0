import React from "react";

function Like({ count }) {
  return (
    <div>
      <button onClick={() => count + 1}>{count}</button>
    </div>
  );
}

export default Like;
