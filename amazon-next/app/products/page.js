
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedCategory = params.get('category') || '';

    setCategory(selectedCategory);

    fetch('/api/products')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        return response.json();
      })
      .then((allProducts) => {
        const filteredProducts = selectedCategory
          ? allProducts.filter(
              (product) => product.category === selectedCategory
            )
          : allProducts;

        setProducts(filteredProducts);
      })
      .catch((error) => {
        console.error(error);
        setError('Unable to load products.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main>
      {/* HEADER */}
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

          {/* SEARCH BAR */}
          <div className="search-bar">
            <select className="options" defaultValue="">
              <option value="">All Departments</option>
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

          {/* LANGUAGE MENU */}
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

          {/* ACCOUNT */}
          <div className="account border1">
            <p>Hello, sign in</p>
            <h5>Accounts & Lists</h5>
          </div>

          <div className="arrowdown">
            <p>▾</p>
          </div>

          {/* RETURNS */}
          <div className="reord border1">
            <p>&ensp;Returns</p>
            <h5>&ensp;&amp; Orders &ensp;</h5>
          </div>

          {/* CART */}
          <Link href="/cart" className="cart">
            <span className="cart-icon">🛒</span>
          </Link>

        </div>

        {/* SECOND NAVIGATION BAR */}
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

      {/* PRODUCTS SECTION */}
      <section id="products">

        <h2 id="category-title">
          {category || 'Products'}
        </h2>

        <div id="product-list">

          {loading && <p>Loading products...</p>}

          {!loading && error && <p>{error}</p>}

          {!loading && !error && products.length === 0 && (
            <p>No products found.</p>
          )}

          {!loading &&
            !error &&
            products.map((product) => (
              <div className="product" key={product.id}>

                <Link href={`/product/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    width="150"
                  />
                </Link>

                <div className="product-info">

                  <Link href={`/product/${product.id}`}>
                    <h3>{product.name}</h3>
                  </Link>

                  <p>Price: ${product.price}</p>

                  <p>{product.description}</p>

                </div>
              </div>
            ))}

        </div>
      </section>

      {/* FOOTER */}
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

        {/* FOOTER REGION */}
        <div className="footer-region">

          <div className="footer-logo"></div>

          <button>◎ English</button>
          <button>$ USD - U.S. Dollar</button>
          <button>🇺🇸 United States</button>

        </div>

        {/* SERVICES DIRECTORY */}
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

        {/* LEGAL SECTION */}
        <div className="footer-legal">

          <div>
            <a href="#">Conditions of Use</a>
            <a href="#">Privacy Notice</a>
            <a href="#">Consumer Health Data Privacy Disclosure</a>
            <a href="#">Your Ads Privacy Choices</a>
          </div>

          <p>
            © 1996–2026, Amazon.com, Inc. or its affiliates
          </p>

        </div>

      </footer>
    </main>
  );
}
