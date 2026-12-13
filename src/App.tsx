import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { FormEvent, RefObject } from "react";
import { gsap } from "gsap";

type Mode = "login" | "signup";
type IconName =
  | "arrow-right"
  | "bag"
  | "cart"
  | "category"
  | "chevron-down"
  | "globe"
  | "headphones"
  | "heart"
  | "map-pin"
  | "monitor"
  | "paint"
  | "rocket"
  | "search"
  | "shield"
  | "store"
  | "user";

type CatalogItem = {
  id: string;
  title: string;
  image: string;
  price?: string;
  rating?: string;
  reviews?: number;
  location?: string;
};

const assetUrl = (fileName: string) => `${import.meta.env.BASE_URL}assets/${fileName}`;

const products: CatalogItem[] = [
  {
    id: "jute-bag",
    title: "Handmade Jute Bag",
    image: "product-bag.png",
    rating: "4.8",
    reviews: 120,
    price: "₹499",
  },
  {
    id: "artistic-mug",
    title: "Artistic Mug",
    image: "product-mug.png",
    rating: "4.7",
    reviews: 89,
    price: "₹299",
  },
  {
    id: "wooden-lamp",
    title: "Wooden Lamp",
    image: "product-lamp.png",
    rating: "4.8",
    reviews: 72,
    price: "₹1,499",
  },
  {
    id: "nature-painting",
    title: "Nature Painting",
    image: "creative-painting.png",
    rating: "4.9",
    price: "₹1,999",
  },
];

const creativeWork: CatalogItem[] = [
  { id: "nature-art", title: "Nature Painting", image: "creative-painting.png" },
  { id: "digital-art", title: "Digital Art", image: "creative-digital.png" },
  { id: "3d-model", title: "3D Model", image: "creative-3d.png" },
  { id: "animation-vfx", title: "Animation & VFX", image: "creative-digital.png" },
];

const services: CatalogItem[] = [
  { id: "web-development", title: "Web Development", image: "service-web.png", price: "₹2,000+" },
  { id: "video-editing", title: "Video Editing", image: "service-video.png", price: "₹1,500+" },
  { id: "graphic-design", title: "Graphic Design", image: "service-design.png", price: "₹1,000+" },
  { id: "3d-modeling", title: "3D Modeling", image: "creative-3d.png", price: "₹2,500+" },
];

const businesses: CatalogItem[] = [
  { id: "ability-cafe", title: "Ability Cafe", image: "business.png", rating: "4.9", reviews: 312, location: "Bengaluru" },
  { id: "inclusive-studio", title: "Inclusive Studio", image: "business.png", rating: "4.8", location: "Gujarat" },
  { id: "creative-business", title: "Creative Business", image: "business.png", rating: "4.9", location: "Online" },
  { id: "local-enterprise", title: "Local Enterprise", image: "business.png", rating: "4.7", location: "India" },
];

const categoryCards: {
  title: string;
  subtitle: string;
  icon: IconName;
  href: string;
  tone: string;
}[] = [
  { title: "Shop", subtitle: "Buy products", icon: "bag", href: "#shop", tone: "blue" },
  { title: "Creative", subtitle: "Art & design", icon: "paint", href: "#creative", tone: "purple" },
  { title: "Services", subtitle: "Hire skills", icon: "monitor", href: "#services", tone: "green" },
  { title: "Businesses", subtitle: "Find local", icon: "store", href: "#businesses", tone: "orange" },
  { title: "Earn with AbleUp", subtitle: "Turn skills into income", icon: "rocket", href: "#seller", tone: "gold" },
];

const categoryMenuItems: {
  title: string;
  description: string;
  icon: IconName;
  href: string;
}[] = [
  { title: "Shop", description: "Products from independent makers", icon: "bag", href: "#shop" },
  { title: "Creative", description: "Art, design, and original work", icon: "paint", href: "#creative" },
  { title: "Services", description: "Find skills for your next project", icon: "monitor", href: "#services" },
  { title: "Businesses", description: "Discover inclusive local businesses", icon: "store", href: "#businesses" },
  { title: "Become a seller", description: "Share your talent with the community", icon: "rocket", href: "#seller" },
];

const iconPaths: Record<IconName, string> = {
  "arrow-right": "M5 12h14m-6-6 6 6-6 6",
  bag: "M5 8h14l1 13H4L5 8Zm4 0V6a3 3 0 0 1 6 0v2",
  cart: "M3 4h2l2.2 11h10.6l2-8H6m3 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm8 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
  category: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  "chevron-down": "m7 10 5 5 5-5",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-9-9h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18",
  headphones: "M3 13v-1a9 9 0 0 1 18 0v1m-18 0v5a2 2 0 0 0 2 2h2v-8H5a2 2 0 0 0-2 2Zm18 0v5a2 2 0 0 1-2 2h-2v-8h2a2 2 0 0 1 2 2Z",
  heart: "M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8A4.3 4.3 0 0 1 12 6.7a4.3 4.3 0 0 1 8.8 2.1Z",
  "map-pin": "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  monitor: "M3 4h18v13H3zM8 21h8m-4-4v4",
  paint: "M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 1.7-4.3c-.9-.9-.3-2.7 1-2.7H18a3 3 0 0 0 3-3c0-4.4-4-8-9-8Zm-4 9h.01M11 7h.01M16 9h.01M7 15h.01",
  rocket: "m12 19-1 2H7l1.5-4M12 19l1 2h4l-1.5-4M8.5 17C6 14.5 5 11 7 8c2-3 7-5 12-5 0 5-2 10-5 12-3 2-6 1-8.5-1Zm2-4 3-3m-6 7-3 3",
  search: "m20 20-4.5-4.5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  shield: "M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Zm-3-11 2 2 4-4",
  store: "M3 10h18l-2-7H5l-2 7Zm2 0v11h14V10M9 21v-6h6v6m-12-11a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0",
  user: "M20 21a8 8 0 0 0-16 0m8-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z",
};

function Icon({
  name,
  size = 20,
  className,
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
      width={size}
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

type MarketplaceProps = {
  pageRef: RefObject<HTMLElement | null>;
  userName: string;
  onLogout: () => void;
};

function ProductCard({
  item,
  quantity,
  onAdd,
}: {
  item: CatalogItem;
  quantity: number;
  onAdd: () => void;
}) {
  return (
    <article className="market-card product-card">
      <div className="market-image">
        <img alt={item.title} loading="lazy" src={assetUrl(item.image)} />
      </div>
      <div className="market-card-body">
        <h3>{item.title}</h3>
        <div className="market-rating" aria-label={`${item.rating} out of 5 stars`}>
          <span aria-hidden="true">★</span> {item.rating}
          {item.reviews && <small>({item.reviews})</small>}
        </div>
        <div className="product-card-bottom">
          <strong className="market-price">{item.price}</strong>
          <button
            aria-label={`${quantity ? "Add another" : "Add"} ${item.title} to cart`}
            className={quantity ? "add-cart-button in-cart" : "add-cart-button"}
            onClick={onAdd}
            type="button"
          >
            {quantity ? `Added · ${quantity}` : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}

function ShowcaseCard({ item, kind }: { item: CatalogItem; kind: string }) {
  return (
    <article className={`market-card ${kind}-card`}>
      <div className="market-image">
        <img alt={item.title} loading="lazy" src={assetUrl(item.image)} />
      </div>
      <div className="market-card-body">
        <h3>{item.title}</h3>
        {item.rating && (
          <div className="market-rating" aria-label={`${item.rating} out of 5 stars`}>
            <span aria-hidden="true">★</span> {item.rating}
            {item.reviews && <small>({item.reviews})</small>}
          </div>
        )}
        {item.price && <strong className="market-price">{item.price}</strong>}
        {item.location && (
          <span className="business-location">
            <Icon name="map-pin" size={14} />
            {item.location}
          </span>
        )}
      </div>
    </article>
  );
}

function MarketplaceHome({ pageRef, userName, onLogout }: MarketplaceProps) {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const categoryMenuRef = useRef<HTMLDivElement>(null);
  const categoryButtonRef = useRef<HTMLButtonElement>(null);
  const normalizedQuery = query.trim().toLowerCase();
  const matches = (item: CatalogItem) =>
    `${item.title} ${item.location ?? ""}`.toLowerCase().includes(normalizedQuery);
  const filteredProducts = products.filter(matches);
  const filteredCreative = creativeWork.filter(matches);
  const filteredServices = services.filter(matches);
  const filteredBusinesses = businesses.filter(matches);
  const resultCount =
    filteredProducts.length +
    filteredCreative.length +
    filteredServices.length +
    filteredBusinesses.length;
  const cartItems = products.filter((item) => cart[item.id]);
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const initials = userName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  useEffect(() => {
    if (!categoryMenuOpen) {
      return;
    }

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !categoryMenuRef.current?.contains(event.target)) {
        setCategoryMenuOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCategoryMenuOpen(false);
        categoryButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [categoryMenuOpen]);

  const addToCart = (id: string) => {
    setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }));
    setCartOpen(true);
    setOrdersOpen(false);
  };

  return (
    <main className="market-page" ref={pageRef}>
      <header className="market-header">
        <a aria-label="AbleUp One home" className="market-brand" href="#home">
          <img alt="AbleUp One" src={assetUrl("logo.png")} />
          <span>One Platform. Many Abilities.</span>
        </a>

        <div className="market-location">
          <Icon name="map-pin" size={17} />
          <span>Bengaluru</span>
          <Icon name="chevron-down" size={15} />
        </div>

        <form
          aria-label="Search marketplace"
          className="market-search"
          onSubmit={(event) => event.preventDefault()}
          role="search"
        >
          <input
            aria-label="Search products, creative work, and services"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products, creative work, services..."
            type="search"
            value={query}
          />
          <button aria-label="Search" type="submit">
            <Icon name="search" size={20} />
          </button>
        </form>

        <div className="market-actions">
          <div className="market-popover-wrap">
            <button
              aria-expanded={ordersOpen}
              className="header-action"
              onClick={() => {
                setOrdersOpen((open) => !open);
                setCartOpen(false);
              }}
              type="button"
            >
              <Icon name="bag" size={18} />
              <span>Orders</span>
            </button>
            {ordersOpen && (
              <div className="market-popover" role="status">
                <strong>No orders yet</strong>
                <span>Your purchases will appear here.</span>
              </div>
            )}
          </div>

          <div className="market-popover-wrap">
            <button
              aria-expanded={cartOpen}
              className="header-action cart-action"
              onClick={() => {
                setCartOpen((open) => !open);
                setOrdersOpen(false);
              }}
              type="button"
            >
              <Icon name="cart" size={19} />
              <span>Cart</span>
              <span aria-label={`${cartCount} items`} className="cart-badge">
                {cartCount}
              </span>
            </button>
            {cartOpen && (
              <div className="market-popover cart-popover">
                <strong>Your cart <span>({cartCount})</span></strong>
                {cartItems.length ? (
                  <ul>
                    {cartItems.map((item) => (
                      <li key={item.id}>
                        <span>{item.title}</span>
                        <strong>× {cart[item.id]}</strong>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span>Your cart is empty. Browse products to get started.</span>
                )}
                <small>Checkout is not connected in this preview.</small>
              </div>
            )}
          </div>

          <div className="account-area">
            <span aria-hidden="true" className="market-avatar">{initials || "A"}</span>
            <span className="account-name">{userName}</span>
            <button className="logout-button" onClick={onLogout} type="button">
              Log out
            </button>
          </div>
        </div>
      </header>

      <div className="market-navigation-shell" ref={categoryMenuRef}>
        <nav aria-label="Marketplace navigation" className="market-nav">
          <button
            aria-controls="market-category-menu"
            aria-expanded={categoryMenuOpen}
            className="all-categories"
            onClick={() => setCategoryMenuOpen((open) => !open)}
            ref={categoryButtonRef}
            type="button"
          >
            <Icon name="category" size={17} />
            All Categories
            <Icon className="category-chevron" name="chevron-down" size={14} />
          </button>
          <a href="#shop" onClick={() => setCategoryMenuOpen(false)}>Shop <Icon name="chevron-down" size={14} /></a>
          <a href="#creative" onClick={() => setCategoryMenuOpen(false)}>Creative <Icon name="chevron-down" size={14} /></a>
          <a href="#services" onClick={() => setCategoryMenuOpen(false)}>Services <Icon name="chevron-down" size={14} /></a>
          <a href="#businesses" onClick={() => setCategoryMenuOpen(false)}>Businesses <Icon name="chevron-down" size={14} /></a>
          <a href="#seller" onClick={() => setCategoryMenuOpen(false)}>Become a Seller</a>
          <a href="#businesses" onClick={() => setCategoryMenuOpen(false)}><Icon name="heart" size={16} /> Disability-Owned Businesses</a>
          <a href="#offers" onClick={() => setCategoryMenuOpen(false)}><Icon name="rocket" size={16} /> Offers</a>
        </nav>
        <div
          aria-label="All categories"
          className="market-category-menu"
          hidden={!categoryMenuOpen}
          id="market-category-menu"
          role="region"
        >
          <div className="market-category-menu-inner">
            <div className="category-menu-heading">
              <strong>Explore AbleUp One</strong>
              <span>Discover products, skills, and inclusive businesses.</span>
            </div>
            <div className="category-menu-grid">
              {categoryMenuItems.map((category) => (
                <a
                  className="category-menu-item"
                  href={category.href}
                  key={category.title}
                  onClick={() => setCategoryMenuOpen(false)}
                >
                  <span className="category-menu-icon">
                    <Icon name={category.icon} size={20} />
                  </span>
                  <span className="category-menu-copy">
                    <strong>{category.title}</strong>
                    <small>{category.description}</small>
                  </span>
                  <Icon className="category-menu-arrow" name="arrow-right" size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="market-container">
        <section aria-labelledby="market-hero-title" className="market-hero" id="home">
          <img alt="" className="hero-visual" src={assetUrl("hero-visual.png")} />
          <div className="hero-copy">
            <p className="hero-eyebrow">WELCOME TO ABLEUP ONE</p>
            <h1 id="market-hero-title">One Platform.<br />Many Abilities.</h1>
            <p className="hero-subtitle">Connect <span>·</span> Sell <span>·</span> Work <span>·</span> Earn</p>
            <a className="market-cta" href="#seller">
              Start selling
              <Icon name="arrow-right" size={18} />
            </a>
            <div className="trust-row">
              <span><Icon name="shield" size={16} /> Secure & trusted</span>
              <span><Icon name="heart" size={16} /> Accessible for all</span>
              <span><Icon name="user" size={16} /> Inclusive community</span>
            </div>
          </div>
        </section>

        <section aria-label="Marketplace categories" className="quick-grid" id="categories">
          {categoryCards.map((category) => (
            <a className={`quick-card ${category.tone}`} href={category.href} key={category.title}>
              <span className="quick-icon"><Icon name={category.icon} size={24} /></span>
              <span className="quick-copy">
                <strong>{category.title}</strong>
                <small>{category.subtitle}</small>
              </span>
              <Icon className="quick-arrow" name="arrow-right" size={16} />
            </a>
          ))}
        </section>

        {normalizedQuery && resultCount === 0 && (
          <p className="market-empty" role="status">
            No marketplace results for “{query}”. Try another search.
          </p>
        )}

        {filteredProducts.length > 0 && (
          <section aria-labelledby="products-title" className="market-section" id="shop">
            <div className="market-section-heading">
              <div>
                <p className="section-eyebrow">MADE WITH CARE</p>
                <h2 id="products-title">Featured Products</h2>
                <p>Discover thoughtful finds from talented makers.</p>
              </div>
              <a className="see-all" href="#shop">See all <Icon name="arrow-right" size={16} /></a>
            </div>
            <div className="market-cards">
              {filteredProducts.map((item) => (
                <ProductCard
                  item={item}
                  key={item.id}
                  onAdd={() => addToCart(item.id)}
                  quantity={cart[item.id] ?? 0}
                />
              ))}
            </div>
          </section>
        )}

        {filteredCreative.length > 0 && (
          <section aria-labelledby="creative-title" className="market-section" id="creative">
            <div className="market-section-heading">
              <div>
                <p className="section-eyebrow">MADE TO INSPIRE</p>
                <h2 id="creative-title">Creative Showcase</h2>
                <p>Original work from the AbleUp creative community.</p>
              </div>
              <a className="see-all" href="#creative">Explore creative <Icon name="arrow-right" size={16} /></a>
            </div>
            <div className="market-cards">
              {filteredCreative.map((item) => <ShowcaseCard item={item} key={item.id} kind="creative" />)}
            </div>
          </section>
        )}

        {filteredServices.length > 0 && (
          <section aria-labelledby="services-title" className="market-section" id="services">
            <div className="market-section-heading">
              <div>
                <p className="section-eyebrow">SKILLS THAT MAKE A DIFFERENCE</p>
                <h2 id="services-title">Services</h2>
                <p>Find thoughtful, skilled help for your next project.</p>
              </div>
              <a className="see-all" href="#services">See all <Icon name="arrow-right" size={16} /></a>
            </div>
            <div className="market-cards">
              {filteredServices.map((item) => <ShowcaseCard item={item} key={item.id} kind="service" />)}
            </div>
          </section>
        )}

        {filteredBusinesses.length > 0 && (
          <section aria-labelledby="businesses-title" className="market-section" id="businesses">
            <div className="market-section-heading">
              <div>
                <p className="section-eyebrow">SUPPORT INCLUSIVE ENTREPRENEURS</p>
                <h2 id="businesses-title">Disability-Owned Businesses</h2>
                <p>Meet the people and ideas making a difference.</p>
              </div>
              <a className="see-all" href="#businesses">See all <Icon name="arrow-right" size={16} /></a>
            </div>
            <div className="market-cards">
              {filteredBusinesses.map((item) => <ShowcaseCard item={item} key={item.id} kind="business" />)}
            </div>
          </section>
        )}

        <section aria-labelledby="seller-title" className="market-strip" id="offers">
          <div className="strip-icon"><Icon name="rocket" size={24} /></div>
          <div className="strip-copy" id="seller">
            <p className="section-eyebrow">YOUR TALENT HAS A PLACE HERE</p>
            <h2 id="seller-title">Be part of an inclusive marketplace</h2>
            <p>Grow your business, share your talent, and create new opportunities.</p>
          </div>
          <a className="market-cta" href="#categories">
            Become a seller
            <Icon name="arrow-right" size={18} />
          </a>
          <div className="strip-trust">
            <span><Icon name="shield" size={15} /> Trusted platform</span>
            <span><Icon name="headphones" size={15} /> Here to help</span>
            <span><Icon name="globe" size={15} /> Made for everyone</span>
          </div>
        </section>
      </div>

      <footer className="market-footer">
        <div className="footer-inner">
          <a aria-label="AbleUp One home" className="footer-brand" href="#home">
            <img alt="" src={assetUrl("logo.png")} />
            <span>One Platform. Many Abilities.</span>
          </a>
          <nav aria-label="Footer navigation">
            <a href="#shop">Shop</a>
            <a href="#creative">Creative</a>
            <a href="#services">Services</a>
            <a href="#businesses">Businesses</a>
            <a href="#seller">Become a Seller</a>
          </nav>
          <p>© 2026 AbleUp One. All rights reserved.</p>
          <small className="market-preview-note">
            Preview only · Catalog content is sample data; checkout is not connected.
          </small>
        </div>
      </footer>
    </main>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
      <path
        d="M2.4 12s3.5-5.3 9.6-5.3S21.6 12 21.6 12 18.1 17.3 12 17.3 2.4 12 2.4 12Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="2.8" stroke="currentColor" strokeWidth="1.7" />
      {!open && <path d="M4 20 20 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />}
    </svg>
  );
}

export default function App() {
  const pageRef = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("there");

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const context = gsap.context(() => {
      if (isAuthenticated) {
        gsap.fromTo(
          [".market-header", ".market-nav", ".market-hero", ".quick-card", ".market-section", ".market-strip"],
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power3.out" },
        );
      } else {
        const entrance = gsap.timeline({ defaults: { ease: "power3.out" } });

        entrance
          .fromTo(
            ".brand-logo",
            { autoAlpha: 0, y: -16 },
            { autoAlpha: 1, y: 0, duration: 0.65 },
          )
          .fromTo(
            ".auth-panel",
            { autoAlpha: 0, y: 32 },
            { autoAlpha: 1, y: 0, duration: 0.7 },
            "-=0.35",
          )
          .fromTo(
            [".tabs", ".field", ".form-links", ".submit-button", ".otp-button"],
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08 },
            "-=0.3",
          );
      }
    }, page);

    return () => context.revert();
  }, [isAuthenticated]);

  const selectMode = (nextMode: Mode) => {
    setMode(nextMode);
    setMessage("");
    setShowPassword(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const identifier = String(form.get("identifier") ?? "").trim();
    const password = String(form.get("password") ?? "");

    if (!identifier || !password) {
      setMessage("Please complete all fields.");
      return;
    }

    if (mode === "signup" && password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    const nameFromIdentifier = identifier
      .split("@")[0]
      .replace(/[._-]+/g, " ")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");

    setUserName(/^\+?\d+$/.test(nameFromIdentifier.replace(/\s/g, "")) ? "there" : nameFromIdentifier || "there");
    setMessage("");
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setMode("login");
    setShowPassword(false);
    setMessage("");
  };

  if (isAuthenticated) {
    return <MarketplaceHome onLogout={handleLogout} pageRef={pageRef} userName={userName} />;
  }

  return (
    <main className="auth-page" ref={pageRef}>
      <section className="auth-card" aria-label="AbleUp One authentication">
        <header className="brand" aria-label="AbleUp One">
          <img className="brand-logo" alt="AbleUp One" src={assetUrl("logo.png")} />
        </header>

        <div className="auth-panel">
          <div className="auth-content">
            <div className="tabs" role="tablist" aria-label="Authentication options">
              {(["login", "signup"] as const).map((tab) => (
                <button
                  aria-selected={mode === tab}
                  className={mode === tab ? "tab active" : "tab"}
                  key={tab}
                  onClick={() => selectMode(tab)}
                  role="tab"
                  type="button"
                >
                  {tab === "login" ? "Login" : "Sign-up"}
                </button>
              ))}
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <label className="field">
                <span className="sr-only">Email ID or phone number</span>
                <input
                  autoComplete={mode === "login" ? "username" : "email"}
                  name="identifier"
                  placeholder="Email ID or phone number"
                  type="text"
                />
              </label>

              <label className="field password-field">
                <span className="sr-only">Password</span>
                <input
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  name="password"
                  placeholder="Password"
                  type={showPassword ? "text" : "password"}
                />
                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="password-toggle"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <EyeIcon open={showPassword} />
                </button>
              </label>

              <div className="form-links">
                {mode === "login" && (
                  <button
                    onClick={() => setMessage("Password recovery instructions requested.")}
                    type="button"
                  >
                    Forgot password?
                  </button>
                )}
                <button onClick={() => setMessage("Help request opened.")} type="button">
                  Need Help?
                </button>
              </div>

              <div className="form-message" role="status" aria-live="polite">
                {message}
              </div>

              <button className="submit-button" type="submit">
                {mode === "login" ? "Login" : "Sign-up"}
              </button>
            </form>

            {mode === "login" && (
              <button
                className="otp-button"
                onClick={() => setMessage("OTP login selected.")}
                type="button"
              >
                Login with OTP
              </button>
            )}
            <p className="auth-preview-note">
              Preview mode · Any non-empty sign-in opens the marketplace.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
