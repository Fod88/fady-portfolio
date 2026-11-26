import '../styles/Hero.css'

function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-name">
      <div className="hero-copy">
        <p className="hero-greeting">Hello, I'm</p>
        <h1 id="hero-name">Fady Atef</h1>
        <p className="hero-role">Backend & Full-Stack Developer</p>
        <p className="hero-description">
          I build reliable web applications and enjoy turning ideas into
          practical digital solutions.
        </p>
        <div className="hero-actions">
          <a className="hero-button hero-button-primary" href="#projects">
            View Projects
          </a>
          <a className="hero-button hero-button-secondary" href="#contact">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-mark" aria-hidden="true">
        <span className="hero-mark-glow" />
        <span className="hero-mark-ring" />
        <span className="hero-mark-core" />
      </div>
    </section>
  )
}

export default Hero
