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
