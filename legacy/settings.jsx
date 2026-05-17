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

            <Section ref={(el) => (sectionRefs.current.account = el)} id="account" title="Account" subtitle="Your identity inside Sorarupa.">
              <AccountSection/>
            </Section>

            <Section ref={(el) => (sectionRefs.current.api = el)} id="api" title="API Access" subtitle="Use Sorarupa programmatically.">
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
