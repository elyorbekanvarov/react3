import React from "react";
import { Fragment } from "react";

function Partners() {
  return (
    <Fragment>
      <section className="section5 container">
        <h3>Our Partners</h3>
        <div className="partners">
          <div className="partner">
            <img
              src="public/images/section5-img1.png"
              alt="partner"
              width={150}
              height={78}
            />
          </div>
          <div className="partner">
            <img
              src="public/images/section5-img2.png"
              alt="partner"
              width={210}
              height={81}
            />
          </div>
          <div className="partner">
            <img
              src="public/images/section5-img3.png"
              alt="partner"
              width={203}
              height={111}
            />
          </div>
          <div className="partner">
            <img
              src="public/images/section5-img4.png"
              alt="partner"
              width={221}
              height={142}
            />
          </div>
        </div>
      </section>
    </Fragment>
  );
}

export default Partners;
