import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from "../assets/style/Description.module.css";
import Button1 from "./Global/Button1";
import Button2 from "./Global/Button2";
import Slider from "./Slider";
import { Link } from "react-router-dom";

const Description = () => {
  return (
    <div className={classes.main}>
      <Container>
        <div className={classes.wrap}>
          <div className={classes.line}></div>
          <div className={classes.scrollDiv}>
            <h6>scroll</h6>
          </div>
        </div>
        <div className={classes.outer}>
          <div className={classes.inner}>
            <p>
              Puneri Paltan is currently one of the top performing teams in the
              Pro Kabaddi League. With a mix of unstoppable energy, honed-out
              skills and steely nerves, here's a force that consistently looks
              forward to perform better, challenge its opponents and make a
              difference.
            </p>
          </div>
        </div>
      </Container>
      <div className={classes.playerCont}>
        <Row>
          <Col xs={12} lg={4}>
            <div className={classes.playerText}>
              <h2>PLAYERS</h2>
            </div>
          </Col>
          <Col xs={12} lg={8}>
            <div className={classes.playerImg}>
              <Slider />
              <div className={`${classes.buttonWrap} mt-5`}>
                <Link to="/">
                  <Button1 />
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Description;
