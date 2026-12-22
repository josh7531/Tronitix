import { ArrowLeft, ArrowRight } from 'lucide-react'

const guides = [
  {
    path: '/guides/how-to-choose-final-year-engineering-project/',
    title: 'How to Choose a Final-Year Engineering Project',
    category: 'Final-year projects',
    description: 'A practical framework for choosing a final-year project that is relevant, feasible, testable and suitable for your department.',
    readTime: '7 min read'
  }
]

function GuidesPage({ route = '/guides' }) {
  const isArticle = route === '/guides/how-to-choose-final-year-engineering-project'
  const article = guides[0]

  if (isArticle) {
    return (
      <article className="section guide-article">
        <div className="container guide-container">
          <a className="text-link guide-back" href="/guides/"><ArrowLeft size={16} aria-hidden="true" /> All guides</a>
          <header className="guide-header">
            <span className="eyebrow">FINAL-YEAR PROJECTS · {article.readTime.toUpperCase()}</span>
            <h1>How to Choose a Final-Year Engineering Project</h1>
            <p className="guide-lead">Choosing a project is more than finding an impressive title. The strongest choice is one you can explain, build, test and improve within your available time and resources.</p>
          </header>

          <div className="guide-body">
            <p>A final-year engineering project is an opportunity to apply what you have learned to a clearly defined problem. Before selecting a topic, consider your department, available equipment, team skills, project duration and the way your institution evaluates the work.</p>

            <h2>1. Start with a problem, not just a project title</h2>
            <p>Look for a practical problem in an area you understand or want to explore. For example, an electronics student might investigate water-level monitoring, energy usage or equipment status monitoring. A computer science student might explore appointment workflows, inventory tracking or data visualisation.</p>
            <p>Write a short problem statement that explains who experiences the problem, why it matters and what your proposed system should improve. Avoid choosing a topic only because it sounds advanced.</p>

            <h2>2. Match the idea to your department and learning goals</h2>
            <ul>
              <li><strong>CSE and IT:</strong> consider web or mobile applications, databases, APIs, analytics, security fundamentals and software engineering.</li>
              <li><strong>ECE:</strong> consider embedded systems, communication, sensors, signal processing, PCB-based prototypes and connected devices.</li>
              <li><strong>EEE:</strong> consider energy monitoring, control systems, power-related measurement, automation and electrical safety-focused prototypes.</li>
              <li><strong>Interdisciplinary teams:</strong> combine hardware, firmware and software only when each part has a clear purpose.</li>
            </ul>
            <p>Check your department's project rules and discuss the proposed scope with your faculty guide before committing to a topic.</p>

            <h2>3. Check feasibility before you begin</h2>
            <p>List the components, software, tools, data, workspace and skills the project requires. Confirm that essential items are accessible and that you have enough time to learn unfamiliar technologies. A small working prototype with clear testing is often more defensible than an ambitious system with unfinished features.</p>
            <ul>
              <li>Can the core function be demonstrated with the available equipment?</li>
              <li>Can you obtain the required components or datasets within budget?</li>
              <li>Do you have enough time for integration, debugging and documentation?</li>
              <li>Are there safety, privacy or permissions that need to be addressed?</li>
            </ul>

            <h2>4. Define measurable objectives</h2>
            <p>Convert the problem statement into a few specific objectives. For a sensor-monitoring prototype, objectives might include reading a selected sensor, transmitting measurements, displaying the data and testing the system under defined conditions. State what you will measure and how you will decide whether each objective has been met.</p>

            <h2>5. Plan the architecture and minimum viable prototype</h2>
            <p>Sketch the main parts and how information moves between them. A connected hardware project may include sensors, a microcontroller, a communication method, a backend and a dashboard. A software project may include a user interface, application logic, database and API.</p>
            <p>Build the smallest version that proves the main idea first. Test each subsystem independently, then integrate them. Keep a record of design choices, test conditions, issues and changes.</p>

            <h2>6. Prepare a realistic timeline and budget</h2>
            <p>Break the work into research, design, component or data preparation, implementation, testing, documentation and demonstration. Include contingency time for component delays and technical problems. Estimate costs before purchasing parts and confirm any lab or equipment access with your institution.</p>

            <h2>7. Make sure you can explain and defend the work</h2>
            <p>You should understand the problem, architecture, code, circuit, test results and limitations of your project. Keep your implementation and documentation aligned with your institution's academic integrity rules. If you receive technical guidance or development support, be transparent about it and make sure you can explain the work you submit.</p>

            <h2>Final checklist before selecting a topic</h2>
            <ul>
              <li>The problem and intended users are clearly described.</li>
              <li>The topic fits your department and project guidelines.</li>
              <li>The core features can be completed with available resources.</li>
              <li>Objectives and test methods are measurable.</li>
              <li>The scope, timeline and estimated budget are realistic.</li>
              <li>You can explain the design, implementation and results yourself.</li>
            </ul>

            <h2>Need help planning a project?</h2>
            <p>Tronitix works across hardware prototyping, PCB design, embedded systems, IoT integration and custom software. If you are exploring a project idea, share your department, problem statement and expected outcome so the scope can be discussed clearly.</p>
            <div className="guide-cta">
              <a className="btn" href="/services/final-year-projects/">Explore final-year project development <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="text-link" href="/#contact">Discuss a project idea</a>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <section className="section guides-page">
      <div className="container">
        <div className="section-title">
          <span className="eyebrow">TRONITIX RESOURCES</span>
          <h1>Engineering Project Guides</h1>
          <p>Practical articles to help students plan, understand and develop engineering and technology projects.</p>
        </div>
        <div className="guide-list">
          {guides.map((item) => (
            <article className="card guide-card" key={item.path}>
              <span className="tag">{item.category} · {item.readTime}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <a className="read-more" href={item.path}>Read guide <ArrowRight size={16} aria-hidden="true" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default GuidesPage
