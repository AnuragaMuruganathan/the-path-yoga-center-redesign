import Image from "next/image";
import Header from "@/components/Header";

const bookingUrl = "https://momence.com/The-Path";
const whatsappUrl = "https://wa.me/6287753863795";

const classes = [
  ["Vinyasa", "Dynamic, intelligent flow"],
  ["Hatha", "Strength, alignment and steadiness"],
  ["Yin", "Stillness and deeper mobility"],
  ["Power", "A stronger physical practice"],
  ["Restorative", "Rest for your nervous system"],
  ["Mat Pilates", "Controlled strength and tone"],
];

const trainings = [
  ["200 Hour Vinyasa Yoga Teacher Training", "15 February 2027"],
  ["Wild Soul Breathwork & Somatics", "26 November 2026"],
  ["60hr Yin Yoga & 5 Elements of TCM", "2 December 2026"],
  ["50hr Hands-On Adjustment Training", "20 January 2027"],
  ["50hr Applied Neuro Yoga", "3 May 2027"],
  ["50hr Yin Yoga & Fascia Intelligence", "14 June 2027"],
];

const shalas = [
  {
    name: "Moksha",
    type: "Indoor shala",
    image: "/images/indoor-shala.webp",
    capacity: "40 people, Air-conditioned",
    hourly: "IDR 650,000 / hour",
    daily: "IDR 5,000,000 / full day",
  },
  {
    name: "Kaivalya",
    type: "Outdoor shala",
    image: "/images/outdoor-shala.webp",
    capacity: "40 people, Natural ventilation",
    hourly: "IDR 750,000 / hour",
    daily: "IDR 6,000,000 / full day",
  },
  {
    name: "Third Shala",
    type: "Indoor shala",
    image: "/images/third-shala.webp",
    capacity: "20 people, Air-conditioned",
    hourly: "IDR 650,000 / hour",
    daily: "IDR 5,000,000 / full day",
  },
];

const packages = [
  { name: "Basic", classes: "5 class pack", price: "IDR 750,000", link: "https://momence.com/The-Path/membership/5-Class-Pack/75646" },
  { name: "Intermediate", classes: "10 class pack", price: "IDR 1,350,000", link: "https://momence.com/The-Path/membership/10-Class-Pack/32532" },
  { name: "Advanced", classes: "20 class pack", price: "IDR 2,400,000", link: "https://momence.com/The-Path/membership/20-Class-Pack/32533" },
  { name: "Unlimited", classes: "Monthly attendance", price: "IDR 2,200,000", link: "https://momence.com/The-Path/membership/New-One-Month-Unlimited-2025/498506" },
];

const testimonials = [
  {
    quote: "The morning power flow classes are amazing and a great way to start the day. The yoga deck is beautiful and surrounded by nature.",
    name: "Stefanie",
  },
  {
    quote: "Clear instructions, a beautifully designed Vinyasa flow and such a special energy. Highly recommend!",
    name: "Jenny",
  },
  {
    quote: "The quality of teaching, kindness of the staff and variety of classes keep me coming back every time.",
    name: "Amèlie",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="home" className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">Ancient wisdom.<br />Modern evolution.</h1>
            <p className="hero-intro">Yoga, breathwork and recovery for modern life in Pererenan, Canggu.</p>
            <div className="button-row">
              <a className="button button-light" href={bookingUrl} target="_blank" rel="noreferrer">Book a class <span aria-hidden="true">↗</span></a>
              <a className="text-link text-link-light" href="#trainings">Explore trainings <span aria-hidden="true">↓</span></a>
            </div>
            <div className="hero-practices" aria-label="Our core practices">
              <span>Movement</span><span>Breath</span><span>Recovery</span>
            </div>
          </div>
          <div className="hero-media">
            <Image src="/images/hero.webp" alt="Teacher guiding a yoga class at The Path" fill priority sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
        </section>

        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="section-inner about-grid">
            <div className="about-copy">
              <h2 id="about-title">A wellness center in Canggu</h2>
              <p>PATH brings movement, breath and recovery together in one considered practice.</p>
              <div className="pillar-list">
                <div><h3>Movement</h3><p>Build strength, mobility and embodied presence.</p></div>
                <div><h3>Breath</h3><p>Regulate your nervous system and focus.</p></div>
                <div><h3>Recovery</h3><p>Restore with intentional heat and cold therapy.</p></div>
              </div>
            </div>
            <div className="image-frame about-main-image">
              <Image src="/images/about-cover.webp" alt="The Path recovery space surrounded by tropical planting" fill loading="lazy" sizes="(max-width: 760px) 60vw, 35vw" />
            </div>
            <div className="image-frame about-side-image">
              <Image src="/images/community.webp" alt="Students sharing a group hug after class" fill loading="lazy" sizes="(max-width: 760px) 40vw, 22vw" />
            </div>
          </div>
        </section>

        <section id="classes" className="section classes-section" aria-labelledby="classes-title">
          <div className="section-inner split-layout">
            <div className="split-copy class-copy">
              <h2 id="classes-title">Daily classes,<br />thoughtfully taught.</h2>
              <p>Traditional foundations, clear guidance and room for every level.</p>
              <div className="class-list">
                {classes.map(([name, description]) => (
                  <div className="class-row" key={name}><h3>{name}</h3><span>{description}</span></div>
                ))}
              </div>
              <a className="text-link" href={bookingUrl} target="_blank" rel="noreferrer">View schedule & book <span aria-hidden="true">↗</span></a>
            </div>
            <div className="image-frame split-image class-image">
              <Image src="/images/classes.webp" alt="Students practicing yoga in the studio" fill loading="lazy" sizes="(max-width: 760px) 100vw, 55vw" />
            </div>
          </div>
        </section>

        <section id="recovery" className="section recovery-section" aria-labelledby="recovery-title">
          <div className="section-inner recovery-layout">
            <div className="image-frame recovery-image">
              <Image src="/images/about-practice.webp" alt="Outdoor recovery pools at The Path" fill loading="lazy" sizes="(max-width: 760px) 100vw, 50vw" />
            </div>
            <div className="split-copy recovery-copy">
              <h2 id="recovery-title">Heat. Cold.<br />Come back to balance.</h2>
              <p>Science-backed temperature therapy for restoration, circulation and resilience.</p>
              <div className="recovery-list">
                <div><h3>Sauna</h3><span>80–95°C</span><p>Condition, repair and regulate.</p></div>
                <div><h3>Hot plunge</h3><span>40°C</span><p>Release tension and increase circulation.</p></div>
                <div><h3>Cold plunge</h3><span>6–9°C</span><p>Sharpen focus and accelerate recovery.</p></div>
              </div>
              <a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer">Book recovery <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section id="trainings" className="section trainings-section" aria-labelledby="trainings-title">
          <div className="section-inner training-layout">
            <div className="training-copy">
              <h2 id="trainings-title">Learn deeply.<br />Teach with clarity.</h2>
              <p>Science-backed curriculum with traditional foundations in Canggu, Bali.</p>
              <div className="training-list">
                {trainings.map(([name, date]) => (
                  <a key={name} href={whatsappUrl} target="_blank" rel="noreferrer" className="training-row">
                    <h3>{name}</h3><span>{date}</span><span className="row-arrow" aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="image-frame training-image">
              <Image src="/images/training.webp" alt="Yoga teacher training session at The Path" fill loading="lazy" sizes="(max-width: 760px) 100vw, 35vw" />
              <a className="image-caption" href={whatsappUrl} target="_blank" rel="noreferrer">Ask about training <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section id="workshops" className="workshops" aria-labelledby="workshops-title">
          <div className="workshop-copy">
            <h2 id="workshops-title">A single session can shift your practice.</h2>
            <p>Drop in or book ahead for focused workshops with our teaching team.</p>
            <div className="workshop-list">
              <span>Sound healing</span><span>Breathwork</span><span>Advanced techniques</span><span>Somatic practices</span>
            </div>
            <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">Ask about workshops <span aria-hidden="true">↗</span></a>
          </div>
          <div className="image-frame workshop-image">
            <Image src="/images/breath-awareness.webp" alt="A breath awareness practice at The Path" fill loading="lazy" sizes="(max-width: 760px) 100vw, 50vw" />
          </div>
        </section>

        <section id="shalas" className="section shalas-section" aria-labelledby="shalas-title">
          <div className="section-inner shalas-inner">
            <div className="section-head">
              <h2 id="shalas-title">Space for your next gathering.</h2>
              <p>Workshops, retreats, private classes and shoots. Mats, props and sound equipment included.</p>
            </div>
            <div className="shala-grid">
              {shalas.map((shala) => (
                <article className="shala-card" key={shala.name}>
                  <div className="image-frame shala-image">
                    <Image src={shala.image} alt={`${shala.name} ${shala.type} at The Path`} fill loading="lazy" sizes="(max-width: 760px) 100vw, 33vw" />
                  </div>
                  <div className="shala-content">
                    <div><h3>{shala.name}</h3><span>{shala.type}</span></div>
                    <p>{shala.capacity}</p>
                    <p>{shala.hourly}<br />{shala.daily}</p>
                    <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">Enquire <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="packages" className="section packages-section" aria-labelledby="packages-title">
          <div className="section-inner packages-inner">
            <div className="section-head">
              <h2 id="packages-title">Practice often.<br />Choose your rhythm.</h2>
              <p>Flexible class packs for visitors, locals and a consistent weekly practice.</p>
            </div>
            <div className="package-grid">
              {packages.map((item) => (
                <article className="package-card" key={item.name}>
                  <h3>{item.name}</h3>
                  <p>{item.classes}</p>
                  <strong>{item.price}</strong>
                  <span>Primal Moves excluded</span>
                  <a className="button button-outline" href={item.link} target="_blank" rel="noreferrer">Purchase <span aria-hidden="true">↗</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stories" className="section stories-section" aria-labelledby="stories-title">
          <div className="section-inner stories-inner">
            <div className="section-head"><h2 id="stories-title">What our students say</h2><p>Real words from our Canggu community.</p></div>
            <div className="stories-layout">
              <div className="image-frame stories-image">
                <Image src="/images/circle.webp" alt="Students gathered in a circle after practice" fill loading="lazy" sizes="(max-width: 760px) 100vw, 36vw" />
              </div>
              <div className="stories-grid">
                {testimonials.map((testimonial) => (
                  <blockquote key={testimonial.name}>
                    <span className="quote-mark" aria-hidden="true">“</span>
                    <p>{testimonial.quote}</p>
                    <footer><span>{testimonial.name}</span></footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section" aria-labelledby="contact-title">
          <div className="section-inner contact-layout">
            <div className="contact-copy">
              <h2 id="contact-title">Meet us in Pererenan.</h2>
              <div className="contact-details">
                <p>No. 3, Jl. Munduk Tengah, Pererenan<br />Mengwi, Badung, Bali 80351</p>
                <div><a href="tel:+6287753863795">+62 877 5386 3795</a><a href="mailto:hello@thepathyogacenter.com">hello@thepathyogacenter.com</a></div>
              </div>
              <div className="button-row">
                <a className="button" href={bookingUrl} target="_blank" rel="noreferrer">Book a class <span aria-hidden="true">↗</span></a>
                <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=The+Path+Yoga+Center+Pererenan+Bali" target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className="image-frame contact-image">
              <Image src="/images/contact.webp" alt="A quiet yoga practice at The Path" fill loading="lazy" sizes="(max-width: 760px) 100vw, 45vw" />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="footer-brand" href="#home" aria-label="Back to top">
            <Image src="/images/logo.webp" width={288} height={330} alt="" loading="lazy" />
            <span>Movement, breath and recovery<br />in Canggu, Bali.</span>
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#classes">Classes</a><a href="#recovery">Recovery</a><a href="#trainings">Trainings</a><a href="#packages">Packages</a>
          </nav>
          <div className="footer-social">
            <a href="https://www.instagram.com/thepathbali/" target="_blank" rel="noreferrer">Instagram ↗</a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp ↗</a>
            <a href="mailto:hello@thepathyogacenter.com">Email ↗</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2020–2026 The Path Wellness Center</span><a href="#home">Back to top ↑</a></div>
      </footer>
    </>
  );
}
