import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPlayer } from "./Redux/utils/player.action";
import { useNavigate } from "react-router-dom";

function PauseOnHover() {
  const [Raider, setRaider] = useState([]);

  const rows = useSelector((state) => state.player.data);
  console.log(rows);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // useEffect(() => {
  //   dispatch(getPlayer());
  // }, []);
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

  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false, // ✅ fixed
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      <div className="slider-container scale-slider w-full  ">
        <Slider {...settings}>
          {rows && rows.length > 0 ? (
            Raider.map((player, index) => (
              <div
                key={index}
                onClick={() => navigate(`/single/${player.id}`)}
                className="player-card w-full flex flex-col items-center  "
              >
                <img src={player.profile_image} alt="" />
                <h3 className="text-white text-lg text-center">
                  {player.name}
                </h3>
                <h3 className="!text-sm text-center !text-amber-600">
                  {player.cat_name}
                </h3>
              </div>
            ))
          ) : (
            <p>Loading...</p>
          )}
        </Slider>
      </div>
    </>
  );
}

export default PauseOnHover;
