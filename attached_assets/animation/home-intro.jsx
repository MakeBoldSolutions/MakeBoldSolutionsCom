// Make Bold Solutions — home page hero video (docs/home-intro.mp4).
// Script: .devspark.work/creative/home-animation-script.md
// Load after animations.jsx. Render with render.mjs (see the notes there).
// To change wording, edit the text below and render again.

(() => {
  const {
    Stage, Sprite, useSprite, useTime, Easing, clamp,
    PeakLockup, BgLayer, Eyebrow, Line, MBS,
  } = window;
  const { RUST, EMBER, INK, CREAM, CREAM_DEEP, WHITE, MUTED_DARK, MUTED_LIGHT, DISPLAY, BODY, W, H, CX } = MBS;

  const DURATION = 80;
  const SOFT_CREAM = 'rgba(248,246,242,0.82)';

  // Fade and rise in at the start of a Sprite, fade out at its end.
  function useInOut(inDur = 0.5, outDur = 0.35) {
    const { localTime, duration } = useSprite();
    const p = Easing.easeOutCubic(clamp(localTime / inDur, 0, 1));
    const out = clamp((localTime - (duration - outDur)) / outDur, 0, 1);
    return { localTime, p, opacity: p * (1 - out) };
  }

  function Block({ x, y, w, children, style }) {
    const { p, opacity } = useInOut();
    return (
      <div style={{ position: 'absolute', left: x, top: y, width: w, opacity, transform: `translateY(${(1 - p) * 24}px)`, ...style }}>
        {children}
      </div>
    );
  }

  // Scene 1 — the hook
  function Cursor() {
    const { localTime } = useSprite();
    return <div style={{ position: 'absolute', left: CX - 3, top: 400, width: 6, height: 110, background: CREAM, opacity: localTime % 0.8 < 0.45 ? 1 : 0 }} />;
  }

  function BoldLine() {
    const { localTime, p, opacity } = useInOut(0.6);
    const u = Easing.easeInOutCubic(clamp((localTime - 1.0) / 0.7, 0, 1));
    return (
      <div style={{ position: 'absolute', left: 0, width: W, top: 530, textAlign: 'center', opacity, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: DISPLAY, fontWeight: 800, fontSize: 132, letterSpacing: '-0.02em', lineHeight: 1.1, color: CREAM }}>
        <span style={{ position: 'relative', display: 'inline-block' }}>
          Bold
          <span style={{ position: 'absolute', left: 0, bottom: -16, height: 14, width: `${u * 100}%`, background: RUST }} />
        </span>{' '}Decisions.
      </div>
    );
  }

  // Scene 2 — the problem
  function Pull() {
    const { localTime, p, opacity } = useInOut();
    const gap = 60 + 70 * Easing.easeInOutCubic(clamp(localTime / 4, 0, 1));
    const side = { position: 'absolute', top: 0, fontFamily: DISPLAY, fontWeight: 700, fontSize: 68, letterSpacing: '-0.01em', whiteSpace: 'nowrap' };
    return (
      <div style={{ position: 'absolute', left: 0, top: 470, width: W, opacity, transform: `translateY(${(1 - p) * 24}px)` }}>
        <div style={{ ...side, right: CX + gap, color: INK }}>← Run the business</div>
        <div style={{ position: 'absolute', left: CX - 1, top: 0, width: 2, height: 80, background: 'rgba(30,30,30,0.2)' }} />
        <div style={{ ...side, left: CX + gap, color: RUST }}>Steer the business →</div>
      </div>
    );
  }

  const NUMBERS = '$12,480 · 1,204 · $86,310 · 42% · $7,905 · 318 · $154,200 · 9.2% · $23,118 · 764 · $41,660 · 5,082 · $9,340 · 27%';
  function Ticker() {
    const { localTime, opacity } = useInOut();
    const run = Easing.easeOutCubic(clamp(localTime / 2.8, 0, 1));
    const q = Easing.easeOutBack(clamp((localTime - 3) / 0.45, 0, 1));
    return (
      <div style={{ position: 'absolute', left: 300, top: 390, width: 1320, height: 180, background: CREAM_DEEP, border: '2px solid #ddd9d0', borderRadius: 14, overflow: 'hidden', opacity }}>
        <div style={{ position: 'absolute', left: 1320 - run * 1750, top: 0, lineHeight: '176px', whiteSpace: 'nowrap', fontFamily: BODY, fontWeight: 500, fontSize: 48, color: INK, opacity: 0.62 - 0.44 * clamp((localTime - 2.8) / 0.4, 0, 1) }}>{NUMBERS}</div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 0, textAlign: 'center', lineHeight: '172px', fontFamily: DISPLAY, fontWeight: 800, fontSize: 130, color: RUST, opacity: clamp(q, 0, 1), transform: `scale(${0.6 + 0.4 * q})` }}>?</div>
      </div>
    );
  }

  // Scene 3 — fractional
  function Dial() {
    const { localTime, opacity } = useInOut();
    const at = (a, b) => Easing.easeInOutCubic(clamp((localTime - a) / (b - a), 0, 1));
    const v = 0.12 + 0.68 * at(0.4, 2.0) - 0.48 * at(2.3, 3.7) + 0.18 * at(4.0, 5.0);
    const w = 1100;
    const label = { position: 'absolute', top: 44, fontFamily: BODY, fontSize: 34, whiteSpace: 'nowrap' };
    return (
      <div style={{ position: 'absolute', left: CX - w / 2, top: 610, width: w, opacity }}>
        <div style={{ height: 22, borderRadius: 11, background: 'rgba(30,30,30,0.35)' }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: w * v, height: 22, borderRadius: 11, background: CREAM }} />
        <div style={{ position: 'absolute', left: w * v - 25, top: -14, width: 50, height: 50, borderRadius: 25, background: CREAM, boxShadow: '0 4px 14px rgba(30,30,30,0.4)' }} />
        <div style={{ ...label, left: 0, color: SOFT_CREAM }}>a few hours</div>
        <div style={{ ...label, left: w / 2, transform: 'translateX(-50%)', color: CREAM, fontWeight: 700 }}>the scope you need</div>
        <div style={{ ...label, right: 0, color: SOFT_CREAM }}>full engagement</div>
      </div>
    );
  }

  function Promise({ text, x }) {
    return (
      <Block x={x} y={800} style={{ display: 'flex', alignItems: 'center', gap: 18, fontFamily: BODY, fontWeight: 700, fontSize: 42, color: CREAM, whiteSpace: 'nowrap' }}>
        <svg width="30" height="30" viewBox="0 0 30 30"><path d="M3 3L27 27M27 3L3 27" stroke={CREAM} strokeWidth="4" strokeLinecap="round" /></svg>
        {text}
      </Block>
    );
  }

  // Scene 4 — four ways to engage
  function ServiceCard({ n, title, sub, x, y }) {
    const { localTime, p, opacity } = useInOut();
    const lift = 1 - Easing.easeInOutCubic(clamp((localTime - 2.0) / 0.6, 0, 1));
    return (
      <div style={{
        position: 'absolute', left: x, top: y, width: 740, height: 230, whiteSpace: 'nowrap', boxSizing: 'border-box', padding: '36px 44px',
        background: WHITE, borderRadius: 16, border: '2px solid #e8e4db', overflow: 'hidden', opacity,
        transform: `translateY(${(1 - p) * 30 - lift * 10}px)`, boxShadow: `0 ${18 * lift}px ${40 * lift}px rgba(30,30,30,${0.14 * lift})`,
      }}>
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, background: RUST, opacity: lift }} />
        <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 24, letterSpacing: '0.12em', color: EMBER }}>{n}</div>
        <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 48, letterSpacing: '-0.01em', color: INK, marginTop: 8 }}>{title}</div>
        <div style={{ fontFamily: BODY, fontSize: 32, color: MUTED_LIGHT, marginTop: 8 }}>{sub}</div>
      </div>
    );
  }

  // Scene 5 — proof. Years of experience leads; the award is one of four.
  function StatCard({ value, label, x, lead, countTo }) {
    const { localTime, p, opacity } = useInOut();
    const shown = countTo ? `${Math.round(countTo * Easing.easeOutCubic(clamp(localTime / 1.3, 0, 1)))}+` : value;
    return (
      <div style={{
        position: 'absolute', left: x, top: 420, width: 360, height: 250, boxSizing: 'border-box', paddingTop: 48, textAlign: 'center',
        background: lead ? RUST : WHITE, border: `2px solid ${lead ? RUST : '#e8e4db'}`, borderRadius: 16, opacity, transform: `translateY(${(1 - p) * 30}px)`,
      }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontSize: 88, lineHeight: 1.1, letterSpacing: '-0.02em', color: lead ? CREAM : INK }}>{shown}</div>
        <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: 32, color: lead ? CREAM : MUTED_LIGHT, marginTop: 12 }}>{label}</div>
      </div>
    );
  }

  // Scene 6 — who we serve
  function Audience({ title, sub, x }) {
    return (
      <Block x={x} y={650} w={480} style={{ borderTop: `4px solid ${EMBER}`, paddingTop: 28 }}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 46, color: CREAM, whiteSpace: 'nowrap' }}>{title}</div>
        <div style={{ fontFamily: BODY, fontSize: 30, color: '#b5b2a9', marginTop: 8, whiteSpace: 'nowrap' }}>{sub}</div>
      </Block>
    );
  }

  // Scene 7 — Make Bold Spark
  function Spark() {
    const { localTime, opacity } = useInOut();
    const p = Easing.easeOutBack(clamp(localTime / 0.6, 0, 1));
    return (
      <svg width="110" height="110" viewBox="0 0 24 24" fill="none" stroke={EMBER} strokeWidth="2" strokeLinejoin="round"
        style={{ position: 'absolute', left: CX - 55, top: 290, opacity, transform: `scale(${0.6 + 0.4 * p})` }}>
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
      </svg>
    );
  }

  function Circuit() {
    const { localTime, opacity } = useInOut();
    const d = Easing.easeInOutCubic(clamp(localTime / 1.8, 0, 1));
    const half = 560 * d;
    return (
      <svg width={W} height={H} style={{ position: 'absolute', left: 0, top: 0, opacity: opacity * 0.7 }}>
        <path d={`M${CX - half} 780H${CX + half}`} stroke={EMBER} strokeWidth="3" />
        <circle cx={CX - half} cy="780" r="8" fill={EMBER} /><circle cx={CX + half} cy="780" r="8" fill={EMBER} />
      </svg>
    );
  }

  // Scene 8 — close
  function Button() {
    const { localTime, p, opacity } = useInOut();
    const pulse = Math.sin(clamp((localTime - 1.4) / 0.7, 0, 1) * Math.PI) * 0.06;
    return (
      <div style={{ position: 'absolute', left: CX, top: 850, opacity, transform: `translate(-50%, ${(1 - p) * 20}px) scale(${1 + pulse})`, background: CREAM, color: RUST, borderRadius: 12, padding: '26px 60px', fontFamily: BODY, fontWeight: 700, fontSize: 42, whiteSpace: 'nowrap' }}>
        Get in Touch
      </div>
    );
  }

  const SCENES = [
    { start: 0, color: INK, dir: 'none' },
    { start: 8, color: CREAM, dir: 'b' },
    { start: 21, color: RUST, dir: 'r' },
    { start: 33, color: CREAM, dir: 'l' },
    { start: 47, color: CREAM, dir: 'none' },
    { start: 58, color: INK, dir: 't' },
    { start: 66, color: INK, dir: 'none' },
    { start: 72, color: RUST, dir: 'b' },
  ];

  function HomeIntro() {
    const sub = { size: 46, weight: 500, font: BODY, ls: '0', entry: Easing.easeOutCubic };
    return (
      <React.Fragment>
        <BgLayer segments={SCENES} />

        <Sprite start={0} end={1.2}><Cursor /></Sprite>
        <Line start={1.2} end={8} text="Strong Foundations." y={370} size={132} color={CREAM} />
        <Sprite start={2.6} end={8}><BoldLine /></Sprite>

        <Eyebrow start={8.5} end={21} text="THE PROBLEM" y={110} />
        <Sprite start={9} end={13.6}><Pull /></Sprite>
        <Sprite start={13.8} end={21}><Ticker /></Sprite>
        <Line start={17.4} end={21} text="Bookkeeping tells you what happened." y={660} size={68} weight={700} />
        <Line start={17.9} end={21} text="It can’t tell you what to do next." y={750} size={68} weight={700} color={RUST} />

        <Eyebrow start={21.5} end={33} text="THE IDEA" y={110} color={SOFT_CREAM} />
        <Line start={21.8} end={33} text="CFO, fractional." y={230} size={124} color={CREAM} />
        <Line start={23.4} end={33} text="C-suite expertise, sized to you." y={440} size={66} weight={700} color={CREAM} />
        <Sprite start={24.4} end={33}><Dial /></Sprite>
        <Sprite start={28.4} end={33}><Promise text="No six-figure salary" x={450} /></Sprite>
        <Sprite start={28.9} end={33}><Promise text="No junior hand-offs" x={1010} /></Sprite>

        <Eyebrow start={33.5} end={47} text="WAYS TO ENGAGE" y={110} />
        <Line start={33.8} end={47} text="Financial leadership, four ways." y={190} size={86} />
        <Sprite start={35} end={47}><ServiceCard n="01" title="Fractional CFO" sub="Ongoing senior financial leadership" x={200} y={400} /></Sprite>
        <Sprite start={37.4} end={47}><ServiceCard n="02" title="Projects" sub="Defined engagements with a clear end date" x={980} y={400} /></Sprite>
        <Sprite start={39.8} end={47}><ServiceCard n="03" title="Interim CFO" sub="Continuity when a finance chief departs" x={200} y={670} /></Sprite>
        <Sprite start={42.2} end={47}><ServiceCard n="04" title="Start-up & Middle Market" sub="From first foundation all the way to scale" x={980} y={670} /></Sprite>

        <Eyebrow start={47.3} end={58} text="WHY MAKE BOLD" y={110} />
        <Line start={47.6} end={58} text="Behind the work." y={190} size={86} />
        <Sprite start={48.6} end={58}><StatCard countTo={30} label="Years of experience" x={180} lead /></Sprite>
        <Sprite start={50.4} end={58}><StatCard value="CPA" label="Licensed" x={580} /></Sprite>
        <Sprite start={51.0} end={58}><StatCard value="PwC" label="Alumni" x={980} /></Sprite>
        <Sprite start={51.6} end={58}><StatCard value="2023" label="WBJ CFO Award" x={1380} /></Sprite>
        <Line start={53.2} end={58} text="Direct senior-level access. Every time." y={780} size={56} weight={700} color={RUST} />

        <Eyebrow start={58.5} end={66} text="WHO WE SERVE" y={110} />
        <Line start={58.8} end={66} text="Built for the businesses" y={270} size={98} color={CREAM} />
        <Line start={59.0} end={66} text="others overlook." y={385} size={98} color={CREAM} />
        <Sprite start={60.2} end={66}><Audience title="Growing companies" sub="Outpacing their leadership capacity" x={180} /></Sprite>
        <Sprite start={60.7} end={66}><Audience title="Sole proprietors" sub="Too small for a typical firm’s radar" x={720} /></Sprite>
        <Sprite start={61.2} end={66}><Audience title="Nonprofits" sub="Doing important work" x={1260} /></Sprite>

        <Sprite start={66.3} end={72}><Spark /></Sprite>
        <Line start={66.8} end={72} text="Make Bold Spark" y={450} size={116} color={CREAM} />
        <Line start={67.8} end={72} text="When the problem needs a technical solution, we build it." y={640} color={MUTED_DARK} {...sub} />
        <Sprite start={67.2} end={72}><Circuit /></Sprite>

        <PeakLockup start={72.5} end={DURATION} y={120} on="red" />
        <Line start={74.2} end={DURATION} text="Strong foundations. Bold decisions." y={720} color={CREAM} {...sub} size={54} />
        <Sprite start={75} end={DURATION}><Button /></Sprite>
      </React.Fragment>
    );
  }

  window.MBSHomeVideo = function MBSHomeVideo() {
    return <Stage width={W} height={H} duration={DURATION} background={INK} persistKey="mbs-home"><HomeIntro /></Stage>;
  };
})();
