import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from "../../assets/style/Paltan.module.css";
import img from "../../assets/images/paltanWorld.png";

import { Link } from "react-router-dom";

const Paltan = () => {
  return (
    <div className={classes.main}>
      <div>
        <img src={img} alt="" className={classes.img} />
      </div>
      <div className={classes.wrapper}>
        <Row className="g-0">
          <Col xs={12} lg={6}>
            <div>
              <Link to="/puneritv" className={classes.link}>
                <div className={classes.text}>
                  <h1 className={classes.h1}>Puneri tv</h1>
                </div>
              </Link>
            </div>
          </Col>
          <Col xs={12} lg={6}>
            <div>
              <Link to="/gallerytv" className={classes.link}>
                <div className={classes.text1}>
                  <h1 className={classes.h1}>gallery</h1>
                </div>
              </Link>
            </div>
          </Col>
        </Row>
        <Row className="g-0">
          <Col xs={12} lg={6}>
            <div>
              <Link to="#" className={classes.link}>
                <div className={classes.text2}>
                  <h1 className={classes.h1}>Wallpapers</h1>
                </div>
              </Link>
            </div>
          </Col>
          <Col xs={12} lg={6}>
            <div>
              <Link to="#" className={classes.link}>
                <div className={classes.text3}>
                  <h1 className={classes.h1}>Blogs</h1>
                </div>
              </Link>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Paltan;
