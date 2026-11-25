import React from "react";
import type { IconName } from "../types/schema";

interface IconProps {
  name: IconName;
  size?: number;
}

/**
 * Crisp colorful inline SVG icons so headless Linux / macOS / Windows renders
 * look identical and vibrant without depending on system color emoji fonts.
 */
export const Icon: React.FC<IconProps> = ({ name, size = 36 }) => {
  const s = size;
  switch (name) {
    case "camera":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <circle cx="11" cy="11" r="4.5" fill="#7c8aa5" />
          <circle cx="21" cy="11" r="4.5" fill="#7c8aa5" />
          <rect x="6" y="15" width="20" height="13" rx="3" fill="#4f5d75" />
          <path d="M26 19l6-3.5v12L26 24v-5z" fill="#78cf8e" />
          <circle cx="12" cy="21" r="2.2" fill="#78cf8e" />
        </svg>
      );
    case "robot":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <line x1="18" y1="4" x2="18" y2="9" stroke="#f5cc66" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="18" cy="4" r="2.5" fill="#f5cc66" />
          <rect x="7" y="9" width="22" height="19" rx="6" fill="#e5e9f5" />
          <rect x="10" y="13" width="16" height="9" rx="4" fill="#181c2b" />
          <circle cx="14.5" cy="17.5" r="2" fill="#a253f3" />
          <circle cx="21.5" cy="17.5" r="2" fill="#a253f3" />
          <rect x="14" y="24" width="8" height="2" rx="1" fill="#8b95ad" />
          <rect x="4" y="15" width="3" height="7" rx="1.5" fill="#f27474" />
          <rect x="29" y="15" width="3" height="7" rx="1.5" fill="#f27474" />
        </svg>
      );
    case "laptop":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <rect x="7" y="8" width="22" height="15" rx="2.5" fill="#38bdf8" stroke="#cbd5e1" strokeWidth="2" />
          <path d="M4 25h28l-2 3.5H6L4 25z" fill="#cbd5e1" />
        </svg>
      );
    case "monitor":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <rect x="6" y="7" width="24" height="16" rx="2.5" fill="#38bdf8" stroke="#94a3b8" strokeWidth="2" />
          <rect x="15" y="23" width="6" height="4" fill="#94a3b8" />
          <rect x="11" y="27" width="14" height="2.5" rx="1.2" fill="#cbd5e1" />
        </svg>
      );
    case "scissors":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <circle cx="11" cy="25" r="4" stroke="#f27474" strokeWidth="2.8" />
          <circle cx="25" cy="25" r="4" stroke="#f27474" strokeWidth="2.8" />
          <path d="M13.5 21.5L24 7M22.5 21.5L12 7" stroke="#cbd5e1" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "mic":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <rect x="13" y="5" width="10" height="16" rx="5" fill="#7aa2f7" />
          <path d="M9 17a9 9 0 0018 0" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="18" y1="26" x2="18" y2="31" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="13" y1="31" x2="23" y2="31" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "music":
    case "bpm":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M14 25V10l14-3v15" stroke="#a253f3" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11" cy="25" r="3.5" fill="#a253f3" />
          <circle cx="25" cy="22" r="3.5" fill="#c084fc" />
        </svg>
      );
    case "spark":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M18 4l3.5 9.5L31 17l-9.5 3.5L18 30l-3.5-9.5L5 17l9.5-3.5L18 4z" fill="#f5cc66" />
          <circle cx="18" cy="17" r="3" fill="#fff7ed" />
        </svg>
      );
    case "star":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path
            d="M18 4.5l4.1 8.3 9.2 1.3-6.6 6.5 1.6 9.1L18 25.4l-8.3 4.3 1.6-9.1-6.6-6.5 9.2-1.3L18 4.5z"
            fill="#f5cc66"
            stroke="#fbbf24"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "doc":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M9 5h12l7 7v19a2 2 0 01-2 2H9a2 2 0 01-2-2V7a2 2 0 012-2z" fill="#e2e8f0" />
          <path d="M21 5v7h7" fill="#94a3b8" />
          <rect x="11" y="16" width="12" height="2.4" rx="1.2" fill="#64748b" />
          <rect x="11" y="21" width="9" height="2.4" rx="1.2" fill="#64748b" />
          <path d="M21 25l6-6 3 3-6 6-4 1 1-4z" fill="#f59e0b" />
        </svg>
      );
    case "brain":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path
            d="M18 10c-2-3.5-7-3-8.5 0.5-3 1-4.5 5-2.5 8-1.5 3.5 1.5 8 5.5 7.5 1.5 2 4 2.5 5.5 1 1.5 1.5 4 1 5.5-1 4 0.5 7-4 5.5-7.5 2-3 0.5-7-2.5-8C25 7 20 6.5 18 10z"
            fill="#f472b6"
          />
          <path d="M18 10v17" stroke="#be185d" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "pin":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M18 5a9 9 0 00-9 9c0 6.8 9 16.5 9 16.5s9-9.7 9-16.5a9 9 0 00-9-9z" fill="#f27474" />
          <circle cx="18" cy="14" r="3.5" fill="#ffffff" />
        </svg>
      );
    case "frame":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <rect x="6" y="8" width="24" height="20" rx="3" stroke="#78cf8e" strokeWidth="2.8" />
          <circle cx="13" cy="15" r="2.2" fill="#f5cc66" />
          <path d="M8 24l6-6 5 4 4-3 5 5" stroke="#7aa2f7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "bulb":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M18 5a9 9 0 00-5.5 16.1c1 0.8 1.5 1.9 1.5 3.1V25h8v-0.8c0-1.2 0.5-2.3 1.5-3.1A9 9 0 0018 5z" fill="#f5cc66" />
          <rect x="14" y="26.5" width="8" height="3" rx="1.5" fill="#94a3b8" />
        </svg>
      );
    case "palette":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M18 6C11.4 6 6 11.2 6 17.5S11.4 29 18 29c1.8 0 3-1.2 3-2.6 0-0.7-0.3-1.3-0.7-1.7-0.4-0.4-0.6-0.9-0.6-1.5 0-1.2 1-2.2 2.2-2.2H24c3.3 0 6-2.5 6-5.8C30 10.1 24.6 6 18 6z" fill="#e2b98a" />
          <circle cx="12.5" cy="15" r="2.2" fill="#f27474" />
          <circle cx="17.5" cy="11.5" r="2.2" fill="#f5cc66" />
          <circle cx="23" cy="13.5" r="2.2" fill="#78cf8e" />
          <circle cx="13" cy="21" r="2.2" fill="#7aa2f7" />
        </svg>
      );
    case "caption":
    case "comment":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M6 16c0-5 5.4-9 12-9s12 4 12 9-5.4 9-12 9c-1.8 0-3.5-0.3-5-0.9L7 27l1.8-4.7C7 20.6 6 18.4 6 16z" fill="#e2e8f0" />
          <circle cx="13" cy="16" r="1.5" fill="#475569" />
          <circle cx="18" cy="16" r="1.5" fill="#475569" />
          <circle cx="23" cy="16" r="1.5" fill="#475569" />
        </svg>
      );
    case "voice":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <circle cx="14" cy="13" r="5" fill="#7aa2f7" />
          <path d="M6 28c0-4.4 3.6-8 8-8s8 3.6 8 8" fill="#7aa2f7" />
          <path d="M24 12a6 6 0 010 9M27.5 9a10 10 0 010 15" stroke="#78cf8e" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "code":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M13 11l-7 7 7 7M23 11l7 7-7 7M20 8l-4 20" stroke="#7aa2f7" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "toolbox":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M13 11V9a2 2 0 012-2h6a2 2 0 012 2v2" stroke="#94a3b8" strokeWidth="2.6" />
          <rect x="5" y="11" width="26" height="18" rx="3.5" fill="#f43f5e" />
          <rect x="5" y="18" width="26" height="3" fill="#be123c" />
          <rect x="15" y="16" width="6" height="6" rx="1.2" fill="#e2e8f0" />
        </svg>
      );
    case "eye":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M4 18s5.5-9 14-9 14 9 14 9-5.5 9-14 9-14-9-14-9z" fill="#f1f5f9" />
          <circle cx="18" cy="18" r="5.5" fill="#7c3f2e" />
          <circle cx="18" cy="18" r="2.6" fill="#0f172a" />
          <circle cx="19.8" cy="16.2" r="1.2" fill="#ffffff" />
        </svg>
      );
    case "grad":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M18 7L4 14l14 7 14-7-14-7z" fill="#6366f1" />
          <path d="M9 17v7c0 2.5 4 4.5 9 4.5s9-2 9-4.5v-7l-9 4.5L9 17z" fill="#4338ca" />
          <path d="M29 15.5V25" stroke="#f5cc66" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="29" cy="26" r="2" fill="#f5cc66" />
        </svg>
      );
    case "ban":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="12" fill="#ffffff" stroke="#f43f5e" strokeWidth="3.5" />
          <line x1="9.5" y1="9.5" x2="26.5" y2="26.5" stroke="#f43f5e" strokeWidth="3.5" />
        </svg>
      );
    case "bookmark":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <g transform="rotate(35 18 18)">
            <path d="M11 6h14v24l-7-5-7 5V6z" fill="#f43f5e" />
            <circle cx="18" cy="12" r="2.2" fill="#080b14" />
          </g>
        </svg>
      );
    case "bell":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M18 6a9 9 0 00-9 9v6l-3 3.5h24L27 21v-6a9 9 0 00-9-9z" fill="#fbbf24" />
          <path d="M14.5 26.5a3.5 3.5 0 007 0" fill="#d97706" />
        </svg>
      );
    case "wrench":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M27.5 11.5a6.5 6.5 0 01-8.4 6.2l-8.8 8.8a2.3 2.3 0 01-3.3-3.3l8.8-8.8a6.5 6.5 0 018.8-7.9l-3.6 3.6 2.8 2.8 3.7-3.6z" fill="#cbd5e1" />
          <path d="M9 10l17 17" stroke="#f43f5e" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case "alert":
      return (
        <svg width={s} height={s} viewBox="0 0 36 36" fill="none">
          <path d="M18 5L4 30h28L18 5z" fill="#f5cc66" strokeLinejoin="round" />
          <rect x="16.5" y="13.5" width="3" height="8.5" rx="1.5" fill="#080b14" />
          <circle cx="18" cy="25.5" r="1.8" fill="#080b14" />
        </svg>
      );
    default:
      return null;
  }
};
