import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import type { Game } from '../games/types';
import { useGameLauncher } from '../hooks/useGameLauncher';
import { resolveAssetUrl } from '../lib/catalog';

function HeroStagePlaceholder() {
  return (
    <div className="hero__placeholder" aria-hidden="true">
      <svg className="hero__portal" viewBox="0 0 820 820" fill="none">
        <defs>
          <radialGradient
            id="hero-portal-glow"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(410 410) rotate(90) scale(300)"
          >
            <stop stopColor="#2583FF" stopOpacity="0.36" />
            <stop offset="0.5" stopColor="#2583FF" stopOpacity="0.1" />
            <stop offset="1" stopColor="#2583FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient
            id="hero-portal-arc"
            x1="200"
            y1="250"
            x2="540"
            y2="210"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#7DB8FF" stopOpacity="0.3" />
            <stop offset="0.55" stopColor="#9CC9FF" />
            <stop offset="1" stopColor="#2583FF" />
          </linearGradient>
        </defs>
        <circle cx="410" cy="410" r="300" fill="url(#hero-portal-glow)" />
        <circle cx="410" cy="410" r="142" stroke="white" strokeOpacity="0.09" />
        <circle cx="410" cy="410" r="238" stroke="white" strokeOpacity="0.065" />
        <circle
          cx="410"
          cy="410"
          r="338"
          stroke="#A9CBFF"
          strokeOpacity="0.16"
          strokeDasharray="2 11"
          strokeLinecap="round"
        />
        <circle cx="410" cy="410" r="428" stroke="white" strokeOpacity="0.04" />
        <circle
          cx="410"
          cy="410"
          r="238"
          stroke="url(#hero-portal-arc)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="330 1165.4"
          transform="rotate(-142 410 410)"
        />
        <circle
          cx="410"
          cy="410"
          r="238"
          stroke="#2583FF"
          strokeOpacity="0.42"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="112 1383.4"
          transform="rotate(24 410 410)"
        />
        <circle cx="521.7" cy="199.9" r="4.2" fill="#A9D0FF" />
        <circle cx="521.7" cy="199.9" r="10" stroke="#2583FF" strokeOpacity="0.38" />
        <circle cx="559.8" cy="594.9" r="3.2" fill="#2583FF" fillOpacity="0.8" />
      </svg>
    </div>
  );
}

interface HeroSectionProps {
  game: Game | null;
}

export function HeroSection({ game }: HeroSectionProps) {
  const launchGame = useGameLauncher();
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    setCoverFailed(false);
  }, [game?.id]);

  const coverUrl = game?.cover && !coverFailed ? resolveAssetUrl(game.cover) : '';

  return (
    <section
      className={`hero${game ? ' hero--active' : ''}`}
      aria-labelledby="hero-title"
    >
      <div className="hero__backdrop">
        {coverUrl ? (
          <img
            className="hero__image"
            src={coverUrl}
            alt=""
            draggable={false}
            onError={() => setCoverFailed(true)}
          />
        ) : (
          <HeroStagePlaceholder />
        )}
      </div>

      <div className="hero__overlay" aria-hidden="true" />
      {!coverUrl ? (
        <span className="hero__watermark" aria-hidden="true">
          03
        </span>
      ) : null}

      <div className="hero__content">
        <p className="hero__eyebrow">
          <span className="hero__eyebrow-dot" aria-hidden="true" />
          Featured
        </p>
        <h1 id="hero-title" className="hero__title">
          {game ? game.title : 'Featured game'}
        </h1>
        <p className="hero__description">
          {game
            ? game.description
            : 'Your headline game will take center stage here. Add it in the game registry to bring this spotlight to life.'}
        </p>

        <div className="hero__actions">
          <button
            type="button"
            className="btn btn--primary btn--hero"
            onClick={() => {
              if (game) launchGame(game);
            }}
            disabled={!game}
            title={!game ? 'Add a featured game to enable Play now' : undefined}
          >
            <Play size={17} fill="currentColor" strokeWidth={0} aria-hidden="true" />
            <span>Play now</span>
          </button>
          {!game ? <span className="hero__hint">No featured game yet</span> : null}
        </div>
      </div>
    </section>
  );
}
