import React from "react";
import RightCardContext from "./RightCardContext";

const Card = ({user,id}) => {
  return (
    <div className=" relative shrink-0 overflow-hidden h-full w-80 rounded-4xl">
        {console.log(user.img)}
      <img
        className="h-full w-full object-cover"
        src={user.img}
        alt="image"
      ></img>

      <div className="absolute inset-0 bg-black/30"></div>

     <RightCardContext user={user} key={id} id={id}></RightCardContext>
    </div>
  );
};

export default Card;
