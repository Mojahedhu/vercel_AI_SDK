import React from "react";

const Loader = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="animate-spin h-4 w-4 rounded-full border-b-2 border-blue-400"></div>
    </div>
  );
};

export default Loader;
