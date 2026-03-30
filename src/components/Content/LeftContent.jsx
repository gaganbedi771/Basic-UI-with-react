import React from "react";
import HeroText from "../Content/HeroText";
import Arrow from "./Arrow";

const LeftContent = () => {
  return (
    <div className="h-full w-1/3 mx-5 p-5 flex flex-col justify-between">
      <HeroText></HeroText>
      <Arrow></Arrow>
    </div>
  );
};

export default LeftContent;
