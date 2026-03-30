import React from "react";
import Card from "./Card";

const RightContent = ({ users }) => {
  return (
    <div id="right"  className=" p-3 gap-4 h-full w-2/3 mx-5 flex flex-nowrap justify-around overflow-x-auto rounded-4xl">
      {users.map((user, id) => {
        return <Card key={id} user={user} id={id} ></Card>
      })}
    </div>
  );
};

export default RightContent;
