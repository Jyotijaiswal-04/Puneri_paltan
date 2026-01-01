import React from "react";
import classes from "../assets/style/HomeTicket.module.css";
import { Container, Row, Col } from "react-bootstrap";
import tickets1 from "../assets/images/tickets1.png";
import tickets2 from "../assets/images/tickets2.png";
import Button2 from "./Global/Button2";
import { Link } from "react-router-dom";

const HomeTicket = () => {
  return (
    <div className={classes.bg}>
      <Container className={classes.main}>
        <Row>
          <Col>
            <div className={classes.div1}>
              <div className={classes.imgDiv1}>
                <img src={tickets1} alt="img" className={classes.img1} />
              </div>
            </div>
            <div className={classes.div3}>
              <div className={classes.btn}>
                <Link to="/">
                  {" "}
                  <Button2 />
                </Link>
              </div>
            </div>
            <div className={classes.div2}>
              <img src={tickets2} alt="img2" className={classes.img2} />
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HomeTicket;
