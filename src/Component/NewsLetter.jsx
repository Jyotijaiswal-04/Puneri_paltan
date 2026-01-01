import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from "../assets/style/NewsLetter.module.css";
import img1 from "../assets/images/force_motors.png";
import img2 from "../assets/images/stihl-logo.png";
import img3 from "../assets/images/navitas_sponsor.webp";

const NewsLetter = () => {
  return (
    <>
      <div className={classes.NewsLetter}>
        <div className={classes.text}>
          <h1>subscribe to our news letter</h1>
        </div>
        <div className={classes.btn1}>
          <input
            type="text"
            placeholder="Enter your Email-id"
            className={`p-2 w-[300px] bg-white ${classes.inputField}`}
          />
          <button className={`${classes.btn} p-2`}>Go</button>
        </div>
      </div>
      {/* partner section */}
      <div className={classes.partner}>
        <h2>partner</h2>
        <div className={`${classes.force} text-center `}>
          <img src={img1} alt="img" />
          <h6>Principal Partner</h6>
        </div>
        <div className={classes.logo}>
          <div>
            <img src={img2} alt="img2" />
            <h6>Co - Partner</h6>
          </div>
          <div>
            <img src={img3} alt="img2" />
            <h6>Co - Partner</h6>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsLetter;
