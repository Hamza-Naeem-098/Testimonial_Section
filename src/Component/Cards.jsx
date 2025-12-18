import React from "react";
import Testimonial from "./Testimonial";
import "./Testimonial.css";
import profile1 from "../assets/profile1.png";
import profile2 from "../assets/profile3.png";
import profile3 from "../assets/profile4.png";

const Cards = (props) => {
  return (
    <div className="main">
      <h1>
        Stunning <span>Testimonial</span> Section
      </h1>

      <div className="cards-container">
        <Testimonial image={profile1} name={"James D. Kelly"}  role={"Founder"} rate={"⭐⭐⭐⭐"} text={"Lorem ipsum, dolor sit amet consectetur adipisicing elit.Iste neque, fugit quo veritatis nesciunt animi totam odio ducimus minima, laudantium corporis incidunt"}/>
        <Testimonial image={profile2} name={"Joanna S. Brown"}  role={"CEO "} rate={"⭐⭐⭐⭐"} text={"Lorem ipsum, dolor sit amet consectetur adipisicing elit.Iste neque, fugit quo veritatis nesciunt animi totam odio ducimus minima, laudantium corporis incidunt"}/>
        <Testimonial image={profile3} name={"Jason E. George "}  role={"Manager"} rate={"⭐⭐⭐⭐"} text={"Lorem ipsum, dolor sit amet consectetur adipisicing elit.Iste neque, fugit quo veritatis nesciunt animi totam odio ducimus minima, laudantium corporis incidunt"}/>
      </div>
    </div>
  );
};

export default Cards;
