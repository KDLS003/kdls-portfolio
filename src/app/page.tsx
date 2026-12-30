import Image from 'next/image'
import SoundBars from '../components/SoundBars'
import Timeline from '../components/Timeline'
import ToolPicker from '../components/ToolPicker'
import { details, leadProjects, site } from '../lib/content'

export default function Home() {
  return (
    <>
      <header className="wrap bar">
        <nav aria-label="Main">
          <a href="#work">Projects</a>
          <a href="#path">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <div>
          <a href={site.github}>GitHub</a>
          <a href={site.linkedin}>LinkedIn</a>
        </div>
      </header>

      <main>
        <section className="wrap hero" aria-label="Introduction">
          <div className="stage">
            <h1 aria-label="Kenneth Santos">
              <span>Kenneth</span>
              <span>Santos</span>
            </h1>
            <Image
              src="/images/portrait.webp"
              width={900}
              height={1160}
              sizes="360px"
              preload
              alt="Portrait of Kenneth in a black polo shirt with arms crossed"
            />
          </div>
          <div className="intro">
            <p>
              Cybersecurity graduate looking for a full-time role in security operations or IT security.
            </p>
            <a className="btn" href={site.resume}>
              View résumé
            </a>
          </div>
        </section>

        <section className="wrap about" aria-label="About">
          <p className="say">
            I learn by building things and taking them apart. At Holy Angel University I wrote Capture
            the Flag challenges and built a system that listens for hidden voice triggers. I’ve also
            worked as an IT infrastructure intern and taken on contract work in cybersecurity research.
          </p>
          <p className="quiet">
            I was a Dean’s Lister from 2022 to 2025. I live in Nueva Ecija, Philippines, and I’m open
            to on-site, hybrid or remote work. I’m willing to relocate.
          </p>
        </section>

        <section className="wrap cap">
          <SoundBars />
          <h2>Detecting dormant threats in voice assistants</h2>
          <p>
            My university capstone, 2025 to 2026. It runs on a Raspberry Pi 4, uses TensorFlow Lite to
            detect suspicious voice triggers, and logs them for investigation. The illustration
            shows one trigger standing out from ordinary sound.
          </p>
        </section>

        <section className="wrap work" id="work">
          <h2>Recent projects</h2>
          <div className="lead">
            {leadProjects.map((project) => (
              <div key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
            ))}
          </div>
          <p className="also">
            I’ve also made a <b>personal assistant</b> that runs on my own home server, a{' '}
            <b>budget tracker</b>, a <b>social post maker</b>, a <b>cinematographer’s portfolio</b>,
            and short <b>product and explainer videos</b>.
          </p>
        </section>

        <section className="wrap tools">
          <h2>Security tools I’ve built</h2>
          <ToolPicker />
        </section>

        <section className="wrap time" id="path">
          <h2>Experience and certificates</h2>
          <p className="quiet">
            My work, studies and main certificates, by date.
          </p>
          <Timeline />
          <div className="key">
            <span aria-hidden="true">
              <i />
              Work and study
            </span>
            <span aria-hidden="true">
              <i className="cert" />
              Certificate or course
            </span>
            <a href={site.credly}>See every badge on Credly</a>
          </div>
          <div className="details">
            {details.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="wrap end" id="contact">
        <p>Hiring for a security team? I’d be glad to hear about it.</p>
        <a className="big" href={`mailto:${site.email}`}>
          Email me
        </a>
        <div className="foot">
          <span>Kenneth David L. Santos</span>
          <div>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.github}>GitHub</a>
            <a href={site.resume}>Résumé</a>
          </div>
        </div>
      </footer>
    </>
  )
}
