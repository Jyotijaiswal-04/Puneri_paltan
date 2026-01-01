import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route } from "react-router-dom";
import Header from "./Component/Global/Header";

import PageNotFound from "./Component/Global/PageNotFound";
import Home from "./Component/Home";

import Footer from "./Component/Global/Footer";
import Paltan from "./Component/Paltan_World/Paltan";
import PuneriTv from "./Component/Puneri-TV/PuneriTv";
import Gallery from "./Component/Gallery-Tv/Gallery";
import Player from "./Component/Player/Player";
import YuvaPaltan from "./Component/Yuva-Paltan/YuvaPaltan";
import SinglePlayer from "./Component/Player/singlePlayer";

function App() {
  return (
    <>
      <Header />
      {/* <Description /> */}
      <Routes>
        <Route index element={<Home />}></Route>
        <Route path="/pltanworld" element={<Paltan />}></Route>
        <Route path="/puneritv" element={<PuneriTv />}></Route>
        <Route path="/gallerytv" element={<Gallery />}></Route>
        <Route path="/player" element={<Player />}></Route>
        <Route path="/yuvaplatan" element={<YuvaPaltan />}></Route>

        <Route path="*" element={<PageNotFound />}></Route>
        <Route path="/single/:id" element={<SinglePlayer />}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
