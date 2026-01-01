import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from "../../assets/style/Footer.module.css";
import { FaFacebookF } from "react-icons/fa6";
import { BsTwitter } from "react-icons/bs";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import img from "../../assets/images/dl_logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className={classes.footer}>
      <Container>
        <Row className="ms-5 ">
          <Col lg={4}>
            <div className="text-center mt-3">
              <h6>Copyright © 2025 Puneri Paltan</h6>
            </div>
          </Col>
          <Col lg={4}>
            <div className={`${classes.wrap} flex`}>
              <div className={classes.icon}>
                <Link
                  to="https://www.facebook.com/puneripaltan/"
                  className="text-black"
                >
                  {" "}
                  <FaFacebookF />
                </Link>
              </div>
              <div className={classes.icon}>
                <Link
                  to="https://x.com/PuneriPaltan?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor"
                  className="text-black"
                >
                  <BsTwitter />
                </Link>
              </div>
              <div className={classes.icon}>
                <Link
                  to="https://www.instagram.com/puneripaltanofficial/?utm_source=ig_profile_share&igshid=m2wsuxrbs1f8"
                  className="text-black"
                >
                  <FaInstagram />
                </Link>
              </div>
              <div className={classes.icon}>
                <Link
                  to="https://www.youtube.com/c/PuneriPaltan"
                  className="text-black"
                >
                  {" "}
                  <FaYoutube />
                </Link>
              </div>
            </div>
          </Col>
          <Col lg={4}>
            <img src={img} alt="" className={`${classes.logoImg}  mt-3`} />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Footer;
