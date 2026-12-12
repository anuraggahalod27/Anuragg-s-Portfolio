import { ArrowUpRight, BookOpen, GraduationCap, Mail, Phone, Lightbulb, Users, FileText, Leaf, Menu } from 'lucide-react';

const focusAreas = [
  { icon: BookOpen, title: 'Clear explanations', text: 'Breaking down concepts into simple, practical steps that are easier to understand and remember.' },
  { icon: Lightbulb, title: 'Learning by doing', text: 'Connecting classroom topics with examples, activities and real-world applications.' },
  { icon: Users, title: 'Student support', text: 'Helping students build confidence, strengthen fundamentals and keep moving forward.' },
];

const subjects = ['Environmental Studies', 'Environmental Engineering', 'Civil Engineering fundamentals', 'Water & Wastewater Treatment', 'Air Pollution & Control'];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#home"><span className="brand-mark">AG</span><span>Anurag G<span className="brand-dot">.</span></span></a>
        <div className="nav-links"><a href="#about">About</a><a href="#teaching">Teaching</a><a href="#resources">Student corner</a><a href="#contact" className="nav-cta">Get in touch <ArrowUpRight size={15}/></a></div>
        <a className="mobile-mail" href="mailto:anurag.gahalod@ghrua.edu.in" aria-label="Email Anurag"><Mail size={19}/></a>
      </nav>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> TEACH • GUIDE • INSPIRE</div>
          <h1>Making learning<br/><em>clearer</em>, one concept<br/>at a time.</h1>
          <p className="hero-text">Hello, I’m <strong>Anurag G</strong> — an Assistant Professor who enjoys making subjects easier to understand and helping students grow with confidence.</p>
          <div className="hero-actions"><a className="button button-dark" href="#teaching">Explore my teaching <ArrowUpRight size={17}/></a><a className="text-link" href="#contact">Let’s connect <span>→</span></a></div>
          <div className="hero-note"><span className="note-dot"/> Supporting curious minds and future professionals.</div>
        </div>
        <div className="hero-visual" aria-label="Abstract illustration representing learning">
          <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
          <div className="visual-card card-main"><div className="card-kicker">A LITTLE ABOUT ME</div><div className="big-six">06<span>+</span></div><div className="card-caption">YEARS OF TEACHING<br/>& LEARNING</div><div className="card-rule"/><div className="card-bottom"><GraduationCap size={22}/><span>Assistant Professor</span></div></div>
          <div className="floating-tag tag-top"><span className="tag-icon"><BookOpen size={16}/></span> Knowledge for life</div>
          <div className="floating-tag tag-bottom"><span className="tag-spark">✳</span> Student first, always</div>
          <div className="visual-sun"/>
        </div>
      </section>

      <section className="stats-strip"><div className="wrap stats"><div><strong>06</strong><span>Years of experience</span></div><div><strong>01</strong><span>Purpose: student growth</span></div><div><strong>∞</strong><span>Curiosity to keep learning</span></div></div></section>

      <section className="section wrap" id="about">
        <div className="section-label">01 / ABOUT ME</div><div className="about-grid"><h2>Teaching is more than<br/>sharing information.<br/><em>It’s building understanding.</em></h2><div className="about-copy"><p>I believe every student can learn when ideas are explained with clarity, patience and the right examples. My approach focuses on strong fundamentals, practical connections and an encouraging learning environment.</p><p>As an Assistant Professor with <strong>6 years of experience</strong>, I aim to make learning approachable and useful — both inside and outside the classroom.</p><div className="signature">Anurag G <span>— Educator & Mentor</span></div></div></div>
      </section>

      <section className="teaching-section" id="teaching"><div className="wrap section"><div className="section-label light-label">02 / MY TEACHING APPROACH</div><div className="section-heading"><h2>Good teaching makes<br/><em>complex ideas simple.</em></h2><p>My classroom approach is built around three simple ideas.</p></div><div className="focus-grid">{focusAreas.map((item, i) => { const Icon = item.icon; return <article className="focus-card" key={item.title}><div className="focus-top"><span>0{i + 1}</span><Icon size={23}/></div><h3>{item.title}</h3><p>{item.text}</p></article>; })}</div></div></section>

      <section className="section wrap" id="resources"><div className="section-label">03 / STUDENT CORNER</div><div className="resource-grid"><div><h2>A place to<br/><em>learn and grow.</em></h2><p className="resource-intro">This space is for students who want to understand concepts, revise important topics and become more confident learners.</p><a className="button button-outline" href="mailto:anurag.gahalod@ghrua.edu.in?subject=Learning%20resources%20enquiry">Ask for learning support <ArrowUpRight size={17}/></a></div><div className="subject-panel"><div className="panel-heading"><span>AREAS OF INTEREST</span><FileText size={19}/></div><ul>{subjects.map((subject, i) => <li key={subject}><span className="subject-number">0{i + 1}</span>{subject}<ArrowUpRight size={16}/></li>)}</ul><p className="panel-foot"><Leaf size={15}/> Learn with curiosity. Apply with confidence.</p></div></div></section>

      <section className="contact-section" id="contact"><div className="wrap contact-wrap"><div><div className="section-label light-label">04 / GET IN TOUCH</div><h2>Let’s make learning<br/><em>happen together.</em></h2><p>Have a question about a subject, need academic guidance, or want to connect? Feel free to reach out.</p></div><div className="contact-card"><a href="mailto:anurag.gahalod@ghrua.edu.in"><span className="contact-icon"><Mail size={19}/></span><span><small>EMAIL</small>anurag.gahalod@ghrua.edu.in</span><ArrowUpRight size={17}/></a><a href="tel:+918975306085"><span className="contact-icon"><Phone size={19}/></span><span><small>PHONE</small>+91 89753 06085</span><ArrowUpRight size={17}/></a><a href="https://mail.google.com/mail/u/0/#inbox" target="_blank" rel="noreferrer"><span className="contact-icon"><Mail size={19}/></span><span><small>GMAIL INBOX</small>Open Gmail</span><ArrowUpRight size={17}/></a></div></div></section>
      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">AG</span><span>Anurag G<span className="brand-dot">.</span></span></a><span>Assistant Professor · 6 years of experience</span><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} Anurag G. Made for learning.</small></footer>
    </main>
  );
}
