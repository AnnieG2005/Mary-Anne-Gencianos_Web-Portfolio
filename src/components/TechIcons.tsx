/**
 * Bespoke gold-line SVG icons (30x30px for the exact 15 technologies,
 * plus Values and Contact thin gold-line SVG icons).
 */

export function TechLogo({ id }: { id: string }) {
  const strokeProps = {
    stroke: "#E8A872",
    strokeWidth: "1.45",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };

  switch (id) {
    case "html5":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M5 4h20l-2 19-8 3-8-3L5 4Z" {...strokeProps} />
          <path d="M19.5 10H10.5l.4 4.5h8.2l-.7 6.2-3.4 1.1-3.4-1.1-.2-2.2" {...strokeProps} />
        </svg>
      );
    case "css3":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M5 4h20l-2 19-8 3-8-3L5 4Z" {...strokeProps} />
          <path d="M10 10h10l-.8 4.5H12.5m6.7 0-.7 5.8-3.5 1.2-3.5-1.2-.2-2" {...strokeProps} />
        </svg>
      );
    case "javascript":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <rect x="4.5" y="4.5" width="21" height="21" rx="2" {...strokeProps} />
          <path d="M13 11v9a2 2 0 0 1-2 2h-1.5" {...strokeProps} />
          <path d="M21.5 13c-.6-1.2-1.7-1.6-3-1.5-1.4.1-2.2.9-2.2 2 0 1.3 1 1.8 2.6 2.3 1.6.5 2.7 1.1 2.7 2.6 0 1.6-1.3 2.7-3 2.7-1.6 0-2.7-.7-3.3-1.8" {...strokeProps} />
        </svg>
      );
    case "react":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <circle cx="15" cy="15" r="2.2" fill="#FAD4AE" />
          <ellipse cx="15" cy="15" rx="11" ry="4.4" {...strokeProps} />
          <ellipse cx="15" cy="15" rx="11" ry="4.4" transform="rotate(60 15 15)" {...strokeProps} />
          <ellipse cx="15" cy="15" rx="11" ry="4.4" transform="rotate(120 15 15)" {...strokeProps} />
        </svg>
      );
    case "react-native":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <rect x="8.5" y="3.5" width="13" height="23" rx="2.5" {...strokeProps} />
          <circle cx="15" cy="14" r="1.4" fill="#FAD4AE" />
          <ellipse cx="15" cy="14" rx="5.2" ry="2.2" stroke="#E8A872" strokeWidth="1.1" fill="none" />
          <ellipse cx="15" cy="14" rx="5.2" ry="2.2" transform="rotate(60 15 14)" stroke="#E8A872" strokeWidth="1.1" fill="none" />
          <ellipse cx="15" cy="14" rx="5.2" ry="2.2" transform="rotate(120 15 14)" stroke="#E8A872" strokeWidth="1.1" fill="none" />
          <line x1="13" y1="23.5" x2="17" y2="23.5" {...strokeProps} />
        </svg>
      );
    case "tailwind":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M5.5 13.2c1.2-3.2 3.3-4.7 6.3-4.7 3.8 0 4.6 2.8 6.5 3.3 1.4.4 2.8-.1 4.2-1.6-1.2 3.2-3.3 4.7-6.3 4.7-3.8 0-4.6-2.8-6.5-3.3-1.4-.4-2.8.1-4.2 1.6Z" {...strokeProps} />
          <path d="M7.5 19.8c1.2-3.2 3.3-4.7 6.3-4.7 3.8 0 4.6 2.8 6.5 3.3 1.4.4 2.8-.1 4.2-1.6-1.2 3.2-3.3 4.7-6.3 4.7-3.8 0-4.6-2.8-6.5-3.3-1.4-.4-2.8.1-4.2 1.6Z" {...strokeProps} />
        </svg>
      );
    case "php":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <ellipse cx="15" cy="15" rx="12" ry="7.2" {...strokeProps} />
          <text
            x="15"
            y="18.2"
            textAnchor="middle"
            fill="#FAD4AE"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="8.5"
            fontWeight="500"
          >
            PHP
          </text>
        </svg>
      );
    case "sql":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <ellipse cx="15" cy="8" rx="9" ry="3.3" {...strokeProps} />
          <path d="M6 8v14c0 1.8 4 3.3 9 3.3s9-1.5 9-3.3V8" {...strokeProps} />
          <path d="M6 15c0 1.8 4 3.3 9 3.3s9-1.5 9-3.3" {...strokeProps} />
        </svg>
      );
    case "mysql":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <ellipse cx="15" cy="7.5" rx="8.5" ry="3" {...strokeProps} />
          <path d="M6.5 7.5v15c0 1.7 3.8 3 8.5 3s8.5-1.3 8.5-3v-15" {...strokeProps} />
          <path d="M10.5 16.5c1.5-2.5 4.2-3.8 7-3.2 1.2.3 2 1 2.5 2-1.4-.1-2.5.4-3.4 1.4" {...strokeProps} />
          <circle cx="17.2" cy="14.6" r="0.8" fill="#FAD4AE" />
        </svg>
      );
    case "firebase":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M7.5 22.5 10.5 6l4 7.5 4-4.5 4 13.5-7.5 4-7.5-4Z" {...strokeProps} />
          <path d="M7.5 22.5 18.5 9" {...strokeProps} />
        </svg>
      );
    case "java":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M8 14h11v5.5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 8 19.5V14Z" {...strokeProps} />
          <path d="M19 15.5h2a2.5 2.5 0 0 1 0 5h-2" {...strokeProps} />
          <path d="M11.5 10.5c0-1.6 1.5-2 1.5-3.6M15.5 10.5c0-1.6 1.5-2 1.5-3.6" {...strokeProps} />
          <line x1="6.5" y1="26" x2="21.5" y2="26" {...strokeProps} />
        </svg>
      );
    case "cpp":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <polygon points="15,4 25,9.6 25,20.4 15,26 5,20.4 5,9.6" {...strokeProps} />
          <path d="M14 11.8a3.8 3.8 0 1 0 0 6.4" {...strokeProps} />
          <path d="M16.8 15h3.2m-1.6-1.6v3.2M21 15h2.4m-1.2-1.2v2.4" {...strokeProps} />
        </svg>
      );
    case "figma":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M12.5 5h2.5v6h-2.5a3 3 0 1 1 0-6Z" {...strokeProps} />
          <path d="M15 5h2.5a3 3 0 1 1 0 6H15V5Z" {...strokeProps} />
          <path d="M12.5 11h2.5v6h-2.5a3 3 0 1 1 0-6Z" {...strokeProps} />
          <circle cx="18" cy="14" r="3" {...strokeProps} />
          <path d="M12.5 17H15v3a3 3 0 1 1-3-3h.5Z" {...strokeProps} />
        </svg>
      );
    case "git-github":
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <circle cx="10" cy="8.5" r="2.3" {...strokeProps} />
          <circle cx="10" cy="21.5" r="2.3" {...strokeProps} />
          <circle cx="20.5" cy="12" r="2.3" {...strokeProps} />
          <line x1="10" y1="10.8" x2="10" y2="19.2" {...strokeProps} />
          <path d="M20.5 14.3v1.2a4.5 4.5 0 0 1-4.5 4.5h-3.7" {...strokeProps} />
        </svg>
      );
    case "cisco":
    default:
      return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
          <line x1="5" y1="17" x2="5" y2="13" {...strokeProps} />
          <line x1="8.3" y1="19" x2="8.3" y2="11" {...strokeProps} />
          <line x1="11.6" y1="21.5" x2="11.6" y2="8.5" {...strokeProps} />
          <line x1="15" y1="18.5" x2="15" y2="11.5" {...strokeProps} />
          <line x1="18.4" y1="21.5" x2="18.4" y2="8.5" {...strokeProps} />
          <line x1="21.7" y1="19" x2="21.7" y2="11" {...strokeProps} />
          <line x1="25" y1="17" x2="25" y2="13" {...strokeProps} />
        </svg>
      );
  }
}

export function ValueIcon({ id }: { id: "precision" | "curiosity" | "craft" }) {
  const props = {
    stroke: "#E8A872",
    strokeWidth: "1.35",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  if (id === "precision") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" {...props} />
        <circle cx="12" cy="12" r="3.2" {...props} />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" {...props} />
      </svg>
    );
  }
  if (id === "curiosity") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" {...props} />
        <polygon points="15.8,8.2 13.4,13.4 8.2,15.8 10.6,10.6" {...props} />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12,3 20,9 17,20 7,20 4,9" {...props} />
      <path d="M12 3v17M4 9h16" {...props} />
    </svg>
  );
}

export function ContactIcon({
  type,
}: {
  type: "email" | "mobile" | "location" | "facebook" | "github" | "instagram";
}) {
  const props = {
    stroke: "#E8A872",
    strokeWidth: "1.4",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    fill: "none",
  };
  switch (type) {
    case "email":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="1.5" {...props} />
          <path d="M3.5 6.5 12 13l8.5-6.5" {...props} />
        </svg>
      );
    case "mobile":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="7" y="2.5" width="10" height="19" rx="2" {...props} />
          <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" {...props} />
        </svg>
      );
    case "location":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" {...props} />
          <circle cx="12" cy="10" r="2.2" {...props} />
        </svg>
      );
    case "facebook":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z" {...props} />
        </svg>
      );
    case "github":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 19c-4 1.3-4-2-5.5-2.5M14.5 21v-3.5a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.1 2.1 5.1 2.4 5.1 2.4a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 3.7 9c0 4.8 3 5.9 5.8 6.2a3 3 0 0 0-.8 2.3V21" {...props} />
        </svg>
      );
    case "instagram":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" {...props} />
          <circle cx="12" cy="12" r="3.8" {...props} />
          <circle cx="17.2" cy="6.8" r="0.8" fill="#E8A872" />
        </svg>
      );
  }
}
