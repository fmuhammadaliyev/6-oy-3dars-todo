import { useState } from "react";

export default function App() {
  useState;

  const handleClick = () => {
    name = "doniyor";
    console.log(name);
  };
  return (
    <div className="app flex text-7xl">
      <h1>my name is {name}</h1>
      <button onClick={handleClick}>change name</button>
    </div>
  );
}
