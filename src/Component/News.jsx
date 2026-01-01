import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import classes from "../assets/style/News.module.css";
import Button1 from "./Global/Button1";
import { Link } from "react-router-dom";

const News = () => {
  return (
    <>
      <div className={classes.news}>
        <div className={classes.newsBanner}>
          <div className={`${classes.text}  text-center `}>
            <h1>PUNERI PALTAN</h1>
            <h2>IN THE NEWS</h2>
          </div>
          <div className={classes.btn}>
            <Link to="/">
              {" "}
              <Button1 />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default News;
