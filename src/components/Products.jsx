import React from "react";
import { Fragment } from "react";

function Products() {
  return (
    <Fragment>
      <section className="section2 container">
        <div className="test">
          <h3>Featured Products</h3>
          <div className="next">
            <img
              src="public/images/chapga.png"
              alt=""
              width={21.5}
              height={21.5}
            />
            <img
              src="public/images/onga.png"
              alt=""
              width={21.5}
              height={21.5}
            />
          </div>
        </div>
        <div className="products">
          <div className="product">
            <div className="product-img">
              <img
                src="public/images/product1.png"
                alt="product img"
                width={238}
                height={204}
              />
            </div>
            <div className="product-info">
              <div className="product-title">
                <span>
                  £72.00 <p>£60</p>
                </span>
                <h4>6 Fresh & Tasty Eggs</h4>
              </div>
              <div className="plus-btn">
                <button>
                  <span>+</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product">
            <div className="product-img">
              <img
                src="public/images/product2.png"
                alt="product img"
                width={238}
                height={204}
              />
            </div>
            <div className="product-info">
              <div className="product-title">
                <span>
                  £7.00 <p>£5.00</p>
                </span>
                <h4>7up Cherry</h4>
              </div>
              <div className="plus-btn">
                <button>
                  <span>+</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product">
            <div className="product-img">
              <img
                src="public/images/product3.png"
                alt="product img"
                width={238}
                height={204}
              />
            </div>
            <div className="product-info">
              <div className="product-title">
                <span>
                  £72.00 <p>£60.00</p>
                </span>
                <h4>Anchor Butter</h4>
              </div>
              <div className="plus-btn">
                <button>
                  <span>+</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product">
            <div className="product-img">
              <img
                src="public/images/product4.png"
                alt="product img"
                width={238}
                height={204}
              />
            </div>
            <div className="product-info">
              <div className="product-title">
                <span>
                  £72.00 <p>£60.00</p>
                </span>
                <h4>Butterkist Salted</h4>
              </div>
              <div className="plus-btn">
                <button>
                  <span>+</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product">
            <div className="product-img">
              <img
                src="public/images/product5.png"
                alt="product img"
                width={238}
                height={204}
              />
            </div>
            <div className="product-info">
              <div className="product-title">
                <span>
                  £72.00 <p>£60.00</p>
                </span>
                <h4>Desi Yogurt</h4>
              </div>
              <div className="plus-btn">
                <button>
                  <span>+</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product">
            <div className="product-img">
              <img
                src="public/images/product6.png"
                alt="product img"
                width={238}
                height={204}
              />
            </div>
            <div className="product-info">
              <div className="product-title">
                <span>
                  £72.00 <p>£60.00</p>
                </span>
                <h4>KTC Coconut Milk</h4>
              </div>
              <div className="plus-btn">
                <button>
                  <span>+</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product">
            <div className="product-img">
              <img
                src="public/images/product7.png"
                alt="product img"
                width={238}
                height={204}
              />
            </div>
            <div className="product-info">
              <div className="product-title">
                <span>
                  £72.00 <p>£60.00</p>
                </span>
                <h4>Asya Cocktail</h4>
              </div>
              <div className="plus-btn">
                <button>
                  <span>+</span>
                </button>
              </div>
            </div>
          </div>
          <div className="product">
            <div className="product-img">
              <img
                src="public/images/product8.png"
                alt="product img"
                width={238}
                height={204}
              />
            </div>
            <div className="product-info">
              <div className="product-title">
                <span>
                  £72.00 <p>£60.00</p>
                </span>
                <h4>Happy Cow Cheeze</h4>
              </div>
              <div className="plus-btn">
                <button>
                  <span>+</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="product-btn">
          <button>View all Products</button>
        </div>
      </section>
    </Fragment>
  );
}

export default Products;
