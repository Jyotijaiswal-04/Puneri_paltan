import React from "react";
import Container from "react-bootstrap/Container";
import classes from "../assets/style/Home.module.css";
import img from "../assets/images/home-banner.webp";
import Description from "./Description";
// import HomeTicket from "./HomeTicket";

import Fixer1 from "./Fixer1";
import News from "./News";
import NewsLetter from "./NewsLetter";
import Ticket from "./Ticket";
const Home = () => {
  return (
    <>
      <div className={classes.main}>
        <img
          src={img}
          alt="img"
          className={`overflow-hidden fluid ${classes.imgg}`}
        />
      </div>
      <Description />
      <Ticket />
      {/* <HomeTicket /> */}
      <Fixer1 />
      <News />
      <NewsLetter />
    </>
  );
};

export default Home;
