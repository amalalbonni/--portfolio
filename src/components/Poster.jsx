import Arrow from "./Arrow";
import { externalProps } from "../data/site";

export default function Poster({ project }) {
  return (
    <a
      className={`poster poster-${project.id}`}
      href={project.live}
      {...externalProps}
      aria-label={`${project.liveLabel}: ${project.name}`}
    >
      <span className="poster-scale">
        <span className="poster-shift">
          {project.id === "nexora" && <NexoraArt project={project} />}
          {project.id === "alhallaj" && <AlhallajArt project={project} />}
          {project.id === "wordpress" && <WordPressArt project={project} />}
        </span>
      </span>
      <span className="poster-cta">
        <span>{project.liveLabel}</span>
        <Arrow />
      </span>
    </a>
  );
}

function NexoraArt({ project }) {
  return (
    <div className="art art-nexora">
       <div className="poster-image" aria-hidden="true" />

      <div className="art-top">
        <span>{project.category}</span>
        <span>{project.index}</span>
      </div>
      <div className="art-bars" aria-hidden="true">
        <span style={{ width: "72%" }} />
        <span style={{ width: "90%" }} />
        <span style={{ width: "56%" }} />
        <span style={{ width: "78%" }} />
      </div>
      <p className="art-word">
        Nexora
        
      </p>
    </div>
  );
}

function AlhallajArt({ project }) {
  return (
    <div className="art art-alhallaj">
       <div className="poster-image" aria-hidden="true" />
      <div className="art-panel">
        <span className="art-kicker">{project.index} · Arabic RTL</span>
        <p className="art-word">
          Alhallaj
          <small>Sweets</small>
        </p>
      </div>
      <div className="art-pattern" aria-hidden="true" />
    </div>
  );
}

function WordPressArt() {
  return (
    <div className="art art-wp">
      <div className="poster-image" aria-hidden="true" />
      <div className="art-columns" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="art-wp-copy">
        <span className="practice-pill">Live website</span>
        <p className="art-word">
          WordPress
          <small> WordPress , WooCommerce</small>
        </p>
      </div>
    </div>
  );
}
