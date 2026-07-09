type Track = {
  step: string;
  name: string;
  description: string;
  lessons: string;
};

export function TrackCard({ track }: { track: Track }) {
  return (
    <article className="track-card">
      <div className="track-top">
        <span>{track.step}</span>
        <small>{track.lessons}</small>
      </div>
      <h3>{track.name}</h3>
      <p>{track.description}</p>
    </article>
  );
}
