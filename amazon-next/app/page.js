'use client';
export default function Home() {
  return (
    <main id="top">
      {/* Header */}
      <header>
        <div className="navbar">
          <div className="nav-logo">
            <div className="logo border"></div>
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
              <option>Automotive</option>
              <option>Baby</option>
              <option>Beauty and Personal Care</option>
              <option>Books</option>
              <option>Computers</option>
              <option>Deals</option>
              <option>Digital Music</option>
              <option>Electronics</option>
              <option>Home & Kitchen</option>
              <option>Men's Fashion</option>
              <option>Pet Supplies</option>
              <option>Sports and Outdoors</option>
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
            <h5>&ensp;& Orders &ensp;</h5>
          </div>

          <div className="cart">
  <span className="cart-icon">🛒</span>
</div>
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

      {/* Promotional Banner */}
      <div className="outer">
        <div className="inner">
          <a href="/products?category=kitchen">
            <div className="box" id="box1">
              <b>Shop Kitchen<br />must-haves</b>
            </div>
          </a>

          <a href="/products?category=makeup">
            <div className="box" id="box2">
              <b>Shop all<br />things beauty</b>
            </div>
          </a>

          <a href="/products?category=clothing">
            <div className="box" id="box3">
              <b>Start looking<br />sharp</b>
            </div>
          </a>

          <a href="/products?category=toys">
            <div className="box" id="box4">
              <b>Toys for little ones</b>
            </div>
          </a>

          <a href="/products?category=pcs">
            <div className="box" id="box5">
              <b>Level up<br />your PC here</b>
            </div>
          </a>

          <a href="/products?category=books">
            <div className="box" id="box6">
              <b>Discover books<br />you can't put</b>
            </div>
          </a>
        </div>
      </div>

      {/* First Row of Category Panels */}
      <div className="panels1">
        <div className="boxes1">
          <p className="para">Plug in with our<br />electronics</p>
          <div className="boxes-grid"></div>

          <div className="boxes-1">
            <a href="/products?category=headphones">
              <div className="headphones"></div>
              <p className="headphones1">Headphones</p>
            </a>
          </div>

          <div className="boxes-1">
            <a href="/products?category=tablets">
              <div className="tablets"></div>
              <p className="tablets1">Tablets</p>
            </a>
          </div>

          <div className="boxes-1">
            <a href="/products?category=gaming">
              <div className="gaming"></div>
              <p className="gaming1">Gaming</p>
            </a>
          </div>

          <div className="boxes-1">
            <a href="/products?category=speakers">
              <div className="speakers"></div>
              <p className="speakers1">Speakers</p>
            </a>
          </div>
        </div>

        <div className="boxes2">
          <p>Score the top PCs<br />& Accessories</p>
          <div className="boxes-grid"></div>

          <div className="boxes-2">
            <a href="/products?category=desktops">
              <div className="desktops"></div>
              <p className="desktops1">Desktops</p>
            </a>
          </div>

          <div className="boxes-2">
            <a href="/products?category=laptops">
              <div className="laptops"></div>
              <p className="laptops1">Laptops</p>
            </a>
          </div>

          <div className="boxes-2">
            <a href="/products?category=hard-drives">
              <div className="hard-drives"></div>
              <p className="hard-drives1">Hard Drives</p>
            </a>
          </div>

          <div className="boxes-2">
            <a href="/products?category=pcs">
              <div className="pcaccessories"></div>
              <p className="pcaccessories1">PC Accessories</p>
            </a>
          </div>
        </div>

        <div className="boxes3">
          <p>Gear up to get fit</p>
          <div className="boxes-grid"></div>

          <div className="boxes-3">
            <a href="/products?category=clothing">
              <div className="clothing"></div>
              <p className="clothing1">Clothing</p>
            </a>
          </div>

          <div className="boxes-3">
            <a href="/products?category=trackers">
              <div className="trackers"></div>
              <p className="trackers1">Trackers</p>
            </a>
          </div>

          <div className="boxes-3">
            <a href="/products?category=equipment">
              <div className="equipment"></div>
              <p className="equipment1">Equipment</p>
            </a>
          </div>

          <div className="boxes-3">
            <a href="/products?category=deals">
              <div className="deals"></div>
              <p className="deals1">Deals</p>
            </a>
          </div>
        </div>

        <div className="boxes4">
          <p>Apparel under $25</p>
          <div className="boxes-grid"></div>

          <div className="boxes-4">
            <a href="/products?category=discw">
              <div className="women"></div>
              <p className="women1">Women</p>
            </a>
          </div>

          <div className="boxes-4">
            <a href="/products?category=clothing">
              <div className="men"></div>
              <p className="men1">Men</p>
            </a>
          </div>

          <div className="boxes-4">
            <a href="/products?category=discg">
              <div className="girls"></div>
              <p className="girls1">Girls</p>
            </a>
          </div>

          <div className="boxes-4">
            <a href="/products?category=discb">
              <div className="boys"></div>
              <p className="boys1">Boys</p>
            </a>
          </div>
        </div>
      </div>

      {/* Second Row of Category Panels */}
      <div className="panels2">
        <div className="boxes5">
          <p>Fantastic Finds for Home</p>
          <div className="boxes-grid"></div>

          <div className="boxes-5">
            <a href="/products?category=kitchen">
              <div className="kitchen"></div>
              <p className="kitchen1">Kitchen</p>
            </a>
          </div>

          <div className="boxes-5">
            <a href="/products?category=home-decor">
              <div className="home-decor"></div>
              <p className="home-decor1">Home Decor</p>
            </a>
          </div>

          <div className="boxes-5">
            <a href="/products?category=dining">
              <div className="dining"></div>
              <p className="dining1">Dining</p>
            </a>
          </div>

          <div className="boxes-5">
            <a href="/products?category=smart-home">
              <div className="smart-home"></div>
              <p className="smart-home1">Smart Home</p>
            </a>
          </div>
        </div>

        <div className="boxes6">
          <p>Shine brighter with your<br />fashion faves</p>
          <div className="boxes-grid"></div>

          <div className="boxes-6">
            <a href="/products?category=jewelry">
              <div className="jewelry"></div>
              <p className="jewelry1">Jewelry</p>
            </a>
          </div>

          <div className="boxes-6">
            <a href="/products?category=handbags">
              <div className="handbags"></div>
              <p className="handbags1">Handbags</p>
            </a>
          </div>

          <div className="boxes-6">
            <a href="/products?category=footwear">
              <div className="footwear"></div>
              <p className="footwear1">Footwear</p>
            </a>
          </div>

          <div className="boxes-6">
            <a href="/products?category=makeup">
              <div className="beauty"></div>
              <p className="beauty1">Beauty</p>
            </a>
          </div>
        </div>

        <div className="boxes7">
          <p>Unveil your radiance</p>
          <div className="boxes-grid"></div>

          <div className="boxes-7">
            <a href="/products?category=haircare">
              <div className="haircare"></div>
              <p className="haircare1">Hair Care</p>
            </a>
          </div>

          <div className="boxes-7">
            <a href="/products?category=fragrances">
              <div className="fragrances"></div>
              <p className="fragrances1">Fragrances</p>
            </a>
          </div>

          <div className="boxes-7">
            <a href="/products?category=makeup">
              <div className="makeup"></div>
              <p className="makeup1">Make-up</p>
            </a>
          </div>

          <div className="boxes-7">
            <a href="/products?category=skincare">
              <div className="skincare"></div>
              <p className="skincare1">Skin Care</p>
            </a>
          </div>
        </div>

        <div className="boxes8">
          <p>Level up your PC here</p>
          <div className="boxes-grid"></div>

          <div className="boxes-8">
            <a href="/products?category=laptops">
              <div className="laptops2"></div>
              <p className="laptops3">Laptops</p>
            </a>
          </div>

          <div className="boxes-8">
            <a href="/products?category=pcs">
              <div className="pcs"></div>
              <p className="pcs1">PCs</p>
            </a>
          </div>

          <div className="boxes-8">
            <a href="/products?category=hard-drives">
              <div className="hard-drives2"></div>
              <p className="hard-drives3">Hard Drives</p>
            </a>
          </div>

          <div className="boxes-8">
            <a href="/products?category=monitors">
              <div className="monitors"></div>
              <p className="monitors1">Monitors</p>
            </a>
          </div>
        </div>
      </div>

      {/* Personalized Recommendations */}
      <br />
      <hr />

      <h3 className="recom">See personalized recommendations</h3>

      <div className="signin-container">
        <button className="signin">Sign In</button>
      </div>

      <p className="new">
        New Customer? <u>Start here</u>
      </p>

      <hr className="end" />

      {/* Back to Top */}
      <div className="back-to-top">
        <button
          className="back-to-top1"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
        >
          Back to top
        </button>
      </div>

      {/* Footer */}
      <footer className="footer-bottom">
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

          <p>
            © 1996–2026, Amazon.com, Inc. or its affiliates
          </p>
        </div>
      </footer>
    </main>
  );
}
