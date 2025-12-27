import React from "react";
import { Fragment } from "react";

function Navbar() {
  return (
    <Fragment>
      <header className="header container">
        <div className="logo">
          <img
            src="public/images/header-logo.svg"
            alt="logo"
            width={55.28}
            height={32}
          />
        </div>
        <ul>
          <li>Dairy</li>
          <li>Eggs</li>
          <li>Poultry</li>
          <li>Rice</li>
          <li>Beef/Mutton</li>
          <li>More</li>
          <div className="shop">
            <img
              src="public/images/shop.svg"
              alt="shop"
              width={20}
              height={20}
            />
            <span>0</span>
          </div>
        </ul>
        <div className="input-and-person">
          <div className="search">
            <img
              src="public/images/search.svg"
              alt="search"
              width={16}
              height={16}
            />
            <input type="search" required placeholder="Search" />
          </div>
          <div className="person">
            <img src="public/images/person.png" alt="person" width={48} height={48}/>
          </div>
        </div>
      </header>
    </Fragment>
  );
}

export default Navbar;
