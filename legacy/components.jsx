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
