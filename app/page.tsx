export default function Home() {
  return (
    <main className="container">
      <header className="nav">
        <div className="logo">GlobalArts</div>
        <nav>
          <a href="#gallery">Gallery</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <h1>Art without borders.</h1>
        <p>
          GlobalArts connects collectors, galleries, and artists across the
          world. Discover work that moves you — and talk to our assistant in
          the corner if you need help.
        </p>
      </section>

      <section id="gallery" className="grid">
        <div className="card">Modern</div>
        <div className="card">Classical</div>
        <div className="card">Sculpture</div>
        <div className="card">Photography</div>
      </section>

      <footer>© {new Date().getFullYear()} GlobalArts</footer>
    </main>
  );
}
