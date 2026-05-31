:root {
  --rf-ink: #19120d;
  --rf-coffee: #2b2018;
  --rf-rust: #c85f28;
  --rf-orange: #e7792b;
  --rf-cream: #f5ead7;
  --rf-paper: #fffaf1;
  --rf-denim: #23364b;
  --rf-sage: #687765;
  --rf-gold: #c7a365;
  --rf-muted: #73675c;
  --rf-line: rgba(25, 18, 13, 0.13);
  --rf-light-line: rgba(255, 250, 241, 0.2);
  --rf-shadow: 0 24px 70px rgba(25, 18, 13, 0.16);
  --rf-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  color: var(--rf-ink);
  background: var(--rf-cream);
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.55;
}

img,
svg {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
select,
textarea {
  font: inherit;
}

.rf-visually-hidden,
.rf-skip {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

.rf-skip:focus {
  width: auto;
  height: auto;
  margin: 12px;
  padding: 12px 16px;
  clip: auto;
  color: var(--rf-paper);
  background: var(--rf-ink);
  z-index: 99;
}

.rf-header {
  position: sticky;
  top: 0;
  z-index: 30;
  color: var(--rf-paper);
  background: rgba(25, 18, 13, 0.9);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--rf-light-line);
}

.rf-announcement {
  display: flex;
  justify-content: center;
  gap: 14px;
  padding: 9px 18px;
  color: var(--rf-cream);
  background: linear-gradient(90deg, var(--rf-rust), var(--rf-denim));
  font-size: 0.76rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.rf-announcement a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.rf-nav {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 30px;
  padding: 17px clamp(18px, 4vw, 64px);
}

.rf-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-weight: 950;
  letter-spacing: 0;
}

.rf-brand-mark {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  color: var(--rf-ink);
  background: var(--rf-orange);
  border: 2px solid rgba(255, 250, 241, 0.5);
  box-shadow: 7px 7px 0 rgba(255, 250, 241, 0.16);
}

.rf-menu {
  display: flex;
  justify-content: center;
  gap: clamp(18px, 3vw, 38px);
  font-size: 0.78rem;
  font-weight: 900;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.rf-menu a {
  opacity: 0.82;
  transition: color 180ms ease, opacity 180ms ease;
}

.rf-menu a:hover {
  color: var(--rf-orange);
  opacity: 1;
}

.rf-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rf-icon-link,
.rf-menu-toggle {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  position: relative;
  color: var(--rf-paper);
  background: rgba(255, 250, 241, 0.08);
  border: 1px solid var(--rf-light-line);
}

.rf-icon-link svg {
  width: 20px;
  fill: currentColor;
}

.rf-cart-count {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 20px;
  height: 20px;
  display: grid;
  place-items: center;
  color: var(--rf-ink);
  background: var(--rf-orange);
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 900;
}

.rf-menu-toggle {
  display: none;
  gap: 4px;
}

.rf-menu-toggle span {
  width: 18px;
  height: 2px;
  background: currentColor;
}

.rf-mobile-menu {
  display: none;
}

.rf-hero {
  min-height: 86vh;
  position: relative;
  display: grid;
  align-items: center;
  overflow: hidden;
  color: var(--rf-paper);
  background: var(--rf-ink);
}

.rf-hero-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.rf-hero-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, rgba(25, 18, 13, 0.9), rgba(25, 18, 13, 0.64) 46%, rgba(25, 18, 13, 0.06)),
    linear-gradient(0deg, rgba(25, 18, 13, 0.48), transparent 55%);
}

.rf-hero-inner {
  position: relative;
  z-index: 1;
  width: min(100% - 36px, 1240px);
  margin: 0 auto;
  padding: 90px 0;
}

.rf-kicker {
  margin: 0 0 16px;
  color: var(--rf-orange);
  font-size: 0.76rem;
  font-weight: 950;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.rf-hero h1,
.rf-section-head h1,
.rf-section-head h2,
.rf-editorial h2,
.rf-lookbook h2,
.rf-product-detail h1 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  letter-spacing: 0;
}

.rf-hero h1 {
  max-width: 760px;
  font-size: clamp(4rem, 8vw, 8.3rem);
  line-height: 0.88;
}

.rf-hero p:not(.rf-kicker) {
  max-width: 560px;
  margin: 26px 0 0;
  color: rgba(255, 250, 241, 0.82);
  font-size: clamp(1.05rem, 1.5vw, 1.26rem);
}

.rf-hero-actions,
.rf-section-head,
.rf-product-info,
.rf-cart-summary {
  display: flex;
  align-items: center;
}

.rf-hero-actions {
  gap: 14px;
  flex-wrap: wrap;
  margin-top: 34px;
}

.rf-button,
.rf-card-form button,
.rf-soldout,
.rf-newsletter-form button {
  position: relative;
  min-height: 50px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 0 22px;
  border: 1px solid transparent;
  border-radius: 8px;
  font-size: 0.78rem;
  font-weight: 950;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform 180ms ease, background 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
}

.rf-button::before,
.rf-card-form button::before,
.rf-newsletter-form button::before {
  content: "";
  position: absolute;
  inset: -70% auto -70% -90%;
  width: 70%;
  background: linear-gradient(110deg, transparent, rgba(255, 255, 255, 0.62), transparent);
  transform: rotate(18deg);
  transition: left 540ms var(--rf-ease);
}

.rf-button:hover::before,
.rf-card-form button:hover::before,
.rf-newsletter-form button:hover::before {
  left: 130%;
}

.rf-button:hover,
.rf-card-form button:hover,
.rf-newsletter-form button:hover {
  transform: translateY(-2px);
}

.rf-button-primary,
.rf-card-form button,
.rf-newsletter-form button {
  color: var(--rf-ink);
  background: linear-gradient(135deg, #f29a45, var(--rf-orange));
  border-color: rgba(25, 18, 13, 0.18);
  box-shadow: 0 16px 34px rgba(200, 95, 40, 0.25), inset 0 1px 0 rgba(255, 250, 241, 0.35);
}

.rf-button-secondary {
  color: var(--rf-paper);
  background: rgba(255, 250, 241, 0.08);
  border-color: rgba(255, 250, 241, 0.32);
}

.rf-props {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--rf-line);
  border-top: 1px solid var(--rf-line);
  border-bottom: 1px solid var(--rf-line);
}

.rf-prop {
  padding: clamp(28px, 5vw, 54px);
  background: var(--rf-paper);
}

.rf-prop span {
  color: var(--rf-rust);
  font-weight: 950;
  letter-spacing: 0.12em;
}

.rf-prop h2 {
  margin: 34px 0 12px;
  font-size: 1.25rem;
}

.rf-prop p,
.rf-section-head p,
.rf-product-info,
.rf-rte,
.rf-editorial p,
.rf-lookbook p {
  color: var(--rf-muted);
}

.rf-section,
.rf-product-page,
.rf-editorial,
.rf-lookbook {
  width: min(100% - 36px, 1240px);
  margin: 0 auto;
  padding: clamp(70px, 9vw, 120px) 0;
}

.rf-section-head {
  justify-content: space-between;
  gap: 28px;
  margin-bottom: 36px;
}

.rf-section-head h1,
.rf-section-head h2,
.rf-product-detail h1 {
  font-size: clamp(2.5rem, 5vw, 5.4rem);
  line-height: 0.95;
}

.rf-section-head a {
  color: var(--rf-ink);
  border-bottom: 2px solid var(--rf-orange);
  font-weight: 900;
}

.rf-product-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px;
}

.rf-product-card {
  background: var(--rf-paper);
  border: 1px solid var(--rf-line);
  box-shadow: 0 14px 40px rgba(25, 18, 13, 0.08);
}

.rf-product-media {
  display: block;
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: linear-gradient(135deg, #fffaf1, #eadbc6);
}

.rf-product-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 16px;
  transition: transform 450ms var(--rf-ease);
}

.rf-product-card:hover .rf-product-image {
  transform: scale(1.045);
}

.rf-product-placeholder {
  height: 100%;
  display: grid;
  place-items: center;
  color: var(--rf-rust);
  font-size: 4rem;
  font-weight: 950;
}

.rf-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 8px 10px;
  color: var(--rf-paper);
  background: var(--rf-ink);
  font-size: 0.7rem;
  font-weight: 950;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.rf-product-info {
  min-height: 168px;
  align-items: flex-start;
  flex-direction: column;
  gap: 12px;
  padding: 18px;
}

.rf-product-title {
  color: var(--rf-ink);
  font-weight: 900;
  line-height: 1.2;
}

.rf-price {
  display: flex;
  gap: 10px;
  align-items: center;
  color: var(--rf-rust);
  font-weight: 950;
}

.rf-price s {
  color: var(--rf-muted);
}

.rf-card-form,
.rf-card-form button,
.rf-soldout {
  width: 100%;
}

.rf-soldout {
  color: var(--rf-muted);
  background: transparent;
  border-color: var(--rf-line);
}

.rf-editorial {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 1px;
  background: var(--rf-line);
  border: 1px solid var(--rf-line);
  box-shadow: var(--rf-shadow);
  padding: 0;
}

.rf-editorial-media,
.rf-editorial-copy {
  background: var(--rf-paper);
}

.rf-editorial-media img {
  width: 100%;
  height: 100%;
  min-height: 560px;
  object-fit: cover;
}

.rf-collection-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.rf-collection-card {
  display: grid;
  min-height: 420px;
  overflow: hidden;
  background: var(--rf-paper);
  border: 1px solid var(--rf-line);
  box-shadow: 0 16px 44px rgba(25, 18, 13, 0.1);
}

.rf-collection-media {
  position: relative;
  min-height: 260px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: linear-gradient(135deg, #fffaf1, #eadbc6);
}

.rf-collection-media img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 18px;
  transition: transform 500ms var(--rf-ease);
}

.rf-collection-card:hover .rf-collection-media img {
  transform: scale(1.04);
}

.rf-collection-media span {
  color: var(--rf-rust);
  font-size: 4rem;
  font-weight: 950;
}

.rf-collection-info {
  padding: 24px;
}

.rf-collection-info p {
  margin: 0 0 12px;
  color: var(--rf-rust);
  font-size: 0.76rem;
  font-weight: 950;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.rf-collection-info h2,
.rf-collection-info h3 {
  margin: 0 0 18px;
  color: var(--rf-ink);
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.8rem, 3vw, 3rem);
  line-height: 1;
}

.rf-collection-info span {
  display: inline-flex;
  color: var(--rf-ink);
  border-bottom: 2px solid var(--rf-orange);
  font-weight: 950;
}

.rf-search-hero {
  padding: clamp(34px, 6vw, 70px);
  color: var(--rf-paper);
  background:
    radial-gradient(circle at 78% 18%, rgba(231, 121, 43, 0.3), transparent 34%),
    linear-gradient(135deg, rgba(25, 18, 13, 0.98), rgba(43, 32, 24, 0.92));
  border: 1px solid var(--rf-line);
  box-shadow: var(--rf-shadow);
}

.rf-search-hero h1 {
  max-width: 760px;
  margin: 0 0 28px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.7rem, 5vw, 5.6rem);
  line-height: 0.95;
}

.rf-search-form {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
  max-width: 760px;
}

.rf-search-form input {
  min-height: 56px;
  padding: 0 18px;
  color: var(--rf-ink);
  background: var(--rf-paper);
  border: 1px solid rgba(255, 250, 241, 0.45);
  border-radius: 8px;
}

.rf-search-heading {
  margin-top: 54px;
}

.rf-editorial-copy {
  padding: clamp(32px, 6vw, 72px);
  align-content: center;
}

.rf-editorial h2,
.rf-lookbook h2 {
  font-size: clamp(2.25rem, 4vw, 4.7rem);
  line-height: 0.98;
}

.rf-lookbook {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 34px;
  align-items: center;
}

.rf-lookbook img {
  border: 1px solid var(--rf-line);
  box-shadow: var(--rf-shadow);
}

.rf-template {
  min-height: 60vh;
}

.rf-product-page {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(360px, 0.92fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}

.rf-product-gallery {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.rf-product-page-image {
  width: 100%;
  max-height: 560px;
  aspect-ratio: 4 / 5;
  object-fit: contain;
  padding: 18px;
  background: #fffaf1;
  border: 1px solid var(--rf-line);
}

.rf-product-detail {
  position: sticky;
  top: 118px;
  padding: clamp(26px, 4vw, 44px);
  background: var(--rf-paper);
  border: 1px solid var(--rf-line);
  box-shadow: var(--rf-shadow);
}

.rf-product-price {
  margin: 18px 0 24px;
  font-size: 1.35rem;
}

.rf-product-form {
  display: grid;
  gap: 12px;
}

.rf-product-form label {
  font-size: 0.76rem;
  font-weight: 950;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.rf-product-form select,
.rf-product-form input,
.rf-newsletter-form input {
  width: 100%;
  min-height: 50px;
  padding: 0 14px;
  color: var(--rf-ink);
  background: #fffdf7;
  border: 1px solid var(--rf-line);
}

.rf-atc {
  width: 100%;
  margin-top: 10px;
}

.rf-product-meta {
  display: grid;
  gap: 1px;
  margin: 28px 0;
  background: var(--rf-line);
  border: 1px solid var(--rf-line);
}

.rf-product-meta div {
  padding: 14px;
  background: #fffdf7;
}

.rf-product-meta strong,
.rf-product-meta span {
  display: block;
}

.rf-product-meta span {
  color: var(--rf-muted);
  font-size: 0.9rem;
}

.rf-cart {
  display: grid;
  gap: 18px;
}

.rf-cart-item {
  display: grid;
  grid-template-columns: 110px 1fr auto;
  gap: 18px;
  align-items: center;
  padding: 18px;
  background: var(--rf-paper);
  border: 1px solid var(--rf-line);
}

.rf-cart-item img {
  aspect-ratio: 1;
  object-fit: cover;
}

.rf-cart-item input {
  width: 80px;
  min-height: 40px;
  border: 1px solid var(--rf-line);
}

.rf-cart-summary {
  justify-content: flex-end;
  gap: 14px;
  flex-wrap: wrap;
  padding: 22px;
  background: var(--rf-paper);
  border: 1px solid var(--rf-line);
}

.rf-checkout-note {
  width: 100%;
  margin: 0 0 8px;
  color: var(--rf-muted);
  text-align: right;
}

.rf-empty {
  padding: 40px;
  background: var(--rf-paper);
  border: 1px solid var(--rf-line);
}

.rf-footer {
  display: grid;
  grid-template-columns: 1.1fr 0.65fr 1fr;
  gap: 34px;
  padding: clamp(40px, 6vw, 74px) clamp(18px, 4vw, 64px) 28px;
  color: var(--rf-paper);
  background: var(--rf-ink);
}

.rf-footer p {
  max-width: 420px;
  color: rgba(255, 250, 241, 0.72);
}

.rf-footer-links {
  display: grid;
  gap: 12px;
}

.rf-footer-links a {
  color: rgba(255, 250, 241, 0.78);
  font-weight: 800;
}

.rf-newsletter-form {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
}

.rf-footer-bottom {
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding-top: 28px;
  border-top: 1px solid var(--rf-light-line);
  color: rgba(255, 250, 241, 0.56);
  font-size: 0.88rem;
}

@media (max-width: 980px) {
  .rf-nav {
    grid-template-columns: auto auto;
  }

  .rf-menu {
    display: none;
  }

  .rf-menu-toggle {
    display: grid;
  }

  .rf-mobile-menu {
    display: grid;
    max-height: 0;
    overflow: hidden;
    background: var(--rf-coffee);
    border-top: 1px solid var(--rf-light-line);
    transition: max-height 260ms var(--rf-ease);
  }

  .rf-mobile-menu.is-open {
    max-height: 420px;
  }

  .rf-mobile-menu a {
    padding: 18px;
    border-bottom: 1px solid var(--rf-light-line);
    font-weight: 900;
    text-transform: uppercase;
    letter-spacing: 0.09em;
  }

  .rf-product-grid,
  .rf-collection-grid,
  .rf-props,
  .rf-editorial,
  .rf-lookbook,
  .rf-product-page,
  .rf-footer {
    grid-template-columns: 1fr 1fr;
  }

  .rf-product-detail {
    position: static;
  }
}

@media (max-width: 680px) {
  .rf-announcement {
    align-items: center;
    flex-direction: column;
    gap: 4px;
    text-align: center;
  }

  .rf-nav {
    padding-inline: 14px;
  }

  .rf-brand-mark {
    width: 38px;
    height: 38px;
  }

  .rf-hero {
    min-height: 78vh;
  }

  .rf-hero h1 {
    max-width: 10ch;
    font-size: clamp(3.2rem, 18vw, 4.7rem);
  }

  .rf-product-grid,
  .rf-collection-grid,
  .rf-props,
  .rf-editorial,
  .rf-lookbook,
  .rf-product-page,
  .rf-footer,
  .rf-product-gallery {
    grid-template-columns: 1fr;
  }

  .rf-section-head,
  .rf-cart-item,
  .rf-footer-bottom {
    align-items: flex-start;
    flex-direction: column;
  }

  .rf-cart-item {
    grid-template-columns: 1fr;
  }

  .rf-editorial-media img {
    min-height: 360px;
  }

  .rf-newsletter-form {
    grid-template-columns: 1fr;
  }

  .rf-search-form {
    grid-template-columns: 1fr;
  }
}
