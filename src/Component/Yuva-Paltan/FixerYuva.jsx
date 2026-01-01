// src/components/FixturesCarousel.jsx
import React from "react";
import Slider from "react-slick";
import classes from "../../assets/style/FixerYuva.module.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Fixtures data

const FixturesCarousel = () => {
  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "40px",
    slidesToShow: 3,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,

    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: "0px",
        },
      },
    ],
  };

  return (
    <div className={classes.main}>
      <h1>Fixtures</h1>
      <div className={classes.sub}>
        <div className={`slider-container  sliderMain  g-2`}>
          <Slider {...settings}>
            <div className={classes.cardWrapper}>
              <div className={classes.card}>
                <div className={classes.scoreSection}>
                  <div className={classes.team}>
                    <div className={classes.score}>55</div>
                    <div className={classes.name}>
                      Yuva
                      <br />
                      Paltan
                    </div>
                  </div>
                  <div className={classes.vs}>VS</div>
                  <div className={classes.team}>
                    <div className={classes.score}>23</div>
                    <div className={classes.name}>
                      Sanjay
                      <br />
                      Ghodawat
                    </div>
                  </div>
                </div>
                <div className={classes.date}>17th Apr 2022</div>
                <div className={classes.event}>Jijau Chashak 2022</div>
              </div>
            </div>

            <div className={classes.cardWrapper}>
              <div className={classes.card}>
                <div className={classes.scoreSection}>
                  <div className={classes.team}>
                    <div className={classes.score}>46</div>
                    <div className={classes.name}>
                      Yuva
                      <br />
                      Paltan
                    </div>
                  </div>
                  <div className={classes.vs}>VS</div>
                  <div className={classes.team}>
                    <div className={classes.score}>22</div>
                    <div className={classes.name}>
                      Union Bank
                      <br />
                      of india
                    </div>
                  </div>
                </div>
                <div className={classes.date}>16th Apr 2022</div>
                <div className={classes.event}>Jijau Chashak 2022</div>
              </div>
            </div>
            <div className={classes.cardWrapper}>
              <div className={classes.card}>
                <div className={classes.scoreSection}>
                  <div className={classes.team}>
                    <div className={classes.score}>65</div>
                    <div className={classes.name}>
                      Yuva
                      <br />
                      Paltan
                    </div>
                  </div>
                  <div className={classes.vs}>VS</div>
                  <div className={classes.team}>
                    <div className={classes.score}>25</div>
                    <div className={classes.name}>
                      Central
                      <br />
                      Bank
                    </div>
                  </div>
                </div>
                <div className={classes.date}>14th Apr 2022</div>
                <div className={classes.event}>Jijau Chashak 2022</div>
              </div>
            </div>
            <div className={classes.cardWrapper}>
              <div className={classes.card}>
                <div className={classes.scoreSection}>
                  <div className={classes.team}>
                    <div className={classes.score}>43</div>
                    <div className={classes.name}>
                      Yuva
                      <br />
                      Paltan
                    </div>
                  </div>
                  <div className={classes.vs}>VS</div>
                  <div className={classes.team}>
                    <div className={classes.score}>26</div>
                    <div className={classes.name}>c.g.s.t</div>
                  </div>
                </div>
                <div className={classes.date}>17th Apr 2022</div>
                <div className={classes.event}>Jijau Chashak 2022</div>
              </div>
            </div>
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default FixturesCarousel;
