import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from "../../assets/style/Player.module.css";
import title from "../../assets/images/banner-title.png";
import deskImg from "../../assets/images/Players_page_banner.png";
import Sec1 from "./Sec1";
import Sec2 from "./Sec2";
import Sec3 from "./Sec3";
import SinglePlayer from "./singlePlayer";

const Player = () => {
  return (
    <div>
      <div className={classes.banner}>
        <Container>
          <Row>
            <Col>
              <div className={classes.title}>
                <img src={title} alt="" />
                <h1>Players</h1>
              </div>
            </Col>
            <Col>
              <div className={classes.deskImg}>
                <img src={deskImg} alt="" />
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Sec1 />

      <Sec2 />

      <Sec3 />
      <SinglePlayer />
    </div>
  );
};

export default Player;
