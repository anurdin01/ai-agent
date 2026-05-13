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
