import React from "react";
import { Fragment } from "react";
function HeroSection() {
  return (
    <Fragment>
      <section className="section1">
        <div className="container">
          <div className="section1-title-wrapper">
            <div className="left">
              <img
                src="public/images/left.png"
                alt="left"
                width={35.83}
                height={35.83}
              />
            </div>
            <div className="section1-title">
              <h3>Heading</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit,
                sed do eiusmod tempor incididunt ut labore et <br /> dolore
                magna aliqua. Ut enim ad minim veniam, quis <br /> nostrud
                exercitation ullamco laboris nisi ut aliquip ex <br /> ea
                commodo consequat.
              </p>
              <button>Our Products</button>
            </div>
          </div>
          <div className="nuqtalar">
            <img
              src="public/images/nuqtalar.png"
              alt="nuqtalar"
              width={46}
              height={10}
            />
          </div>
        </div>
      </section>
    </Fragment>
  );
}

export default HeroSection;
