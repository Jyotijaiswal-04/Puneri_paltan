import classes from "./Stat.module.css";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";
import { singlePlayer } from "../Redux/utils/player.action";
import { Row, Col } from "react-bootstrap";

const Stat = () => {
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

  console.log(main);

  if (!main) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Loading player data...
      </p>
    );
  }

  return (
    <>
      <h1 style={{ textAlign: "center", color: "#FF7700" }}>STATISTICS</h1>
      <div
        style={{
          display: "flex",
          padding: "50px 0",
          backgroundColor: "rgba(0,0,0,0.1)",
        }}
      >
        <div className={classes.playerHead}>
          <h3 style={{ color: "white" }}>OVERALL</h3>
        </div>

        <div className={classes.result}>
          <div className={classes.ress}>
            <div className={classes.res}>
              <p>{main?.Matches_played}</p>
            </div>
            <p className={classes.resp}>MATCHES PLAYED</p>
          </div>
          <div className={classes.ress}>
            <div className={classes.res}>
              <p>{main?.total_ponints_earned}</p>
            </div>
            <p className={classes.resp}>TOTAL POINTS EARNED</p>
          </div>
          <div className={classes.ress}>
            <div className={classes.res}>
              <p>{main?.most_points_in_a_match}</p>
            </div>
            <p className={classes.resp}>MOST POINTS IN A MATCH</p>
          </div>
          <div className={classes.ress}>
            <div className={classes.res}>
              <p>{main?.not_out_percentage}</p>
            </div>
            <p className={classes.resp}>NOT OUT PERCENTAGE</p>
          </div>
        </div>
      </div>

      <div className="d-flex py-10">
        <div className={classes.playerHead}>
          <h3 style={{ color: "white" }}>OVERALL</h3>
        </div>
        <Row>
          <Col>
            <div>
              <div className={classes.result} style={{ width: "400px" }}>
                <div className={classes.ress}>
                  <div
                    className={classes.res}
                    style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
                  >
                    <p>{main?.no_of_super_raids}</p>
                  </div>
                  <p className={classes.resp}>NO OF SUPER RAIDS</p>
                </div>
                <div className={classes.ress}>
                  <div
                    className={classes.res}
                    style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
                  >
                    <p>{main?.super_10s}</p>
                  </div>
                  <p className={classes.resp}>SUPER 10S</p>
                </div>
                <div className={classes.ress}>
                  <div
                    className={classes.res}
                    style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
                  >
                    <p>{main?.avg_raid_points}</p>
                  </div>
                  <p className={classes.resp}>AVG. RAID POINTS</p>
                </div>
              </div>
            </div>
          </Col>
          <Col>
            <div
              className={classes.permain}
              style={{ borderLeft: "1px solid rgba(0,0,0,0.3)" }}
            >
              <div className={classes.percentage}>
                <div className={classes.percent}>
                  <h3>TOTAL RAID</h3>
                  <p>207</p>
                </div>
              </div>
              <div>
                <h2>{main?.not_out_percentage}%</h2>
                <p>RAID STRIKE RATE</p>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      <div
        className="d-flex py-10"
        style={{ backgroundColor: "rgba(0,0,0,0.1)" }}
      >
        <div className={classes.playerHead}>
          <h3 style={{ color: "white" }}>TACKLES</h3>
        </div>
        <Row>
          <Col>
            <div>
              <div className={classes.result}>
                <div className={classes.ress}>
                  <div className={classes.res}>
                    <p>{main?.no_of_super_tackles}</p>
                  </div>
                  <p className={classes.resp}>NO OF SUPER TACKLES</p>
                </div>
                <div className={classes.ress}>
                  <div className={classes.res}>
                    <p>{main?.total_tacle_points}</p>
                  </div>
                  <p className={classes.resp}>TOTAL TACKLE POINTS</p>
                </div>
              </div>
            </div>
          </Col>
          <Col>
            <div
              className={classes.permain}
              style={{ borderLeft: "1px solid rgba(0,0,0,0.3)" }}
            >
              <div className={classes.percentage}>
                <div className={classes.percent}>
                  <h3>TOTAL TACKLE</h3>
                  <p>207</p>
                </div>
              </div>
              <div>
                <h2>{main?.total_ponints_earned}%</h2>
                <p>TACKLE STRIKE RATE</p>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Stat;
