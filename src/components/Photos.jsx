import React from "react";
import { Fragment } from "react";

function Photos() {
  return (
    <Fragment>
      <section className="section4 container">
        <img
          src="public/images/section4-img1.png"
          alt="photo"
          width={200.5}
          height={345}
        />
        <img
          src="public/images/section4-img2.png"
          alt="photo"
          width={350}
          height={345}
        />
        <img
          src="public/images/section4-img3.png"
          alt="photo"
          width={400}
          height={345}
        />
        <img
          src="public/images/section4-img4.png"
          alt="photo"
          width={200.5}
          height={345}
        />
      </section>
    </Fragment>
  );
}

export default Photos;
