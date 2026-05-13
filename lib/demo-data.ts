export const DEMO_SONG = {
  title: "Slow Tides",
  artist: "placeholder · uploaded by user",
  duration: "2:18",
  durationSec: 138,
  genre: "Indie Pop / Singer-songwriter",
  bpm: 76,
  structure: "2 verses · 2 chorus · 1 bridge",
  arc: "melancholic opening → swelling chorus → quiet hopeful resolve",
  character:
    "young woman, long black hair, ivory linen dress, soft natural lighting",
} as const;

export type LogKind =
  | "analyzing"
  | "thinking"
  | "done"
  | "approved"
  | "warn";

export interface DemoLogEntry {
  kind: LogKind;
  label?: string;
  text?: string;
  body?: string;
  fields?: [string, string][];
  dur?: number;
}

export const DEMO_LOG: DemoLogEntry[] = [
  {
    kind: "analyzing",
    text: "Audio received — detecting duration, genre, BPM, vocal sections…",
    dur: 1400,
  },
  {
    kind: "done",
    label: "Audio fingerprint",
    fields: [
      ["Title", '"Slow Tides"'],
      ["Duration", "2m 18s"],
      ["Genre", "Indie pop / singer-songwriter"],
      ["BPM", "~76"],
      ["Key", "A minor"],
    ],
    dur: 700,
  },
  {
    kind: "done",
    label: "Lyrics transcribed",
    fields: [
      ["Verses", "2"],
      ["Chorus", "2"],
      ["Bridge", "1"],
      ["Instrumental breaks", "3"],
    ],
    dur: 700,
  },
  {
    kind: "done",
    label: "Emotional arc mapped",
    body: "Melancholic opening across V1 → quiet swell into pre-chorus → full release in chorus → introspective bridge → hopeful, restrained final chorus.",
    dur: 700,
  },
  {
    kind: "done",
    label: "Character reference noted",
    body: 'Young woman, long black hair, ivory linen dress. Soft natural lighting, neutral makeup. Front-facing reference is suitable for Seedance 2.0 lipsync.',
    dur: 700,
  },
  {
    kind: "thinking",
    text: 'Planning scene structure based on song sections and visual style "Cinematic"…',
    dur: 1100,
  },
  {
    kind: "done",
    label: "Storyboard drafted",
    body: "14 scenes · 8 lipsync · 6 cinematic · 16:9 · cuts + dissolves. Aligned to vocal sections.",
    dur: 0,
  },
];

export type SceneType = "lipsync" | "cinematic";

export interface Scene {
  n: number;
  type: SceneType;
  section: string;
  start: string;
  end: string;
  dur: number;
  location: string;
  palette: [string, string, string];
  description: string;
  prompt: string;
  model: string;
  credits: number;
}

export const SCENES: Scene[] = [
  {
    n: 1,
    type: "cinematic",
    section: "Intro",
    start: "00:00",
    end: "00:08",
    dur: 8,
    location: "INT. BEDROOM — DAWN",
    palette: ["#e5d7c2", "#a89178", "#6b5742"],
    description:
      "Empty unmade bed, dust motes drift in a single shaft of pale dawn light through linen curtains.",
    prompt:
      "Slow push-in on an empty unmade bed in a quiet bedroom at dawn. Pale grey-blue light through sheer linen curtains, drifting dust motes, faded floral wallpaper. Anamorphic 35mm lens, shallow focus, soft film grain. Cinematic, melancholic, hushed.",
    model: "Kling 2.0",
    credits: 18,
  },
  {
    n: 2,
    type: "lipsync",
    section: "Verse 1 (a)",
    start: "00:08",
    end: "00:18",
    dur: 10,
    location: "INT. BEDROOM — WINDOW",
    palette: ["#ead9c2", "#b89478", "#5a4738"],
    description:
      "Close-up of the singer's face by the window, lit from one side; she begins the first verse.",
    prompt:
      "Cinematic close-up of a young woman with long black hair in an ivory linen dress, side-lit by soft window light. She gazes off-camera and begins singing softly. Warm muted tones, anamorphic lens, shallow depth of field, subtle film grain. Lipsync to verse 1 audio.",
    model: "Seedance 2.0",
    credits: 25,
  },
  {
    n: 3,
    type: "lipsync",
    section: "Verse 1 (b)",
    start: "00:18",
    end: "00:28",
    dur: 10,
    location: "INT. BEDROOM — WIDE",
    palette: ["#dcc9af", "#9c7e64", "#4f3d2f"],
    description:
      "Medium-wide of the singer seated on the bed's edge, hands folded; continues verse.",
    prompt:
      "Medium-wide shot of the same young woman seated on the edge of a bed, hands folded in her lap, eyes lowered. Warm window light wraps her left side. Vintage interior, 35mm cinematic, lipsync continues verse 1.",
    model: "Seedance 2.0",
    credits: 25,
  },
  {
    n: 4,
    type: "cinematic",
    section: "Instr. break",
    start: "00:28",
    end: "00:36",
    dur: 8,
    location: "INT. WINDOW — CLOSE",
    palette: ["#cdd7d6", "#7c8e8d", "#3b4a48"],
    description:
      "Rain beads tremble down a windowpane, refracting blurred warm light from inside.",
    prompt:
      "Extreme close-up of rain beads sliding down a windowpane. Warm interior light blurs and refracts in each droplet. Slow motion, glassy textures, melancholic, restrained color palette.",
    model: "Kling 2.0",
    credits: 18,
  },
  {
    n: 5,
    type: "lipsync",
    section: "Pre-chorus",
    start: "00:36",
    end: "00:46",
    dur: 10,
    location: "INT. HALLWAY",
    palette: ["#e7d6c0", "#b29476", "#52402f"],
    description:
      "Singer rises and walks down a narrow hallway, voice swelling toward the chorus.",
    prompt:
      "Tracking medium shot of the woman walking slowly down a narrow vintage hallway, ivory linen dress moving softly. Warm tungsten sconces flicker. She sings with rising intensity. Cinematic, anamorphic, lipsync to pre-chorus.",
    model: "Seedance 2.0",
    credits: 25,
  },
  {
    n: 6,
    type: "lipsync",
    section: "Chorus 1 (a)",
    start: "00:46",
    end: "00:56",
    dur: 10,
    location: "INT. LIVING ROOM — WIDE",
    palette: ["#ecdcc0", "#c89e74", "#6b4b2f"],
    description:
      "Wide performance shot — singer at the center of a sunlit living room, arms loose at her sides.",
    prompt:
      "Wide cinematic performance shot of the woman in the center of a sunlit vintage living room, arms loose, dress catching light. She sings the chorus with quiet release. Golden hour through tall windows, soft lens flare, anamorphic 2.39:1.",
    model: "Seedance 2.0",
    credits: 25,
  },
  {
    n: 7,
    type: "lipsync",
    section: "Chorus 1 (b)",
    start: "00:56",
    end: "01:06",
    dur: 10,
    location: "EXT. PORCH — CLOSE",
    palette: ["#f0dcc0", "#d29c70", "#7a4f2c"],
    description:
      "Close-up — eyes glassy with held tears, a thin smile catches as the chorus peaks.",
    prompt:
      "Extreme close-up of the woman's face, eyes glassy and rimmed with light, lips moving through the chorus' peak phrase. Golden hour backlight, sun catches strands of hair. Shallow focus, melancholic but resolute.",
    model: "Seedance 2.0",
    credits: 25,
  },
  {
    n: 8,
    type: "cinematic",
    section: "Instr. break",
    start: "01:06",
    end: "01:14",
    dur: 8,
    location: "INT. DESK — INSERT",
    palette: ["#e8c8a4", "#b87a44", "#3a1f0c"],
    description:
      "A photograph on a wooden desk smolders and curls at one corner.",
    prompt:
      "Macro insert: an old photograph on a worn wooden desk, edge smoldering and curling, thin ribbon of smoke rising. Warm ember glow, otherwise dim. Symbolic, cinematic, melancholic.",
    model: "Kling 2.0",
    credits: 18,
  },
  {
    n: 9,
    type: "lipsync",
    section: "Verse 2 (a)",
    start: "01:14",
    end: "01:22",
    dur: 8,
    location: "INT. BATHROOM — MIRROR",
    palette: ["#d8d2c4", "#928a78", "#3f3a2f"],
    description:
      "Singer in a fogged bathroom mirror; the reflection sings the second verse opening.",
    prompt:
      "Medium shot of the woman in front of a fogged bathroom mirror, fingertips just lifted from the glass. Her reflection begins verse 2. Dim cool tungsten, condensation, intimate and quiet. Lipsync, cinematic.",
    model: "Seedance 2.0",
    credits: 25,
  },
  {
    n: 10,
    type: "lipsync",
    section: "Verse 2 (b)",
    start: "01:22",
    end: "01:32",
    dur: 10,
    location: "INT. KITCHEN — TABLE",
    palette: ["#e3d2b8", "#a8896a", "#4d3a2a"],
    description:
      "Medium close-up — hands cradling a folded letter at a kitchen table; she finishes verse.",
    prompt:
      "Medium close-up of the woman at a kitchen table, fingers gently smoothing a folded handwritten letter. She sings the verse's closing line. Warm sidelight from a window. Cinematic, restrained, intimate.",
    model: "Seedance 2.0",
    credits: 25,
  },
  {
    n: 11,
    type: "cinematic",
    section: "Bridge intro",
    start: "01:32",
    end: "01:40",
    dur: 8,
    location: "EXT. STREET — DUSK",
    palette: ["#c9b5a0", "#8a6f56", "#322618"],
    description:
      "An empty residential street at dusk; streetlamps flicker on one by one.",
    prompt:
      "Wide static shot of an empty residential street at dusk. Streetlamps flicker on sequentially. Wet asphalt, distant warm windows. Cinematic, melancholic, no people.",
    model: "Runway Gen-4",
    credits: 20,
  },
  {
    n: 12,
    type: "lipsync",
    section: "Bridge",
    start: "01:40",
    end: "01:50",
    dur: 10,
    location: "INT. BEDROOM — EYES",
    palette: ["#e0c9aa", "#a87a52", "#3f2616"],
    description:
      "Tight close-up — eyes closed, single tear catches a slow blink as she sings the bridge.",
    prompt:
      "Macro close-up of the woman's closed eyes, a single tear caught on lashes. She opens her eyes mid-line. Soft window light. Slow, melancholic, anamorphic. Lipsync to bridge.",
    model: "Seedance 2.0",
    credits: 25,
  },
  {
    n: 13,
    type: "cinematic",
    section: "Lift",
    start: "01:50",
    end: "02:00",
    dur: 10,
    location: "EXT. OCEAN — TWILIGHT",
    palette: ["#b8b2a4", "#697583", "#1c2230"],
    description:
      "Slow waves lap a dim shoreline at deep twilight, horizon glowing faintly.",
    prompt:
      "Slow shot of gentle waves rolling onto a dim shoreline at deep twilight. The horizon glows faintly. Wet sand reflects sky. Cinematic, ambient, hopeful undertone.",
    model: "Kling 2.0",
    credits: 18,
  },
  {
    n: 14,
    type: "lipsync",
    section: "Final chorus",
    start: "02:00",
    end: "02:10",
    dur: 10,
    location: "INT. WINDOW — SILHOUETTE",
    palette: ["#ecdcc4", "#bd8d62", "#3f2b1c"],
    description:
      "Wide silhouette of the singer against a glowing window as the final chorus resolves.",
    prompt:
      "Wide silhouette of the woman standing centered before a tall window, golden morning light flooding behind her, dress glowing translucent at the edges. She sings the final chorus with quiet resolve. Cinematic, restrained, hopeful.",
    model: "Seedance 2.0",
    credits: 25,
  },
];

export function creditBreakdown(scenes: Scene[]) {
  const lipsync = scenes.filter((s) => s.type === "lipsync");
  const cinematic = scenes.filter((s) => s.type === "cinematic");
  const lipsyncCr = lipsync.reduce((a, s) => a + s.credits, 0);
  const cinematicCr = cinematic.reduce((a, s) => a + s.credits, 0);
  const imageCr = scenes.length * 8;
  const planningCr = 45;
  const total = lipsyncCr + cinematicCr + imageCr + planningCr;
  return { lipsync, cinematic, lipsyncCr, cinematicCr, imageCr, planningCr, total };
}
