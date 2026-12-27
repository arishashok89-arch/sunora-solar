
import { useState } from 'react';
import {
  HashRouter,
  Routes,
  Route,
  NavLink,
  Link
} from 'react-router-dom';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Premium Solar Panel',
    category: 'Solar Panels',
    price: 12500,
    image: 'photo-1509391366360-2e959784a276',
    description: 'High-efficiency panels for homes and businesses.'
  },
  {
    id: 2,
    name: 'Smart Solar Inverter',
    category: 'Inverters',
    price: 28000,
    image: 'photo-1473341304170-971dccb5ac1e',
    description: 'Reliable conversion of solar power into electricity.'
  },
  {
    id: 3,
    name: 'Solar Energy Battery',
    category: 'Batteries',
    price: 18500,
    image: 'photo-1497435334941-8c899ee9e8e9',
    description: 'Store energy for use when sunlight is unavailable.'
  },
  {
    id: 4,
    name: 'Outdoor Solar Light',
    category: 'Solar Lighting',
    price: 2499,
    image: 'photo-1508514177221-188b1cf16e9d',
    description: 'Energy-saving lighting for gardens and outdoor spaces.'
  },
  {
    id: 5,
    name: 'Residential Solar Kit',
    category: 'Solar Systems',
    price: 85000,
    image: 'photo-1497440001374-f26997328c1b',
    description: 'A complete solar energy solution for your home.'
  },
  {
    id: 6,
    name: 'Portable Solar Charger',
    category: 'Accessories',
    price: 3499,
    image: 'photo-1508514177221-188b1cf16e9d',
    description: 'Convenient solar charging for everyday use.'
  }
];

function Header({ cartCount }) {
  return (
    <header className="header">
      <Link to="/" className="brand">
        <span>☀</span> SUNORA
      </Link>

      <nav className="navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>

    <Link to="/cart" className="cart-link">
        🛒 Cart ({cartCount})
      </Link>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-about">
          <h2>☀ SUNORA</h2>
          <p>
            Bringing clean, renewable and affordable solar energy
            solutions closer to every home and business.
          </p>
          <strong>Powering Tomorrow, Naturally.</strong>
        </div>

        <div>
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/products">Products</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Our Products</h3>
          <Link to="/products">Solar Panels</Link>
          <Link to="/products">Solar Inverters</Link>
          <Link to="/products">Solar Batteries</Link>
          <Link to="/products">Solar Lights</Link>
          <Link to="/products">Solar Accessories</Link>
        </div>

        <div>
          <h3>Contact Information</h3>
          <p>📍 Puducherry, India</p>
          <p>✉ support@sunora.com</p>
          <p>☎ +91 98765 43210</p>
          <p>🕒 Monday – Saturday</p>
          <p>9:00 AM – 6:00 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 SUNORA Solar. All Rights Reserved.</p>
        <p>Clean Energy • Smart Living • Better Future</p>
      </div>
    </footer>
  );
}

function PageTitle({ label, title, description }) {
  return (
    <div className="page-title">
      <span>{label}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <span className="small-label">A BRIGHTER ENERGY FUTURE</span>
          <h1>Power Your Life With <span>Solar Energy</span></h1>
          <p>
            Discover modern solar panels, intelligent inverters and
            dependable energy storage solutions. Start saving energy
            while supporting a cleaner planet.
          </p>

          <div className="hero-buttons">
            <Link to="/products" className="btn-yellow">
              Explore Products →
            </Link>
            <Link to="/contact" className="btn-outline">
              Get a Quote
            </Link>
          </div>

          <div className="hero-benefits">
            <span>✓ Renewable energy</span>
            <span>✓ Smart solutions</span>
            <span>✓ Reliable support</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1100"
            alt="Solar panels in a sunny field"
          />
          <div className="image-label">
            <strong>Choose Clean Energy</strong>
            <span>Make every ray count.</span>
          </div>
        </div>
      </section>

      <section className="benefit-bar">
        <div><strong>☀ Solar Power</strong><span>Harness natural sunlight</span></div>
        <div><strong>⚡ Energy Savings</strong><span>Use energy more efficiently</span></div>
        <div><strong>🌱 Greener Living</strong><span>Support a cleaner future</span></div>
        <div><strong>🔋 Energy Storage</strong><span>Keep power available</span></div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="small-label">SHOP BY CATEGORY</span>
          <h2>Discover Solar Solutions</h2>
          <p>Explore products designed for different energy requirements.</p>
        </div>

        <div className="category-grid">
          {[
            ['☀️', 'Solar Panels', 'Capture sunlight and generate electricity.'],
            ['⚡', 'Solar Inverters', 'Convert solar electricity for everyday use.'],
            ['🔋', 'Solar Batteries', 'Store energy for later use.']
          ].map(item => (
            <div className="category-card" key={item[1]}>
              <div className="category-icon">{item[0]}</div>
              <h3>{item[1]}</h3>
              <p>{item[2]}</p>
              <Link to="/products">View Products →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="split-section">
        <img
          src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1000"
          alt="Green energy landscape"
        />
        <div>
          <span className="small-label">WHY SUNORA?</span>
          <h2>Clean Energy For A Better Tomorrow</h2>
          <p>
            Solar energy is a renewable resource that can help reduce
            dependence on conventional electricity. SUNORA brings
            solar products and service information together in one place.
          </p>
          <ul>
            <li>Products for homes and businesses</li>
            <li>Solar installation assistance</li>
            <li>Energy storage options</li>
            <li>Product and service guidance</li>
          </ul>
          <Link to="/about" className="btn-yellow">Know Our Story →</Link>
        </div>
      </section>

      <section className="callout">
        <h2>Let's Build A Brighter Future Together</h2>
        <p>Explore solar solutions for your home or business.</p>
        <Link to="/contact" className="btn-yellow">Talk To Our Team →</Link>
      </section>
    </>
  );
}

function Products({ addToCart }) {
  return (
    <main>
      <PageTitle
        label="SUNORA COLLECTION"
        title="Our Solar Products"
        description="Discover solar panels, inverters, batteries and more."
      />

      <section className="product-section">
        <div className="product-grid">
          {products.map(product => (
            <article className="product-card" key={product.id}>
              <img
                src={`https://images.unsplash.com/${product.image}?w=750`}
                alt={product.name}
              />
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-price">
                  <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                  <button onClick={() => addToCart(product)}>
                    Add to Cart +
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function Services() {
  const services = [
    ['🏠', 'Home Solar Installation', 'Explore rooftop solar options for houses and residential buildings.'],
    ['🏢', 'Commercial Solar', 'Solar energy solutions for offices, shops and business properties.'],
    ['🔧', 'System Maintenance', 'Inspection and maintenance guidance for solar installations.'],
    ['📋', 'Solar Consultation', 'Understand product options and choose a suitable system.'],
    ['🔋', 'Battery Solutions', 'Explore storage systems for backup and energy management.'],
    ['🤝', 'Customer Assistance', 'Get help with product enquiries and service information.']
  ];

  return (
    <main>
      <PageTitle
        label="WHAT WE DO"
        title="Our Solar Services"
        description="Support and guidance for your clean energy journey."
      />

      <section className="service-grid">
        {services.map(service => (
          <article className="service-card" key={service[1]}>
            <span>{service[0]}</span>
            <h2>{service[1]}</h2>
            <p>{service[2]}</p>
            <Link to="/contact">Enquire Now →</Link>
          </article>
        ))}
      </section>

      <section className="callout">
        <h2>Need Help Choosing A Solar System?</h2>
        <p>Contact us to discuss your energy requirements.</p>
        <Link to="/contact" className="btn-yellow">Request Information →</Link>
      </section>
    </main>
  );
}

function About() {
  return (
    <main>
      <PageTitle
        label="OUR STORY"
        title="About SUNORA"
        description="A clean energy vision for homes, businesses and communities."
      />

      <section className="split-section about-section">
        <img
          src="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1000"
          alt="Renewable energy landscape"
        />
        <div>
          <span className="small-label">WHO WE ARE</span>
          <h2>Moving Towards A Sustainable Future</h2>
          <p>
            SUNORA is a solar energy shop concept created to help
            customers explore renewable energy products and services.
            Our focus is on making solar technology easier to understand
            and accessible to different kinds of customers.
          </p>
          <p>
            From solar panels to energy storage, we bring different
            solutions together so customers can learn about their options.
          </p>
        </div>
      </section>

      <section className="values-grid">
        <div><span>🎯</span><h3>Our Mission</h3><p>Make clean energy products and information easier to access.</p></div>
        <div><span>🌍</span><h3>Our Vision</h3><p>Encourage a future that makes greater use of renewable energy.</p></div>
        <div><span>💡</span><h3>Our Values</h3><p>Quality, transparency, responsible choices and customer care.</p></div>
      </section>
    </main>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  function submitForm(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main>
      <PageTitle
        label="GET IN TOUCH"
        title="Contact SUNORA"
        description="We are ready to hear about your solar energy requirements."
      />

      <section className="contact-layout">
        <div className="contact-information">
          <h2>Let's Talk About Solar</h2>
          <p>Send us your questions about products, services or solar projects.</p>
          <div className="contact-detail"><span>📍</span><div><strong>Location</strong><p>Puducherry, India</p></div></div>
          <div className="contact-detail"><span>✉️</span><div><strong>Email</strong><p>support@sunora.com</p></div></div>
          <div className="contact-detail"><span>☎️</span><div><strong>Phone</strong><p>+91 98765 43210</p></div></div>
          <div className="contact-detail"><span>🕒</span><div><strong>Working Hours</strong><p>Monday – Saturday, 9 AM – 6 PM</p></div></div>
        </div>

        <form className="contact-form" onSubmit={submitForm}>
          <h2>Send An Enquiry</h2>

          <label>Your Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Phone Number</label>
          <input type="tel" placeholder="Enter your phone number" />

          <label>Enquiry Type</label>
          <select required defaultValue="">
            <option value="" disabled>Select an enquiry</option>
            <option>Solar Panels</option>
            <option>Inverters and Batteries</option>
            <option>Installation</option>
            <option>Maintenance</option>
            <option>Other</option>
          </select>

          <label>Message</label>
          <textarea rows="5" placeholder="Write your message..." required />

          <button type="submit" className="btn-yellow">Submit Enquiry →</button>

          {sent && (
            <p className="success">
              Thank you! Your enquiry has been entered. This demo form does not send an email yet.
            </p>
          )}
        </form>
      </section>

      <section className="map-area">
        <h2>Find Us In Puducherry</h2>
        <iframe
          title="Puducherry map"
          src="https://www.google.com/maps?q=Puducherry,India&output=embed"
          loading="lazy"
        />
      </section>
    </main>
  );
}

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <main>
      <PageTitle
        label="YOUR SHOPPING"
        title="Shopping Cart"
        description="Review the products you have selected."
      />

      <section className="cart-section">
        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty 🛒</h2>
            <p>Explore our products and add something to your cart.</p>
            <Link to="/products" className="btn-yellow">Shop Products</Link>
          </div>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-row" key={`${item.id}-${index}`}>
                <div>
                  <strong>{item.name}</strong>
                  <p>₹{item.price.toLocaleString('en-IN')}</p>
                </div>
                <button onClick={() => removeFromCart(index)}>Remove</button>
              </div>
            ))}
            <h2 className="cart-total">
              Total: ₹{total.toLocaleString('en-IN')}
            </h2>
            <p className="cart-note">Demo cart only. Online payment is not connected.</p>
          </>
        )}
      </section>
    </main>
  );
}

function AppContent() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState('');

  function addToCart(product) {
    setCart(current => [...current, product]);
    setMessage(`${product.name} added to cart!`);
    window.setTimeout(() => setMessage(''), 2500);
  }

  function removeFromCart(index) {
    setCart(current => current.filter((_, i) => i !== index));
  }

  return (
    <>
      <Header cartCount={cart.length} />

      {message && <div className="toast">{message}</div>}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
}
