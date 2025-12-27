import React from "react";
import { Fragment } from "react";

function LaunchSale() {
  return (
    <Fragment>
      <section className="section6 container">
        <div className="section6-title">
          <h1>Launch Sale is On</h1>
          <p>Shop today</p>
        </div>
        <div className="right">
          <img
            src="public/images/right.svg"
            alt="right"
            width={46}
            height={26}
          />
        </div>
      </section>
    </Fragment>
  );
}

export default LaunchSale;
