import React from "react";
import "./Testimonial.css";

const Testimonial = (props) => {
  return (
    <div className="card">
      <img src={props.image} alt="profile" />
      <div className="description">
        <h4>{props.name}</h4>
        <p>{props.role}</p>
        <p>{props.rate}</p>
        <p className="text">{props.text}</p>
      </div>
    </div>
  );
};

export default Testimonial;
