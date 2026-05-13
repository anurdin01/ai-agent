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
