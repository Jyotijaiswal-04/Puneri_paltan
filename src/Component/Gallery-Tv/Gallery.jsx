import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from "../../assets/style/Gallery.module.css";
import title from "../../assets/images/banner-title.png";
import deskImg from "../../assets/images/gallery-desk-banner-s12.png";

const Gallery = () => {
  return (
    <div>
      <div className={classes.banner}>
        <Container>
          <Row>
            <Col>
              <div className={classes.title}>
                <img src={title} alt="" />
                <h1>Gallery</h1>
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
    </div>
  );
};

export default Gallery;
