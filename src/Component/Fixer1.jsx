import React from "react";
import classes from "../assets/style/Fixer1.module.css";
import { Container, Row, Col } from "react-bootstrap";
import paltanWorld from ".././assets/images/paltanWorld.png";
import Button1 from "./Global/Button1";
import { Link } from "react-router-dom";

const Fixer1 = () => {
  return (
    <div className={classes.fixer}>
      <img src={paltanWorld} alt="" className={classes.imgbg} />
      <Container className={classes.text}>
        <h1>PALTAN</h1>
        <h2>WORLD</h2>
        <Link to="/" className={classes.btn}>
          <Button1 />
        </Link>
      </Container>
    </div>
  );
};

export default Fixer1;
