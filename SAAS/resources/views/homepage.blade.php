<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Loyal Spare Parts Ltd | Trusted Parts. Loyal Service.</title>
  <meta name="description" content="Loyal Spare Parts Ltd is a Kigali-based automotive spare parts company serving vehicle owners, mechanics, and garages with verified, high-quality spare parts." />
  <meta name="theme-color" content="#0d375b" />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;700;800&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{{ asset('assets/css/styles.css') }}" />
</head>
<body>
  <div class="topbar">
    <div class="container topbar__inner">
      <span>Nyabugogo, Kigali, Rwanda</span>
      <a href="https://wa.me/250787528801" target="_blank" rel="noopener">WhatsApp: +250 787 528 801</a>
    </div>
  </div>

  <header class="header" id="home">
    <div class="container nav">
      <a class="brand" href="#home">
        <img src="{{ asset('assets/img/logo-horizontal.png') }}" alt="Loyal Spare Parts logo" />
      </a>
      <button class="nav-toggle" aria-label="Open Menu">☰</button>
      <nav class="nav-menu">
        <a href="#about">About</a>
        <a href="#categories">Categories</a>
        <a href="#why-us">Why Us</a>
        <a href="#contact">Contact</a>
        <a class="btn btn--sm" href="https://wa.me/250787528801" target="_blank" rel="noopener">Order on WhatsApp</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="hero__bg"></div>
      <div class="container hero__grid">
        <div class="hero__content reveal">
          <span class="eyebrow">Trusted automotive spare parts in Kigali</span>
          <h1>Quality spare parts for vehicles, mechanics, and garages.</h1>
          <p>
            Loyal Spare Parts Ltd makes buying auto spare parts simple, transparent, and reliable through expert support, verified products, and convenient ordering.
          </p>
          <div class="hero__actions">
            <a class="btn" href="https://wa.me/250787528801" target="_blank" rel="noopener">Chat on WhatsApp</a>
            <a class="btn btn--ghost" href="#categories">Explore Categories</a>
          </div>
          <div class="hero__stats">
            <div><strong>Verified</strong><span>Quality parts</span></div>
            <div><strong>Fast</strong><span>Order response</span></div>
            <div><strong>Trusted</strong><span>Loyal service</span></div>
          </div>
        </div>
        <div class="hero__card reveal reveal-delay">
          <div class="floating-card card card--accent">
            <h3>Need parts quickly?</h3>
            <p>Send your part name, vehicle model, or photo on WhatsApp for faster assistance.</p>
            <a href="https://wa.me/250787528801" target="_blank" rel="noopener">Start Order →</a>
          </div>
          <div class="hero__logo-wrap">
            <img src="{{ asset('assets/img/logo-stacked.png') }}" alt="Loyal Spare Parts emblem" class="hero__logo-spin" />
          </div>
        </div>
      </div>
    </section>

    <section class="section section--light" id="about">
      <div class="container split">
        <div class="reveal">
          <span class="section-tag">About Us</span>
          <h2>Trusted Parts. Loyal Service.</h2>
          <p>
            Loyal Spare Parts Ltd is a Kigali-based automotive spare parts company serving vehicle owners, mechanics, and garages with verified, high-quality spare parts at fair and honest prices.
          </p>
          <p>
            We combine integrity, innovation, and customer trust with modern online solutions to support easy ordering and dependable service.
          </p>
        </div>
        <div class="grid-cards reveal reveal-delay">
          <article class="card info-card">
            <h3>Mission</h3>
            <p>To simplify buying auto spare parts through transparency, trust, and innovative online solutions.</p>
          </article>
          <article class="card info-card">
            <h3>Vision</h3>
            <p>Rwanda's #1 trusted platform for automotive spare parts by 2030.</p>
          </article>
          <article class="card info-card full">
            <h3>What We Value</h3>
            <ul>
              <li>Integrity</li>
              <li>Quality</li>
              <li>Convenience</li>
              <li>Innovation</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section class="section" id="categories">
      <div class="container">
        <div class="section-head reveal">
          <span class="section-tag">Product Focus</span>
          <h2>Popular spare parts categories</h2>
          <p>Structured for quick browsing and fast WhatsApp ordering.</p>
        </div>
        <div class="cards cards--4">
          <article class="card category reveal">
            <div class="icon">⚙</div>
            <h3>Suspension Parts</h3>
            <p>Shock absorbers, arms, bushes, links, and related components.</p>
          </article>
          <article class="card category reveal reveal-delay-1">
            <div class="icon">🛢</div>
            <h3>Filters & Service Parts</h3>
            <p>Oil filters, air filters, service kits, and maintenance essentials.</p>
          </article>
          <article class="card category reveal reveal-delay-2">
            <div class="icon">🧰</div>
            <h3>Engine Components</h3>
            <p>Selected engine parts and supporting performance components.</p>
          </article>
          <article class="card category reveal reveal-delay-3">
            <div class="icon">🚗</div>
            <h3>General Auto Parts</h3>
            <p>Reliable parts for daily vehicle repair and garage requirements.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section--dark" id="why-us">
      <div class="container">
        <div class="section-head reveal">
          <span class="section-tag">Why Choose Us</span>
          <h2>Built on trust and convenience</h2>
        </div>
        <div class="timeline">
          <div class="timeline__item reveal">
            <span>01</span>
            <h3>Verified Parts</h3>
            <p>We focus on dependable, high-quality parts that support performance and reliability.</p>
          </div>
          <div class="timeline__item reveal reveal-delay-1">
            <span>02</span>
            <h3>Transparent Service</h3>
            <p>Clear communication and honest support help customers buy with confidence.</p>
          </div>
          <div class="timeline__item reveal reveal-delay-2">
            <span>03</span>
            <h3>Simple Ordering</h3>
            <p>Use WhatsApp and social platforms to ask, confirm, and place your order quickly.</p>
          </div>
          <div class="timeline__item reveal reveal-delay-3">
            <span>04</span>
            <h3>Modern Brand Presence</h3>
            <p>Strong digital visibility helps garages, mechanics, and customers reach us faster.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--light">
      <div class="container cta reveal">
        <div>
          <span class="section-tag">Quick Order</span>
          <h2>Need help finding the right part?</h2>
          <p>Contact Loyal Spare Parts on WhatsApp and share your vehicle model, part name, or product photo.</p>
        </div>
        <a class="btn" href="https://wa.me/250787528801" target="_blank" rel="noopener">Order on WhatsApp</a>
      </div>
    </section>

    <section class="section" id="contact">
      <div class="container contact-grid">
        <div class="reveal">
          <span class="section-tag">Contact</span>
          <h2>Connect with Loyal Spare Parts</h2>
          <p>Reach us on social platforms or WhatsApp for enquiries and orders.</p>
          <div class="contact-list">
            <a href="https://wa.me/250787528801" target="_blank" rel="noopener">WhatsApp: +250 787 528 801</a>
            <a href="https://web.facebook.com/loyalspareparts" target="_blank" rel="noopener">Facebook</a>
            <a href="https://www.instagram.com/loyal_spare_parts_ltd/" target="_blank" rel="noopener">Instagram</a>
            <a href="https://www.tiktok.com/@loyal_spare_parts_ltd" target="_blank" rel="noopener">TikTok</a>
          </div>
        </div>
        <div class="card contact-card reveal reveal-delay">
          <img src="{{ asset('assets/img/logo-horizontal.png') }}" alt="Loyal Spare Parts" />
          <p><strong>Motto:</strong> Trusted Parts. Loyal Service.</p>
          <p><strong>Location:</strong> Nyabugogo, Kigali, Rwanda</p>
          <p><strong>Best CTA:</strong> WhatsApp ordering and social media enquiries.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer__inner">
      <img src="{{ asset('assets/img/logo-horizontal.png') }}" alt="Loyal Spare Parts logo" />
      <p>© 2026 Loyal Spare Parts Ltd. All rights reserved.</p>
    </div>
  </footer>

  <a class="whatsapp-float" href="https://wa.me/250787528801" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">WhatsApp</a>
  <script src="{{ asset('assets/js/main.js') }}"></script>
</body>
</html>
