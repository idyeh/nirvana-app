import { useUIStore } from '@/stores';
import { useFocusStore } from '@/stores';

type CameraMode = 'overview' | 'room-focus' | 'story-guided';

const CAMERA_MODES: { value: CameraMode; label: string }[] = [
  { value: 'overview', label: '总览' },
  { value: 'room-focus', label: '聚焦' },
  { value: 'story-guided', label: '导览' },
];

const LAYER_ITEMS: { key: 'roomLabels' | 'hotspots' | 'people' | 'rituals' | 'paths'; label: string }[] = [
  { key: 'roomLabels', label: '房间标注' },
  { key: 'hotspots', label: '热点' },
  { key: 'people', label: '人物' },
  { key: 'rituals', label: '礼俗' },
  { key: 'paths', label: '路径' },
];

export function HouseControls() {
  const cameraMode = useUIStore((s) => s.cameraMode);
  const setCameraMode = useUIStore((s) => s.setCameraMode);
  const layers = useUIStore((s) => s.layers);
  const toggleLayer = useUIStore((s) => s.toggleLayer);
  const clearFocus = useFocusStore((s) => s.clearFocus);

  const handleReset = () => {
    setCameraMode('overview');
    clearFocus();
  };

  return (
    <div style={styles.container}>
      {/* Camera mode selector */}
      <div style={styles.section}>
        <span style={styles.sectionLabel}>视角</span>
        <div style={styles.modeRow}>
          {CAMERA_MODES.map((mode) => (
            <button
              key={mode.value}
              onClick={() => setCameraMode(mode.value)}
              style={{
                ...styles.modeButton,
                ...(cameraMode === mode.value ? styles.modeButtonActive : {}),
              }}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      {/* Layer toggles */}
      <div style={styles.section}>
        <span style={styles.sectionLabel}>图层</span>
        {LAYER_ITEMS.map((item) => (
          <label key={item.key} style={styles.toggleRow}>
            <span style={styles.toggleLabel}>{item.label}</span>
            <button
              onClick={() => toggleLayer(item.key)}
              style={{
                ...styles.toggle,
                background: layers[item.key]
                  ? 'var(--color-primary, #8B7355)'
                  : 'var(--color-muted, #B0A898)',
              }}
            >
              <span
                style={{
                  ...styles.toggleKnob,
                  transform: layers[item.key] ? 'translateX(14px)' : 'translateX(0)',
                }}
              />
            </button>
          </label>
        ))}
      </div>

      {/* Reset */}
      <button onClick={handleReset} style={styles.resetButton}>
        重置视角
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Inline styles (avoids external CSS dependency)
// ---------------------------------------------------------------------------
const styles: Record<string, React.CSSProperties> = {
  container: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    background: 'var(--color-background, rgba(30, 27, 24, 0.82))',
    color: 'var(--color-foreground, #F0EBE3)',
    borderRadius: 8,
    padding: '10px 12px',
    fontFamily: 'var(--font-body, sans-serif)',
    fontSize: 12,
    minWidth: 160,
    backdropFilter: 'blur(8px)',
    border: '1px solid var(--color-border, rgba(255,255,255,0.08))',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: 5,
  },
  sectionLabel: {
    textTransform: 'uppercase',
    fontSize: 10,
    letterSpacing: '0.08em',
    opacity: 0.6,
    marginBottom: 2,
  },
  modeRow: {
    display: 'flex',
    gap: 4,
  },
  modeButton: {
    flex: 1,
    padding: '4px 6px',
    border: '1px solid var(--color-border, rgba(255,255,255,0.12))',
    borderRadius: 4,
    background: 'transparent',
    color: 'inherit',
    cursor: 'pointer',
    fontSize: 11,
    fontFamily: 'inherit',
    transition: 'background 0.15s, color 0.15s',
  },
  modeButtonActive: {
    background: 'var(--color-primary, #8B7355)',
    color: '#fff',
    borderColor: 'var(--color-primary, #8B7355)',
  },
  toggleRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    cursor: 'pointer',
    gap: 8,
  },
  toggleLabel: {
    fontSize: 12,
  },
  toggle: {
    width: 32,
    height: 18,
    borderRadius: 9,
    border: 'none',
    cursor: 'pointer',
    position: 'relative',
    padding: 2,
    transition: 'background 0.2s',
    flexShrink: 0,
  },
  toggleKnob: {
    display: 'block',
    width: 14,
    height: 14,
    borderRadius: '50%',
    background: '#fff',
    transition: 'transform 0.2s',
  },
  resetButton: {
    marginTop: 4,
    padding: '6px 0',
    border: '1px solid var(--color-border, rgba(255,255,255,0.12))',
    borderRadius: 4,
    background: 'transparent',
    color: 'inherit',
    cursor: 'pointer',
    fontSize: 11,
    fontFamily: 'inherit',
    transition: 'background 0.15s',
  },
};
