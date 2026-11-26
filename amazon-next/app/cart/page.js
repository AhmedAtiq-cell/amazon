
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(savedCart);
  }, []);

  function updateCart(updatedCart) {
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCart(updatedCart);
  }

  function increaseQuantity(id) {
    const updatedCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updatedCart);
  }

  function decreaseQuantity(id) {
    const updatedCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updatedCart);
  }

  function removeItem(id) {
    const updatedCart = cart.filter((item) => item.id !== id);
    updateCart(updatedCart);
  }

  function getImagePath(image) {
    if (!image) return '';

    if (image.startsWith('http') || image.startsWith('/')) {
      return image;
    }

    return `/${image}`;
  }

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <>
      <header>
        <div className="navbar">
          <div className="nav-logo">
            <Link href="/" className="border">
              <img
                src="/amazon_logo.png"
                alt="Amazon"
                className="amazon-logo"
              />
            </Link>
          </div>

          <div className="column border1">
            <p className="deliver">Deliver to</p>
            <div className="add-icon">
              <i className="fa-solid fa-location-dot"></i>
              <h4 className="location">Pakistan</h4>
            </div>
          </div>

          <div className="search-bar">
            <select className="options">
              <option>All Departments</option>
              <option>Arts & Crafts</option>
              <option>Automative</option>
              <option>Baby</option>
              <option>Beauty and Personal Care</option>
              <option>Books</option>
              <option>Boys' Fashion</option>
              <option>Computers</option>
              <option>Deals</option>
              <option>Digital Music</option>
              <option>Electronics</option>
              <option>Girls' Fashion</option>
              <option>Health & Household</option>
              <option>Home & Kitchen</option>
              <option>Industrial & Scientific</option>
              <option>Kindle Store</option>
              <option>Luggage</option>
              <option>Men's Fashion</option>
              <option>Movies & TV</option>
              <option>Music, CDs & Vinyl</option>
              <option>Pet Supplies</option>
              <option>Prime Video</option>
              <option>Software</option>
              <option>Sports and Outdoors</option>
              <option>Tools & Home Improvement</option>
              <option>Toys & Games</option>
              <option>Video Games</option>
              <option>Women's Fashion</option>
            </select>

            <input
              type="text"
              placeholder="Search Amazon"
              className="search"
            />

            <div className="search-icon">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
          </div>

          <div className="language-menu border1">
            <img src="/image1.png" alt="" className="flag" />
            <span className="english">EN ▾</span>

            <div className="other-languages">
              <p className="change-lang">Change Language</p>

              <label>
                <input type="radio" name="lang" defaultChecked />
                English - EN
              </label>

              <label>
                <input type="radio" name="lang" />
                Español - ES
              </label>

              <label>
                <input type="radio" name="lang" />
                العربية - AR
              </label>

              <label>
                <input type="radio" name="lang" />
                Français - FR
              </label>
            </div>
          </div>

          <div className="account border1">
            <p>Hello, sign in</p>
            <h5>Accounts & Lists</h5>
          </div>

          <div className="arrowdown">
            <p>▾</p>
          </div>

          <div className="reord border1">
            <p>&ensp;Returns</p>
            <h5>&ensp;&amp; Orders &ensp;</h5>
          </div>

          <Link href="/cart" className="cart">
            <span className="cart-icon">🛒</span>
            <span>Cart</span>
          </Link>
        </div>

        <div className="object-lists">
          <div className="all border">
            <i className="fa-solid fa-bars"></i>
            All
          </div>

          <div className="ops">
            <p className="border">Prime Video</p>
            <p className="border">Coupons</p>
            <p className="border">Customer Service</p>
            <p className="border">Today's Deals</p>
            <p className="border">Registry</p>
            <p className="border">Gift Cards</p>
            <p className="border">Sell</p>
          </div>
        </div>
      </header>

      {!showPayment && (
        <main className="cart-page">
          <section className="cart-content">
            <h1>Shopping Cart</h1>

            <div id="cart-items">
              {cart.length === 0 ? (
                <div>
                  <p>Your cart is empty.</p>
                  <Link href="/">Continue shopping</Link>
                </div>
              ) : (
                cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img
                      src={getImagePath(item.image)}
                      alt={item.name}
                      width="120"
                    />

                    <div className="cart-item-details">
                      <h3>{item.name}</h3>

                      <p>
                        Price: ${Number(item.price).toFixed(2)}
                      </p>

                      <label>
                        Quantity:{' '}

                        <button
                          className="quantity-decrease"
                          onClick={() => decreaseQuantity(item.id)}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          className="quantity-increase"
                          onClick={() => increaseQuantity(item.id)}
                        >
                          +
                        </button>
                      </label>

                      <p>
                        Item total: $
                        {(Number(item.price) * item.quantity).toFixed(2)}
                      </p>

                      <button
                        className="remove-cart-item"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>

                    <hr />
                  </div>
                ))
              )}
            </div>

            <div className="cart-subtotal">
              Subtotal: <strong id="cart-total">
                ${subtotal.toFixed(2)}
              </strong>
            </div>
          </section>

          <aside className="cart-summary">
            <h2>
              Subtotal:{' '}
              <span id="summary-total">
                ${subtotal.toFixed(2)}
              </span>
            </h2>

            <button
              id="buy-now"
              className="checkout-button"
              disabled={cart.length === 0}
              onClick={() => setShowPayment(true)}
            >
              Proceed to Buy
            </button>
          </aside>
        </main>
      )}

      {showPayment && (
        <section className="payment-section">
          <h1>Payment Information</h1>

          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div key={item.id} className="payment-item">
              <p>{item.name}</p>
              <p>Quantity: {item.quantity}</p>
              <p>
                Price: $
                {(Number(item.price) * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <h2>Total: ${subtotal.toFixed(2)}</h2>

          <h2>Select Payment Method</h2>

          <label>
            <input
              type="radio"
              name="payment"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={() => setPaymentMethod('card')}
            />
            Credit / Debit Card
          </label>

          <br />

          <label>
            <input
              type="radio"
              name="payment"
              value="cash"
              checked={paymentMethod === 'cash'}
              onChange={() => setPaymentMethod('cash')}
            />
            Cash on Delivery
          </label>

          {paymentMethod === 'card' && (
            <div className="payment-form">
              <h3>Card Information</h3>

              <input type="text" placeholder="Cardholder Name" />
              <input type="text" placeholder="Card Number" />
              <input type="text" placeholder="Expiry Date" />
              <input type="text" placeholder="CVV" />
            </div>
          )}

          <button
            onClick={() => {
              alert('This is a demo payment interface. No payment was processed.');
            }}
          >
            Place Order
          </button>

          <button onClick={() => setShowPayment(false)}>
            Back to Cart
          </button>
        </section>
      )}

      <footer>
        <div className="footer-links">
          <div>
            <h4>Get to Know Us</h4>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
            <a href="#">About Amazon</a>
            <a href="#">Investor Relations</a>
            <a href="#">Amazon Devices</a>
            <a href="#">Amazon Science</a>
          </div>

          <div>
            <h4>Make Money with Us</h4>
            <a href="#">Sell products on Amazon</a>
            <a href="#">Sell on Amazon Business</a>
            <a href="#">Sell apps on Amazon</a>
            <a href="#">Become an Affiliate</a>
            <a href="#">Advertise Your Products</a>
            <a href="#">Self-Publish with Us</a>
            <a href="#">Host an Amazon Hub</a>
            <a href="#">See More Make Money with Us</a>
          </div>

          <div>
            <h4>Amazon Payment Products</h4>
            <a href="#">Amazon Business Card</a>
            <a href="#">Shop with Points</a>
            <a href="#">Reload Your Balance</a>
            <a href="#">Amazon Currency Converter</a>
          </div>

          <div>
            <h4>Let Us Help You</h4>
            <a href="#">Your Account</a>
            <a href="#">Your Orders</a>
            <a href="#">Shipping Rates & Policies</a>
            <a href="#">Returns & Replacements</a>
            <a href="#">Manage Your Content and Devices</a>
            <a href="#">Help</a>
          </div>
        </div>

        <div className="footer-region">
          <div className="footer-logo"></div>
          <button>◎ English</button>
          <button>$ USD - U.S. Dollar</button>
          <button>🇺🇸 United States</button>
        </div>

        <div className="services-directory">
          <div>
            <a href="#">Amazon Music</a>
            <p>Stream millions<br />of songs</p>
            <a href="#">Amazon Business</a>
            <p>Everything For<br />Your Business</p>
            <a href="#">IMDbPro</a>
            <p>Get Info<br />Entertainment<br />Professionals Need</p>
          </div>

          <div>
            <a href="#">Amazon Ads</a>
            <p>Reach customers<br />wherever they<br />spend their time</p>
            <a href="#">AmazonGlobal</a>
            <p>Ship Orders<br />Internationally</p>
            <a href="#">Kindle Direct Publishing</a>
            <p>Indie Digital &<br />Print Publishing<br />Made Easy</p>
            <a href="#">eero WiFi</a>
            <p>Stream 4K Video<br />in Every Room</p>
          </div>

          <div>
            <a href="#">6pm</a>
            <p>Score deals<br />on fashion brands</p>
            <a href="#">Amazon Web Services</a>
            <p>Scalable Cloud<br />Computing<br />Services</p>
            <a href="#">Prime Video Direct</a>
            <p>Video Distribution<br />Made Easy</p>
            <a href="#">Blink</a>
            <p>Smart Security<br />for Every Home</p>
          </div>

          <div>
            <a href="#">AbeBooks</a>
            <p>Books, art<br />& collectibles</p>
            <a href="#">Audible</a>
            <p>Listen to Books &<br />Original Audio<br />Performances</p>
            <a href="#">Shopbop</a>
            <p>Designer<br />Fashion Brands</p>
            <a href="#">Neighbors App</a>
            <p>Real-Time Crime<br />& Safety Alerts</p>
          </div>

          <div>
            <a href="#">ACX</a>
            <p>Audiobook<br />Publishing<br />Made Easy</p>
            <a href="#">Box Office Mojo</a>
            <p>Find Movie<br />Box Office Data</p>
            <a href="#">Woot!</a>
            <p>Deals and<br />Shenanigans</p>
            <a href="#">PillPack</a>
            <p>Pharmacy<br />Simplified</p>
          </div>

          <div>
            <a href="#">Sell on Amazon</a>
            <p>Start a Selling<br />Account</p>
            <a href="#">Goodreads</a>
            <p>Book reviews<br />& recommendations</p>
            <a href="#">Zappos</a>
            <p>Shoes &<br />Clothing</p>
          </div>

          <div>
            <a href="#">Veeqo</a>
            <p>Shipping Software<br />Inventory<br />Management</p>
            <a href="#">IMDb</a>
            <p>Movies, TV<br />& Celebrities</p>
            <a href="#">Ring</a>
            <p>Smart Home<br />Security Systems</p>
          </div>
        </div>

        <div className="footer-legal">
          <div>
            <a href="#">Conditions of Use</a>
            <a href="#">Privacy Notice</a>
            <a href="#">Consumer Health Data Privacy Disclosure</a>
            <a href="#">Your Ads Privacy Choices</a>
          </div>

          <p>© 1996–2026, Amazon.com, Inc. or its affiliates</p>
        </div>
      </footer>
    </>
  );
}
