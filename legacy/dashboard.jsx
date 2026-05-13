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
