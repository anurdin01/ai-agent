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
            <span style={{ fontSize: 12, fontWeight: 600 }}>Sorarupa Agent</span>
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
