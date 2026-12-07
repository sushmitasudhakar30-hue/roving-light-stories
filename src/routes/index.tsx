import { useEffect } from "react";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import goldenHourReel from "@/assets/golden-hour-reel.mp4.asset.json";
import mistPortrait from "@/assets/misty-ridge-portrait.jpg.asset.json";
import afterDark from "@/assets/ridge-after-dark.jpg.asset.json";
import daylight from "@/assets/ridge-daylight.jpg.asset.json";
import mistWide from "@/assets/ridge-mist-wide.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sushmita Sudhakar — Travel & Photography" },
      {
        name: "description",
        content:
          "A cinematic travel and photography journal by Sushmita Sudhakar — gathering quiet moments, changing light, and places that stay with you.",
      },
      { property: "og:title", content: "Sushmita Sudhakar — Travel & Photography" },
      {
        property: "og:description",
        content:
          "A visual journal of travel, landscapes, and the light in between by Sushmita Sudhakar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useScrollReveal() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("has-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-reveal");
    };
  }, []);
}

function Index() {
  useScrollReveal();

  return (
    <main className="portfolio-shell" id="top">
      <section className="opening-scene" aria-labelledby="page-title">
        <div className="opening-image-wrap">
          <img
            className="opening-image"
            src={daylight.url}
            alt="A traveler taking in a sunlit view from a rocky ridge."
          />
        </div>
        <div className="opening-shade" aria-hidden="true" />

        <header className="site-header">
          <a className="signature" href="#top" aria-label="Sushmita Sudhakar, beginning of page">
            <span className="signature-mark">SS</span>
            <span className="signature-name">Sushmita Sudhakar</span>
          </a>
          <nav className="top-navigation" aria-label="Main navigation">
            <a href="#work">Frames</a>
            <a href="#moving">Moving light</a>
            <a href="#about">About</a>
          </nav>
          <span className="header-note">VISUAL JOURNAL</span>
        </header>

        <div className="opening-copy">
          <p className="eyebrow opening-eyebrow"><span className="eyebrow-dash" /> Traveller · Photographer</p>
          <h1 id="page-title">Sushmita<br /><em>Sudhakar</em></h1>
          <p className="opening-deck">A life gathered in light, landscapes, and the quiet in between.</p>
          <a className="scroll-invite" href="#about">
            <span>Enter the journal</span>
            <span className="scroll-invite-icon" aria-hidden="true"><ArrowDown /></span>
          </a>
        </div>

        <div className="opening-edge-note" aria-hidden="true">A VIEW, HELD A LITTLE LONGER</div>
        <div className="opening-footer" aria-hidden="true">
          <span>TRAVEL NOTES / 001</span>
          <span>LAND · LIGHT · TIME</span>
        </div>
      </section>

      <section className="preface-section" id="about">
        <div className="preface-index reveal" data-reveal>
          <span>01</span>
          <span className="index-rule" />
          <span>THE WAY I SEE</span>
        </div>
        <div className="preface-heading reveal delay-one" data-reveal>
          <p className="eyebrow">A note from the road</p>
          <h2>Some places stay<br />with you <em>long after.</em></h2>
        </div>
        <div className="preface-aside reveal delay-two" data-reveal>
          <p>
            I’m Sushmita — a traveller and photographer drawn to the first light,
            the last glow, and the wide breath between destinations.
          </p>
          <a className="text-link" href="#work">
            A few frames <MoveUpRight aria-hidden="true" />
          </a>
        </div>
        <span className="preface-coordinate" aria-hidden="true">FOLLOW THE LIGHT, NOT THE MAP</span>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="section-heading reveal" data-reveal>
          <div>
            <p className="eyebrow">Selected moments / 01—03</p>
            <h2 id="work-title">A place, <em>in passing.</em></h2>
          </div>
          <p className="section-heading-note">Collected slowly.<br />Remembered in frames.</p>
        </div>

        <div className="frame-gallery">
          <figure className="photo-study photo-study-wide reveal" data-reveal>
            <div className="film-frame film-frame-wide">
              <img src={mistWide.url} alt="Hazy mountain ridges and open sky seen from a rocky lookout." loading="lazy" />
              <span className="frame-number">01</span>
            </div>
            <figcaption className="frame-caption">
              <span>RIDGE / MORNING AIR</span>
              <span>01 — STILLNESS</span>
            </figcaption>
          </figure>

          <figure className="photo-study photo-study-night reveal delay-one" data-reveal>
            <div className="film-frame film-frame-portrait">
              <img src={afterDark.url} alt="A traveler above the night lights of a distant valley." loading="lazy" />
              <span className="frame-number">02</span>
            </div>
            <figcaption className="frame-caption">
              <span>AFTER DARK / LAST LIGHT</span>
              <span>02 — THE LONG VIEW</span>
            </figcaption>
          </figure>

          <figure className="photo-study photo-study-mist reveal delay-two" data-reveal>
            <div className="film-frame film-frame-wide film-frame-mist">
              <img src={mistPortrait.url} alt="A traveler looking toward a mist-covered rocky hill." loading="lazy" />
              <span className="frame-number">03</span>
            </div>
            <figcaption className="frame-caption">
              <span>INTO THE MIST / QUIET HOURS</span>
              <span>03 — ARRIVAL</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="moving-section" id="moving" aria-labelledby="moving-title">
        <div className="moving-copy reveal" data-reveal>
          <p className="eyebrow"><span className="eyebrow-dash" /> A few seconds, held</p>
          <h2 id="moving-title">Not every journey<br />happens <em>in a still.</em></h2>
          <p className="moving-description">
            Sometimes the light moves first. A small moving note from the ridge,
            just before the day begins.
          </p>
          <div className="moving-caption">
            <span>RIDGE / GOLDEN HOUR</span>
            <span>00:05 · LOOP</span>
          </div>
        </div>
        <figure className="reel-frame reveal delay-one" data-reveal>
          <div className="reel-film-edge" aria-hidden="true" />
          <video
            className="reel-video"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={mistPortrait.url}
            aria-label="Golden-hour clouds moving over a rocky ridge, with a traveler watching the light."
          >
            <source src={goldenHourReel.url} type="video/mp4" />
          </video>
          <figcaption className="reel-label"><span>FIELD REEL / 01</span><span>NO SOUND</span></figcaption>
        </figure>
        <div className="moving-side-note" aria-hidden="true">A MOMENT IN MOTION</div>
      </section>

      <section className="closing-section">
        <div className="closing-star" aria-hidden="true">✳</div>
        <p className="eyebrow reveal" data-reveal>Until the next horizon</p>
        <h2 className="reveal delay-one" data-reveal>Keep a little<br /><em>room to wander.</em></h2>
        <a className="back-to-top reveal delay-two" href="#top" data-reveal>
          <span>Back to the beginning</span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <footer className="site-footer">
          <span>© SUSHMITA SUDHAKAR</span>
          <span>TRAVELLER · PHOTOGRAPHER</span>
          <a href="#top" aria-label="Return to the beginning">SS <ArrowUpRight aria-hidden="true" /></a>
        </footer>
      </section>
    </main>
  );
}