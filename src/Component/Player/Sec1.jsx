import classes from "../../assets/style/Sec1.module.css";
import { useDispatch } from "react-redux";
import { useState, useEffect } from "react";
// import { getPlayer } from "./Redux/utils/player.action";
import { getPlayer } from "../Redux/utils/player.action";
import { useNavigate } from "react-router-dom";

const Sec1 = () => {
  const [raider, setRaider] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      dispatch(getPlayer(1)),
      dispatch(getPlayer(2)),
      dispatch(getPlayer(3)),
    ])
      .then((responses) => {
        const players = responses.flatMap((r) => r.payload);
        console.log(players);
        setRaider(players);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [dispatch]);

  return (
    <>
      <div className={classes.playerParent}>
        <div className={classes.playerHead}>
          <h3>DEFENDERS</h3>
        </div>
        <div className={classes.playerMain}>
          {raider
            .filter((player) => player.cat_name === "Defenders")
            .map((player, index) => (
              <div
                key={index}
                className={classes.playerBox}
                onClick={() => navigate(`/single/${player.id}`)}
              >
                <img src={player.profile_image} alt={player.name} />
                <div className={classes.playerPara}>
                  <h3>{player.name}</h3>
                  <p>{player.cat_name}</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default Sec1;
