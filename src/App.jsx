import React from "react";
import { Fragment } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Products from "./components/Products";
import Lorem from "./components/Lorem";
import Photos from "./components/Photos";
import Partners from "./components/Partners";
import LaunchSale from "./components/LaunchSale";
import Footer from "./components/Footer";
function App() {
  return (
    <Fragment>
      <Navbar></Navbar>
      <HeroSection></HeroSection>
      <Products></Products> <br />
      <Lorem></Lorem> <br />
      <Photos></Photos> <br />
      <Partners></Partners> <br />
      <LaunchSale></LaunchSale> <br />
      <Footer></Footer>
    </Fragment>
  );
}
export default App;
