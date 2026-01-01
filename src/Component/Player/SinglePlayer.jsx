import classes from "./Single.module.css";
import pic from "../../assets/images/player-banner-bg.jpg";
// import pic3 from '../../assets/Images/players-banner.jpg';
import playerPic from "../../assets/images/fixtures-bg.jpg";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { singlePlayer } from "../Redux/utils/player.action";
import { Container, Row, Col } from "react-bootstrap";
import Stat from "./Stat";

const SinglePlayer = () => {
  const { id } = useParams();
  const [main, setMain] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(singlePlayer(id))
      .then((response) => {
        const [player] = response.payload;
        setMain(player);
      })
      .catch((err) => console.log(err));
  }, [dispatch, id]);

  if (!main) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Loading player data...
      </p>
    );
  }

  return (
    <>
      <div
        className={classes.player}
        style={{ backgroundImage: `url(${pic})` }}
      >
        <div className={classes.box}>
          <h1 style={{ color: "#FF7700" }}>{main?.name}</h1>
        </div>
        <div className={classes.box1}>
          <img src={main?.full_image} alt="Player icon" />
        </div>
      </div>

      <div
        className={classes.single}
        style={{ backgroundImage: `url(${playerPic})` }}
      >
        <Container>
          <Row className="align-items-center">
            <Col md={5} className="text-center">
              <img
                src={main?.full_image}
                alt={main?.name}
                className="img-fluid rounded"
                style={{ maxHeight: "700px", width: "100%" }}
              />
            </Col>

            <Col md={7} style={{ padding: "0px 100px" }}>
              <div className={classes.sinPlay}>
                <div>
                  <button>JERSEY NO.</button>
                  <p>{main?.jersey_no}</p>
                </div>
                <div>
                  <button>POSITION</button>
                  <p>{main?.position}</p>
                </div>
              </div>

              <div className="mt-4">
                <button style={{ margin: "20px 0" }}>VITALS</button>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div style={{ color: "rgba(0,0,0,0.5)" }}>
                    <p>Name: </p>
                    <p>Date of Birth: </p>
                    <p>Nationality: </p>
                  </div>

                  <div style={{ padding: "0 100px", fontWeight: "600" }}>
                    <p>{main?.name}</p>
                    <p>{main?.date_of_birth}</p>
                    <p>{main?.nationality}</p>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>

      <Stat />
    </>
  );
};

export default SinglePlayer;
