import React from "react";

export const UserCard = (props) => {
  return (
    <div style={{ border: "1px solid black", padding: "15px", width: "200px" }}>
      <h3>Name: {props.name}</h3>
      <p>Age: {props.age}</p>
      <p>Location: {props.location}</p>
    </div>
  );
};