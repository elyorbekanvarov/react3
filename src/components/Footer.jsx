import React from "react";
import { Fragment } from "react";

function Footer() {
  return (
    <Fragment>
      <footer>
        <div className="footer-wrapper container">
          <h4>Dairy Farm Products</h4>
          <div className="footer-top">
            <div className="footer-titles">
              <div className="footer-title">
                <span>Links</span>
                <p>Contact</p>
                <p>Affiliation</p>
                <p>Terms of Use</p>
              </div>
              <div className="footer-title">
                <span>Company</span>
                <p>Blog</p>
                <p>Shop</p>
                <p>About</p>
              </div>
              <div className="footer-title">
                <span>Categories</span>
                <p>Eggs</p>
                <p>Drinks</p>
                <p>Eatables</p>
                <p>Milk & Cheeze</p>
              </div>
              <div className="footer-title">
                <span>Terms</span>
                <p>Privacy Policy</p>
                <p>Terms & Conditions</p>
              </div>
            </div>
            <div className="input-wrapper">
              <span>Subscribe to Newsletter</span>
              <div className="email-input">
                <input type="email" placeholder="Enter your email" required />
                <button type="submit">Submit</button>
              </div>
            </div>
          </div>
          <hr />
          <div className="footer-bottom">
            <p>All Rights Reserved - Dairy Farm Products</p>
            <div className="cards">
              <img
                src="public/images/Mastercard.svg"
                alt="card"
                width={59}
                height={41}
              />
              <img
                src="public/images/Visa.svg"
                alt="card"
                width={59}
                height={41}
              />
              <img
                src="public/images/UnionPay.svg"
                alt="card"
                width={59}
                height={41}
              />
              <img
                src="public/images/ApplePay.svg"
                alt="card"
                width={59}
                height={41}
              />
              <img
                src="public/images/GooglePay.svg"
                alt="card"
                width={59}
                height={41}
              />
            </div>
            <p>Terms & Conditions . Privacy Policy</p>
          </div>
        </div>
      </footer>
    </Fragment>
  );
}

export default Footer;
