import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from ".././assets/style/Ticket.module.css";
import Button2 from "./Global/Button2";
import tickets1 from "../assets/images/tickets1.png";
import tickets2 from "../assets/images/tickets2.png";

const Ticket = () => {
  return (
    <div className={classes.Ticket}>
      <Container className={classes.cont}>
        <div className={classes.div1}>
          <img src={tickets1} alt="" className="h-100 w-100 pt-5" />
          <div className={classes.btn}>
            <Button2 />
          </div>
        </div>
        <div className={classes.div2}>
          <img src={tickets2} alt="" className="h-100 w-100 pt-5 ps-5" />
        </div>
      </Container>
    </div>
  );
};

export default Ticket;
