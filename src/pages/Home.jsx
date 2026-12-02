import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="storefront">
      <div className="announcement">
        Everyday essentials, thoughtfully selected <span aria-hidden="true">·</span> Find something fresh
      </div>

      <header className="site-header">
        <Link className="wordmark" to="/">GROCYs</Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/productlist">Shop</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/help">Help</Link>
        </nav>
        <Link className="cart-link" to="/cart">
          <span className="cart-label">Cart</span>
          <span className="cart-count" aria-hidden="true">↗</span>
        </Link>
      </header>

      <div className="home-page">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><span /> FRESH PICKS FOR EVERY DAY</p>
            <h1>Good things,<br />for every<br /><em>day.</em></h1>
            <p className="hero-description">
              Discover fresh picks and everyday essentials to make your next shop a little easier.
            </p>
            <Link className="button button-dark" to="/productlist">
              Shop the collection <span aria-hidden="true">↗</span>
            </Link>
            <div className="hero-note">
              <span className="note-mark" aria-hidden="true">✳</span>
              <span>Fresh finds<br />Everyday essentials</span>
            </div>
          </div>

          <div className="hero-image-wrap">
            <img
              className="hero-image"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBr3dTRZCWdbBJg0XupUgMP-3Cycomn1JXjC-mL_LzSg&s=10"
              alt="A reusable bag filled with fresh groceries against a blue background"
            />
            <div className="image-caption">
              <span>GROCYs FRESH EDIT</span>
              <span>01 / 03</span>
            </div>
            <div className="hero-stamp">
              <span>THE NEW</span>
              <strong>edit</strong>
              <span>JUST ARRIVED</span>
            </div>
          </div>
        </section>

        <section className="promise-row" aria-label="What makes GROCYs different">
          <p><span>01</span> Thoughtfully selected</p>
          <span className="promise-star" aria-hidden="true">✳</span>
          <p><span>02</span> Everyday essentials</p>
          <span className="promise-star" aria-hidden="true">✳</span>
          <p><span>03</span> A simple shop</p>
          <span className="promise-star" aria-hidden="true">✳</span>
          <p><span>04</span> Here when you need us</p>
        </section>

      </div>

      <footer className="site-footer">
        <Link className="wordmark footer-wordmark" to="/">GROCYs</Link>
        <p>Fresh finds and everyday essentials.</p>
        <span>© GROCYs</span>
      </footer>
    </main>
  )
}

export default Home
