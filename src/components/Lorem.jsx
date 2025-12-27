import React from "react";
import { Fragment } from "react";

function Lorem() {
  return (
    <Fragment>
      <section className="section3 container">
        <div className="lorem1">
          <h3>Who we are</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing <br /> elit, sed
            do eiusmod tempor incididunt ut labore et <br /> dolore magna
            aliqua.
          </p>
          <p>
            Ut enim ad minim veniam, quis nostrud exercitation <br /> ullamco
            laboris nisi ut aliquip ex ea commodo <br /> consequat.
          </p>
          <button>Read More</button>
        </div>
        <div className="lorem2">
          <img src="public/images/66.png" alt="66" width={48} height={48} />
          <p>
            Lorem ipsum dolor sit amet, <br /> consectetur adipiscing elit, sed
            do <br />
            eiusmod tempor incididunt ut labore et <br />
            dolore magna aliqua.
          </p>
          <img src="public/images/imzo.png" alt="imzo" width={84} height={38} />
        </div>
      </section>
    </Fragment>
  );
}

export default Lorem;
