import React from 'react';
import { Linkedin, Github, Instagram } from 'lucide-react';

const SOCIAL_ICON = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
};

function SocialRow({ socials = {} }) {
  const entries = Object.entries(socials).filter(([, href]) => href);
  if (entries.length === 0) return null;
  return (
    <div className="team-card-socials">z
      {entries.map(([key, href]) => {
        const Icon = SOCIAL_ICON[key];
        if (!Icon) return null;
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={key}
            className="team-card-social-link"
          >
            <Icon size={16} strokeWidth={2} />
          </a>
        );
      })}
    </div>
  );
}

function MemberCard({ member, featured = false }) {
  return (
    <div className={`team-card${featured ? ' team-card-featured' : ''}`}>
      <div className="team-card-avatar-ring">
        <img src={member.img} alt={member.name} loading="lazy" />
      </div>
      <h3 className="team-card-name">{member.name}</h3>
      <p className="team-card-title">{member.title}</p>
      <div className="team-card-divider" />
      <SocialRow socials={member.socials} />
    </div>
  );
}

export default function Team({ eyebrow = 'THE PEOPLE BEHIND IT', title = 'Meet the team.', members = [] }) {
  const [lead, ...rest] = members;

  return (
    <section className="team-outer">
      <style>{`
        .team-outer {
          width: 100%;
          box-sizing: border-box;
          padding: clamp(48px, 7vw, 96px) 20px;
          font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
          background: #080f16;
        }

        .team-header {
          text-align: center;
          margin-bottom: clamp(40px, 6vw, 64px);
        }

        .team-eyebrow {
          display: block;
          margin-bottom: 10px;
          font-family: ui-monospace, "JetBrains Mono", "SFMono-Regular", monospace;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #8fd8dd;
        }

        .team-title {
          margin: 0;
          font-size: clamp(26px, 4vw, 42px);
          font-weight: 700;
          letter-spacing: -0.02em;
          background: linear-gradient(90deg, #5eeaf0 0%, #f2b26a 60%, #e07b39 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .team-featured-wrap {
          display: flex;
          justify-content: center;
          margin-bottom: clamp(28px, 4vw, 44px);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 24px;
          max-width: 980px;
          margin: 0 auto;
        }

        .team-card {
          position: relative;
          box-sizing: border-box;
          text-align: center;
          padding: 28px 20px 24px;
          border-radius: 18px;
          border: 1px solid rgba(94, 234, 240, 0.18);
          background: rgba(15, 24, 32, 0.6);
          box-shadow: 0 10px 26px rgba(0, 0, 0, 0.35);
          transition: transform 240ms ease, border-color 240ms ease, box-shadow 240ms ease;
        }

        .team-card:hover {
          transform: translateY(-6px);
          border-color: rgba(94, 234, 240, 0.5);
          box-shadow: 0 16px 34px rgba(0, 0, 0, 0.4), 0 0 22px rgba(94, 234, 240, 0.12);
        }

        .team-card-featured {
          width: min(320px, 100%);
          padding: 36px 28px 30px;
          border-color: rgba(94, 234, 240, 0.35);
          background: rgba(17, 27, 36, 0.75);
        }

        .team-card-avatar-ring {
          width: 96px;
          height: 96px;
          margin: 0 auto 18px;
          border-radius: 50%;
          padding: 3px;
          background: linear-gradient(135deg, #5eeaf0 0%, #f2b26a 60%, #e07b39 100%);
        }

        .team-card-featured .team-card-avatar-ring {
          width: 120px;
          height: 120px;
        }

        .team-card-avatar-ring img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          display: block;
          border: 3px solid #080f16;
        }

        .team-card-name {
          margin: 0 0 4px;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: 0.01em;
          text-transform: uppercase;
          color: #e9eef2;
        }

        .team-card-featured .team-card-name {
          font-size: 17px;
        }

        .team-card-title {
          margin: 0;
          font-family: ui-monospace, "JetBrains Mono", monospace;
          font-size: 11px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #8fd8dd;
        }

        .team-card-divider {
          width: 40px;
          height: 1px;
          margin: 16px auto;
          background: rgba(94, 234, 240, 0.3);
        }

        .team-card-socials {
          display: flex;
          justify-content: center;
          gap: 14px;
        }

        .team-card-social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          color: #cfe9eb;
          border: 1px solid rgba(94, 234, 240, 0.25);
          transition: border-color 200ms ease, color 200ms ease, transform 200ms ease;
        }

        .team-card-social-link:hover {
          color: #5eeaf0;
          border-color: rgba(94, 234, 240, 0.7);
          transform: translateY(-2px);
        }
      `}</style>

      <div className="team-header">
        <span className="team-eyebrow">{eyebrow}</span>
        <h2 className="team-title">{title}</h2>
      </div>

      {lead && (
        <div className="team-featured-wrap">
          <MemberCard member={lead} featured />
        </div>
      )}

      <div className="team-grid">
        {rest.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  );
}