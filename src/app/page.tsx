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
          <a href="#work">Work</a>
          <a href="#path">Path</a>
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
              Cybersecurity graduate looking for a first full-time role in security operations or IT
              security.
            </p>
            <a className="btn" href={site.resume}>
              View résumé
            </a>
          </div>
        </section>

        <section className="wrap about" aria-label="About">
          <p className="say">
            I learn by building things and taking them apart. At university I wrote Capture the Flag
            challenges and built a system that listens for hidden voice triggers. I’ve also
            supported IT infrastructure as an intern and taken on contract work in malware analysis.
          </p>
          <p className="quiet">
            I live in Nueva Ecija, Philippines. I’m open to on-site, hybrid or remote work, and
            willing to relocate.
          </p>
        </section>

        <section className="wrap cap">
          <SoundBars />
          <h2>Detecting dormant threats in voice assistants</h2>
          <p>
            My university capstone, 2025 to 2026: a Raspberry Pi monitor that looks for suspicious
            voice triggers. The drawing shows the idea, with one trigger standing out from ordinary
            sound.
          </p>
        </section>

        <section className="wrap work" id="work">
          <h2>Recent work</h2>
          <div className="lead">
            {leadProjects.map((project) => (
              <div key={project.name}>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
            ))}
          </div>
          <p className="also">
            I’ve also made a <b>notary paperwork demo</b> for law firms, a <b>personal assistant</b>{' '}
            that runs on my own home server, a <b>budget tracker</b>, a <b>social post maker</b>, a{' '}
            <b>cinematographer’s portfolio</b>, and short <b>product and explainer videos</b>.
          </p>
        </section>

        <section className="wrap tools">
          <h2>Security tools you can try</h2>
          <ToolPicker />
        </section>

        <section className="wrap time" id="path">
          <h2>How I got here</h2>
          <p className="quiet">
            My work, studies and main certificates, placed on the dates they happened.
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
