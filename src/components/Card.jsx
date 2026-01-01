import React from "react";

const Card = (props) => {
  return (
    <div className="box">
      <p>name:{props.name} </p>
      <p>description:{props.description}</p>
      <img src={props.image} alt="" />
    </div>
  );
};

export default Card;
