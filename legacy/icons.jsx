// Lucide-style stroke icons (24x24, 1.75 stroke), shared globally.

const Icon = ({ children, size = 16, strokeWidth = 1.75, style, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={{ flexShrink: 0, ...style }}
  >
    {children}
  </svg>
);

const IconMusic       = (p) => <Icon {...p}><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></Icon>;
const IconWaveform    = (p) => <Icon {...p}><path d="M2 12h2M6 6v12M10 9v6M14 4v16M18 8v8M22 12h-2" /></Icon>;
const IconFilm        = (p) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 7h18M3 17h18M7 3v18M17 3v18"/></Icon>;
const IconSparkles    = (p) => <Icon {...p}><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6z"/><path d="M19 14l.7 1.8L21.5 16.5l-1.8.7L19 19l-.7-1.8L16.5 16.5l1.8-.7z"/></Icon>;
const IconCheck       = (p) => <Icon {...p}><path d="M5 12l5 5 9-11"/></Icon>;
const IconLoader      = (p) => <Icon {...p}><path d="M12 3v3M12 18v3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M3 12h3M18 12h3M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/></Icon>;
const IconBrain       = (p) => <Icon {...p}><path d="M9.5 3a3.5 3.5 0 0 0-3.5 3.5v.2A3 3 0 0 0 4 9.5v0a3 3 0 0 0 1 2.3v0a3 3 0 0 0-1 2.3v0a3.5 3.5 0 0 0 3 3.4V18a3 3 0 0 0 5.5 1.7"/><path d="M14.5 3a3.5 3.5 0 0 1 3.5 3.5v.2a3 3 0 0 1 2 2.8v0a3 3 0 0 1-1 2.3v0a3 3 0 0 1 1 2.3v0a3.5 3.5 0 0 1-3 3.4V18a3 3 0 0 1-5.5 1.7"/></Icon>;
const IconCamera      = (p) => <Icon {...p}><path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/></Icon>;
const IconUser        = (p) => <Icon {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></Icon>;
const IconClock       = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>;
const IconLayers      = (p) => <Icon {...p}><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5M3 17l9 5 9-5"/></Icon>;
const IconArrowRight  = (p) => <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6"/></Icon>;
const IconUpload      = (p) => <Icon {...p}><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/><path d="M12 15V4M7 9l5-5 5 5"/></Icon>;
const IconImage       = (p) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/></Icon>;
const IconCoin        = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M9 9h5a2 2 0 0 1 0 4H9M9 13h5a2 2 0 0 1 0 4H9M9 6v12"/></Icon>;
const IconSettings    = (p) => <Icon {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 15 4.6a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9c.3.6.9 1 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></Icon>;
const IconPlay        = (p) => <Icon {...p}><path d="M6 4l14 8-14 8z"/></Icon>;
const IconEdit        = (p) => <Icon {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/></Icon>;
const IconRefresh     = (p) => <Icon {...p}><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></Icon>;
const IconMessageSquare = (p) => <Icon {...p}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></Icon>;
const IconCheckCircle = (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/></Icon>;
const IconWarning     = (p) => <Icon {...p}><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/></Icon>;
const IconChevronDown = (p) => <Icon {...p}><path d="M6 9l6 6 6-6"/></Icon>;
const IconChevronRight= (p) => <Icon {...p}><path d="M9 6l6 6-6 6"/></Icon>;
const IconSend        = (p) => <Icon {...p}><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/></Icon>;
const IconLink        = (p) => <Icon {...p}><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></Icon>;
const IconSquare      = (p) => <Icon {...p}><rect x="4" y="4" width="16" height="16" rx="2"/></Icon>;
const IconPanel       = (p) => <Icon {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></Icon>;
const IconTrash       = (p) => <Icon {...p}><path d="M4 7h16M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"/></Icon>;
const IconCopy        = (p) => <Icon {...p}><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></Icon>;
const IconScissors    = (p) => <Icon {...p}><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"/></Icon>;
const IconLogo        = (p) => (
  <Icon {...p}>
    <rect x="2" y="6" width="20" height="12" rx="3"/>
    <path d="M6 10v4M9 9v6M12 8v8M15 9v6M18 10v4"/>
  </Icon>
);

Object.assign(window, {
  Icon, IconMusic, IconWaveform, IconFilm, IconSparkles, IconCheck, IconLoader,
  IconBrain, IconCamera, IconUser, IconClock, IconLayers, IconArrowRight,
  IconUpload, IconImage, IconCoin, IconSettings, IconPlay, IconEdit, IconRefresh,
  IconMessageSquare, IconCheckCircle, IconWarning, IconChevronDown, IconChevronRight,
  IconSend, IconLink, IconSquare, IconPanel, IconTrash, IconCopy, IconScissors, IconLogo,
});
