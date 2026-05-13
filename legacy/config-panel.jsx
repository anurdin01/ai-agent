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
