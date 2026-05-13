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
