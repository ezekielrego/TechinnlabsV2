import React from 'react';
import type { PlatformKey } from '../../../lib/projectsLogic';

interface IconProps {
  className?: string;
}

/** Official Windows 11 4-pane vector mark */
export const WindowsIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M2 3.5L10.8 2.2V11.1H2V3.5ZM11.9 2.05L22 0.6V11.1H11.9V2.05ZM2 12.2H10.8V21.1L2 19.85V12.2ZM11.9 12.2H22V22.7L11.9 21.25V12.2Z" />
  </svg>
);

/** Official Apple silhouette vector mark */
export const AppleIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
  </svg>
);

/** Clean Penguin/Linux distribution silhouette mark (SimpleIcons Linux Tux outline) */
export const LinuxIcon: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 2.009.131 2.793-.523.384-.322.587-.685.64-1.003.857.27 1.85.409 2.905.409 1.06 0 2.055-.14 2.914-.411.053.318.257.682.642 1.005.784.654 1.983.723 2.793.523.405-.131.766-.267.94-.601.174-.339.143-.804-.106-1.484-.076-.242-.018-.571.04-.97.028-.136.055-.337.055-.536a1.34 1.34 0 00-.132-.602c-.206-.411-.551-.544-.864-.68-.312-.133-.598-.201-.797-.4-.213-.239-.403-.571-.663-.839a.424.424 0 00-.11-.135c.123-.805-.009-1.657-.287-2.489-.589-1.77-1.831-3.47-2.716-4.52-.75-1.068-.974-1.929-1.05-3.021-.065-1.49 1.056-5.965-3.17-6.298A4.1 4.1 0 0012.504 0zm-.04 1.38c1.61 0 2.137 1.396 2.148 2.805.004.552.088 1.095.21 1.622.176.762.588 1.564 1.258 2.495.887 1.05 2.094 2.662 2.633 4.287.22.663.33 1.345.222 1.992-.106.64-.43 1.242-.949 1.727-.874.819-2.506 1.392-5.482 1.392-2.976 0-4.608-.573-5.482-1.392-.52-.485-.843-1.087-.949-1.727-.108-.647.002-1.329.222-1.992.539-1.625 1.746-3.237 2.633-4.287.67-.931 1.082-1.733 1.258-2.495.122-.527.206-1.07.21-1.622.011-1.409.538-2.805 2.148-2.805a2.1 2.1 0 01.464.047z" />
  </svg>
);

export const PlatformIcon: React.FC<{ platform: PlatformKey; className?: string }> = ({
  platform,
  className = 'w-3.5 h-3.5',
}) => {
  switch (platform) {
    case 'windows':
      return <WindowsIcon className={className} />;
    case 'macos':
      return <AppleIcon className={className} />;
    case 'linux':
      return <LinuxIcon className={className} />;
  }
};

/** Official GitHub Invertocat mark */
export const GitHubIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 1.27a11 11 0 00-3.48 21.46c.55.1.73-.24.73-.53v-1.85c-3.03.66-3.67-1.45-3.67-1.45-.55-1.29-1.28-1.65-1.28-1.65-.92-.65.1-.65.1-.65 1.1 0 1.73 1.1 1.73 1.1.92 1.65 2.57 1.2 3.21.92a2.16 2.16 0 01.64-1.47c-2.47-.27-5.04-1.19-5.04-5.5 0-1.1.46-2.1 1.2-2.84a3.76 3.76 0 010-2.93s.91-.28 3.11 1.1c1.8-.49 3.7-.49 5.5 0 2.1-1.38 3.02-1.1 3.02-1.1a3.76 3.76 0 010 2.93c.83.74 1.2 1.74 1.2 2.94 0 4.21-2.57 5.13-5.04 5.4.45.37.82.92.82 2.02v3.03c0 .27.1.64.73.53A11 11 0 0012 1.27z"
    />
  </svg>
);

/** Official Discord Clyde mark */
export const DiscordIcon: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

/** Crisp geometric application brand marks matched to each Pavwell Labs product */
export const AppBrandBadge: React.FC<{ slug: string; size?: 'sm' | 'md' | 'lg' }> = ({
  slug,
  size = 'md',
}) => {
  const dim =
    size === 'lg' ? 'w-14 h-14 rounded-2xl' : size === 'sm' ? 'w-9 h-9 rounded-lg' : 'w-10 h-10 rounded-xl';
  const svgDim = size === 'lg' ? 'w-7 h-7' : size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';

  switch (slug) {
    case 'miningsight':
      return (
        <div
          className={`${dim} shrink-0 flex items-center justify-center bg-gradient-to-br from-amber-500/20 to-orange-950/60 border border-amber-500/35 text-amber-400`}
        >
          <svg viewBox="0 0 24 24" fill="none" className={svgDim} aria-hidden="true">
            <path
              d="M3 18.5L8.2 7.5L12 13.2L15.8 6.5L21 18.5H17.2L15.3 13.6L12 18.5L8.7 13.6L6.8 18.5H3Z"
              fill="currentColor"
            />
          </svg>
        </div>
      );
    case 'remote-sms':
      return (
        <div
          className={`${dim} shrink-0 flex items-center justify-center bg-gradient-to-br from-sky-500/20 to-blue-950/60 border border-sky-400/35 text-sky-400`}
        >
          <svg viewBox="0 0 24 24" fill="none" className={svgDim} aria-hidden="true">
            <path
              d="M4 5.5A2.5 2.5 0 016.5 3h11A2.5 2.5 0 0120 5.5v8a2.5 2.5 0 01-2.5 2.5H9.4L4.8 19.8A.5.5 0 014 19.4V5.5z"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path d="M8.5 8.5h7M8.5 11.8h4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'wifi-detective':
      return (
        <div
          className={`${dim} shrink-0 flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-indigo-950/60 border border-blue-400/35 text-blue-400`}
        >
          <svg viewBox="0 0 24 24" fill="none" className={svgDim} aria-hidden="true">
            <path d="M3.5 9.2a12.5 12.5 0 0117 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M6.8 12.8a7.8 7.8 0 0110.4 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <path d="M10.1 16.3a3.2 3.2 0 013.8 0" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="12" cy="19.2" r="1.4" fill="currentColor" />
          </svg>
        </div>
      );
    case 'trackly':
      return (
        <div
          className={`${dim} shrink-0 flex items-center justify-center bg-gradient-to-br from-orange-500/20 to-amber-950/60 border border-orange-400/35 text-orange-400`}
        >
          <svg viewBox="0 0 24 24" fill="none" className={svgDim} aria-hidden="true">
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.9" strokeDasharray="38 14" strokeLinecap="round" />
            <path d="M12 7.5v4.8l3.2 2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
    case 'devchat':
      return (
        <div
          className={`${dim} shrink-0 flex items-center justify-center bg-gradient-to-br from-indigo-500/25 to-violet-950/60 border border-indigo-400/40 text-indigo-300`}
        >
          <svg viewBox="0 0 24 24" fill="none" className={svgDim} aria-hidden="true">
            <rect x="3.5" y="4" width="17" height="13.5" rx="3" stroke="currentColor" strokeWidth="1.9" />
            <path d="M8 9.2l2.5 2L8 13.2M12.5 13.2h3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8 17.5l-2 3 4.2-3" fill="currentColor" />
          </svg>
        </div>
      );
    case 'photo-detective':
      return (
        <div
          className={`${dim} shrink-0 flex items-center justify-center bg-gradient-to-br from-emerald-500/20 to-teal-950/60 border border-emerald-400/35 text-emerald-400`}
        >
          <svg viewBox="0 0 24 24" fill="none" className={svgDim} aria-hidden="true">
            <path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
            <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </div>
      );
    default:
      return (
        <div className={`${dim} shrink-0 flex items-center justify-center bg-white/10 border border-white/15 text-white`} />
      );
  }
};
