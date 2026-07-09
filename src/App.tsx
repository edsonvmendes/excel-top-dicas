import { Logo } from "./components/Logo";
import { VideoCard } from "./components/VideoCard";
import { CategoryCard } from "./components/CategoryCard";
import { TrackCard } from "./components/TrackCard";
import { channelUrl, categories, tracks } from "./data/site";
import { videosWithThumbs } from "./data/videos";

const featuredVideos = videosWithThumbs.filter((video) => video.featured);

export function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" className="brand-link" aria-label="Excel Top Dicas">
            <Logo />
          </a>
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#videos">Vídeos</a>
            <a href="#temas">Temas</a>
            <a href="#trilhas">Trilhas</a>
            <a href="#sobre">Sobre</a>
          </nav>
          <a className="button button-primary header-cta" href={channelUrl} target="_blank" rel="noreferrer">
            Ver canal
          </a>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <h1>Excel direto ao ponto para trabalho, estudos e produtividade.</h1>
              <p>
                Uma central para encontrar vídeos práticos de Excel, Power BI, fórmulas, indicadores e
                decisões com planilhas. Escolha um tema e aplique hoje.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#videos">
                  Ver vídeos em destaque
                </a>
                <a className="button button-secondary" href={channelUrl} target="_blank" rel="noreferrer">
                  Abrir YouTube
                </a>
              </div>
            </div>

            <div className="hero-visual" aria-label="Prévia visual de planilha e vídeos">
              <div className="sheet-window">
                <div className="window-bar">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="sheet-grid">
                  {["Produto", "Preço", "Menor", "Status", "Arroz", "23,90", "=MENOR", "OK", "Feijão", "8,49", "PROCX", "OK", "Dólar", "5,42", "Power BI", "OK"].map(
                    (cell, index) => (
                      <span key={`${cell}-${index}`} className={index % 4 === 3 ? "cell-ok" : ""}>
                        {cell}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <div className="metric-card">
                <strong>+14 vídeos</strong>
                <span>já organizados no portfólio</span>
              </div>
              <div className="video-peek">
                <img src={featuredVideos[0].thumbnail} alt="" />
              </div>
            </div>
          </div>
        </section>

        <section id="videos" className="section">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">Vídeos em destaque</span>
                <h2>Comece pelos conteúdos mais úteis</h2>
              </div>
              <a href={channelUrl} target="_blank" rel="noreferrer">
                Ver todos no YouTube
              </a>
            </div>
            <div className="video-grid">
              {featuredVideos.map((video) => (
                <VideoCard key={video.url} video={video} />
              ))}
            </div>
          </div>
        </section>

        <section id="temas" className="section section-white">
          <div className="container">
            <div className="section-heading compact">
              <span className="section-label">Aprenda por tema</span>
              <h2>Encontre rápido o assunto que resolve seu problema</h2>
            </div>
            <div className="category-grid">
              {categories.map((category) => (
                <CategoryCard key={category.name} category={category} />
              ))}
            </div>
          </div>
        </section>

        <section id="trilhas" className="section">
          <div className="container">
            <div className="section-heading compact">
              <span className="section-label">Trilhas recomendadas</span>
              <h2>Um caminho simples para estudar sem se perder</h2>
            </div>
            <div className="track-grid">
              {tracks.map((track) => (
                <TrackCard key={track.name} track={track} />
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="about-section">
          <div className="container about-grid">
            <div className="about-photo" aria-hidden="true">
              ETD
            </div>
            <div>
              <span className="section-label light">Sobre o canal</span>
              <h2>Conteúdo prático para quem usa Excel no mundo real.</h2>
              <p>
                O Excel Top Dicas reúne tutoriais curtos, exemplos aplicáveis e temas de gestão para
                transformar planilhas em decisões melhores. A ideia é aprender fazendo, com clareza e
                sem complicar o que precisa ser simples.
              </p>
              <div className="proof-row">
                <span>
                  <strong>100%</strong>
                  em português
                </span>
                <span>
                  <strong>14+</strong>
                  vídeos catalogados
                </span>
                <span>
                  <strong>6</strong>
                  temas principais
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container final-inner">
            <div>
              <h2>Quer aprender Excel de forma prática?</h2>
              <p>Acesse o canal, escolha um vídeo e comece por uma dica que você pode aplicar hoje.</p>
            </div>
            <a className="button button-inverted" href={channelUrl} target="_blank" rel="noreferrer">
              Acessar YouTube
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Logo compact />
          <span>© 2026 Excel Top Dicas. Todos os direitos reservados.</span>
          <a href={channelUrl} target="_blank" rel="noreferrer">
            YouTube
          </a>
        </div>
      </footer>
    </div>
  );
}
