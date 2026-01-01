import React from "react";
import classes from "../../assets/style/YuvaPaltan.module.css";
import { Container, Row, Col } from "react-bootstrap";
import title from "../../assets/images/banner-title.png";
import PlayerSlider from "./PlayerSlider";
import FixturesCarousel from "./FixerYuva";

const YuvaPaltan = () => {
  return (
    <div>
      <div className={classes.banner}>
        <div className={classes.title}>
          <img src={title} alt="img" />
          <h1>
            Yuva <br />
            Paltan
          </h1>
        </div>
      </div>
      {/* about section */}
      <div className={classes.about}>
        <h1>About</h1>
        <h2>Yuva paltan</h2>
        <p>
          Yuva Paltan is the Youth Academy of Puneri Paltan. It helps talented
          and budding kabaddi players hone and develop their skill set which
          will help them compete with the best. It is a steppingstone for these
          youngsters to graduate to the Puneri Paltan Team. These youngsters
          undergo rigorous training and based on their performance and
          development stand a chance to be drafted in the Puneri Paltan
          team.Yuva Paltan participates and competes with other national kabaddi
          clubs in local tournaments across India.
        </p>
      </div>

      {/* player section */}
      <div className={classes.player}>
        <Row>
          <Col xs={12} lg={4}>
            <div className={classes.playerText}>
              <h1>The Pillers of </h1>
              <h2>Yuva paltan </h2>
            </div>
          </Col>
          <Col xs={12} lg={8}>
            <div className={classes.playerImg}>
              <PlayerSlider />
            </div>
          </Col>
        </Row>
        <div>
          <FixturesCarousel />
        </div>
      </div>
      {/* gheuntak sec */}
      <div className={classes.gheuntak}></div>
    </div>
  );
};

export default YuvaPaltan;
