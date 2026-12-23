import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight, BrainCircuit, Braces, Bug, Check, Github, Linkedin,
  Menu, Search, Send, Terminal, X, Zap, Layers3, Network,
} from 'lucide-react';

const links = {
  github: 'https://github.com/med0-hub',
  linkedin: 'https://www.linkedin.com/in/mohamed-belarabi-101073451',
  email: 'mbmohamed777@gmail.com',
};

const projects = [
  {
    name: 'ft_printf',
    description: 'A custom recreation of printf, exploring variadic functions, format parsing, type handling, and formatted output.',
    tags: ['C', 'Variadic functions', 'Formatting'],
    github: 'https://github.com/med0-hub/ft_printf',
    type: 'terminal',
  },
  {
    name: 'get_next_line',
    description: 'Line-by-line file reading with file descriptors, static variables, buffers, and careful memory management.',
    tags: ['C', 'File I/O', 'Memory'],
    github: 'https://github.com/med0-hub/get_next_line',
    type: 'buffer',
  },
  {
    name: 'push_swap',
    description: 'A restricted two-stack sorting challenge focused on algorithm design, indexing, and operation optimization.',
    tags: ['C', 'Algorithms', 'Data structures'],
    github: 'https://github.com/med0-hub/push_swap',
    type: 'stacks',
  },
  {
    name: 'SkillForge',
    description: 'A learning dashboard concept for organizing skills, tracking progress, and visualizing development.',
    tags: ['Node.js', 'Express', 'PostgreSQL'],
    github: undefined,
    type: 'dashboard',
  },
];

function PixelLogo() {
  return (
    <svg className="pixel-logo" viewBox="0 0 64 64" role="img" aria-label="Mohamed Belarabi M logo">
      <rect width="64" height="64" rx="12" fill="#06152B" />
      <path fill="#00E5FF" d="M10 12h10v40H10zm10 0h9l8 22 8-22h9v40h-10V31l-7 21h-1l-7-21v21H20z" />
    </svg>
  );
}

function ProjectVisual({ type }: { type: string }) {
  if (type === 'terminal') {
    return (
      <div className="project-visual terminal-visual" aria-hidden="true">
        <div className="window-bar"><i /><i /><i /><span>ft_printf.c</span></div>
        <div className="code-lines">
          <span><b>01</b><em>ft_printf</em>("Hello, <mark>%s</mark>!", name);</span>
          <span><b>02</b><em>output</em> = formatted_text;</span>
        </div>
        <div className="terminal-output"><span>$</span> Hello, Mohamed!</div>
      </div>
    );
  }
  if (type === 'buffer') {
    return (
      <div className="project-visual buffer-visual" aria-hidden="true">
        <div className="file-node">FILE<small>fd 3</small></div>
        <div className="flow"><i /><i /><i /><i /></div>
        <div className="buffer-node">BUFFER<small>line + newline</small></div>
        <div className="line-output">OUTPUT <span>Mohamed Belarabi</span></div>
      </div>
    );
  }
  if (type === 'stacks') {
    return (
      <div className="project-visual stack-visual" aria-hidden="true">
        <div className="stack-column"><span>A</span><b>42</b><b>17</b><b>3</b><b>28</b></div>
        <div className="stack-ops"><small>ra</small><ArrowRight size={18} /><small>pb</small></div>
        <div className="stack-column"><span>B</span><b>8</b><b>65</b><b>19</b></div>
      </div>
    );
  }
  return (
    <div className="project-visual dashboard-visual" aria-hidden="true">
      <div className="dashboard-top"><span /><span /><span /></div>
      <div className="dashboard-grid">
        <div><small>C PROGRAMMING</small><strong>Active</strong></div>
        <div><small>ALGORITHMS</small><strong>Learning</strong></div>
        <div><small>ARTIFICIAL INTELLIGENCE</small><strong>Planned</strong></div>
      </div>
      <div className="progress-line"><i /></div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<{ type: 'idle' | 'success' | 'error'; text: string }>({ type: 'idle', text: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('visible')),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const submitContact = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: 'idle', text: '' });
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to submit the form.');
      setStatus({ type: 'success', text: data.message });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({
        type: 'error',
        text: error instanceof Error ? error.message : 'Unable to submit the form.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="nav-wrap">
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            <PixelLogo />
            <span><strong>Mohamed</strong><small>Belarabi</small></span>
          </a>
          <button className="menu-button" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#process" onClick={closeMenu}>Process</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section container" id="home">
          <div className="hero-copy reveal">
            <div className="status-badge"><span /> Available for learning and collaboration</div>
            <h1>Building systems.<br /><span>Learning deeply.</span></h1>
            <p className="eyebrow">AI Student | Aspiring Software Engineer</p>
            <p className="hero-description">
              AI student at Ibn Tofail University and student at 1337-UM6P,
              developing strong software engineering skills through C,
              algorithms, low-level programming, and practical problem solving.
              Working toward becoming an AI Engineer.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View My Projects <ArrowRight size={18} /></a>
              <a className="button secondary" href="#contact">Contact Me</a>
            </div>
            <div className="social-row">
              <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /> GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /> LinkedIn</a>
            </div>
          </div>

          <div className="hero-portrait reveal">
            <div className="globe" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((line) => <i key={`h${line}`} className={`globe-line horizontal h${line}`} />)}
              {[0, 1, 2, 3, 4].map((line) => <i key={`v${line}`} className={`globe-line vertical v${line}`} />)}
            </div>
            <div className="portrait-frame">
              <img src="/images/profile.png" alt="Mohamed Belarabi" />
            </div>
            <div className="floating-card focus-card"><Braces size={19} /><span><small>Primary focus</small><strong>C Programming</strong></span></div>
            <div className="floating-card aim-card"><BrainCircuit size={19} /><span><small>Long-term goal</small><strong>AI Engineer</strong></span></div>
            <div className="code-card"><span>function</span> solve(problem) {'{'}</div>
          </div>
        </section>

        <section className="section container" id="about">
          <div className="section-heading reveal"><span>01</span><p>About & expertise</p></div>
          <div className="about-grid">
            <article className="panel about-panel reveal">
              <div className="panel-icon"><Search size={21} /></div>
              <h2>About Me</h2>
              <p>
                My learning journey is built around understanding how software works beneath the surface.
                I am strengthening my C programming fundamentals and enjoying the process of turning difficult
                problems into clear, structured solutions.
              </p>
              <p>
                I am especially interested in algorithms and artificial intelligence. My long-term direction
                is to combine strong engineering foundations with AI to build useful and thoughtful software.
              </p>
              <div className="learning-tags"><span>Problem Solver</span><span>Creative</span><span>Continuous Learner</span></div>
            </article>
            <article className="panel expertise-panel reveal">
              <div className="panel-icon"><Layers3 size={21} /></div>
              <h2>My Expertise</h2>
              <div className="expertise-grid">
                <div>
                  <h3>Programming</h3>
                  <ul><li>C <small>Actively developing</small></li><li>Python <small>Intermediate</small></li><li>C++ <small>Intermediate</small></li></ul>
                </div>
                <div>
                  <h3>Tools</h3>
                  <ul><li>Git</li><li>Linux</li></ul>
                </div>
                <div>
                  <h3>Areas of interest</h3>
                  <ul><li>Low-level programming</li><li>Problem solving</li><li>Algorithms</li><li>Artificial Intelligence</li></ul>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section container" id="projects">
          <div className="section-heading reveal"><span>02</span><p>Selected work</p></div>
          <div className="projects-heading reveal"><div><h2>Projects with purpose</h2><p>Hands-on work across systems, algorithms, and software foundations.</p></div></div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card reveal" key={project.name}>
                <ProjectVisual type={project.type} />
                <div className="project-info">
                  <div className="project-title">
                    <h3>{project.name}</h3>
                    {project.name === 'SkillForge' && <span className="progress-label">In Progress</span>}
                  </div>
                  <p>{project.description}</p>
                  <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  {project.github && <a className="project-link" href={project.github} target="_blank" rel="noreferrer">View repository <ArrowRight size={16} /></a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section container" id="process">
          <div className="section-heading reveal"><span>03</span><p>My work process</p></div>
          <div className="process-panel reveal">
            {[
              ['1', 'Understand the Problem', Search],
              ['2', 'Research and Analyze', Network],
              ['3', 'Design the Solution', Layers3],
              ['4', 'Implement', Terminal],
              ['5', 'Test and Debug', Bug],
              ['6', 'Improve and Optimize', Zap],
            ].map(([number, title, Icon]) => {
              const StepIcon = Icon as typeof Search;
              return (
                <div className="process-step" key={String(number)}>
                  <div className="step-icon"><StepIcon size={21} /><b>{String(number).padStart(2, '0')}</b></div>
                  <h3>{title as string}</h3>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section container" id="direction">
          <div className="direction-grid">
            <article className="panel direction-panel reveal">
              <div className="panel-icon"><BrainCircuit size={21} /></div>
              <p className="mini-heading">What I'm working toward</p>
              <h2>Build stronger foundations. Explore intelligent systems.</h2>
            </article>
            <article className="panel direction-list reveal">
              <ul>
                <li><Check size={18} /><span><strong>Software fundamentals</strong><small>Strengthening core engineering knowledge</small></span></li>
                <li><Check size={18} /><span><strong>C and algorithms</strong><small>Improving low-level thinking and problem solving</small></span></li>
                <li><Check size={18} /><span><strong>Practical projects</strong><small>Turning concepts into working software</small></span></li>
                <li><Check size={18} /><span><strong>Artificial Intelligence</strong><small>Exploring where strong foundations lead</small></span></li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section container" aria-label="Portfolio facts">
          <div className="facts-panel reveal">
            <div><span>02</span><p>learning environments</p><small>Ibn Tofail University & 1337-UM6P</small></div>
            <div><span>03</span><p>programming languages</p><small>C, Python & C++</small></div>
            <div><span>04</span><p>featured projects</p><small>Including SkillForge in progress</small></div>
          </div>
        </section>

        <section className="section container contact-section" id="contact">
          <div className="section-heading reveal"><span>04</span><p>Get in touch</p></div>
          <div className="contact-grid">
            <article className="contact-intro reveal">
              <h2>Let’s build something meaningful.</h2>
              <p>Interested in exchanging ideas, collaborating on a project, or discussing technology? Feel free to reach out.</p>
              <div className="contact-orbit" aria-hidden="true"><span /><i /><i /><i /></div>
            </article>
            <article className="contact-details reveal">
              <h3>Contact details</h3>
              <a href={`mailto:${links.email}`}><span>Email</span><strong>{links.email}</strong></a>
              <a href={links.github} target="_blank" rel="noreferrer"><span>GitHub</span><strong>github.com/med0-hub</strong></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Mohamed Belarabi</strong></a>
            </article>
            <form className="contact-form reveal" onSubmit={submitContact}>
              <div className="form-row">
                <label>Name<input required minLength={2} maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label>
                <label>Email<input required type="email" maxLength={254} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label>
              </div>
              <label>Subject<input required minLength={2} maxLength={150} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="What would you like to discuss?" /></label>
              <label>Message<textarea required minLength={10} maxLength={5000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Write your message..." /></label>
              <button className="button primary" type="submit" disabled={submitting}>{submitting ? 'Sending...' : 'Send Message'} <Send size={17} /></button>
              {status.type !== 'idle' && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home"><PixelLogo /><span><strong>Mohamed</strong><small>Belarabi</small></span></a>
          <p>Curious by nature. Driven by problems. Building toward intelligent software.</p>
          <div className="footer-links"><a href="#home">Home</a><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
          <div className="footer-social"><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a></div>
          <small>© {new Date().getFullYear()} Mohamed Belarabi</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
