
/* ============== icons.jsx ============== */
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


/* ============== components.jsx ============== */
// shadcn-style primitives. Each export is attached to window at the end.

const cx = (...a) => a.filter(Boolean).join(' ');

/* ---------------- Button ---------------- */
const buttonBase = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 6,
  border: '1px solid transparent',
  borderRadius: 8,
  padding: '0 12px',
  height: 32,
  fontSize: 13,
  fontWeight: 500,
  fontFamily: 'inherit',
  cursor: 'pointer',
  transition: 'background 120ms, border-color 120ms, color 120ms, transform 80ms',
  whiteSpace: 'nowrap',
  userSelect: 'none',
};
const buttonVariants = {
  primary: {
    background: 'var(--accent)',
    color: 'var(--accent-fg)',
    borderColor: 'var(--accent)',
  },
  secondary: {
    background: 'var(--bg-elev)',
    color: 'var(--fg)',
    borderColor: 'var(--border)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--fg)',
    borderColor: 'transparent',
  },
  outline: {
    background: 'transparent',
    color: 'var(--fg)',
    borderColor: 'var(--border-strong)',
  },
  danger: {
    background: 'transparent',
    color: 'var(--danger)',
    borderColor: 'var(--border)',
  },
};
const buttonSizes = {
  xs: { height: 26, padding: '0 8px', fontSize: 12 },
  sm: { height: 30, padding: '0 10px', fontSize: 13 },
  md: { height: 34, padding: '0 14px', fontSize: 13 },
  lg: { height: 40, padding: '0 18px', fontSize: 14 },
  icon: { height: 30, width: 30, padding: 0 },
};
const Button = ({
  children, variant = 'secondary', size = 'sm', disabled, style, onClick, type, title, ...rest
}) => {
  const [hover, setHover] = React.useState(false);
  const v = buttonVariants[variant] || buttonVariants.secondary;
  const sz = buttonSizes[size] || buttonSizes.sm;
  let hoverStyle = {};
  if (hover && !disabled) {
    if (variant === 'primary') hoverStyle = { filter: 'brightness(0.94)' };
    else if (variant === 'ghost') hoverStyle = { background: 'var(--bg-sunken)' };
    else hoverStyle = { background: 'var(--bg-sunken)', borderColor: 'var(--border-strong)' };
  }
  return (
    <button
      type={type || 'button'}
      title={title}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ ...buttonBase, ...v, ...sz, opacity: disabled ? 0.45 : 1, cursor: disabled ? 'not-allowed' : 'pointer', ...hoverStyle, ...style }}
      {...rest}
    >
      {children}
    </button>
  );
};

/* ---------------- Badge ---------------- */
const badgeColors = {
  default:  { bg: 'var(--bg-sunken)', fg: 'var(--fg-muted)', bd: 'var(--border)' },
  accent:   { bg: 'var(--accent-soft)', fg: 'var(--accent-soft-fg)', bd: 'transparent' },
  ok:       { bg: 'var(--ok-soft)', fg: 'var(--ok)', bd: 'transparent' },
  warn:     { bg: 'var(--warn-soft)', fg: 'var(--warn)', bd: 'transparent' },
  info:     { bg: 'var(--info-soft)', fg: 'var(--info)', bd: 'transparent' },
  outline:  { bg: 'transparent', fg: 'var(--fg-muted)', bd: 'var(--border-strong)' },
  solid:    { bg: 'var(--fg)', fg: 'var(--bg)', bd: 'var(--fg)' },
};
const Badge = ({ children, color = 'default', mono, size = 'sm', style }) => {
  const c = badgeColors[color] || badgeColors.default;
  const sizes = {
    xs: { fontSize: 10.5, padding: '1px 6px', borderRadius: 4 },
    sm: { fontSize: 11.5, padding: '2px 7px', borderRadius: 5 },
    md: { fontSize: 12.5, padding: '3px 9px', borderRadius: 6 },
  };
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      background: c.bg,
      color: c.fg,
      border: '1px solid ' + c.bd,
      fontWeight: 500,
      letterSpacing: mono ? 0.2 : 0,
      fontFamily: mono ? 'var(--font-mono)' : 'inherit',
      lineHeight: 1.3,
      ...sizes[size],
      ...style,
    }}>{children}</span>
  );
};

/* ---------------- Card ---------------- */
const Card = ({ children, style, padded, hoverable, onClick }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: 'var(--bg-elev)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        boxShadow: hover && hoverable ? 'var(--shadow)' : 'var(--shadow-sm)',
        padding: padded ? 16 : 0,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'box-shadow 160ms, border-color 160ms, transform 160ms',
        borderColor: hover && hoverable ? 'var(--border-strong)' : 'var(--border)',
        ...style,
      }}
    >{children}</div>
  );
};

/* ---------------- Input ---------------- */
const inputBase = {
  width: '100%',
  height: 34,
  background: 'var(--bg-elev)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '0 10px',
  fontSize: 13,
  color: 'var(--fg)',
  outline: 'none',
  transition: 'border-color 120ms, box-shadow 120ms',
};
const Input = ({ icon, style, ...rest }) => {
  const [focus, setFocus] = React.useState(false);
  return (
    <div style={{ position: 'relative' }}>
      {icon && <div style={{ position: 'absolute', left: 10, top: 9, color: 'var(--fg-subtle)' }}>{icon}</div>}
      <input
        {...rest}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          ...inputBase,
          paddingLeft: icon ? 32 : 10,
          borderColor: focus ? 'var(--fg-muted)' : 'var(--border)',
          boxShadow: focus ? '0 0 0 3px var(--accent-soft)' : 'none',
          ...style,
        }}
      />
    </div>
  );
};

const Textarea = ({ style, ...rest }) => {
  const [focus, setFocus] = React.useState(false);
  return (
    <textarea
      {...rest}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{
        ...inputBase,
        height: 'auto',
        minHeight: 80,
        padding: '8px 10px',
        resize: 'vertical',
        lineHeight: 1.5,
        borderColor: focus ? 'var(--fg-muted)' : 'var(--border)',
        boxShadow: focus ? '0 0 0 3px var(--accent-soft)' : 'none',
        ...style,
      }}
    />
  );
};

/* ---------------- Select (custom popover) ---------------- */
const Select = ({ value, onChange, options, style }) => {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);
  const sel = options.find(o => (o.value ?? o) === value);
  return (
    <div ref={ref} style={{ position: 'relative', ...style }}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        style={{
          ...inputBase,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          textAlign: 'left',
          cursor: 'pointer',
        }}
      >
        <span>{sel?.label ?? sel ?? value}</span>
        <IconChevronDown size={14} style={{ color: 'var(--fg-subtle)' }} />
      </button>
      {open && (
        <div style={{
          position: 'absolute',
          top: 'calc(100% + 4px)',
          left: 0, right: 0,
          background: 'var(--bg-elev)',
          border: '1px solid var(--border-strong)',
          borderRadius: 8,
          boxShadow: 'var(--shadow)',
          zIndex: 30,
          padding: 4,
          maxHeight: 280,
          overflow: 'auto',
        }}>
          {options.map((o) => {
            const val = o.value ?? o;
            const label = o.label ?? o;
            const active = val === value;
            return (
              <div
                key={String(val)}
                onClick={() => { onChange(val); setOpen(false); }}
                style={{
                  padding: '6px 8px',
                  fontSize: 13,
                  borderRadius: 5,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: active ? 'var(--bg-sunken)' : 'transparent',
                  color: 'var(--fg)',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-sunken)'}
                onMouseLeave={(e) => e.currentTarget.style.background = active ? 'var(--bg-sunken)' : 'transparent'}
              >
                <span>{label}</span>
                {active && <IconCheck size={12} style={{ color: 'var(--accent)' }}/>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* ---------------- Segmented control ---------------- */
const Segmented = ({ value, onChange, options, style }) => (
  <div style={{
    display: 'inline-flex',
    background: 'var(--bg-sunken)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: 2,
    ...style,
  }}>
    {options.map((o) => {
      const val = o.value ?? o;
      const label = o.label ?? o;
      const active = val === value;
      return (
        <button
          key={String(val)}
          onClick={() => onChange(val)}
          style={{
            border: 'none',
            background: active ? 'var(--bg-elev)' : 'transparent',
            color: active ? 'var(--fg)' : 'var(--fg-muted)',
            padding: '4px 10px',
            borderRadius: 6,
            fontSize: 12.5,
            fontWeight: 500,
            cursor: 'pointer',
            boxShadow: active ? 'var(--shadow-sm)' : 'none',
            transition: 'background 120ms',
          }}
        >{label}</button>
      );
    })}
  </div>
);

/* ---------------- Field (label wrapper) ---------------- */
const Field = ({ label, hint, children, action }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <label style={{ fontSize: 11.5, color: 'var(--fg-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: 0.4 }}>{label}</label>
      {action}
    </div>
    {children}
    {hint && <div style={{ fontSize: 11.5, color: 'var(--fg-subtle)' }}>{hint}</div>}
  </div>
);

/* ---------------- Divider ---------------- */
const Divider = ({ vertical, style, label }) => {
  if (label) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, ...style }}>
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }}/>
        <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.8, color: 'var(--fg-subtle)', fontWeight: 500 }}>{label}</span>
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }}/>
      </div>
    );
  }
  return <div style={{ background: 'var(--border)', ...(vertical ? { width: 1, height: '100%' } : { height: 1, width: '100%' }), ...style }}/>;
};

Object.assign(window, {
  cx, Button, Badge, Card, Input, Textarea, Select, Segmented, Field, Divider,
});


/* ============== shared-helpers.jsx ============== */
// Shared helpers used across the dashboard/projects/settings pages.
// PageShell wraps non-agent pages with a consistent header.

/* ---------------- ProgressBar ---------------- */
const ProgressBar = ({ value, max = 100, color = 'var(--accent)', height = 8, style }) => {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{
      width: '100%', height, background: 'var(--bg-sunken)',
      borderRadius: height, overflow: 'hidden',
      border: '1px solid var(--border)',
      ...style,
    }}>
      <div style={{
        width: `${pct}%`, height: '100%',
        background: color,
        borderRadius: height,
        transition: 'width 400ms ease',
      }}/>
    </div>
  );
};

/* ---------------- StatCard ---------------- */
const StatCard = ({ label, value, delta, icon: I, mono = true }) => (
  <Card padded style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--fg-muted)', fontSize: 11.5, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 500 }}>
      {I && <I size={12}/>} {label}
    </div>
    <div style={{ fontFamily: mono ? 'var(--font-mono)' : 'inherit', fontSize: 28, fontWeight: 600, color: 'var(--fg)', letterSpacing: -0.5, lineHeight: 1.1 }}>
      {value}
    </div>
    {delta && (
      <div style={{ fontSize: 11.5, color: 'var(--fg-subtle)' }}>{delta}</div>
    )}
  </Card>
);

/* ---------------- Toggle ---------------- */
const Toggle = ({ value, onChange, disabled }) => (
  <button
    type="button"
    onClick={() => !disabled && onChange(!value)}
    style={{
      width: 36, height: 20, borderRadius: 10,
      background: value ? 'var(--accent)' : 'var(--bg-sunken)',
      border: '1px solid ' + (value ? 'var(--accent)' : 'var(--border-strong)'),
      position: 'relative',
      cursor: disabled ? 'not-allowed' : 'pointer',
      transition: 'background 160ms, border-color 160ms',
      padding: 0,
      flexShrink: 0,
      opacity: disabled ? 0.5 : 1,
    }}
  >
    <span style={{
      position: 'absolute',
      top: 1, left: value ? 17 : 1,
      width: 16, height: 16, borderRadius: '50%',
      background: 'var(--bg-elev)',
      boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
      transition: 'left 160ms',
    }}/>
  </button>
);

/* ---------------- ToggleRow ---------------- */
const ToggleRow = ({ label, hint, value, onChange, action }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0' }}>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg)' }}>{label}</div>
      {hint && <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', marginTop: 2 }}>{hint}</div>}
    </div>
    {action || <Toggle value={value} onChange={onChange}/>}
  </div>
);

/* ---------------- PageHeader ---------------- */
const PageHeader = ({ title, subtitle, actions, eyebrow }) => (
  <header style={{
    height: 64,
    padding: '0 32px',
    borderBottom: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', gap: 14,
    background: 'var(--bg)',
    position: 'sticky', top: 0, zIndex: 10,
  }}>
    <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1, gap: 2 }}>
      {eyebrow && (
        <span style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: 0.7, color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>{eyebrow}</span>
      )}
      <span className="serif" style={{ fontSize: 22, fontStyle: 'italic', color: 'var(--fg)' }}>{title}</span>
    </div>
    {subtitle && <span style={{ fontSize: 12.5, color: 'var(--fg-muted)' }}>{subtitle}</span>}
    {actions && <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>{actions}</div>}
  </header>
);

/* ---------------- PageScroll: scrollable content container ---------------- */
const PageScroll = ({ children, style, narrow }) => (
  <div className="rise" style={{
    flex: 1, overflowY: 'auto',
    padding: '28px 32px 80px',
  }}>
    <div style={{ maxWidth: narrow ? 980 : 1240, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24, ...style }}>
      {children}
    </div>
  </div>
);

/* ---------------- SectionTitle (between large groups) ---------------- */
const SectionTitle = ({ children, action, hint }) => (
  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
    <div>
      <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, color: 'var(--fg)', letterSpacing: -0.1 }}>{children}</h3>
      {hint && <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>{hint}</div>}
    </div>
    {action}
  </div>
);

Object.assign(window, {
  ProgressBar, StatCard, Toggle, ToggleRow, PageHeader, PageScroll, SectionTitle,
});


/* ============== demo-data.jsx ============== */
// Scripted demo: "Slow Tides" — melancholic indie pop ballad, 14 scenes
// 8 lipsync + 6 cinematic, max 10s per scene

const DEMO_SONG = {
  title: 'Slow Tides',
  artist: 'placeholder · uploaded by user',
  duration: '2:18',
  durationSec: 138,
  genre: 'Indie Pop / Singer-songwriter',
  bpm: 76,
  structure: '2 verses · 2 chorus · 1 bridge',
  arc: 'melancholic opening → swelling chorus → quiet hopeful resolve',
  character: 'young woman, long black hair, ivory linen dress, soft natural lighting',
};

const DEMO_LOG = [
  { kind: 'analyzing', text: 'Audio received — detecting duration, genre, BPM, vocal sections…', dur: 1400 },
  { kind: 'done', label: 'Audio fingerprint',
    fields: [
      ['Title', '"Slow Tides"'],
      ['Duration', '2m 18s'],
      ['Genre', 'Indie pop / singer-songwriter'],
      ['BPM', '~76'],
      ['Key', 'A minor'],
    ], dur: 700 },
  { kind: 'done', label: 'Lyrics transcribed',
    fields: [
      ['Verses', '2'],
      ['Chorus', '2'],
      ['Bridge', '1'],
      ['Instrumental breaks', '3'],
    ], dur: 700 },
  { kind: 'done', label: 'Emotional arc mapped',
    body: 'Melancholic opening across V1 → quiet swell into pre-chorus → full release in chorus → introspective bridge → hopeful, restrained final chorus.', dur: 700 },
  { kind: 'done', label: 'Character reference noted',
    body: 'Young woman, long black hair, ivory linen dress. Soft natural lighting, neutral makeup. Front-facing reference is suitable for Seedance 2.0 lipsync.', dur: 700 },
  { kind: 'thinking', text: 'Planning scene structure based on song sections and visual style "Cinematic"…', dur: 1100 },
  { kind: 'done', label: 'Storyboard drafted',
    body: '14 scenes · 8 lipsync · 6 cinematic · 16:9 · cuts + dissolves. Aligned to vocal sections.', dur: 0 },
];

const SCENES = [
  {
    n: 1, type: 'cinematic', section: 'Intro',
    start: '00:00', end: '00:08', dur: 8,
    location: 'INT. BEDROOM — DAWN',
    palette: ['#e5d7c2', '#a89178', '#6b5742'],
    description: 'Empty unmade bed, dust motes drift in a single shaft of pale dawn light through linen curtains.',
    prompt: 'Slow push-in on an empty unmade bed in a quiet bedroom at dawn. Pale grey-blue light through sheer linen curtains, drifting dust motes, faded floral wallpaper. Anamorphic 35mm lens, shallow focus, soft film grain. Cinematic, melancholic, hushed.',
    model: 'Kling 2.0', credits: 18,
  },
  {
    n: 2, type: 'lipsync', section: 'Verse 1 (a)',
    start: '00:08', end: '00:18', dur: 10,
    location: 'INT. BEDROOM — WINDOW',
    palette: ['#ead9c2', '#b89478', '#5a4738'],
    description: 'Close-up of the singer\'s face by the window, lit from one side; she begins the first verse.',
    prompt: 'Cinematic close-up of a young woman with long black hair in an ivory linen dress, side-lit by soft window light. She gazes off-camera and begins singing softly. Warm muted tones, anamorphic lens, shallow depth of field, subtle film grain. Lipsync to verse 1 audio.',
    model: 'Seedance 2.0', credits: 25,
  },
  {
    n: 3, type: 'lipsync', section: 'Verse 1 (b)',
    start: '00:18', end: '00:28', dur: 10,
    location: 'INT. BEDROOM — WIDE',
    palette: ['#dcc9af', '#9c7e64', '#4f3d2f'],
    description: 'Medium-wide of the singer seated on the bed\'s edge, hands folded; continues verse.',
    prompt: 'Medium-wide shot of the same young woman seated on the edge of a bed, hands folded in her lap, eyes lowered. Warm window light wraps her left side. Vintage interior, 35mm cinematic, lipsync continues verse 1.',
    model: 'Seedance 2.0', credits: 25,
  },
  {
    n: 4, type: 'cinematic', section: 'Instr. break',
    start: '00:28', end: '00:36', dur: 8,
    location: 'INT. WINDOW — CLOSE',
    palette: ['#cdd7d6', '#7c8e8d', '#3b4a48'],
    description: 'Rain beads tremble down a windowpane, refracting blurred warm light from inside.',
    prompt: 'Extreme close-up of rain beads sliding down a windowpane. Warm interior light blurs and refracts in each droplet. Slow motion, glassy textures, melancholic, restrained color palette.',
    model: 'Kling 2.0', credits: 18,
  },
  {
    n: 5, type: 'lipsync', section: 'Pre-chorus',
    start: '00:36', end: '00:46', dur: 10,
    location: 'INT. HALLWAY',
    palette: ['#e7d6c0', '#b29476', '#52402f'],
    description: 'Singer rises and walks down a narrow hallway, voice swelling toward the chorus.',
    prompt: 'Tracking medium shot of the woman walking slowly down a narrow vintage hallway, ivory linen dress moving softly. Warm tungsten sconces flicker. She sings with rising intensity. Cinematic, anamorphic, lipsync to pre-chorus.',
    model: 'Seedance 2.0', credits: 25,
  },
  {
    n: 6, type: 'lipsync', section: 'Chorus 1 (a)',
    start: '00:46', end: '00:56', dur: 10,
    location: 'INT. LIVING ROOM — WIDE',
    palette: ['#ecdcc0', '#c89e74', '#6b4b2f'],
    description: 'Wide performance shot — singer at the center of a sunlit living room, arms loose at her sides.',
    prompt: 'Wide cinematic performance shot of the woman in the center of a sunlit vintage living room, arms loose, dress catching light. She sings the chorus with quiet release. Golden hour through tall windows, soft lens flare, anamorphic 2.39:1.',
    model: 'Seedance 2.0', credits: 25,
  },
  {
    n: 7, type: 'lipsync', section: 'Chorus 1 (b)',
    start: '00:56', end: '01:06', dur: 10,
    location: 'EXT. PORCH — CLOSE',
    palette: ['#f0dcc0', '#d29c70', '#7a4f2c'],
    description: 'Close-up — eyes glassy with held tears, a thin smile catches as the chorus peaks.',
    prompt: 'Extreme close-up of the woman\'s face, eyes glassy and rimmed with light, lips moving through the chorus\' peak phrase. Golden hour backlight, sun catches strands of hair. Shallow focus, melancholic but resolute.',
    model: 'Seedance 2.0', credits: 25,
  },
  {
    n: 8, type: 'cinematic', section: 'Instr. break',
    start: '01:06', end: '01:14', dur: 8,
    location: 'INT. DESK — INSERT',
    palette: ['#e8c8a4', '#b87a44', '#3a1f0c'],
    description: 'A photograph on a wooden desk smolders and curls at one corner.',
    prompt: 'Macro insert: an old photograph on a worn wooden desk, edge smoldering and curling, thin ribbon of smoke rising. Warm ember glow, otherwise dim. Symbolic, cinematic, melancholic.',
    model: 'Kling 2.0', credits: 18,
  },
  {
    n: 9, type: 'lipsync', section: 'Verse 2 (a)',
    start: '01:14', end: '01:22', dur: 8,
    location: 'INT. BATHROOM — MIRROR',
    palette: ['#d8d2c4', '#928a78', '#3f3a2f'],
    description: 'Singer in a fogged bathroom mirror; the reflection sings the second verse opening.',
    prompt: 'Medium shot of the woman in front of a fogged bathroom mirror, fingertips just lifted from the glass. Her reflection begins verse 2. Dim cool tungsten, condensation, intimate and quiet. Lipsync, cinematic.',
    model: 'Seedance 2.0', credits: 25,
  },
  {
    n: 10, type: 'lipsync', section: 'Verse 2 (b)',
    start: '01:22', end: '01:32', dur: 10,
    location: 'INT. KITCHEN — TABLE',
    palette: ['#e3d2b8', '#a8896a', '#4d3a2a'],
    description: 'Medium close-up — hands cradling a folded letter at a kitchen table; she finishes verse.',
    prompt: 'Medium close-up of the woman at a kitchen table, fingers gently smoothing a folded handwritten letter. She sings the verse\'s closing line. Warm sidelight from a window. Cinematic, restrained, intimate.',
    model: 'Seedance 2.0', credits: 25,
  },
  {
    n: 11, type: 'cinematic', section: 'Bridge intro',
    start: '01:32', end: '01:40', dur: 8,
    location: 'EXT. STREET — DUSK',
    palette: ['#c9b5a0', '#8a6f56', '#322618'],
    description: 'An empty residential street at dusk; streetlamps flicker on one by one.',
    prompt: 'Wide static shot of an empty residential street at dusk. Streetlamps flicker on sequentially. Wet asphalt, distant warm windows. Cinematic, melancholic, no people.',
    model: 'Runway Gen-4', credits: 20,
  },
  {
    n: 12, type: 'lipsync', section: 'Bridge',
    start: '01:40', end: '01:50', dur: 10,
    location: 'INT. BEDROOM — EYES',
    palette: ['#e0c9aa', '#a87a52', '#3f2616'],
    description: 'Tight close-up — eyes closed, single tear catches a slow blink as she sings the bridge.',
    prompt: 'Macro close-up of the woman\'s closed eyes, a single tear caught on lashes. She opens her eyes mid-line. Soft window light. Slow, melancholic, anamorphic. Lipsync to bridge.',
    model: 'Seedance 2.0', credits: 25,
  },
  {
    n: 13, type: 'cinematic', section: 'Lift',
    start: '01:50', end: '02:00', dur: 10,
    location: 'EXT. OCEAN — TWILIGHT',
    palette: ['#b8b2a4', '#697583', '#1c2230'],
    description: 'Slow waves lap a dim shoreline at deep twilight, horizon glowing faintly.',
    prompt: 'Slow shot of gentle waves rolling onto a dim shoreline at deep twilight. The horizon glows faintly. Wet sand reflects sky. Cinematic, ambient, hopeful undertone.',
    model: 'Kling 2.0', credits: 18,
  },
  {
    n: 14, type: 'lipsync', section: 'Final chorus',
    start: '02:00', end: '02:10', dur: 10,
    location: 'INT. WINDOW — SILHOUETTE',
    palette: ['#ecdcc4', '#bd8d62', '#3f2b1c'],
    description: 'Wide silhouette of the singer against a glowing window as the final chorus resolves.',
    prompt: 'Wide silhouette of the woman standing centered before a tall window, golden morning light flooding behind her, dress glowing translucent at the edges. She sings the final chorus with quiet resolve. Cinematic, restrained, hopeful.',
    model: 'Seedance 2.0', credits: 25,
  },
];

const CREDIT_BREAKDOWN = (scenes) => {
  const lipsync = scenes.filter(s => s.type === 'lipsync');
  const cinematic = scenes.filter(s => s.type === 'cinematic');
  const lipsyncCr = lipsync.reduce((a, s) => a + s.credits, 0);
  const cinematicCr = cinematic.reduce((a, s) => a + s.credits, 0);
  const imageCr = scenes.length * 8;
  const planningCr = 45;
  const total = lipsyncCr + cinematicCr + imageCr + planningCr;
  return { lipsync, cinematic, lipsyncCr, cinematicCr, imageCr, planningCr, total };
};

Object.assign(window, { DEMO_SONG, DEMO_LOG, SCENES, CREDIT_BREAKDOWN });


/* ============== agent-log.jsx ============== */
// AgentLog — designed timeline (icons + status pills + structured fields)
// Streams entries based on the `entries` prop being sliced over time.

const TimelineIcon = ({ kind }) => {
  const map = {
    analyzing: { Icon: IconWaveform, color: 'var(--info)', bg: 'var(--info-soft)' },
    thinking:  { Icon: IconBrain,    color: 'var(--accent)', bg: 'var(--accent-soft)' },
    done:      { Icon: IconCheck,    color: 'var(--ok)',   bg: 'var(--ok-soft)' },
    approved:  { Icon: IconCheckCircle, color: 'var(--accent-fg)', bg: 'var(--accent)' },
    warn:      { Icon: IconWarning,  color: 'var(--warn)', bg: 'var(--warn-soft)' },
  };
  const e = map[kind] || map.done;
  return (
    <div style={{
      width: 28, height: 28, borderRadius: '50%',
      background: e.bg, color: e.color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: '1px solid var(--border)',
      flexShrink: 0,
      zIndex: 1,
    }}>
      <e.Icon size={14} strokeWidth={2}/>
    </div>
  );
};

const LogEntry = ({ entry, isLive, isLast }) => {
  const labelMap = {
    analyzing: 'ANALYZING',
    thinking:  'THINKING',
    done:      'DONE',
    approved:  'APPROVED',
    warn:      'WARNING',
  };
  const labelColor = {
    analyzing: 'info',
    thinking:  'accent',
    done:      'ok',
    approved:  'accent',
    warn:      'warn',
  };
  return (
    <div className="rise" style={{ display: 'flex', gap: 12, position: 'relative', paddingBottom: isLast ? 0 : 16 }}>
      {/* vertical rail */}
      {!isLast && (
        <div style={{
          position: 'absolute',
          left: 13.5, top: 28, bottom: 0, width: 1,
          background: 'var(--border)',
        }}/>
      )}
      <TimelineIcon kind={entry.kind} />
      <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: entry.label || entry.text ? 4 : 0 }}>
          <Badge color={labelColor[entry.kind]} mono size="xs">[{labelMap[entry.kind]}]</Badge>
          {entry.label && (
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg)' }}>{entry.label}</span>
          )}
          {isLive && entry.kind !== 'done' && entry.kind !== 'approved' && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--fg-subtle)', marginLeft: 'auto', fontFamily: 'var(--font-mono)' }}>
              <span className="pulse-dot"/> running
            </span>
          )}
        </div>
        {entry.text && (
          <div style={{ fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.55 }}>
            {entry.text}{isLive && <span className="caret"/>}
          </div>
        )}
        {entry.body && (
          <div style={{ fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.6, marginTop: 2 }}>
            {entry.body}
          </div>
        )}
        {entry.fields && (
          <div style={{
            marginTop: 8,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: 1,
            background: 'var(--border)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            overflow: 'hidden',
          }}>
            {entry.fields.map(([k, v]) => (
              <div key={k} style={{ background: 'var(--bg-elev)', padding: '8px 10px' }}>
                <div style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--fg-subtle)', fontWeight: 500 }}>{k}</div>
                <div style={{ fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--fg)', marginTop: 2 }}>{v}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const AgentLog = ({ entries, liveIndex }) => {
  // liveIndex = index of the *currently-streaming* entry (or -1 if all done)
  return (
    <div style={{ padding: '4px 0' }}>
      {entries.map((e, i) => (
        <LogEntry
          key={i}
          entry={e}
          isLive={i === liveIndex}
          isLast={i === entries.length - 1 && liveIndex < 0}
        />
      ))}
    </div>
  );
};

Object.assign(window, { AgentLog });


/* ============== scene-cards.jsx ============== */
// SceneCard — visual-first card with placeholder thumbnail + metadata + actions
// SceneList — the storyboard grid container w/ header summary

const SceneThumbnail = ({ scene, aspectRatio }) => {
  const [c1, c2, c3] = scene.palette;
  // Build a layered placeholder: gradient band + stripes + label
  const aspectClass = aspectRatio === '9:16' ? 'aspect-9-16' : aspectRatio === '1:1' ? 'aspect-1-1' : '';
  return (
    <div className={cx('scene-thumb', aspectClass)} style={{
      background: `linear-gradient(155deg, ${c1} 0%, ${c2} 60%, ${c3} 100%)`,
    }}>
      <div className="scene-thumb-stripes"/>
      {/* faint frame letterbox */}
      <div style={{
        position: 'absolute', inset: 0,
        boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18), inset 0 0 80px rgba(0,0,0,0.18)',
      }}/>
      {/* corner marks */}
      <div style={{ position: 'absolute', top: 8, left: 8, color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: 0.5, fontWeight: 500 }}>
        SCN {String(scene.n).padStart(2, '0')}
      </div>
      <div style={{ position: 'absolute', top: 8, right: 8, color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: 0.5, fontWeight: 500 }}>
        {scene.start}–{scene.end}
      </div>
      <div style={{ position: 'absolute', bottom: 8, left: 8, right: 8, color: 'rgba(255,255,255,0.92)', fontFamily: 'var(--font-mono)', fontSize: 10.5, letterSpacing: 0.5, lineHeight: 1.3 }}>
        {scene.location}
      </div>
      {/* type chip overlay */}
      <div style={{
        position: 'absolute', bottom: 8, right: 8,
        display: 'inline-flex', alignItems: 'center', gap: 4,
        background: 'rgba(0,0,0,0.45)', color: 'white',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        padding: '2px 6px', borderRadius: 4,
        fontFamily: 'var(--font-mono)', fontSize: 10.5, fontWeight: 500, letterSpacing: 0.4,
      }}>
        {scene.type === 'lipsync'
          ? <><IconUser size={10}/> LIPSYNC</>
          : <><IconFilm size={10}/> CINEMATIC</>
        }
      </div>
    </div>
  );
};

const SceneCard = ({ scene, aspectRatio, onRegen, onEdit, onGenerate, status, onApprove }) => {
  const isLipsync = scene.type === 'lipsync';
  const [showPrompt, setShowPrompt] = React.useState(false);

  return (
    <Card hoverable style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: 10, paddingBottom: 0 }}>
        <SceneThumbnail scene={scene} aspectRatio={aspectRatio}/>
      </div>

      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {/* row 1: scene num + section + status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-subtle)', fontWeight: 500 }}>
              {String(scene.n).padStart(2, '0')}
            </span>
            <Badge color={isLipsync ? 'accent' : 'info'} size="xs">
              {isLipsync ? 'LIPSYNC' : 'CINEMATIC'}
            </Badge>
            <span style={{ fontSize: 11.5, color: 'var(--fg-subtle)' }}>{scene.section}</span>
          </div>
          {status === 'generated' && (
            <Badge color="ok" size="xs"><IconCheck size={10}/> generated</Badge>
          )}
          {status === 'queued' && (
            <Badge color="warn" size="xs">queued</Badge>
          )}
        </div>

        {/* row 2: timestamp + dur */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--fg-muted)' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <IconClock size={11}/> {scene.start}–{scene.end}
          </span>
          <span style={{ color: 'var(--fg-subtle)' }}>· {scene.dur}s</span>
          <span style={{ marginLeft: 'auto', color: 'var(--fg-subtle)' }}>{scene.location}</span>
        </div>

        {/* description */}
        <div style={{ fontSize: 13, color: 'var(--fg)', lineHeight: 1.5, textWrap: 'pretty' }}>
          {scene.description}
        </div>

        {/* prompt collapsible */}
        <div>
          <button
            onClick={() => setShowPrompt(s => !s)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              background: 'transparent', border: 'none', cursor: 'pointer',
              padding: 0, color: 'var(--fg-muted)', fontSize: 11.5, fontWeight: 500,
            }}
          >
            <IconChevronRight size={11} style={{ transform: showPrompt ? 'rotate(90deg)' : 'none', transition: 'transform 120ms' }}/>
            {showPrompt ? 'Hide' : 'Show'} generation prompt
          </button>
          {showPrompt && (
            <div className="rise" style={{
              marginTop: 6,
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              lineHeight: 1.55,
              padding: 10,
              background: 'var(--bg-sunken)',
              border: '1px solid var(--border)',
              borderRadius: 6,
              color: 'var(--fg-muted)',
              whiteSpace: 'pre-wrap',
            }}>
              {scene.prompt}
            </div>
          )}
        </div>

        {/* footer: model + credits + actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, paddingTop: 10, borderTop: '1px dashed var(--border)' }}>
          <Badge color="outline" mono size="xs">{scene.model}</Badge>
          <Badge color="default" mono size="xs"><IconCoin size={10}/>{scene.credits} cr</Badge>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
            <Button variant="ghost" size="xs" onClick={onEdit} title="Revise scene"><IconEdit size={12}/></Button>
            <Button variant="ghost" size="xs" onClick={onRegen} title="Regenerate prompt"><IconRefresh size={12}/></Button>
            <Button
              variant={status === 'generated' ? 'outline' : 'primary'}
              size="xs"
              onClick={onGenerate}
              disabled={status === 'generated'}
            >
              {status === 'generated' ? <><IconPlay size={11}/> Preview</> : <><IconSparkles size={11}/> Generate</>}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

/* ---------------- Storyboard header ---------------- */
const StoryboardHeader = ({ scenes, totalCredits, available, song, onApprove, approved, generatedCount }) => {
  const remaining = available - (generatedCount > 0 ? scenes.slice(0, generatedCount).reduce((a, s) => a + s.credits, 0) : 0);
  return (
    <Card style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Badge color="solid" size="xs" mono>STORYBOARD DRAFT</Badge>
            {approved && <Badge color="ok" size="xs"><IconCheckCircle size={10}/> approved</Badge>}
          </div>
          <h2 className="serif" style={{ margin: 0, fontSize: 30, fontWeight: 400, letterSpacing: -0.4, color: 'var(--fg)' }}>
            “{song.title}”
          </h2>
          <div style={{ fontSize: 12.5, color: 'var(--fg-muted)', marginTop: 4 }}>
            {song.duration} · {song.genre} · {song.bpm} BPM
          </div>
        </div>

        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <Stat label="Scenes" value={scenes.length} />
          <Stat label="Lipsync" value={scenes.filter(s => s.type === 'lipsync').length} accent="accent"/>
          <Stat label="Cinematic" value={scenes.filter(s => s.type === 'cinematic').length} accent="info"/>
          <Stat label="Est. cost" value={`${totalCredits} cr`} mono />
        </div>
      </div>

      {!approved && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, background: 'var(--bg-sunken)', borderRadius: 8, border: '1px solid var(--border)' }}>
          <div style={{ flex: 1, fontSize: 12.5, color: 'var(--fg-muted)' }}>
            Review the storyboard below. You can revise any scene before generation. Generation only runs when you approve & hit <strong style={{ color: 'var(--fg)' }}>Generate</strong> on individual scenes.
          </div>
          <Button variant="outline" size="sm"><IconEdit size={12}/> Revise all</Button>
          <Button variant="primary" size="sm" onClick={onApprove}><IconCheckCircle size={12}/> APPROVE</Button>
        </div>
      )}
      {approved && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10, background: 'var(--accent-soft)', borderRadius: 8 }}>
          <IconCheckCircle size={14} style={{ color: 'var(--accent)' }}/>
          <div style={{ flex: 1, fontSize: 12.5, color: 'var(--accent-soft-fg)' }}>
            Storyboard locked. Generate scenes individually — credits deduct per scene.
          </div>
          <Badge color="outline" size="sm" mono>
            <IconCoin size={11}/>{remaining} / {available} cr remaining
          </Badge>
        </div>
      )}
    </Card>
  );
};

const Stat = ({ label, value, accent, mono }) => {
  const color = accent === 'accent' ? 'var(--accent)' : accent === 'info' ? 'var(--info)' : 'var(--fg)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', minWidth: 60 }}>
      <span style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: 0.6, color: 'var(--fg-subtle)', fontWeight: 500 }}>{label}</span>
      <span style={{ fontSize: 18, fontFamily: mono ? 'var(--font-mono)' : 'inherit', fontWeight: 600, color }}>{value}</span>
    </div>
  );
};

/* ---------------- Credit Breakdown footer ---------------- */
const CreditBreakdown = ({ scenes, available }) => {
  const b = CREDIT_BREAKDOWN(scenes);
  const remaining = available - b.total;
  const insufficient = remaining < 0;
  const rows = [
    ['AI planning & storyboard', `~${b.planningCr} cr`],
    [`Image generation · ${scenes.length} scenes × 8 cr`, `${b.imageCr} cr`],
    [`Lipsync · ${b.lipsync.length} × 25 cr`, `${b.lipsyncCr} cr`],
    [`Cinematic · ${b.cinematic.length} scenes (mixed models)`, `${b.cinematicCr} cr`],
  ];
  return (
    <Card padded style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <IconCoin size={14} style={{ color: 'var(--accent)' }}/>
        <span style={{ fontSize: 13, fontWeight: 600 }}>Total estimate breakdown</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {rows.map(([label, val]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
            <span style={{ color: 'var(--fg-muted)' }}>{label}</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>{val}</span>
          </div>
        ))}
      </div>
      <div style={{ height: 1, background: 'var(--border)' }}/>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 600 }}>
        <span>TOTAL</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--accent)' }}>~{b.total} cr</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 4 }}>
        <KVRow k="Credits available" v={`${available} cr`}/>
        <KVRow k="After this project" v={`${remaining} cr`} color={insufficient ? 'var(--danger)' : 'var(--ok)'}/>
      </div>
      {insufficient && (
        <div style={{
          marginTop: 4, padding: 10,
          background: 'var(--warn-soft)',
          border: '1px solid var(--warn)',
          borderRadius: 8,
          fontSize: 12,
          color: 'var(--warn)',
          display: 'flex', gap: 8, alignItems: 'flex-start',
        }}>
          <IconWarning size={14} style={{ flexShrink: 0, marginTop: 1 }}/>
          <span>Estimated cost exceeds available credits by <strong>{Math.abs(remaining)} cr</strong>. Suggestion: reduce scene count to ~10 or top up before proceeding.</span>
        </div>
      )}
    </Card>
  );
};

const KVRow = ({ k, v, color }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
    <span style={{ color: 'var(--fg-muted)' }}>{k}</span>
    <span style={{ fontFamily: 'var(--font-mono)', color: color || 'var(--fg)' }}>{v}</span>
  </div>
);

Object.assign(window, { SceneCard, SceneThumbnail, StoryboardHeader, CreditBreakdown });


/* ============== config-panel.jsx ============== */
// ConfigPanel — left rail with all user inputs

const ConfigPanel = ({ config, setConfig, onSubmit, running, submitted, credits }) => {
  const upd = (k, v) => setConfig(c => ({ ...c, [k]: v }));

  return (
    <aside style={{
      width: 340,
      flexShrink: 0,
      borderRight: '1px solid var(--border)',
      background: 'var(--bg)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
    }}>
      {/* brand header */}
      <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 30, height: 30, borderRadius: 7,
          background: 'var(--fg)', color: 'var(--bg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <IconLogo size={16} strokeWidth={2}/>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
          <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: -0.1 }}>MusicGen</span>
          <span style={{ fontSize: 10.5, color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: 0.5 }}>storyboard agent</span>
        </div>
        <Badge color="outline" size="xs" mono style={{ marginLeft: 'auto' }}><IconCoin size={10}/>{credits}</Badge>
      </div>

      {/* form */}
      <div style={{ overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 16, flex: 1 }}>
        <SectionLabel n="01" title="Audio source"/>
        <Field label="Suno URL or audio link">
          <Input
            icon={<IconLink size={13}/>}
            value={config.audioUrl}
            onChange={(e) => upd('audioUrl', e.target.value)}
            placeholder="https://suno.com/song/…"
          />
        </Field>
        <Button variant="outline" size="sm" style={{ alignSelf: 'flex-start' }}>
          <IconUpload size={12}/> Or upload audio file
        </Button>

        <Field label="Lyrics (optional)" hint="Paste if URL fails to fetch.">
          <Textarea
            rows={3}
            placeholder="Optional fallback lyrics…"
            value={config.lyrics}
            onChange={(e) => upd('lyrics', e.target.value)}
            style={{ minHeight: 56 }}
          />
        </Field>

        <Divider style={{ margin: '4px 0' }}/>

        <SectionLabel n="02" title="Character"/>
        <Field label="Character reference">
          <div style={{
            display: 'flex', gap: 10, alignItems: 'stretch',
            border: '1px dashed var(--border-strong)', borderRadius: 8, padding: 8,
            background: 'var(--bg-elev)',
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 6,
              background: 'linear-gradient(140deg, #ead9c2 0%, #b89478 70%, #6b5742 100%)',
              flexShrink: 0,
              position: 'relative', overflow: 'hidden',
            }}>
              <div className="scene-thumb-stripes"/>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, gap: 2 }}>
              <span style={{ fontSize: 12.5, fontWeight: 500 }}>singer-ref-01.jpg</span>
              <span style={{ fontSize: 11.5, color: 'var(--fg-muted)', lineHeight: 1.35 }}>{config.character}</span>
            </div>
          </div>
        </Field>

        <Field label="Video prompt" hint="Overall mood, setting, visual story.">
          <Textarea
            value={config.videoPrompt}
            onChange={(e) => upd('videoPrompt', e.target.value)}
            style={{ minHeight: 72 }}
          />
        </Field>

        <Divider style={{ margin: '4px 0' }}/>

        <SectionLabel n="03" title="Visual"/>

        <Field label="Aspect ratio">
          <Segmented
            value={config.aspect}
            onChange={(v) => upd('aspect', v)}
            options={[{ value: '16:9', label: '16:9' }, { value: '9:16', label: '9:16' }, { value: '1:1', label: '1:1' }]}
          />
        </Field>

        <Field label="Visual style">
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['Cinematic', 'Anime', '3D Render', 'Vintage', 'Neon', 'Minimalist'].map(s => {
              const active = config.style === s;
              return (
                <button
                  key={s}
                  onClick={() => upd('style', s)}
                  style={{
                    padding: '4px 10px',
                    fontSize: 12,
                    borderRadius: 5,
                    border: '1px solid ' + (active ? 'var(--accent)' : 'var(--border)'),
                    background: active ? 'var(--accent-soft)' : 'var(--bg-elev)',
                    color: active ? 'var(--accent-soft-fg)' : 'var(--fg-muted)',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >{s}</button>
              );
            })}
          </div>
        </Field>

        <Divider style={{ margin: '4px 0' }}/>

        <SectionLabel n="04" title="Structure"/>

        <Field label="Scene count">
          <Segmented
            value={config.sceneCount}
            onChange={(v) => upd('sceneCount', v)}
            options={[{ value: 6, label: '~6' }, { value: 10, label: '~10' }, { value: 14, label: '~14' }, { value: 20, label: '~20' }]}
          />
        </Field>

        <Field label="Max scene duration">
          <Segmented
            value={config.maxDuration}
            onChange={(v) => upd('maxDuration', v)}
            options={[{ value: 8, label: '8s' }, { value: 10, label: '10s' }, { value: 15, label: '15s' }]}
          />
        </Field>

        <Field label="Planning model" hint="Used for analysis & storyboard.">
          <Select
            value={config.planningModel}
            onChange={(v) => upd('planningModel', v)}
            options={['Claude Sonnet 4.5', 'Gemini 2.5 Pro', 'GPT-4o', 'o3']}
          />
        </Field>

        <Field label="Default lipsync model" hint="Override per scene.">
          <Select
            value={config.lipsyncModel}
            onChange={(v) => upd('lipsyncModel', v)}
            options={['Seedance 2.0', 'Kling Lip-sync', 'Hedra Character-2']}
          />
        </Field>
      </div>

      {/* submit */}
      <div style={{ padding: 14, borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
        <Button
          variant="primary"
          size="md"
          style={{ width: '100%' }}
          onClick={onSubmit}
          disabled={running || submitted}
        >
          {running
            ? <><span className="pulse-dot"/> Analyzing audio…</>
            : submitted
              ? <><IconCheck size={14}/> Storyboard ready</>
              : <><IconSparkles size={14}/> Generate storyboard</>
          }
        </Button>
        <div style={{ marginTop: 8, fontSize: 11, color: 'var(--fg-subtle)', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
          ~45 cr for planning · no scene credits yet
        </div>
      </div>
    </aside>
  );
};

const SectionLabel = ({ n, title }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--fg-subtle)', fontWeight: 500 }}>{n}</span>
    <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--fg)', textTransform: 'uppercase', letterSpacing: 0.6 }}>{title}</span>
    <div style={{ flex: 1, height: 1, background: 'var(--border)' }}/>
  </div>
);

Object.assign(window, { ConfigPanel });


/* ============== nav-rail.jsx ============== */
// ROUTES: shared in nav-routes.js → window.__LEGACY_NAV_ROUTES__
const ROUTES = window.__LEGACY_NAV_ROUTES__;

function useRoute() {
  const get = () => {
    const h = (window.location.hash || '').replace(/^#/, '').trim();
    return ROUTES.find(r => r.id === h) ? h : 'dashboard';
  };
  const [route, setRoute] = React.useState(get);
  React.useEffect(() => {
    const onHash = () => setRoute(get());
    window.addEventListener('hashchange', onHash);
    if (!window.location.hash) window.location.hash = '#dashboard';
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return [route, (id) => { window.location.hash = '#' + id; }];
}

const NavRail = ({ current, onNavigate, credits }) => {
  return (
    <nav style={{
      width: 80,
      height: '100vh',
      position: 'sticky',
      top: 0,
      background: 'var(--bg-sunken)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '14px 0',
      flexShrink: 0,
      zIndex: 20,
    }}>
      {/* logo */}
      <div style={{
        width: 40, height: 40, borderRadius: 9,
        background: 'var(--fg)', color: 'var(--bg)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 18,
      }}>
        <IconLogo size={20} strokeWidth={2}/>
      </div>

      {/* divider */}
      <div style={{ width: 28, height: 1, background: 'var(--border)', marginBottom: 14 }}/>

      {/* nav items */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%', alignItems: 'center' }}>
        {ROUTES.map(({ id, label, Icon }) => (
          <NavRailItem
            key={id}
            label={label}
            Icon={window[Icon]}
            active={current === id}
            onClick={() => onNavigate(id)}
          />
        ))}
      </div>

      {/* bottom — credits + avatar */}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <div title="Credits" style={{
          width: 52, height: 36, borderRadius: 7,
          background: 'var(--bg-elev)', border: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-mono)', lineHeight: 1, gap: 2,
        }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--accent)' }}>{credits}</span>
          <span style={{ fontSize: 9, color: 'var(--fg-subtle)', textTransform: 'uppercase', letterSpacing: 0.3 }}>cr</span>
        </div>
        <div title="Arya Pratama" style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'linear-gradient(140deg, #e7c89c, #b07a4a)',
          color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 600, letterSpacing: 0.3,
          border: '2px solid var(--bg-elev)',
        }}>AP</div>
      </div>
    </nav>
  );
};

const NavRailItem = ({ Icon, label, active, onClick }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 64, height: 56,
        background: active ? 'var(--bg-elev)' : (hover ? 'var(--bg)' : 'transparent'),
        border: '1px solid ' + (active ? 'var(--border-strong)' : 'transparent'),
        borderRadius: 9,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        gap: 4, padding: 0,
        cursor: 'pointer',
        color: active ? 'var(--accent)' : 'var(--fg-muted)',
        transition: 'background 120ms, color 120ms, border-color 120ms',
        position: 'relative',
        fontFamily: 'inherit',
      }}
    >
      {/* left accent bar */}
      {active && (
        <div style={{
          position: 'absolute',
          left: -10, top: 12, bottom: 12,
          width: 3, borderRadius: 2,
          background: 'var(--accent)',
        }}/>
      )}
      {Icon && <Icon size={18} strokeWidth={active ? 2 : 1.6}/>}
      <span style={{
        fontSize: 9.5, fontWeight: 500,
        color: active ? 'var(--fg)' : 'var(--fg-muted)',
        letterSpacing: 0.2,
        textAlign: 'center',
        lineHeight: 1,
      }}>{label}</span>
    </button>
  );
};

Object.assign(window, { useRoute, NavRail, ROUTES });


/* ============== dashboard.jsx ============== */
// Dashboard page — greeting, stats, credit usage, recents, activity, tips.

const RECENT_VIDEOS = [
  { title: 'Midnight Dreams', scenes: 12, duration: '3m 24s', status: 'Done',       updated: '2 days ago', palette: ['#dcc9b0', '#a3825e', '#3d2a1a'] },
  { title: 'Summer Vibes',    scenes: 8,  duration: '2m 10s', status: 'Processing', updated: 'Today',      palette: ['#f1d5a4', '#d99257', '#7c4419'] },
  { title: 'City Lights',     scenes: 10, duration: '3m 04s', status: 'Draft',      updated: 'Today',      palette: ['#c2c8d4', '#7a8298', '#2a2f44'] },
];

const ACTIVITY = [
  { kind: 'gen',      title: 'Scene 03 generated',     subject: 'City Lights',     time: '5m ago',  color: 'accent' },
  { kind: 'approve',  title: 'Storyboard approved',    subject: 'Summer Vibes',    time: '1h ago',  color: 'ok' },
  { kind: 'create',   title: 'New project created',    subject: 'City Lights',     time: '2h ago',  color: 'info' },
  { kind: 'export',   title: 'Video exported',         subject: 'Midnight Dreams', time: '2d ago',  color: 'default' },
];

const TIPS = [
  'Upload a front-facing photo for better lipsync accuracy.',
  'Use cinematic scenes for bridge and instrumental sections.',
  '16:9 for YouTube, 9:16 for Instagram Reels.',
];

function greetingFor(date = new Date()) {
  const h = date.getHours();
  if (h >= 5 && h < 12) return 'Good morning';
  if (h >= 12 && h < 18) return 'Good afternoon';
  return 'Good evening';
}

function DashboardPage({ credits, onNavigate }) {
  const greeting = greetingFor();

  return (
    <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
      <PageHeader
        eyebrow="Home"
        title="Dashboard"
        actions={
          <>
            <Badge color="outline" size="sm" mono>
              <IconCoin size={11} style={{ color: 'var(--accent)' }}/> {credits} cr
            </Badge>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('settings')}><IconSettings size={13}/></Button>
            <Button variant="primary" size="sm" onClick={() => onNavigate('agent')}>
              <IconSparkles size={13}/> New Music Video
            </Button>
          </>
        }
      />

      <PageScroll>
        {/* Greeting */}
        <div className="rise" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <span style={{ fontSize: 12.5, color: 'var(--fg-muted)', letterSpacing: 0.2 }}>{greeting},</span>
          <h1 className="serif" style={{ margin: 0, fontSize: 44, fontWeight: 400, letterSpacing: -0.5, color: 'var(--fg)' }}>
            Arya Pratama.
          </h1>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--fg-muted)' }}>
            You have <strong style={{ color: 'var(--fg)' }}>3 projects</strong> in progress.
          </p>
        </div>

        {/* Stats */}
        <div className="rise" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, animationDelay: '60ms' }}>
          <StatCard label="Videos Created"     value="24"        delta="↑ 4 this week"        icon={IconFilm}/>
          <StatCard label="Credits Used"       value="3,760"     delta="of 5,000 this month"  icon={IconCoin}/>
          <StatCard label="Total Duration"     value="18m 42s"   delta="across all videos"    icon={IconClock}/>
          <StatCard label="Scenes Generated"   value="186"       delta="↑ 22 this week"       icon={IconLayers}/>
        </div>

        {/* Credit usage */}
        <Card padded className="rise" style={{ display: 'flex', flexDirection: 'column', gap: 10, animationDelay: '120ms' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <IconCoin size={14} style={{ color: 'var(--accent)' }}/>
              <span style={{ fontSize: 13, fontWeight: 600 }}>Credit usage this month</span>
              <Badge color="outline" size="xs">Pro plan</Badge>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 600 }}>
              <span style={{ color: 'var(--accent)' }}>3,760</span>
              <span style={{ color: 'var(--fg-subtle)' }}> / 5,000</span>
            </span>
          </div>
          <ProgressBar value={3760} max={5000} height={10}/>
          <div style={{ display: 'flex', gap: 18, fontSize: 12, color: 'var(--fg-muted)', flexWrap: 'wrap' }}>
            <BreakdownItem label="Lipsync scenes" value="98 cr" dot="var(--accent)"/>
            <BreakdownItem label="Scene frames" value="54 cr" dot="var(--info)"/>
            <BreakdownItem label="AI planning" value="34 cr" dot="var(--ok)"/>
          </div>
        </Card>

        {/* Recent Videos */}
        <div className="rise" style={{ display: 'flex', flexDirection: 'column', gap: 12, animationDelay: '180ms' }}>
          <SectionTitle action={
            <button onClick={() => onNavigate('projects')} style={{
              background: 'transparent', border: 'none', color: 'var(--accent)',
              fontSize: 12.5, fontWeight: 500, cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'inherit',
            }}>
              View all projects <IconArrowRight size={12}/>
            </button>
          }>Recent videos</SectionTitle>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {RECENT_VIDEOS.map(v => <RecentVideoCard key={v.title} v={v} onClick={() => onNavigate('agent')}/>)}
          </div>
        </div>

        {/* Two columns: Activity + Tips */}
        <div className="rise" style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, animationDelay: '240ms' }}>
          <Card padded style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <SectionTitle>Activity</SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {ACTIVITY.map((a, i) => (
                <ActivityRow key={i} activity={a} isLast={i === ACTIVITY.length - 1}/>
              ))}
            </div>
          </Card>

          <Card padded style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <SectionTitle>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <IconSparkles size={14} style={{ color: 'var(--accent)' }}/> AI tips
              </span>
            </SectionTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {TIPS.map((t, i) => (
                <div key={i} style={{
                  display: 'flex', gap: 10, padding: 10,
                  background: 'var(--bg-sunken)', borderRadius: 8,
                  border: '1px solid var(--border)',
                  fontSize: 12.5, color: 'var(--fg)', lineHeight: 1.45,
                }}>
                  <span style={{
                    width: 22, height: 22, borderRadius: '50%',
                    background: 'var(--accent-soft)', color: 'var(--accent-soft-fg)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 600,
                    flexShrink: 0,
                  }}>{i + 1}</span>
                  <span style={{ textWrap: 'pretty' }}>{t}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </PageScroll>
    </main>
  );
}

function BreakdownItem({ label, value, dot }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: dot }}/>
      <span style={{ color: 'var(--fg-muted)' }}>{label}:</span>
      <span style={{ color: 'var(--fg)', fontFamily: 'var(--font-mono)' }}>{value}</span>
    </div>
  );
}

function RecentVideoCard({ v, onClick }) {
  const statusMap = {
    'Done':       { color: 'ok',     label: 'Done',       cta: 'Open' },
    'Processing': { color: 'warn',   label: 'Processing', cta: 'Continue' },
    'Draft':      { color: 'default', label: 'Draft',     cta: 'Continue' },
  };
  const s = statusMap[v.status];
  const [c1, c2, c3] = v.palette;
  return (
    <Card hoverable style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: 8, paddingBottom: 0 }}>
        <div className="scene-thumb" style={{
          background: `linear-gradient(155deg, ${c1} 0%, ${c2} 60%, ${c3} 100%)`,
        }}>
          <div className="scene-thumb-stripes"/>
          <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 80px rgba(0,0,0,0.15)' }}/>
          <div style={{
            position: 'absolute', top: 8, left: 8,
            color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-mono)',
            fontSize: 10, letterSpacing: 0.4, fontWeight: 500,
          }}>
            {v.scenes} SCENES · {v.duration}
          </div>
          <div style={{
            position: 'absolute', bottom: 8, right: 8,
            background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)',
            color: 'white', borderRadius: 4, padding: '2px 6px',
            fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500,
          }}>
            {v.duration}
          </div>
        </div>
      </div>
      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg)' }}>{v.title}</span>
          <Badge color={s.color} size="xs">{s.label}</Badge>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)' }}>
          {v.scenes} scenes · {v.duration} · {v.updated}
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
          <Button variant={v.status === 'Done' ? 'outline' : 'primary'} size="xs" style={{ flex: 1 }} onClick={onClick}>
            {v.status === 'Done' ? <><IconPlay size={11}/> {s.cta}</> : <><IconArrowRight size={11}/> {s.cta}</>}
          </Button>
          {v.status === 'Done' && (
            <Button variant="ghost" size="xs" title="Download"><IconUpload size={11} style={{ transform: 'rotate(180deg)' }}/></Button>
          )}
        </div>
      </div>
    </Card>
  );
}

function ActivityRow({ activity, isLast }) {
  const dotColor = {
    accent:  'var(--accent)',
    ok:      'var(--ok)',
    info:    'var(--info)',
    default: 'var(--fg-subtle)',
  }[activity.color];
  return (
    <div style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: isLast ? 'none' : '1px solid var(--border)' }}>
      <div style={{ position: 'relative', width: 8, marginTop: 6 }}>
        <span style={{
          display: 'block', width: 8, height: 8, borderRadius: '50%',
          background: dotColor,
        }}/>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, color: 'var(--fg)' }}>
          {activity.title} <span style={{ color: 'var(--fg-muted)' }}>— {activity.subject}</span>
        </div>
      </div>
      <span style={{ fontSize: 11.5, color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)', flexShrink: 0 }}>{activity.time}</span>
    </div>
  );
}

Object.assign(window, { DashboardPage, greetingFor });


/* ============== projects.jsx ============== */
// Projects page — table with search, filter, sort, and slide-in detail panel.

const PROJECTS = [
  { id: 1, title: 'Midnight Dreams', genre: 'Pop',        style: 'Cinematic',  status: 'Done',       scenes: '12',   sceneTotal: 12, scenesDone: 12, duration: '3m 24s', credits: 420, updated: '2 days ago',  updatedSort: 2,  palette: ['#dcc9b0', '#a3825e', '#3d2a1a'] },
  { id: 2, title: 'Summer Vibes',    genre: 'RnB',        style: 'Anime',      status: 'Processing', scenes: '8/10', sceneTotal: 10, scenesDone: 8,  duration: '2m 10s', credits: 280, updated: 'Today',       updatedSort: 0,  palette: ['#f1d5a4', '#d99257', '#7c4419'] },
  { id: 3, title: 'City Lights',     genre: 'Pop',        style: 'Cinematic',  status: 'Draft',      scenes: '0/10', sceneTotal: 10, scenesDone: 0,  duration: '3m 04s', credits: 40,  updated: 'Today',       updatedSort: 0,  palette: ['#c2c8d4', '#7a8298', '#2a2f44'] },
  { id: 4, title: 'Neon Rain',       genre: 'Electronic', style: 'Neon',       status: 'Done',       scenes: '16',   sceneTotal: 16, scenesDone: 16, duration: '4m 52s', credits: 580, updated: '5 days ago',  updatedSort: 5,  palette: ['#a98bff', '#5e3aa0', '#1f1042'] },
  { id: 5, title: 'Sakura Road',     genre: 'J-Pop',      style: 'Anime',      status: 'Done',       scenes: '10',   sceneTotal: 10, scenesDone: 10, duration: '2m 44s', credits: 360, updated: '1 week ago',  updatedSort: 7,  palette: ['#f8c9d4', '#e07194', '#7c2a45'] },
  { id: 6, title: 'Desert Wind',     genre: 'Folk',       style: 'Vintage',    status: 'Processing', scenes: '4/8',  sceneTotal: 8,  scenesDone: 4,  duration: '2m 00s', credits: 180, updated: 'Yesterday',   updatedSort: 1,  palette: ['#e5c79a', '#a37145', '#4a2911'] },
  { id: 7, title: 'Galactic High',   genre: 'Synthpop',   style: '3D Render',  status: 'Draft',      scenes: '0/14', sceneTotal: 14, scenesDone: 0,  duration: '4m 10s', credits: 35,  updated: 'Today',       updatedSort: 0,  palette: ['#9ee6e0', '#3d8e96', '#0c2c3e'] },
  { id: 8, title: 'Broken Glass',    genre: 'Rock',       style: 'Cinematic',  status: 'Done',       scenes: '10',   sceneTotal: 10, scenesDone: 10, duration: '3m 18s', credits: 400, updated: '3 days ago',  updatedSort: 3,  palette: ['#cfcfcf', '#666666', '#1a1a1a'] },
];

const STATUS_FILTERS = ['All Status', 'Done', 'Processing', 'Draft'];

function ProjectsPage({ onNavigate, credits }) {
  const [query, setQuery] = React.useState('');
  const [filter, setFilter] = React.useState('All Status');
  const [sortKey, setSortKey] = React.useState('updatedSort');
  const [sortDir, setSortDir] = React.useState('asc');
  const [selected, setSelected] = React.useState(null);

  const onSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const filtered = React.useMemo(() => {
    let list = PROJECTS.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
    if (filter !== 'All Status') list = list.filter(p => p.status === filter);
    list = [...list].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      const cmp = typeof av === 'number' ? av - bv : String(av).localeCompare(String(bv));
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  }, [query, filter, sortKey, sortDir]);

  const counts = {
    total: PROJECTS.length,
    progress: PROJECTS.filter(p => p.status !== 'Done').length,
    completed: PROJECTS.filter(p => p.status === 'Done').length,
  };

  return (
    <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <PageHeader
        eyebrow="Library"
        title="Projects"
        actions={
          <>
            <Badge color="outline" size="sm" mono><IconCoin size={11} style={{ color: 'var(--accent)' }}/> {credits} cr</Badge>
            <Button variant="primary" size="sm" onClick={() => onNavigate('agent')}>
              <IconSparkles size={13}/> New Project
            </Button>
          </>
        }
      />

      <PageScroll>
        {/* Controls + stats */}
        <div className="rise" style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ width: 280 }}>
            <Input
              icon={<IconWaveform size={13}/>}
              placeholder="Search by project name…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div style={{ width: 180 }}>
            <Select value={filter} onChange={setFilter} options={STATUS_FILTERS}/>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 18, alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
            <MiniStat label="Total" value={counts.total}/>
            <MiniStat label="In Progress" value={counts.progress} color="var(--warn)"/>
            <MiniStat label="Completed" value={counts.completed} color="var(--ok)"/>
          </div>
        </div>

        {/* Table */}
        <Card className="rise" style={{ overflow: 'hidden', padding: 0 }}>
          <table style={{
            width: '100%', borderCollapse: 'collapse',
            fontSize: 13, fontFamily: 'inherit',
          }}>
            <thead>
              <tr style={{ background: 'var(--bg-sunken)' }}>
                <Th width={36}>#</Th>
                <Th sortable onClick={() => onSort('title')} active={sortKey === 'title'} dir={sortDir}>Project</Th>
                <Th>Genre / Style</Th>
                <Th sortable onClick={() => onSort('status')} active={sortKey === 'status'} dir={sortDir}>Status</Th>
                <Th align="right">Scenes</Th>
                <Th align="right" sortable onClick={() => onSort('duration')} active={sortKey === 'duration'} dir={sortDir}>Duration</Th>
                <Th align="right" sortable onClick={() => onSort('credits')} active={sortKey === 'credits'} dir={sortDir}>Credits</Th>
                <Th sortable onClick={() => onSort('updatedSort')} active={sortKey === 'updatedSort'} dir={sortDir}>Updated</Th>
                <Th width={150}>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, idx) => (
                <ProjectRow
                  key={p.id}
                  index={idx + 1}
                  project={p}
                  selected={selected?.id === p.id}
                  onSelect={() => setSelected(p)}
                  onAction={() => onNavigate('agent')}
                />
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} style={{ padding: 40, textAlign: 'center', color: 'var(--fg-subtle)', fontSize: 13 }}>
                  No projects match your filters.
                </td></tr>
              )}
            </tbody>
          </table>
        </Card>
      </PageScroll>

      {/* Slide-in detail panel */}
      <ProjectDetailPanel
        project={selected}
        onClose={() => setSelected(null)}
        onOpen={() => onNavigate('agent')}
      />
    </main>
  );
}

function MiniStat({ label, value, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
      <span style={{ color: 'var(--fg-muted)' }}>{label}:</span>
      <span style={{ fontWeight: 600, color: color || 'var(--fg)' }}>{value}</span>
    </div>
  );
}

function Th({ children, sortable, onClick, active, dir, align, width }) {
  return (
    <th
      onClick={sortable ? onClick : undefined}
      style={{
        padding: '10px 12px',
        textAlign: align || 'left',
        fontSize: 10.5,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        color: active ? 'var(--fg)' : 'var(--fg-muted)',
        borderBottom: '1px solid var(--border)',
        cursor: sortable ? 'pointer' : 'default',
        userSelect: 'none',
        whiteSpace: 'nowrap',
        width,
      }}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        {children}
        {sortable && active && (
          <span style={{ fontSize: 9, color: 'var(--accent)' }}>{dir === 'asc' ? '▲' : '▼'}</span>
        )}
      </span>
    </th>
  );
}

function ProjectRow({ index, project: p, selected, onSelect, onAction }) {
  const [hover, setHover] = React.useState(false);
  const statusColors = { 'Done': 'ok', 'Processing': 'warn', 'Draft': 'default' };
  const [c1, c2, c3] = p.palette;

  return (
    <tr
      onClick={onSelect}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        cursor: 'pointer',
        background: selected ? 'var(--accent-soft)' : (hover ? 'var(--bg-sunken)' : 'transparent'),
        transition: 'background 100ms',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <td style={cellStyle({ color: 'var(--fg-subtle)', fontFamily: 'var(--font-mono)', fontSize: 11 })}>
        {String(index).padStart(2, '0')}
      </td>
      <td style={cellStyle()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 24, borderRadius: 4,
            background: `linear-gradient(155deg, ${c1} 0%, ${c2} 60%, ${c3} 100%)`,
            position: 'relative', overflow: 'hidden',
            border: '1px solid var(--border)',
          }}>
            <div className="scene-thumb-stripes"/>
          </div>
          <span style={{ fontWeight: 500 }}>{p.title}</span>
        </div>
      </td>
      <td style={cellStyle({ color: 'var(--fg-muted)' })}>
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
          <span style={{ color: 'var(--fg)' }}>{p.genre}</span>
          <span style={{ color: 'var(--fg-subtle)' }}>·</span>
          <Badge color="outline" size="xs">{p.style}</Badge>
        </span>
      </td>
      <td style={cellStyle()}>
        <Badge color={statusColors[p.status]} size="xs">
          {p.status === 'Processing' && <span className="pulse-dot" style={{ width: 5, height: 5 }}/>} {p.status}
        </Badge>
      </td>
      <td style={cellStyle({ textAlign: 'right', fontFamily: 'var(--font-mono)' })}>{p.scenes}</td>
      <td style={cellStyle({ textAlign: 'right', fontFamily: 'var(--font-mono)' })}>{p.duration}</td>
      <td style={cellStyle({ textAlign: 'right', fontFamily: 'var(--font-mono)' })}>
        <span style={{ color: 'var(--accent)' }}>{p.credits}</span>
        <span style={{ color: 'var(--fg-subtle)' }}> cr</span>
      </td>
      <td style={cellStyle({ color: 'var(--fg-muted)' })}>{p.updated}</td>
      <td style={cellStyle()} onClick={(e) => e.stopPropagation()}>
        <ProjectActions project={p} onAction={onAction}/>
      </td>
    </tr>
  );
}

function ProjectActions({ project: p, onAction }) {
  if (p.status === 'Done') return (
    <div style={{ display: 'flex', gap: 4 }}>
      <Button variant="outline" size="xs" onClick={onAction}><IconPlay size={11}/> Open</Button>
      <Button variant="ghost" size="xs" title="Download"><IconUpload size={11} style={{ transform: 'rotate(180deg)' }}/></Button>
    </div>
  );
  if (p.status === 'Processing') return (
    <div style={{ display: 'flex', gap: 4 }}>
      <Button variant="primary" size="xs" onClick={onAction}><IconArrowRight size={11}/> Continue</Button>
      <Button variant="ghost" size="xs" title="View" onClick={onAction}><IconLayers size={11}/></Button>
    </div>
  );
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      <Button variant="primary" size="xs" onClick={onAction}><IconArrowRight size={11}/> Continue</Button>
      <Button variant="danger" size="xs" title="Delete"><IconTrash size={11}/></Button>
    </div>
  );
}

function cellStyle(extra = {}) {
  return {
    padding: '12px 12px',
    fontSize: 13,
    color: 'var(--fg)',
    ...extra,
  };
}

/* ---------------- Detail panel ---------------- */
function ProjectDetailPanel({ project, onClose, onOpen }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    if (project) {
      // delay 1 frame so the slide-in transition runs
      const t = setTimeout(() => setMounted(true), 10);
      return () => clearTimeout(t);
    } else {
      setMounted(false);
    }
  }, [project]);

  if (!project) return null;

  const [c1, c2, c3] = project.palette;
  const statusColors = { 'Done': 'ok', 'Processing': 'warn', 'Draft': 'default' };

  return (
    <>
      {/* overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(20, 14, 8, 0.18)',
          opacity: mounted ? 1 : 0,
          transition: 'opacity 280ms',
          zIndex: 30,
        }}
      />
      <aside style={{
        position: 'fixed',
        right: 0, top: 0, bottom: 0,
        width: 360,
        background: 'var(--bg-elev)',
        borderLeft: '1px solid var(--border)',
        boxShadow: '-8px 0 30px rgba(20, 14, 8, 0.06)',
        transform: mounted ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 300ms cubic-bezier(0.22, 0.61, 0.36, 1)',
        zIndex: 40,
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* header */}
        <div style={{ padding: '16px 18px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', color: 'var(--fg-subtle)', letterSpacing: 0.6, textTransform: 'uppercase' }}>Project</span>
          <Badge color={statusColors[project.status]} size="xs">{project.status}</Badge>
          <Button variant="ghost" size="icon" onClick={onClose} style={{ marginLeft: 'auto' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </Button>
        </div>

        {/* body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 className="serif" style={{ margin: 0, fontSize: 28, fontWeight: 400, lineHeight: 1.1, letterSpacing: -0.3 }}>
            {project.title}
          </h2>

          {/* thumb */}
          <div className="scene-thumb" style={{
            background: `linear-gradient(155deg, ${c1} 0%, ${c2} 60%, ${c3} 100%)`,
          }}>
            <div className="scene-thumb-stripes"/>
            <div style={{ position: 'absolute', inset: 0, boxShadow: 'inset 0 0 60px rgba(0,0,0,0.15)' }}/>
            <div style={{
              position: 'absolute', top: 10, left: 10,
              color: 'rgba(255,255,255,0.85)', fontFamily: 'var(--font-mono)',
              fontSize: 10.5, fontWeight: 500, letterSpacing: 0.4,
            }}>{project.style.toUpperCase()}</div>
          </div>

          {/* info grid */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1,
            border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden',
            background: 'var(--border)',
          }}>
            {[
              ['Genre', project.genre],
              ['Style', project.style],
              ['Aspect', '16:9'],
              ['AI Model', 'Seedance 2.0'],
              ['Duration', project.duration],
              ['Created', '3 days ago'],
            ].map(([k, v]) => (
              <div key={k} style={{ background: 'var(--bg-elev)', padding: '8px 10px' }}>
                <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: 0.5, color: 'var(--fg-subtle)', fontWeight: 500 }}>{k}</div>
                <div style={{ fontSize: 12.5, color: 'var(--fg)', marginTop: 2, fontFamily: k === 'Duration' ? 'var(--font-mono)' : 'inherit' }}>{v}</div>
              </div>
            ))}
          </div>

          {/* progress */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
              <span style={{ color: 'var(--fg-muted)' }}>Generation progress</span>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>{project.scenesDone} of {project.sceneTotal}</span>
            </div>
            <ProgressBar value={project.scenesDone} max={project.sceneTotal} height={8}/>
          </div>

          {/* credit breakdown */}
          <div>
            <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginBottom: 8, fontWeight: 500 }}>Credit breakdown</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                ['Planning',  '45 cr',  'var(--ok)'],
                ['Images',    Math.round(project.credits * 0.18) + ' cr', 'var(--info)'],
                ['Lipsync',   Math.round(project.credits * 0.5) + ' cr',  'var(--accent)'],
                ['Cinematic', Math.round(project.credits * 0.32) + ' cr', 'var(--warn)'],
              ].map(([k, v, dot]) => (
                <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: dot }}/>
                  <span style={{ color: 'var(--fg-muted)', flex: 1 }}>{k}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg)' }}>{v}</span>
                </div>
              ))}
              <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }}/>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 600 }}>
                <span>Total spent</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>{project.credits} cr</span>
              </div>
            </div>
          </div>
        </div>

        {/* footer */}
        <div style={{ padding: 14, borderTop: '1px solid var(--border)', display: 'flex', gap: 8 }}>
          <Button variant="primary" size="md" style={{ flex: 1 }} onClick={onOpen}>
            <IconArrowRight size={13}/> Open in AI Agent
          </Button>
        </div>
      </aside>
    </>
  );
}

Object.assign(window, { ProjectsPage });


/* ============== settings.jsx ============== */
// Settings page — sub-nav left + sections right.

const SETTINGS_SECTIONS = [
  { id: 'general',       label: 'General',          Icon: 'IconSettings' },
  { id: 'video',         label: 'Video Defaults',   Icon: 'IconFilm' },
  { id: 'models',        label: 'AI Models',        Icon: 'IconBrain' },
  { id: 'credits',       label: 'Credits & Billing',Icon: 'IconCoin' },
  { id: 'notifications', label: 'Notifications',    Icon: 'IconMessageSquare' },
  { id: 'account',       label: 'Account',          Icon: 'IconUser' },
  { id: 'api',           label: 'API Access',       Icon: 'IconLink' },
  { id: 'danger',        label: 'Danger Zone',      Icon: 'IconWarning' },
];

const PLANNING_MODELS = [
  { id: 'gemini',  name: 'Gemini 2.5 Pro',     vendor: 'Google',    cost: '~35 cr', strength: 'Long context · Cheapest' },
  { id: 'claude',  name: 'Claude Sonnet 4',    vendor: 'Anthropic', cost: '~45 cr', strength: 'Best reasoning · Default' },
  { id: 'gpt',     name: 'GPT-4o',             vendor: 'OpenAI',    cost: '~50 cr', strength: 'Fast · Multimodal' },
  { id: 'o3',      name: 'o3',                 vendor: 'OpenAI',    cost: '~55 cr', strength: 'Hardest reasoning' },
];

function SettingsPage({ credits }) {
  const [active, setActive] = React.useState('general');
  const sectionRefs = React.useRef({});

  // Scroll-spy: update active sub-nav when scrolling
  const scrollRef = React.useRef(null);
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const containerTop = scrollRef.current.getBoundingClientRect().top + 100;
    let current = active;
    for (const s of SETTINGS_SECTIONS) {
      const el = sectionRefs.current[s.id];
      if (el && el.getBoundingClientRect().top <= containerTop) current = s.id;
    }
    if (current !== active) setActive(current);
  };

  const scrollTo = (id) => {
    setActive(id);
    const el = sectionRefs.current[id];
    if (el && scrollRef.current) {
      const top = el.offsetTop - 20;
      scrollRef.current.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
      <PageHeader
        eyebrow="Workspace"
        title="Settings"
        actions={<Badge color="outline" size="sm" mono><IconCoin size={11} style={{ color: 'var(--accent)' }}/> {credits} cr</Badge>}
      />

      <div style={{ flex: 1, display: 'flex', minHeight: 0, overflow: 'hidden' }}>
        {/* sub-nav */}
        <nav style={{
          width: 200,
          flexShrink: 0,
          borderRight: '1px solid var(--border)',
          padding: '20px 12px',
          background: 'var(--bg)',
          overflowY: 'auto',
        }}>
          <div style={{ fontSize: 10.5, color: 'var(--fg-subtle)', fontWeight: 600, letterSpacing: 0.6, textTransform: 'uppercase', padding: '4px 10px', marginBottom: 6 }}>
            Sections
          </div>
          {SETTINGS_SECTIONS.map(s => {
            const Icon = window[s.Icon];
            const isActive = active === s.id;
            const isDanger = s.id === 'danger';
            return (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                style={{
                  width: '100%',
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '7px 10px',
                  background: isActive ? 'var(--bg-sunken)' : 'transparent',
                  border: '1px solid ' + (isActive ? 'var(--border-strong)' : 'transparent'),
                  color: isDanger ? 'var(--danger)' : (isActive ? 'var(--fg)' : 'var(--fg-muted)'),
                  borderRadius: 7,
                  fontSize: 13,
                  fontWeight: isActive ? 500 : 400,
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  transition: 'background 120ms, color 120ms',
                  marginBottom: 1,
                }}
                onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'var(--bg-sunken)'; }}
                onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
              >
                {Icon && <Icon size={13} strokeWidth={1.6}/>}
                <span>{s.label}</span>
              </button>
            );
          })}
        </nav>

        {/* sections */}
        <div ref={scrollRef} onScroll={handleScroll} style={{
          flex: 1, overflowY: 'auto', padding: '28px 32px 200px',
        }}>
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 36 }}>
            <Section ref={(el) => (sectionRefs.current.general = el)} id="general" title="General" subtitle="Workspace preferences applied across all projects.">
              <GeneralSettings/>
            </Section>

            <Section ref={(el) => (sectionRefs.current.video = el)} id="video" title="Video Defaults" subtitle="Used when starting a new project — override per-project from the AI Agent panel.">
              <VideoDefaults/>
            </Section>

            <Section ref={(el) => (sectionRefs.current.models = el)} id="models" title="AI Models" subtitle="Planning model used for storyboard generation.">
              <ModelsSection/>
            </Section>

            <Section ref={(el) => (sectionRefs.current.credits = el)} id="credits" title="Credits & Billing" subtitle="Manage your plan and usage.">
              <CreditsSection/>
            </Section>

            <Section ref={(el) => (sectionRefs.current.notifications = el)} id="notifications" title="Notifications" subtitle="Choose what to be notified about.">
              <NotificationsSection/>
            </Section>

            <Section ref={(el) => (sectionRefs.current.account = el)} id="account" title="Account" subtitle="Your identity inside MusicGen.">
              <AccountSection/>
            </Section>

            <Section ref={(el) => (sectionRefs.current.api = el)} id="api" title="API Access" subtitle="Use MusicGen programmatically.">
              <ApiSection/>
            </Section>

            <Section ref={(el) => (sectionRefs.current.danger = el)} id="danger" title="Danger Zone" subtitle="Irreversible actions — be sure before continuing." danger>
              <DangerSection/>
            </Section>
          </div>
        </div>
      </div>
    </main>
  );
}

const Section = React.forwardRef(({ id, title, subtitle, children, danger }, ref) => (
  <section ref={ref} id={id} className="rise" style={{ scrollMarginTop: 20 }}>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 14 }}>
      <h2 style={{
        margin: 0, fontSize: 18, fontWeight: 600,
        color: danger ? 'var(--danger)' : 'var(--fg)',
        letterSpacing: -0.2,
      }}>{title}</h2>
      {subtitle && <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)' }}>{subtitle}</p>}
    </div>
    <Card padded style={danger ? { borderColor: 'var(--danger)' } : undefined}>{children}</Card>
  </section>
));

/* ---------------- General ---------------- */
function GeneralSettings() {
  const [language, setLanguage] = React.useState('English');
  const [theme, setTheme] = React.useState('System');
  const [autoSave, setAutoSave] = React.useState(true);
  const [waveform, setWaveform] = React.useState(true);
  const [defaultName, setDefaultName] = React.useState('Untitled Project');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <SettingRow label="Language">
        <div style={{ width: 220 }}>
          <Select value={language} onChange={setLanguage} options={['English', 'Bahasa Indonesia', '日本語']}/>
        </div>
      </SettingRow>
      <SettingRow label="Theme">
        <Segmented value={theme} onChange={setTheme} options={['System', 'Light', 'Dark']}/>
      </SettingRow>
      <ToggleRow label="Auto-save drafts" hint="Save every 5 minutes" value={autoSave} onChange={setAutoSave}/>
      <ToggleRow label="Timeline view" hint="Show waveform in AI Agent" value={waveform} onChange={setWaveform}/>
      <SettingRow label="Default project name">
        <div style={{ width: 260 }}>
          <Input value={defaultName} onChange={(e) => setDefaultName(e.target.value)}/>
        </div>
      </SettingRow>
    </div>
  );
}

/* ---------------- Video defaults ---------------- */
function VideoDefaults() {
  const [aspect, setAspect] = React.useState('16:9');
  const [style, setStyle] = React.useState('Cinematic');
  const [maxDur, setMaxDur] = React.useState(10);
  const [trans, setTrans] = React.useState('Cut');
  const [lipsync, setLipsync] = React.useState('Seedance 2.0');
  const [cinematic, setCinematic] = React.useState('Kling 2.0');

  const AspectBtn = ({ id, w, h }) => {
    const a = aspect === id;
    return (
      <button onClick={() => setAspect(id)} style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
        padding: 12, border: '1px solid ' + (a ? 'var(--accent)' : 'var(--border)'),
        background: a ? 'var(--accent-soft)' : 'var(--bg-elev)',
        borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit',
        color: a ? 'var(--accent-soft-fg)' : 'var(--fg-muted)',
      }}>
        <div style={{ width: w, height: h, background: a ? 'var(--accent)' : 'var(--fg-subtle)', borderRadius: 2 }}/>
        <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)' }}>{id}</span>
      </button>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <SettingRow label="Aspect ratio" stack>
        <div style={{ display: 'flex', gap: 8 }}>
          <AspectBtn id="16:9" w={42} h={24}/>
          <AspectBtn id="9:16" w={24} h={42}/>
          <AspectBtn id="1:1" w={32} h={32}/>
        </div>
      </SettingRow>
      <SettingRow label="Visual style">
        <div style={{ width: 220 }}>
          <Select value={style} onChange={setStyle} options={['Cinematic', 'Anime', '3D Render', 'Vintage', 'Neon', 'Minimalist']}/>
        </div>
      </SettingRow>
      <SettingRow label="Max scene duration">
        <Segmented value={maxDur} onChange={setMaxDur} options={[{ value: 8, label: '8s' }, { value: 10, label: '10s' }, { value: 15, label: '15s' }]}/>
      </SettingRow>
      <SettingRow label="Default transition">
        <div style={{ width: 220 }}>
          <Select value={trans} onChange={setTrans} options={['Cut', 'Fade', 'Dissolve', 'Zoom']}/>
        </div>
      </SettingRow>
      <SettingRow label="Default lipsync model">
        <div style={{ width: 260 }}>
          <Select value={lipsync} onChange={setLipsync} options={['Seedance 2.0', 'Kling Lip-sync', 'Hedra Character-2']}/>
        </div>
      </SettingRow>
      <SettingRow label="Default cinematic model">
        <div style={{ width: 260 }}>
          <Select value={cinematic} onChange={setCinematic} options={['Kling 2.0', 'Runway Gen-4', 'Pika 2.2']}/>
        </div>
      </SettingRow>
    </div>
  );
}

/* ---------------- AI Models ---------------- */
function ModelsSection() {
  const [selected, setSelected] = React.useState('claude');
  const [testing, setTesting] = React.useState({});

  const onTest = (vendor) => {
    setTesting(t => ({ ...t, [vendor]: 'loading' }));
    setTimeout(() => setTesting(t => ({ ...t, [vendor]: 'ok' })), 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
        {PLANNING_MODELS.map(m => (
          <ModelCard key={m.id} model={m} selected={selected === m.id} onSelect={() => setSelected(m.id)}/>
        ))}
      </div>
      <div style={{ height: 1, background: 'var(--border)' }}/>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--fg)' }}>API keys</div>
        {[['Google', 'AIzaSy••••••••••••••••••••••••••'], ['Anthropic', 'sk-ant-••••••••••••••••••••••••'], ['OpenAI', 'sk-••••••••••••••••••••••••••••••••']].map(([vendor, key]) => (
          <ApiKeyRow key={vendor} vendor={vendor} sample={key} state={testing[vendor]} onTest={() => onTest(vendor)}/>
        ))}
      </div>
    </div>
  );
}

function ModelCard({ model, selected, onSelect }) {
  return (
    <button
      onClick={onSelect}
      style={{
        textAlign: 'left',
        background: selected ? 'var(--accent-soft)' : 'var(--bg-elev)',
        border: '1px solid ' + (selected ? 'var(--accent)' : 'var(--border)'),
        borderRadius: 9, padding: 12,
        display: 'flex', flexDirection: 'column', gap: 4,
        cursor: 'pointer', fontFamily: 'inherit',
        transition: 'background 120ms, border-color 120ms',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <IconBrain size={13} style={{ color: selected ? 'var(--accent)' : 'var(--fg-muted)' }}/>
          <span style={{ fontSize: 13, fontWeight: 600, color: selected ? 'var(--accent-soft-fg)' : 'var(--fg)' }}>{model.name}</span>
        </span>
        {selected && <Badge color="accent" size="xs">Active</Badge>}
      </div>
      <div style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>{model.vendor} · {model.cost}</div>
      <div style={{ fontSize: 11.5, color: 'var(--fg-subtle)', marginTop: 2 }}>{model.strength}</div>
    </button>
  );
}

function ApiKeyRow({ vendor, sample, state, onTest }) {
  const [show, setShow] = React.useState(false);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ width: 90, fontSize: 12, color: 'var(--fg-muted)', fontWeight: 500 }}>{vendor}</span>
      <div style={{ flex: 1, position: 'relative' }}>
        <Input
          type={show ? 'text' : 'password'}
          value={sample}
          onChange={() => {}}
          style={{ paddingRight: 40, fontFamily: 'var(--font-mono)', fontSize: 12 }}
        />
        <button onClick={() => setShow(s => !s)} style={{
          position: 'absolute', right: 6, top: 6, height: 22, width: 28,
          background: 'transparent', border: 'none', color: 'var(--fg-subtle)',
          cursor: 'pointer', fontSize: 11,
        }}>{show ? 'Hide' : 'Show'}</button>
      </div>
      <Button
        variant={state === 'ok' ? 'outline' : 'secondary'}
        size="sm"
        onClick={onTest}
        disabled={state === 'loading'}
        style={{ minWidth: 110, justifyContent: 'center' }}
      >
        {state === 'loading' && <><span className="pulse-dot"/> Testing…</>}
        {state === 'ok' && <span style={{ color: 'var(--ok)' }}><IconCheck size={11}/> Connected</span>}
        {!state && 'Test'}
      </Button>
    </div>
  );
}

/* ---------------- Credits & Billing ---------------- */
function CreditsSection() {
  const [autoTopUp, setAutoTopUp] = React.useState(false);
  const [lowAlert, setLowAlert] = React.useState(true);
  const [threshold, setThreshold] = React.useState(500);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Pro Plan</span>
            <Badge color="accent" size="xs">Current</Badge>
          </div>
          <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 2 }}>5,000 credits per month · $29 / mo</div>
        </div>
        <Button variant="primary" size="sm"><IconSparkles size={12}/> Upgrade</Button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
          <span style={{ color: 'var(--fg-muted)' }}>Usage this month</span>
          <span style={{ fontFamily: 'var(--font-mono)' }}>
            <span style={{ color: 'var(--accent)' }}>3,760</span>
            <span style={{ color: 'var(--fg-subtle)' }}> / 5,000 cr</span>
          </span>
        </div>
        <ProgressBar value={3760} max={5000} height={10}/>
      </div>

      <ToggleRow label="Auto top-up" hint="Buy 1,000 credits when balance drops below threshold." value={autoTopUp} onChange={setAutoTopUp}/>
      <ToggleRow label="Low credit alert" hint="Email when balance falls below the threshold." value={lowAlert} onChange={setLowAlert}/>
      <SettingRow label="Alert threshold">
        <div style={{ width: 140, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Input type="number" value={threshold} onChange={(e) => setThreshold(+e.target.value)} style={{ fontFamily: 'var(--font-mono)' }}/>
          <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>cr</span>
        </div>
      </SettingRow>

      <div>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Billing history</div>
        <div style={{ border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
          {[
            ['Apr 12, 2026', 'Pro Plan · monthly', '$29.00', 'Paid'],
            ['Mar 12, 2026', 'Pro Plan · monthly', '$29.00', 'Paid'],
            ['Feb 12, 2026', 'Pro Plan · monthly', '$29.00', 'Paid'],
          ].map(([date, desc, amt, status], i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '10px 14px',
              fontSize: 12.5,
              borderBottom: i === 2 ? 'none' : '1px solid var(--border)',
            }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-muted)', width: 110 }}>{date}</span>
              <span style={{ flex: 1 }}>{desc}</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>{amt}</span>
              <Badge color="ok" size="xs">{status}</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Notifications ---------------- */
function NotificationsSection() {
  const items = [
    { id: 'gen',     label: 'Scene generation complete', hint: "When a scene finishes generating.", default: true },
    { id: 'export',  label: 'Video export ready',        hint: "When a final video is ready to download.", default: true },
    { id: 'usage',   label: 'Weekly usage report',       hint: "Summary email every Monday.", default: false },
    { id: 'lowCr',   label: 'Low credit warning',        hint: "Below your threshold.", default: true },
    { id: 'feats',   label: 'New features',              hint: "Occasional product announcements.", default: false },
    { id: 'shared',  label: 'Project shared',            hint: "Someone shared a project with you.", default: true },
  ];
  const [state, setState] = React.useState(() => Object.fromEntries(items.map(i => [i.id, i.default])));
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
      {items.map((it, i) => (
        <div key={it.id} style={{ borderBottom: i === items.length - 1 ? 'none' : '1px solid var(--border)' }}>
          <ToggleRow label={it.label} hint={it.hint} value={state[it.id]} onChange={(v) => setState(s => ({ ...s, [it.id]: v }))}/>
        </div>
      ))}
    </div>
  );
}

/* ---------------- Account ---------------- */
function AccountSection() {
  const [name, setName] = React.useState('Arya Pratama');
  const [email, setEmail] = React.useState('arya.pratama@example.com');
  const [saved, setSaved] = React.useState(false);

  const onSave = () => {
    setSaved('saving');
    setTimeout(() => setSaved('done'), 800);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 56, height: 56, borderRadius: '50%',
          background: 'linear-gradient(140deg, #e7c89c, #b07a4a)',
          color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, fontWeight: 600, letterSpacing: 0.3,
        }}>AP</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 14, fontWeight: 600 }}>{name}</span>
          <span style={{ fontSize: 12, color: 'var(--fg-muted)' }}>{email}</span>
          <Button variant="ghost" size="xs" style={{ alignSelf: 'flex-start', marginTop: 4, padding: 0, height: 'auto' }}>Change avatar</Button>
        </div>
      </div>

      <SettingRow label="Display name">
        <div style={{ width: 280 }}>
          <Input value={name} onChange={(e) => setName(e.target.value)}/>
        </div>
      </SettingRow>
      <SettingRow label="Email">
        <div style={{ width: 280 }}>
          <Input value={email} onChange={(e) => setEmail(e.target.value)}/>
        </div>
      </SettingRow>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', paddingTop: 4 }}>
        <Button variant="outline" size="sm">Change password</Button>
        <Button variant="primary" size="sm" onClick={onSave} disabled={saved === 'saving'}>
          {saved === 'saving' ? <><span className="pulse-dot"/> Saving…</> : saved === 'done' ? <><IconCheck size={12}/> Saved</> : 'Save changes'}
        </Button>
      </div>
    </div>
  );
}

/* ---------------- API ---------------- */
function ApiSection() {
  const [show, setShow] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const key = 'mg_live_sk_4a8b2c1f9e7d3a5b6c8e0f1a2b3c4d5e';
  const onCopy = () => {
    navigator.clipboard?.writeText(key).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <SettingRow label="API key" stack>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <Input
            type={show ? 'text' : 'password'}
            value={key}
            onChange={() => {}}
            style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}
          />
          <Button variant="outline" size="sm" onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Show'}</Button>
          <Button variant="outline" size="sm" onClick={onCopy}>
            {copied ? <><IconCheck size={11}/> Copied</> : <><IconCopy size={11}/> Copy</>}
          </Button>
        </div>
      </SettingRow>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Regenerate key</div>
          <div style={{ fontSize: 11.5, color: 'var(--fg-muted)' }}>Existing integrations will stop working immediately.</div>
        </div>
        <Button variant="outline" size="sm" style={{ borderColor: 'var(--warn)', color: 'var(--warn)' }}>
          <IconRefresh size={12}/> Regenerate
        </Button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--fg-muted)' }}>
        <IconLink size={12}/>
        <span>Read the <a href="#" style={{ color: 'var(--accent)' }}>API documentation</a> to get started.</span>
      </div>
    </div>
  );
}

/* ---------------- Danger ---------------- */
function DangerSection() {
  const [confirm, setConfirm] = React.useState(null);
  const items = [
    { id: 'projects', label: 'Delete all projects', hint: 'Permanently delete 8 projects and all generated assets.', cta: 'Delete projects' },
    { id: 'export',   label: 'Export all data',     hint: 'Download a ZIP archive of every project and asset.',     cta: 'Request export', safe: true },
    { id: 'account',  label: 'Delete account',      hint: 'Permanently delete your account, projects and billing history.', cta: 'Delete account' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {items.map((it, i) => (
        <div key={it.id} style={{
          display: 'flex', alignItems: 'center', gap: 14,
          padding: '12px 0',
          borderBottom: i === items.length - 1 ? 'none' : '1px solid var(--border)',
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg)' }}>{it.label}</div>
            <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', marginTop: 2 }}>{it.hint}</div>
          </div>
          <Button
            variant={it.safe ? 'outline' : 'danger'}
            size="sm"
            onClick={() => setConfirm(it)}
            style={!it.safe ? { borderColor: 'var(--danger)', color: 'var(--danger)' } : undefined}
          >
            {it.safe ? <IconUpload size={11} style={{ transform: 'rotate(180deg)' }}/> : <IconTrash size={11}/>}
            {it.cta}
          </Button>
        </div>
      ))}

      {confirm && (
        <ConfirmDialog
          title={`Confirm: ${confirm.label}`}
          message={confirm.hint + ' This action cannot be undone.'}
          confirmText={confirm.cta}
          onConfirm={() => setConfirm(null)}
          onCancel={() => setConfirm(null)}
          danger={!confirm.safe}
        />
      )}
    </div>
  );
}

function ConfirmDialog({ title, message, confirmText, onConfirm, onCancel, danger }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(20, 14, 8, 0.32)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 100,
    }}>
      <Card style={{ width: 420, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {danger && <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--warn-soft)', color: 'var(--danger)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconWarning size={16}/></div>}
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600 }}>{title}</h3>
        </div>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--fg-muted)', lineHeight: 1.5 }}>{message}</p>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
          <Button variant="outline" size="sm" onClick={onCancel}>Cancel</Button>
          <Button variant={danger ? 'danger' : 'primary'} size="sm" onClick={onConfirm} style={danger ? { borderColor: 'var(--danger)', background: 'var(--danger)', color: 'white' } : undefined}>
            {confirmText}
          </Button>
        </div>
      </Card>
    </div>
  );
}

/* ---------------- SettingRow primitive ---------------- */
function SettingRow({ label, hint, children, stack }) {
  return (
    <div style={{
      display: stack ? 'block' : 'flex',
      alignItems: 'center', gap: 16,
      padding: '10px 0',
      borderBottom: '1px dashed var(--border)',
    }}>
      <div style={{ flex: 1, marginBottom: stack ? 8 : 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--fg)' }}>{label}</div>
        {hint && <div style={{ fontSize: 11.5, color: 'var(--fg-muted)', marginTop: 2 }}>{hint}</div>}
      </div>
      {children}
    </div>
  );
}

Object.assign(window, { SettingsPage });


/* ============== app.jsx ============== */
// Main app — hash router + nav rail + 4 pages.
// Existing AgentPage is unchanged in content; only renamed from App.

const DEFAULT_CONFIG = {
  audioUrl: 'https://suno.com/song/slow-tides',
  lyrics: '',
  videoPrompt: 'Quiet melancholic morning that swells into a hopeful final chorus. A young woman alone in a sunlit vintage apartment. Restrained color, intimate camera, occasional symbolic cutaways (rain, ocean, a photograph).',
  character: 'Young woman, long black hair, ivory linen dress.',
  aspect: '16:9',
  style: 'Cinematic',
  transition: 'Cut',
  sceneCount: 14,
  maxDuration: 10,
  planningModel: 'Claude Sonnet 4.5',
  lipsyncModel: 'Seedance 2.0',
};

const TWEAKS_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "accent": "#d4541b"
}/*EDITMODE-END*/;

const ACCENT_PRESETS = ['#d4541b', '#1e6f6a', '#5c3aa8', '#b1361a', '#0f172a'];

/* ====================================================================
   Top-level App — router + nav rail + tweaks (state lifted up here)
   ==================================================================== */
function App() {
  const [route, navigate] = useRoute();
  const [credits, setCredits] = React.useState(600);
  const [tweaks, setTweak] = useTweaks(TWEAKS_DEFAULTS);
  const [tweakOpen, setTweakOpen] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', tweaks.theme === 'light' ? '' : tweaks.theme);
    document.documentElement.style.setProperty('--accent', tweaks.accent);
    document.documentElement.style.setProperty('--accent-soft', hexToSoft(tweaks.accent));
    document.documentElement.style.setProperty('--accent-soft-fg', hexToSoftFg(tweaks.accent));
  }, [tweaks.theme, tweaks.accent]);

  // Tweaks panel host protocol
  React.useEffect(() => {
    const handler = (e) => {
      if (e?.data?.type === '__activate_edit_mode') setTweakOpen(true);
      if (e?.data?.type === '__deactivate_edit_mode') setTweakOpen(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <NavRail current={route} onNavigate={navigate} credits={credits}/>

      <div key={route} style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {route === 'dashboard' && <DashboardPage credits={credits} onNavigate={navigate}/>}
        {route === 'agent'     && <AgentPage credits={credits} setCredits={setCredits} onTweakOpen={() => setTweakOpen(true)}/>}
        {route === 'projects'  && <ProjectsPage credits={credits} onNavigate={navigate}/>}
        {route === 'settings'  && <SettingsPage credits={credits}/>}
      </div>

      <TweaksPanel open={tweakOpen} onClose={() => setTweakOpen(false)} title="Tweaks">
        <TweakSection title="Theme">
          <TweakRadio
            value={tweaks.theme}
            onChange={(v) => setTweak('theme', v)}
            options={[
              { value: 'light', label: 'Light' },
              { value: 'dark',  label: 'Dark' },
              { value: 'moody', label: 'Moody' },
            ]}
          />
        </TweakSection>
        <TweakSection title="Accent color">
          <TweakColor
            value={tweaks.accent}
            onChange={(v) => setTweak('accent', v)}
            options={ACCENT_PRESETS}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

/* ====================================================================
   AgentPage — formerly `App`, content unchanged.
   ==================================================================== */
function AgentPage({ credits, setCredits, onTweakOpen }) {
  const [config, setConfig] = React.useState(DEFAULT_CONFIG);
  const [phase, setPhase] = React.useState('idle');
  const [logLive, setLogLive] = React.useState([]);
  const [liveIndex, setLiveIndex] = React.useState(-1);
  const [scenesVisible, setScenesVisible] = React.useState(0);
  const [generated, setGenerated] = React.useState({});
  const logRef = React.useRef(null);
  const storyboardRef = React.useRef(null);

  const runAnalysis = () => {
    if (phase !== 'idle') return;
    setPhase('analyzing');
    setLogLive([]);
    setLiveIndex(-1);
    setScenesVisible(0);

    const streamLog = (i) => {
      if (i >= DEMO_LOG.length) { streamScenes(0); return; }
      const entry = DEMO_LOG[i];
      setLogLive(prev => [...prev, entry]);
      setLiveIndex(i);
      const dur = entry.dur || 900;
      setTimeout(() => {
        setLiveIndex(-1);
        setTimeout(() => streamLog(i + 1), 180);
      }, dur);
    };
    const streamScenes = (i) => {
      if (i >= SCENES.length) { setPhase('drafted'); return; }
      setScenesVisible(v => Math.max(v, i + 1));
      setTimeout(() => streamScenes(i + 1), 120);
    };
    setTimeout(() => streamLog(0), 50);
  };

  const onApprove = () => {
    setPhase('approved');
    setLogLive(prev => ([...prev, { kind: 'approved', label: 'Storyboard locked', body: 'You can now generate scenes individually using the Generate button on each card. Credits will be deducted per scene.' }]));
  };

  const onGenerate = (scene) => {
    if (generated[scene.n]) return;
    if (credits < scene.credits) return;
    setGenerated(g => ({ ...g, [scene.n]: 'queued' }));
    setTimeout(() => {
      setGenerated(g => ({ ...g, [scene.n]: 'generated' }));
      setCredits(c => c - scene.credits);
      setLogLive(prev => ([...prev, { kind: 'done', label: `Scene ${scene.n} generated`, body: `${scene.credits} cr deducted · ${scene.model} · ${scene.dur}s` }]));
    }, 1500);
  };

  const sceneList = SCENES.slice(0, scenesVisible);
  const totalEst = CREDIT_BREAKDOWN(SCENES).total;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', flex: 1 }}>
      <ConfigPanel
        config={config}
        setConfig={setConfig}
        onSubmit={runAnalysis}
        running={phase === 'analyzing'}
        submitted={phase !== 'idle' && phase !== 'analyzing'}
        credits={credits}
      />

      <main style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <AgentTopBar phase={phase} credits={credits} onTweakOpen={onTweakOpen}/>

        <div style={{ flex: 1, overflowY: 'auto', padding: '28px 36px 80px' }}>
          {phase === 'idle' && <EmptyState onRun={runAnalysis}/>}

          {phase !== 'idle' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 1200, margin: '0 auto' }}>
              <AgentSection logLive={logLive} liveIndex={liveIndex} logRef={logRef} song={DEMO_SONG} config={config}/>

              {scenesVisible > 0 && (
                <div ref={storyboardRef} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <StoryboardHeader
                    scenes={SCENES}
                    totalCredits={totalEst}
                    available={credits + Object.entries(generated).filter(([_, s]) => s === 'generated').reduce((a, [n]) => a + SCENES.find(x => x.n == n).credits, 0)}
                    song={DEMO_SONG}
                    onApprove={onApprove}
                    approved={phase === 'approved'}
                    generatedCount={Object.values(generated).filter(s => s === 'generated').length}
                  />

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 16 }}>
                    {sceneList.map(s => (
                      <div key={s.n} className="rise">
                        <SceneCard
                          scene={s}
                          aspectRatio={config.aspect}
                          status={generated[s.n]}
                          onGenerate={() => onGenerate(s)}
                          onEdit={() => {}}
                          onRegen={() => {}}
                        />
                      </div>
                    ))}
                    {scenesVisible < SCENES.length && <ScenePlaceholders count={SCENES.length - scenesVisible} aspect={config.aspect}/>}
                  </div>

                  {scenesVisible === SCENES.length && (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 16, marginTop: 8 }}>
                      <RevisionPrompt phase={phase}/>
                      <CreditBreakdown scenes={SCENES} available={600}/>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

/* ---------------- Agent top bar ---------------- */
function AgentTopBar({ phase, credits, onTweakOpen }) {
  const phaseLabel = { idle: 'Ready', analyzing: 'Analyzing…', drafted: 'Draft ready · awaiting approval', approved: 'Approved · generate per scene' }[phase];
  const phaseColor = { idle: 'default', analyzing: 'info', drafted: 'warn', approved: 'ok' }[phase];

  return (
    <header style={{
      height: 56,
      padding: '0 24px',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', gap: 14,
      background: 'var(--bg)',
      position: 'sticky', top: 0, zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="serif" style={{ fontSize: 18, fontStyle: 'italic', color: 'var(--fg)' }}>New project</span>
        <Badge color={phaseColor} size="sm">{phaseLabel}</Badge>
      </div>

      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
        <Badge color="outline" size="sm" mono>
          <IconCoin size={11} style={{ color: 'var(--accent)' }}/> {credits} credits
        </Badge>
        <Divider vertical style={{ height: 22 }}/>
        <Button variant="ghost" size="sm"><IconMessageSquare size={13}/> Chat history</Button>
        <Button variant="ghost" size="sm" onClick={onTweakOpen}><IconSettings size={13}/> Tweaks</Button>
        <Button variant="primary" size="sm"><IconUser size={13}/> Save project</Button>
      </div>
    </header>
  );
}

/* ---------------- Empty state ---------------- */
function EmptyState({ onRun }) {
  return (
    <div style={{ maxWidth: 760, margin: '40px auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Badge color="outline" size="sm" mono style={{ alignSelf: 'flex-start' }}>STORYBOARD AGENT · v1.4</Badge>
      <h1 className="serif" style={{ fontSize: 56, lineHeight: 1.05, margin: 0, fontWeight: 400, letterSpacing: -1, color: 'var(--fg)' }}>
        Turn any song into a <em>shot-by-shot</em> music video plan.
      </h1>
      <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--fg-muted)', maxWidth: 620, textWrap: 'pretty' }}>
        Upload audio and a character reference. The agent transcribes structure, maps the emotional arc, and drafts a complete storyboard — timestamped, costed, model-routed. Review before a single credit is spent on generation.
      </p>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 6 }}>
        <Button variant="primary" size="lg" onClick={onRun}><IconSparkles size={14}/> Run demo on "Slow Tides"</Button>
        <span style={{ fontSize: 12, color: 'var(--fg-subtle)' }}>or edit the inputs in the left panel</span>
      </div>

      <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        {[
          { Icon: IconWaveform, title: 'Audio analysis', body: 'Structure, BPM, vocal sections, emotional arc.' },
          { Icon: IconLayers,   title: 'Scene routing',  body: 'Lipsync vs cinematic, model-matched per scene.' },
          { Icon: IconCoin,     title: 'Costs upfront',  body: 'Per-scene credit estimate before generation.' },
        ].map(({ Icon, title, body }) => (
          <Card key={title} padded>
            <Icon size={16} style={{ color: 'var(--accent)' }}/>
            <div style={{ fontSize: 13, fontWeight: 600, marginTop: 8 }}>{title}</div>
            <div style={{ fontSize: 12.5, color: 'var(--fg-muted)', marginTop: 4, lineHeight: 1.5 }}>{body}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Agent message bubble ---------------- */
function AgentSection({ logLive, liveIndex, logRef, song, config }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <UserBubble config={config}/>
      <div style={{ display: 'flex', gap: 12 }}>
        <div style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'var(--fg)', color: 'var(--bg)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <IconLogo size={15}/>
        </div>
        <Card style={{ flex: 1, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <span style={{ fontSize: 12, fontWeight: 600 }}>MusicGen Agent</span>
            <Badge color="outline" size="xs" mono>{config.planningModel}</Badge>
            <span style={{ fontSize: 11, color: 'var(--fg-subtle)', marginLeft: 'auto', fontFamily: 'var(--font-mono)' }}>just now</span>
          </div>
          <AgentLog entries={logLive} liveIndex={liveIndex}/>
          <div ref={logRef}/>
        </Card>
      </div>
    </div>
  );
}

function UserBubble({ config }) {
  return (
    <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
      <Card style={{ padding: 14, maxWidth: '70%', background: 'var(--bg-sunken)', borderColor: 'var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 600 }}>You</span>
          <Badge color="outline" size="xs" mono>{config.style}</Badge>
          <Badge color="outline" size="xs" mono>{config.aspect}</Badge>
          <Badge color="outline" size="xs" mono>~{config.sceneCount} scenes</Badge>
        </div>
        <div style={{ fontSize: 13, color: 'var(--fg)', lineHeight: 1.55, textWrap: 'pretty' }}>
          Plan a music video for the song at <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, padding: '1px 4px', background: 'var(--bg-elev)', borderRadius: 3, border: '1px solid var(--border)' }}>{config.audioUrl}</span>.
          {' '}{config.videoPrompt}
        </div>
      </Card>
      <div style={{
        width: 32, height: 32, borderRadius: '50%',
        background: 'var(--bg-sunken)', color: 'var(--fg-muted)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        border: '1px solid var(--border)',
      }}>
        <IconUser size={14}/>
      </div>
    </div>
  );
}

/* ---------------- Placeholders during streaming ---------------- */
function ScenePlaceholders({ count, aspect }) {
  return Array.from({ length: count }).map((_, i) => (
    <Card key={'ph' + i} style={{ padding: 10 }}>
      <div className={cx('scene-thumb', aspect === '9:16' ? 'aspect-9-16' : '')} style={{ background: 'var(--bg-sunken)' }}>
        <div className="shimmer" style={{ position: 'absolute', inset: 0 }}/>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 2px 4px' }}>
        <div style={{ height: 12, width: '60%', background: 'var(--bg-sunken)', borderRadius: 3 }}/>
        <div style={{ height: 10, width: '90%', background: 'var(--bg-sunken)', borderRadius: 3 }}/>
        <div style={{ height: 10, width: '40%', background: 'var(--bg-sunken)', borderRadius: 3 }}/>
      </div>
    </Card>
  ));
}

/* ---------------- Revision prompt ---------------- */
function RevisionPrompt({ phase }) {
  const [val, setVal] = React.useState('');
  return (
    <Card padded style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <IconEdit size={14} style={{ color: 'var(--accent)' }}/>
        <span style={{ fontSize: 13, fontWeight: 600 }}>Revise the storyboard</span>
      </div>
      <div style={{ fontSize: 12.5, color: 'var(--fg-muted)' }}>
        Tell the agent which scenes to change, or type <span className="mono" style={{ color: 'var(--fg)' }}>APPROVE</span> to lock the plan.
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        <Input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder='e.g. "Revise scene 7: medium shot instead of close-up"'
          icon={<IconMessageSquare size={13}/>}
        />
        <Button variant="primary" size="sm"><IconSend size={12}/> Send</Button>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {['Make scene 11 darker', 'Swap cinematic in scene 8 → lipsync', 'Tighten timing to 8s per scene', 'Re-route cinematic to Pika 2.2'].map(s => (
          <button key={s} style={{
            fontSize: 11.5, padding: '3px 8px', border: '1px solid var(--border)',
            background: 'var(--bg-elev)', color: 'var(--fg-muted)', borderRadius: 4,
            cursor: 'pointer', fontFamily: 'inherit',
          }}>{s}</button>
        ))}
      </div>
    </Card>
  );
}

/* ---------------- Color helpers ---------------- */
function hexToSoft(hex) {
  const { r, g, b } = hexToRgb(hex);
  const mix = (c) => Math.round(c * 0.16 + 255 * 0.84);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}
function hexToSoftFg(hex) {
  const { r, g, b } = hexToRgb(hex);
  const dark = (c) => Math.round(c * 0.55);
  return `rgb(${dark(r)}, ${dark(g)}, ${dark(b)})`;
}
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const v = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  return { r: parseInt(v.slice(0,2), 16), g: parseInt(v.slice(2,4), 16), b: parseInt(v.slice(4,6), 16) };
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);

