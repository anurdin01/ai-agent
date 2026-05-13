// Hash-based router + thin left nav rail (icon column).
// ROUTES: see nav-routes.js → window.__LEGACY_NAV_ROUTES__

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
