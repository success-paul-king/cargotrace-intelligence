import brandIcon from '../favicon.svg?no-inline';
import { useEffect, useState } from "react";
import { useLocation, Routes, Route, Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Activity,
  Package,
  Truck,
  ChartNoAxesCombined,
  Globe2,
  Check,
  Mail,
  MapPin,
  Clock3,
} from "lucide-react";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import Technology from "./pages/Technology.jsx";
import Pricing from "./pages/Pricing.jsx";
import Blog from "./pages/Blog.jsx";
import About from "./pages/About.jsx";
import Careers from "./pages/Careers.jsx";
import Login from "./pages/Login.jsx";
import Contact from "./pages/Contact.jsx";
import Legal from "./pages/Legal.jsx";
import Dashboard from "./pages/Dashboard.jsx";
const nav = [
  ["Product", "/product"],
  ["Technology", "/technology"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
];
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <Link className="brand" to="/" onClick={() => { setOpen(false); window.scrollTo(0, 0); }}>
        <img className="logo" src={brandIcon} alt="" />
        <span>
          Logisentra <b>Intelligence</b>
        </span>
      </Link>
      <button className="mobile" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav open" : "nav"}>
        {nav.map(([n, p]) => (
          <NavLink key={p} to={p} onClick={() => setOpen(false)}>
            {n}
          </NavLink>
        ))}
        <Link to="/login" onClick={() => setOpen(false)}>
          Log in
        </Link>
        <Link className="btn small" onClick={() => setOpen(false)} to="/contact">
          Get a quote <ArrowUpRight size={15} />
        </Link>
      </nav>
    </header>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footerline">
        <Link className="brand" to="/">
          <img className="logo" src={brandIcon} alt="" />
          <span>
            Logisentra <b>Intelligence</b>
          </span>
        </Link>
        <span>Clarity for every mile.</span>
      </div>
      <div className="footerline bottom">
        <span>© 2026 Logisentra Intelligence</span>
        <span>
          <Link to="/signup">Sign up</Link>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" title="Temporary link to LinkedIn homepage">Company LinkedIn</a>
          <Link to="/blog">Blog</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/legal">Privacy & Terms</Link>
        </span>
      </div>
    </footer>
  );
}
function Shell({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arrived");
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.12});
    document.querySelectorAll("main .cards article, main .module, main .signal, main .pipeline article, main .sectionhead, main .cta, .aboutpage :is(.about-copy, .about-visual, .about-definition, .about-capability, .about-process-intro, .about-flow article, .about-principle-list article, .about-founder-card, .about-leadership-heading, .about-honesty)").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Shell>
            <Home />
          </Shell>
        }
      />
      <Route
        path="/product"
        element={
          <Shell>
            <Product />
          </Shell>
        }
      />
      <Route
        path="/technology"
        element={
          <Shell>
            <Technology />
          </Shell>
        }
      />
      <Route
        path="/pricing"
        element={
          <Shell>
            <Pricing />
          </Shell>
        }
      />
      <Route
        path="/blog"
        element={
          <Shell>
            <Blog />
          </Shell>
        }
      />
      <Route
        path="/about"
        element={
          <Shell>
            <About />
          </Shell>
        }
      />
      <Route
        path="/careers"
        element={
          <Shell>
            <Careers />
          </Shell>
        }
      />
      <Route path="/signup" element={<Shell><Login key="signup" mode="signup" /></Shell>} />
      <Route path="/login"
        element={
          <Shell>
            <Login />
          </Shell>
        }
      />
      <Route
        path="/contact"
        element={
          <Shell>
            <Contact />
          </Shell>
        }
      />
      <Route
        path="/legal"
        element={
          <Shell>
            <Legal />
          </Shell>
        }
      />
      <Route
        path="/dashboard"
        element={
          <Shell>
            <Dashboard />
          </Shell>
        }
      />
      <Route
        path="*"
        element={
          <Shell>
            <main className="wrap section">
              <h1>Page not found.</h1>
              <Link className="btn" to="/">
                Return home <ArrowRight />
              </Link>
            </main>
          </Shell>
        }
      />
    </Routes>
  );
}
