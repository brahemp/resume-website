import { useState } from "react";
import { createRoot } from "react-dom/client";

const plans = [
  {
    name: "The Essential",
    price: "$199",
    description: "A sharper resume for your next move.",
    features: ["Executive resume rewrite", "ATS-friendly formatting", "One revision round"],
  },
  {
    name: "The Executive",
    price: "$349",
    description: "Your complete leadership story, positioned to win.",
    featured: true,
    features: ["Executive resume rewrite", "Strategic cover letter", "LinkedIn profile refresh", "Two revision rounds"],
  },
  {
    name: "The Signature",
    price: "$499",
    description: "A full career brand built around your ambition.",
    features: ["Everything in Executive", "60-minute career strategy call", "Interview positioning guide", "Priority delivery"],
  },
];

const testimonials = [
  { quote: "Within three weeks of launching my new resume, I had four conversations with companies I actually wanted to join.", name: "Maya R.", role: "VP, Brand Strategy" },
  { quote: "They found the through-line in a 15-year career that I couldn't see myself. The result feels completely, unmistakably me.", name: "David K.", role: "Chief Operating Officer" },
  { quote: "The writing is sharp, human, and strategic. I walked into my interviews with a much clearer story to tell.", name: "Lauren T.", role: "Director of Product" },
];

export default function App() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="site-shell">
        <header className="nav-wrap">
          <a className="wordmark" href="#top" aria-label="Elite Resume Studio home">ELITE <span>RESUME</span></a>
          <nav aria-label="Main navigation">
            <a href="#approach">Approach</a>
            <a href="#services">Services</a>
            <a href="#stories">Stories</a>
          </nav>
          <a className="nav-cta" href="#contact">Start a conversation <span aria-hidden="true">↗</span></a>
        </header>

        <main id="top">
          <section className="hero section-pad">
            <div className="hero-copy">
              <p className="eyebrow">CAREER DOCUMENTS FOR PEOPLE GOING PLACES</p>
              <h1>Your next chapter deserves <em>a better story.</em></h1>
              <p className="hero-intro">Executive resume writing for leaders ready to make their experience impossible to overlook.</p>
              <a className="button button-dark" href="#contact">Build your advantage <span aria-hidden="true">↗</span></a>
              <p className="microcopy">Private. Personal. Built around your ambitions.</p>
            </div>
            <div className="hero-art" aria-label="A portrait of a professional executive" role="img">
              <div className="portrait-panel"><div className="portrait-head" /><div className="portrait-body" /></div>
              <div className="art-note">THE<br /><strong>EDGE</strong><br />IS IN THE<br />EDIT</div>
              <div className="circle-stamp">EST.<br /><strong>2014</strong></div>
            </div>
          </section>

          <section className="trust-bar">
            <p>Trusted by leaders from</p>
            <div className="logos"><span>McKINSEY</span><span>airbnb</span><span>NIKE</span><span>stripe</span><span>SHOPIFY</span></div>
          </section>

          <section className="intro section-pad" id="approach">
            <div className="section-label">01 / THE ELITE APPROACH</div>
            <div className="intro-content"><h2>Not just a resume.<br /><em>A point of view.</em></h2><p>Most resumes list what you did. The right resume makes people understand why it mattered. We turn your experience into a clear, compelling narrative that opens doors at the level you&apos;re ready for.</p></div>
          </section>

          <section className="features section-pad" id="services">
            <article className="feature-card feature-highlight"><span className="feature-number">01</span><div><p className="eyebrow">THE EXECUTIVE RESUME</p><h3>Lead with<br /><em>the impact.</em></h3><p>We distill the complexity of your career into a resume that communicates your value in seconds—not paragraphs.</p><a href="#contact" className="text-link">Explore the process <span aria-hidden="true">↗</span></a></div></article>
            <article className="feature-card"><span className="feature-number">02</span><div><p className="eyebrow">THE CAREER NARRATIVE</p><h3>Make every<br />move make sense.</h3><p>From career pivots to board appointments, we connect the dots so your trajectory feels intentional and undeniable.</p><a href="#contact" className="text-link">See what&apos;s possible <span aria-hidden="true">↗</span></a></div></article>
            <article className="feature-card"><span className="feature-number">03</span><div><p className="eyebrow">THE PERSONAL BRAND</p><h3>Be known for<br /><em>what&apos;s next.</em></h3><p>Your resume is the beginning. We align your LinkedIn presence and interview story around the leader you&apos;re becoming.</p><a href="#contact" className="text-link">Build your brand <span aria-hidden="true">↗</span></a></div></article>
          </section>

          <section className="pricing section-pad" id="pricing"><div className="section-heading"><div className="section-label">02 / INVEST IN YOUR NEXT MOVE</div><h2>Choose your<br /><em>advantage.</em></h2><p>Every engagement starts with a conversation. Every deliverable is made from scratch.</p></div><div className="pricing-grid">{plans.map((plan) => <article className={`price-card ${plan.featured ? "price-featured" : ""}`} key={plan.name}>{plan.featured && <div className="popular">MOST POPULAR</div>}<p className="eyebrow">{plan.name}</p><div className="price">{plan.price}</div><p className="price-description">{plan.description}</p><ul>{plan.features.map((feature) => <li key={feature}><span aria-hidden="true">+</span>{feature}</li>)}</ul><a href="#contact" className={plan.featured ? "button button-dark" : "button button-light"}>Get started <span aria-hidden="true">↗</span></a></article>)}</div></section>

          <section className="stories section-pad" id="stories"><div className="section-label">03 / IN THEIR WORDS</div><h2>Their next chapter<br /><em>started here.</em></h2><div className="testimonial-grid">{testimonials.map((item) => <blockquote key={item.name}><span className="quote-mark">“</span><p>{item.quote}</p><footer><strong>{item.name}</strong><span>{item.role}</span></footer></blockquote>)}</div></section>

          <section className="contact section-pad" id="contact"><div className="contact-copy"><p className="eyebrow">READY WHEN YOU ARE</p><h2>Let&apos;s make<br /><em>your move.</em></h2><p>Tell us where you&apos;re headed. We&apos;ll help you show up ready.</p><div className="contact-detail"><span>Prefer email?</span><a href="mailto:hello@eliteresumestudio.com">hello@eliteresumestudio.com</a></div></div><form className="contact-form" onSubmit={handleSubmit}>{submitted ? <div className="success-message"><span>✓</span><h3>Your first step is in.</h3><p>We&apos;ll be in touch within one business day.</p><a href="#top" className="text-link">Back to top <span aria-hidden="true">↗</span></a></div> : <><label>Name<input required name="name" placeholder="Your name" /></label><label>Email<input required type="email" name="email" placeholder="you@company.com" /></label><label>What are you working toward?<textarea required name="message" rows="4" placeholder="A new role, a bigger stage, a fresh start..."></textarea></label><button className="button button-dark" type="submit">Start the conversation <span aria-hidden="true">↗</span></button></>}</form></section>
        </main>
        <footer className="site-footer"><a className="wordmark" href="#top">ELITE <span>RESUME</span></a><p>© 2024 Elite Resume Studio. Career documents for people going places.</p><a href="#top">Back to top ↑</a></footer>
      </div>
    </>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;1,500;1,600&display=swap');
:root{--ink:#1c2420;--paper:#f4f0e9;--lime:#d7f04b;--muted:#7d827d;--line:#c9c8c0}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font-family:Manrope,Arial,sans-serif}a{color:inherit;text-decoration:none}.site-shell{overflow:hidden}.nav-wrap{height:88px;display:flex;align-items:center;justify-content:space-between;padding:0 5.5vw;border-bottom:1px solid var(--line)}.wordmark{font-size:13px;font-weight:800;letter-spacing:.12em}.wordmark span{font-weight:500}.nav-wrap nav{display:flex;gap:35px;font-size:12px;color:#59605a}.nav-cta{font-size:12px;font-weight:700;border-bottom:1px solid var(--ink);padding-bottom:4px}.nav-cta span,.button span,.text-link span{font-size:16px;margin-left:7px}.section-pad{padding:110px 10vw}.hero{min-height:680px;display:flex;align-items:center;justify-content:space-between;gap:8vw;padding-top:90px;padding-bottom:100px}.hero-copy{max-width:650px}.eyebrow,.section-label{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.11em;color:#66706a}.hero h1{font-size:clamp(50px,7vw,100px);line-height:.99;letter-spacing:-.065em;margin:24px 0 27px;max-width:780px}.hero h1 em,h2 em,h3 em{font-family:'Playfair Display',Georgia,serif;font-weight:500}.hero-intro{font-size:17px;line-height:1.6;max-width:440px;color:#5c625d;margin-bottom:34px}.button{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:50px;padding:0 23px;font-size:12px;font-weight:700;transition:transform .2s,background .2s}.button:hover{transform:translateY(-2px)}.button-dark{background:var(--ink);color:var(--paper)}.button-dark:hover{background:#34423a}.button-light{border:1px solid var(--ink)}.microcopy{font-size:10px;color:var(--muted);margin-top:15px}.hero-art{position:relative;width:min(35vw,410px);height:480px;background:var(--lime);flex-shrink:0}.portrait-panel{position:absolute;inset:28px 30px 0;background:#9a9a87;overflow:hidden}.portrait-head{position:absolute;width:155px;height:190px;border-radius:50% 50% 45% 45%;background:#c7ae93;top:65px;left:50%;transform:translateX(-50%);z-index:1}.portrait-head:before{content:"";position:absolute;background:#303a35;width:170px;height:90px;left:-8px;top:-14px;border-radius:50% 50% 20% 20%}.portrait-body{position:absolute;bottom:-55px;left:50%;transform:translateX(-50%);width:330px;height:280px;background:#25302c;border-radius:48% 48% 0 0}.art-note{position:absolute;left:-40px;top:50px;font-family:'DM Mono',monospace;font-size:10px;line-height:1.5;letter-spacing:.1em}.art-note strong{font-size:18px}.circle-stamp{position:absolute;right:-23px;bottom:29px;width:90px;height:90px;border-radius:50%;background:var(--ink);color:var(--lime);display:flex;flex-direction:column;justify-content:center;text-align:center;font-family:'DM Mono',monospace;font-size:9px;line-height:1.5;letter-spacing:.12em;transform:rotate(12deg)}.circle-stamp strong{font-size:13px}.trust-bar{border-top:1px solid var(--line);border-bottom:1px solid var(--line);min-height:105px;padding:0 10vw;display:flex;align-items:center;gap:65px}.trust-bar p{font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.1em;color:var(--muted);white-space:nowrap}.logos{display:flex;align-items:center;justify-content:space-between;flex:1;color:#858980}.logos span{font-size:15px;font-weight:700;letter-spacing:.05em}.logos span:nth-child(2){font-family:Georgia,serif;font-size:23px;font-weight:400}.logos span:nth-child(4){font-size:21px;letter-spacing:-.08em}.intro{display:grid;grid-template-columns:1fr 2fr;gap:8vw}.intro-content{display:grid;grid-template-columns:1.1fr 1fr;gap:7vw}.intro h2,.section-heading h2,.stories h2,.contact h2{font-size:clamp(42px,5.2vw,72px);line-height:.98;letter-spacing:-.06em;margin:0}.intro-content>p{color:#626861;line-height:1.75;max-width:390px;margin:5px 0 0}.features{padding-top:0;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--line);margin:0 10vw;padding-left:0;padding-right:0}.feature-card{padding:35px 38px 30px 0;border-right:1px solid var(--line);min-height:400px}.feature-card:not(:first-child){padding-left:38px}.feature-card:last-child{border:0}.feature-number{font-family:'DM Mono',monospace;font-size:10px;color:var(--muted);display:block;margin-bottom:85px}.feature-card h3{font-size:27px;line-height:1.08;letter-spacing:-.04em;margin:12px 0 21px}.feature-card p:not(.eyebrow){font-size:13px;line-height:1.65;color:#697069;max-width:280px;margin-bottom:26px}.text-link{font-size:11px;font-weight:700;border-bottom:1px solid currentColor;padding-bottom:5px}.price-section{}.pricing{background:#e7e3db;display:grid;grid-template-columns:.8fr 1.7fr;gap:8vw}.section-heading>p{font-size:13px;line-height:1.6;color:#6a716a;max-width:270px;margin-top:32px}.pricing-grid{display:grid;grid-template-columns:repeat(3,1fr);align-items:start;gap:13px}.price-card{background:var(--paper);padding:29px 23px 25px;min-height:430px;position:relative}.price-card.price-featured{background:var(--ink);color:var(--paper)}.price-card .eyebrow{color:inherit;opacity:.65}.popular{position:absolute;right:18px;top:18px;font:9px 'DM Mono',monospace;color:var(--lime);letter-spacing:.08em}.price{font-size:42px;font-weight:500;letter-spacing:-.07em;margin:25px 0 6px}.price-description{height:49px;font-size:11px;line-height:1.5;color:var(--muted)}.price-featured .price-description{color:#abb4ad}.price-card ul{padding:18px 0;margin:10px 0 22px;border-top:1px solid var(--line);list-style:none;min-height:135px}.price-featured ul{border-color:#56605a}.price-card li{font-size:11px;margin:11px 0;color:#636a64}.price-featured li{color:#d2d8d2}.price-card li span{color:#85907d;margin-right:8px}.price-card .button{width:100%}.stories{padding-bottom:125px}.stories h2{margin:22px 0 65px}.testimonial-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6vw}.testimonial-grid blockquote{margin:0;border-top:1px solid var(--line);padding-top:21px}.quote-mark{font-family:'Playfair Display',serif;font-size:53px;line-height:.6}.testimonial-grid blockquote p{font-family:'Playfair Display',Georgia,serif;font-size:21px;line-height:1.3;margin:13px 0 32px;min-height:108px}.testimonial-grid footer{display:flex;flex-direction:column;gap:4px;font-size:10px}.testimonial-grid footer span{color:var(--muted)}.contact{background:var(--lime);display:grid;grid-template-columns:1fr 1fr;gap:12vw}.contact h2{margin:25px 0 28px}.contact-copy>p:not(.eyebrow){font-size:14px;color:#4d5b46;line-height:1.6;max-width:260px}.contact-detail{margin-top:100px;display:flex;flex-direction:column;gap:8px;font:10px 'DM Mono',monospace}.contact-detail a{text-decoration:underline}.contact-form{background:var(--paper);padding:37px}.contact-form label{display:block;font-size:10px;font-weight:700;margin-bottom:21px}.contact-form input,.contact-form textarea{display:block;width:100%;border:0;border-bottom:1px solid var(--line);background:transparent;padding:11px 0;font:13px Manrope;color:var(--ink);outline:none;resize:vertical}.contact-form input:focus,.contact-form textarea:focus{border-color:var(--ink)}.contact-form .button{border:0;margin-top:5px}.success-message{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;height:100%;min-height:310px}.success-message>span{display:flex;align-items:center;justify-content:center;width:38px;height:38px;background:var(--lime);border-radius:50%;font-weight:700}.success-message h3{font-size:28px;margin:25px 0 8px}.success-message p{font-size:13px;color:var(--muted);margin:0 0 24px}.site-footer{padding:32px 5.5vw;display:flex;align-items:center;justify-content:space-between;background:var(--ink);color:var(--paper);font-size:10px}.site-footer p{color:#89928a}.site-footer>a:last-child{color:var(--lime)}
@media (max-width:800px){.nav-wrap{height:72px;padding:0 6vw}.nav-wrap nav{display:none}.nav-cta{font-size:10px}.section-pad{padding:75px 7vw}.hero{display:block;padding-top:75px}.hero h1{font-size:clamp(48px,14vw,82px)}.hero-art{width:75vw;height:390px;margin:65px auto 0}.trust-bar{padding:25px 7vw;display:block}.trust-bar p{margin:0 0 22px}.logos{gap:18px;flex-wrap:wrap}.logos span{font-size:11px}.intro,.pricing,.contact{display:block}.intro-content{display:block}.intro-content>p{margin-top:30px}.features{margin:0 7vw;display:block}.feature-card,.feature-card:not(:first-child){border-right:0;border-bottom:1px solid var(--line);padding:28px 0;min-height:auto}.feature-number{margin-bottom:40px}.pricing-grid{grid-template-columns:1fr;gap:12px;margin-top:45px}.price-card{min-height:auto}.stories h2{margin-bottom:45px}.testimonial-grid{grid-template-columns:1fr;gap:45px}.testimonial-grid blockquote p{min-height:auto}.contact h2{margin-top:24px}.contact-detail{margin-top:45px;margin-bottom:45px}.contact-form{padding:26px;margin-top:45px}.site-footer{display:block}.site-footer p{line-height:1.5;margin:22px 0}.site-footer>a:last-child{display:inline-block;margin-top:10px}}
`;

createRoot(document.getElementById("root")).render(<App />);
