import { useEffect, useRef, useState } from "react";
import Footer from "../components/Footer";
import FeaturedCarousel from "../components/FeaturedCarousel";
import ItchEmbed from "../components/ItchEmbed";
import Nav, { scrollToId } from "../components/Nav";
import { asset, experience, projects, site } from "../data/site";

const jobTone = ["tone-magma", "tone-plasma", "tone-gold"] as const;

export default function Home() {
  const player = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const brutish = "https://bramble-brawl.ramble-rawl.workers.dev/";
  const featured = projects.find((p) => p.featured) ?? projects[0];

  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    const t = window.setTimeout(() => scrollToId(id), 0);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="shell">
      <section className="hero-stage" id="top">
        <img
          className="hero-photo"
          src={asset("art/gameplay.png")}
          alt="UberLoop gameplay: a knight in a horde"
        />
        <div className="hero-shade" />
        <div className="hero-ui">
          <Nav />
          <dialog className="brutish-player" ref={player} aria-label="Brutish" onClose={() => {
            setPlaying(false);
            if (document.documentElement.dataset.brutishFullscreen) {
              delete document.documentElement.dataset.brutishFullscreen;
              if (document.fullscreenElement === document.documentElement) document.exitFullscreen().catch(() => {});
            }
          }}>
            <div>
              <strong>Brutish</strong>
              <button onClick={() => player.current?.close()}>Close ×</button>
            </div>
            {playing && <iframe src={brutish} title="Brutish" allowFullScreen />}
          </dialog>
          <div className="hero-copy">
            <p className="kicker">
              {site.role}
              <span> / {site.location}</span>
            </p>
            <h1>
              Mike
              <br />
              Morra
            </h1>
            <p className="lede">{site.summary}</p>
            <div className="hero-actions">
              <ul className="pills">
                <li>5+ years Unity / C#</li>
                <li>Toronto</li>
              </ul>
              <ul className="socials">
                {site.socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="brutish-row">
        <button className="brutish-launch" aria-haspopup="dialog" onClick={() => {
          setPlaying(true);
          player.current?.showModal();
          if (matchMedia('(pointer: coarse) and (max-width: 700px), (pointer: coarse) and (max-height: 540px)').matches && document.fullscreenEnabled && !document.fullscreenElement) {
            document.documentElement.dataset.brutishFullscreen = 'true';
            document.documentElement.requestFullscreen({navigationUI: "hide"}).catch(() => {});
          }
        }}>
          <span aria-hidden="true">▶</span> Play Brutish
        </button>
      </div>

      <section className="featured-band" id="work">
        <div className="featured-copy">
          <p className="kicker">Coming soon</p>
          <h2>UberLoop</h2>
        </div>
        <FeaturedCarousel project={featured} />
      </section>

      {featured.embedUrl && (
        <section className="play-band" id="play">
          <header className="section-head">
            <h2>{featured.title}</h2>
            <p>The free demo on Steam is further along than the itch build below.</p>
          </header>
          <ItchEmbed src={featured.embedUrl} title={featured.title} steam={featured.href} />
        </section>
      )}

      <section className="exp">
        <header className="section-head invert">
          <h2>Experience</h2>
        </header>
        <ol>
          {experience.map((job, i) => (
            <li key={job.studio} className={`job ${jobTone[i]}`}>
              <div className="job-index">0{i + 1}</div>
              <div>
                <h3>{job.studio}</h3>
                <p className="exp-title">{job.title}</p>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              <span className="job-dates">{job.dates}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="page-pad">
        <Footer />
      </div>
    </div>
  );
}
