import './App.css';

function App() {
  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header__inner">
          <div className="logo">
            <div className="logo__main">LAMPA VINTAGE</div>
            <div className="logo__divider"></div>
            <div className="logo__sub">Antique & Vintage Store</div>
          </div>
          <nav className="nav">
            <ul className="menu">
              <li><a href="#">COLLECTION</a></li>
              <li><a href="#">MORE ▼</a></li>
              <li><a href="#">CONTACT</a></li>
              <li><a href="#">MAILING LIST</a></li>
            </ul>
          </nav>
          <div className="header__icons">
            <a href="#">DE (€) ▼</a>
            <a href="#">👤</a>
          </div>
        </div>
      </header>

      {/* Hero Section - статичное изображение */}
      <section className="hero hero--single">
        <img 
          src="/assets/img/hero.jpg"
          alt="Antique Collection"
          className="hero__bg hero__bg--static"
        />
      </section>

      {/* Collections Scroll */}
      <section className="collections-scroll">
        <div className="collections-scroll__header">
          <h2>DISCOVER COLLECTIONS</h2>
        </div>
        <div className="collections-scroll__container">
          <div className="collections-scroll__track">
            <div className="collection-item">
              <div className="collection-item__image">
                <img src="/assets/img/IMG_6436.JPG" alt="New Arrivals" />
              </div>
              <div className="collection-item__label">NEW ARRIVALS</div>
            </div>
            <div className="collection-item">
              <div className="collection-item__image">
                <img src="/assets/img/IMG_6443.JPG" alt="Lighting" />
              </div>
              <div className="collection-item__label">LIGHTING</div>
            </div>
            <div className="collection-item">
              <div className="collection-item__image">
                <img src="/assets/img/IMG_6450.JPG" alt="Seating" />
              </div>
              <div className="collection-item__label">SEATING</div>
            </div>
            <div className="collection-item">
              <div className="collection-item__image">
                <img src="/assets/img/IMG_6444.JPG" alt="Tables" />
              </div>
              <div className="collection-item__label">TABLES</div>
            </div>
            <div className="collection-item">
              <div className="collection-item__image">
                <img src="/assets/img/IMG_6437.JPG" alt="Garden" />
              </div>
              <div className="collection-item__label">GARDEN</div>
            </div>
            <div className="collection-item">
              <div className="collection-item__image">
                <img src="/assets/img/IMG_6455.JPG" alt="Decor" />
              </div>
              <div className="collection-item__label">DECOR</div>
            </div>
            <div className="collection-item collection-item--spacer"></div>
          </div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="image-grid">
        <div className="image-grid__container">
          <div className="image-grid__item image-grid__item--tall">
            <img src="/assets/img/IMG_6436.JPG" alt="Vintage Print" />
          </div>
          <div className="image-grid__item image-grid__item--wide">
            <img src="/assets/img/IMG_6443.JPG" alt="Lighting" />
          </div>
          <div className="image-grid__item image-grid__item--square">
            <img src="/assets/img/IMG_6450.JPG" alt="Seating" />
          </div>
          <div className="image-grid__item image-grid__item--large">
            <img src="/assets/img/IMG_6444.JPG" alt="Furniture" />
          </div>
          <div className="image-grid__item image-grid__item--medium">
            <img src="/assets/img/IMG_6437.JPG" alt="Interior" />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">&copy; 2025 Lampa Vintage. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;
