import type { Video } from "../data/videos";

type VideoWithThumb = Video & {
  thumbnail: string;
};

const levelClass = {
  Básico: "level-basic",
  Intermediário: "level-intermediate",
  Avançado: "level-advanced",
};

export function VideoCard({ video }: { video: VideoWithThumb }) {
  return (
    <article className="video-card">
      <a className="video-thumb" href={video.url} target="_blank" rel="noreferrer" aria-label={video.title}>
        <img src={video.thumbnail} alt="" loading="lazy" />
      </a>
      <div className="video-card-body">
        <div className="video-meta">
          <span>{video.category}</span>
          <span className={`level-badge ${levelClass[video.level]}`}>{video.level}</span>
        </div>
        <h3>{video.title}</h3>
        <a className="watch-link" href={video.url} target="_blank" rel="noreferrer">
          Assistir agora
        </a>
      </div>
    </article>
  );
}
