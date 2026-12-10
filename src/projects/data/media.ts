import miningSightHero from '../../assets/images/miningsight_hero_showcase_1796906577863.jpg';
import miningSightHeatmap from '../../assets/images/miningsight_heatmap_terrain_1796906578379.jpg';
import remoteSmsPreview from '../../assets/images/remotesms_card_preview_1796906577794.jpg';
import wifiDetectivePreview from '../../assets/images/wifidetective_card_preview_1796906578495.jpg';
import devChatPreview from '../../assets/images/devchat_card_preview_1796906577325.jpg';
import photoDetectivePreview from '../../assets/images/photodetective_card_preview_1796906576485.jpg';

export const APP_MEDIA: Record<
  string,
  {
    thumbnail: string;
    gallery: Array<{ src: string; alt: string; label: string }>;
  }
> = {
  miningsight: {
    thumbnail: miningSightHero,
    gallery: [
      {
        src: miningSightHero,
        alt: 'MiningSight 3D open-pit terrain dashboard showing live bench elevation contours',
        label: 'Iron Ridge Pit Overview',
      },
      {
        src: miningSightHeatmap,
        alt: 'MiningSight LIDAR rainbow spectrum elevation heatmap scan',
        label: 'LIDAR Elevation Heatmap',
      },
      {
        src: devChatPreview,
        alt: 'MiningSight engineering collaboration threads',
        label: 'Team Telemetry Sync',
      },
    ],
  },
  'remote-sms': {
    thumbnail: remoteSmsPreview,
    gallery: [
      {
        src: remoteSmsPreview,
        alt: 'Remote SMS mobile-to-desktop encrypted thread synchronization preview',
        label: 'Encrypted SMS Mirroring',
      },
      {
        src: devChatPreview,
        alt: 'Remote SMS desktop multi-device queue workspace',
        label: 'Multi-Device Workspace',
      },
    ],
  },
  'wifi-detective': {
    thumbnail: wifiDetectivePreview,
    gallery: [
      {
        src: wifiDetectivePreview,
        alt: 'Wi-Fi Detective 2.4 GHz and 5 GHz spectrum frequency analyzer',
        label: 'Channel Spectrum Analyzer',
      },
      {
        src: miningSightHeatmap,
        alt: 'Wi-Fi signal heatmap visualization',
        label: 'Signal Attenuation Heatmap',
      },
    ],
  },
  trackly: {
    thumbnail: '',
    gallery: [
      {
        src: devChatPreview,
        alt: 'Trackly weekly focus summary and sprint productivity log',
        label: 'Focus & Habit Workspace',
      },
    ],
  },
  devchat: {
    thumbnail: devChatPreview,
    gallery: [
      {
        src: devChatPreview,
        alt: 'DevChat desktop interface showing channels and syntax-highlighted code threads',
        label: 'Channel & Code Threads',
      },
      {
        src: remoteSmsPreview,
        alt: 'DevChat mobile companion view',
        label: 'Mobile Sync Client',
      },
    ],
  },
  'photo-detective': {
    thumbnail: photoDetectivePreview,
    gallery: [
      {
        src: photoDetectivePreview,
        alt: 'Photo Detective EXIF metadata and Error Level Analysis workbench',
        label: 'EXIF & ELA Forensic Suite',
      },
      {
        src: miningSightHeatmap,
        alt: 'Noise floor & histogram spectrogram analysis',
        label: 'Noise Floor Spectrum',
      },
    ],
  },
};

export const TEAM_AVATARS = [
  { initials: 'ER', name: 'Elizabeth Reynolds', bg: 'from-amber-400 to-orange-500' },
  { initials: 'KO', name: 'Kenny Osinski', bg: 'from-sky-400 to-indigo-500' },
  { initials: 'MC', name: 'Marcus Chen', bg: 'from-emerald-400 to-teal-500' },
];
