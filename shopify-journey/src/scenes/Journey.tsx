import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Backdrop, IconBadge, Line, Typed, useLit, wordAt } from '../components/ui';
import { Pop, Reveal, clamp } from '../components/anim';
import { Arrow, Box, Rupee, Question, Doc, Bars, Check, Lock, People } from '../components/Icons';
import { AppTile, AppInline, AppKey, Coord, Anarkali, Saree, Mundu, Skirt } from '../components/ProductIcons';
import { C, alpha } from '../theme';

type IconT = React.FC<{ size?: number; color?: string }>;
const Title: React.FC<{ text: React.ReactNode; at?: number; top?: number; size?: number; sub?: string }> = ({ text, at = 0, top = 90, size = 66, sub }) => (
  <Reveal at={at} style={{ left: 0, top, width: 1920, textAlign: 'center' }}>
    <div className="head" style={{ fontSize: size, lineHeight: 1.15 }}>{text}</div>
    {sub && <div className="muted" style={{ fontSize: 28, marginTop: 8 }}>{sub}</div>}
  </Reveal>
);
const Tag: React.FC<{ t: string; c?: string }> = ({ t, c = C.green }) => <span className="badge" style={{ fontSize: 15, color: c, border: `1.5px ${t.includes('CONFIRM') || t.includes('ASSESS') ? 'dashed' : 'solid'} ${alpha(c, 0.7)}` }}>{t}</span>;
const Stamp: React.FC<{ text: string; color?: string; size?: number }> = ({ text, color = C.lime, size = 48 }) => (
  <div className="head" style={{ display: 'inline-block', padding: '14px 30px', border: `3px solid ${color}`, borderRadius: 16, color, fontSize: size, transform: 'rotate(-2deg)', background: alpha(color, 0.06) }}>{text}</div>
);
const Phone: React.FC<{ children: React.ReactNode; app: AppKey; h?: number }> = ({ children, app, h = 760 }) => (
  <div style={{ width: 420, height: h, borderRadius: 52, border: `3px solid ${alpha(C.text, 0.25)}`, background: C.card, padding: '26px 20px', boxShadow: `0 30px 80px ${alpha('#000000', 0.5)}` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 14, borderBottom: `1px solid ${C.line}` }}><AppInline app={app} size={44} /><span className="head" style={{ fontSize: 24 }}>aalayambyanamika</span></div>
    {children}
  </div>
);
const CO_PRICES = [1200, 1000, 1000, 1500, 1000, 1200, 1500, 1500, 1700]; // the 9 live co-ord prices (store, 28 Nov 2026)

// ─── 1 · Intro
export const Intro: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0] = lines;
  const apps: [AppKey, string][] = [['instagram', 'Instagram'], ['whatsapp', 'WhatsApp'], ['shopify', 'Shopify']];
  return (
    <AbsoluteFill className="stage">
      <Backdrop />
      <Reveal at={l0.from} style={{ left: 0, top: 110, width: 1920, textAlign: 'center' }}><div className="eyebrow">Aalayam by Anamika · Building the store</div></Reveal>
      <Title at={l0.from + 4} top={170} text={<>From chats to a <span style={{ color: C.lime }}>real store</span></>} size={84} />
      <div style={{ position: 'absolute', left: 0, top: 440, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 60 }}>
        {apps.map(([a, w], i) => (
          <React.Fragment key={a}>
            <Pop at={wordAt(l0, w)} style={{ position: 'relative' }}><AppTile app={a} size={200} /></Pop>
            {i < 2 && <Reveal at={wordAt(l0, apps[i + 1][1])} dir="left" style={{ position: 'relative' }}><Arrow size={90} color={C.grey} /></Reveal>}
          </React.Fragment>
        ))}
      </div>
      <Reveal at={wordAt(l0, 'why it chose')} style={{ left: 0, top: 870, width: 1920, textAlign: 'center' }}><div style={{ fontSize: 36 }}>…and why it chose <AppInline app="shopify" size={48} /> Shopify</div></Reveal>
    </AbsoluteFill>
  );
};

// ─── 2 · Instagram as the shop window
export const Instagram: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0, l1, l2] = lines;
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.violet} glow2={C.cyan} />
      <div style={{ position: 'absolute', left: 140, top: 150 }}>
        <Pop at={l0.from} style={{ position: 'relative' }}>
          <Phone app="instagram">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 18 }}>
              {CO_PRICES.map((p, i) => (
                <Pop key={i} at={wordAt(l2, 'Every post') + i * 5} style={{ position: 'relative' }}>
                  <div style={{ height: 150, borderRadius: 12, background: alpha([C.lime, C.cyan, C.violet][i % 3], 0.12), display: 'grid', placeItems: 'center', border: `1px solid ${C.line}` }}>
                    <div style={{ textAlign: 'center' }}><Coord size={70} color={[C.lime, C.cyan, C.violet][i % 3]} /><div style={{ fontSize: 17, fontWeight: 700 }}>₹{p.toLocaleString('en-IN')}</div></div>
                  </div>
                </Pop>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>{['New in', 'Sizes', 'Order'].map((h) => <span key={h} className="chip" style={{ fontSize: 16, padding: '6px 12px' }}>{h}</span>)}</div>
          </Phone>
        </Pop>
      </div>
      <div style={{ position: 'absolute', left: 680, top: 160, width: 1130 }}>
        <Reveal at={l0.from + 10} style={{ position: 'relative' }}>
          <div className="eyebrow" style={{ color: C.violet }}>Step 1</div>
          <div className="head" style={{ fontSize: 60, marginTop: 6 }}>Start where she already scrolls: <AppInline app="instagram" size={60} /></div>
        </Reveal>
        <Reveal at={l1.from - 4} style={{ position: 'relative', marginTop: 40 }}>
          <div style={{ display: 'flex', gap: 18 }}>
            {[['Cheapest', 'no website to build', Rupee], ['Fastest', 'live in a day', Bars], ['Tests demand', 'before spending more', People]].map(([t, d, I]) => (
              <div key={t as string} className="card" style={{ position: 'relative', flex: 1, padding: 24, borderColor: alpha(C.violet, 0.5) }}>
                {React.createElement(I as IconT, { size: 44, color: C.violet })}
                <div className="head" style={{ fontSize: 34, marginTop: 10 }}>{t as string}</div><div className="muted" style={{ fontSize: 24 }}>{d as string}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <div style={{ display: 'flex', gap: 22, marginTop: 40 }}>
          <Pop at={wordAt(l2, 'product page')} style={{ position: 'relative', flex: 1 }}>
            <div className="card" style={{ position: 'relative', padding: 28, borderColor: alpha(C.lime, 0.6) }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><IconBadge color={C.lime} size={80}><Coord size={56} color={C.lime} /></IconBadge><div className="head" style={{ fontSize: 34 }}>Each post = a product page</div></div>
              <div style={{ fontSize: 26, marginTop: 16 }}>Co-ord set · colour · fabric · price</div>
            </div>
          </Pop>
          <Pop at={wordAt(l2, 'direct message')} style={{ position: 'relative', flex: 1 }}>
            <div className="card" style={{ position: 'relative', padding: 28, borderColor: alpha(C.violet, 0.6) }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><AppInline app="instagram" size={80} /><div className="head" style={{ fontSize: 34 }}>Each DM = a checkout</div></div>
              <div style={{ fontSize: 26, marginTop: 16 }}>“Is this available in XL?” → order</div>
            </div>
          </Pop>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ─── 3 · WhatsApp as the shop counter
export const WhatsApp: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0, l1] = lines;
  const bub = (t: string, me: boolean, at: number) => (
    <Reveal at={at} dir={me ? 'right' : 'left'} style={{ position: 'relative', alignSelf: me ? 'flex-end' : 'flex-start', marginTop: 12 }}>
      <div style={{ maxWidth: 300, padding: '12px 16px', borderRadius: me ? '18px 18px 4px 18px' : '18px 18px 18px 4px', background: me ? alpha(C.green, 0.2) : alpha(C.text, 0.07), fontSize: 20 }}>{t}</div>
    </Reveal>
  );
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.green} glow2={C.cyan} />
      <div style={{ position: 'absolute', left: 1360, top: 150 }}>
        <Pop at={l0.from} style={{ position: 'relative' }}>
          <Phone app="whatsapp">
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              {[Coord, Saree, Mundu].map((I, i) => <div key={i} style={{ flex: 1, height: 110, borderRadius: 12, background: alpha(C.green, 0.1), display: 'grid', placeItems: 'center' }}><I size={64} color={C.green} /></div>)}
            </div>
            <div className="muted" style={{ fontSize: 16, marginTop: 6 }}>Catalogue</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {bub('Hi! Is the mustard co-ord available in 2XL?', false, wordAt(l0, 'asked about sizes'))}
              {bub('Yes, it comes in L to 3XL. Can you share your bust, waist and hip?', true, wordAt(l0, 'asked about sizes') + 25)}
              {bub('Bust 44, waist 38, hip 46', false, wordAt(l0, 'confirmed'))}
              {bub('2XL will fit you well. Shall we confirm the order?', true, wordAt(l0, 'confirmed') + 20)}
            </div>
          </Phone>
        </Pop>
        <Reveal at={wordAt(l0, 'asked about sizes')} style={{ position: 'relative', marginTop: 8 }}><div className="muted" style={{ fontSize: 18, textAlign: 'center' }}>Example conversation</div></Reveal>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 160, width: 1180 }}>
        <Reveal at={l0.from + 6} style={{ position: 'relative' }}>
          <div className="eyebrow" style={{ color: C.green }}>Step 2</div>
          <div className="head" style={{ fontSize: 60, marginTop: 6 }}><AppInline app="whatsapp" size={60} /> WhatsApp: the shop counter</div>
        </Reveal>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 40 }}>
          {[['Catalogue', 'customers browse the styles', 'catalogue'], ['Size help', 'a real person helps pick the size', 'asked about sizes'], ['Orders', 'confirmed in the chat', 'confirmed']].map(([t, d, w]) => (
            <Pop key={t} at={wordAt(l0, w)} style={{ position: 'relative' }}>
              <div className="card" style={{ position: 'relative', padding: '20px 28px', display: 'flex', alignItems: 'center', gap: 20, borderColor: alpha(C.green, 0.5) }}><Check size={40} color={C.green} /><span className="head" style={{ fontSize: 36 }}>{t}</span><span className="muted" style={{ fontSize: 26 }}>{d}</span></div>
            </Pop>
          ))}
        </div>
        <Pop at={l1.from} style={{ position: 'relative', marginTop: 40 }}>
          <div className="card" style={{ position: 'relative', padding: '28px 34px', borderColor: alpha(C.lime, 0.8), boxShadow: `0 0 50px ${alpha(C.lime, 0.15)}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span className="eyebrow" style={{ color: C.lime, fontSize: 18 }}>The idea that lasted</span><Tag t="ACTUAL · STORE SIZE GUIDE" /></div>
            <div className="head" style={{ fontSize: 38, marginTop: 12, lineHeight: 1.3 }}>“Send us your measurements, and we’ll tell you honestly which size to buy.”</div>
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};

// ─── 4 · Test campaign + pop-up
export const Test: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0, l1] = lines;
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.violet} glow2={C.lime} />
      <Title at={l0.from} text="Test small, then decide" sub="Before investing further" />
      <div style={{ position: 'absolute', left: 0, top: 300, width: 1920, display: 'flex', justifyContent: 'center', gap: 40 }}>
        <Pop at={wordAt(l0, 'test campaign')} style={{ position: 'relative' }}>
          <div className="card" style={{ position: 'relative', width: 640, height: 420, padding: 40, borderColor: alpha(C.violet, 0.6), textAlign: 'center' }}>
            <AppTile app="instagram" size={140} label={false} />
            <div className="head" style={{ fontSize: 46, marginTop: 24 }}>One test campaign</div>
            <div className="muted" style={{ fontSize: 28, marginTop: 8 }}>Run on Instagram to test demand</div>
            <div style={{ marginTop: 18 }}><Tag t="ACTUAL · OWNER NOTES" /></div>
          </div>
        </Pop>
        <Pop at={wordAt(l0, 'pop-up')} style={{ position: 'relative' }}>
          <div className="card" style={{ position: 'relative', width: 640, height: 420, padding: 40, borderColor: alpha(C.lime, 0.6), textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>{[Coord, Saree, Skirt].map((I, i) => <IconBadge key={i} color={C.lime} size={110}><I size={70} color={C.lime} /></IconBadge>)}</div>
            <div className="head" style={{ fontSize: 46, marginTop: 24 }}>Pop-up in Kakkanad</div>
            <div className="muted" style={{ fontSize: 28, marginTop: 8 }}>Olive Courtyard · promoted Dec 2025</div>
            <div style={{ marginTop: 18 }}><Tag t="ACTUAL · CANVA POSTERS" /></div>
          </div>
        </Pop>
      </div>
      <Pop at={wordAt(l1, 'good results')} style={{ left: 0, top: 780, width: 1920, textAlign: 'center' }}>
        <Stamp text="Result: “good results”" color={C.green} />
        <div className="muted" style={{ fontSize: 24, marginTop: 14 }}>The numbers weren’t recorded, which is the lesson for next time</div>
      </Pop>
    </AbsoluteFill>
  );
};

// ─── 5 · Where chat breaks
export const Breaks: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0, l1, l2] = lines;
  const probs: [string, IconT, string][] = [
    ['Every order is manual', People, 'manual'], ['Stock by size is hard to track', Box, 'Stock'], ['Payments come as screenshots', Rupee, 'screenshots'],
    ['The same questions, again and again', Question, 'same questions'], ['No policy pages to build trust', Doc, 'policy pages'], ['No way to see which post sold', Bars, 'which post'],
  ];
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.violet} glow2={C.cyan} />
      <Title at={l0.from} text={<>Interest was real. But <AppInline app="instagram" size={58} /><AppInline app="whatsapp" size={58} /> selling started to strain</>} size={54} />
      <div style={{ position: 'absolute', left: 160, top: 260, width: 1600, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
        {probs.map(([t, I, w]) => (
          <Pop key={t} at={wordAt(l1, w)} style={{ position: 'relative' }}>
            <div className="card" style={{ position: 'relative', height: 230, padding: 30, borderColor: alpha(C.violet, 0.55) }}>
              <IconBadge color={C.violet} size={84}><I size={46} color={C.violet} /></IconBadge>
              <div className="head" style={{ fontSize: 32, marginTop: 18, lineHeight: 1.2 }}>{t}</div>
            </div>
          </Pop>
        ))}
      </div>
      <Reveal at={l1.from + 10} style={{ left: 160, top: 770 }}><div style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Tag t="TYPICAL LIMITS OF CHAT SELLING · TO CONFIRM WHICH AALAYAM FELT" c={C.lime} /></div></Reveal>
      <Pop at={l2.from} style={{ left: 0, top: 850, width: 1920, textAlign: 'center' }}><Stamp text="Chat sells. Chat doesn’t scale." color={C.lime} size={56} /></Pop>
    </AbsoluteFill>
  );
};

// ─── 6 · The insight
export const Insight: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const f = useCurrentFrame();
  const [l0] = lines;
  const p = interpolate(f, [wordAt(l0, 'connect them'), wordAt(l0, 'connect them') + 30], [0, 1], clamp);
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.cyan} glow2={C.lime} />
      <Title at={l0.from} text={<>Don’t replace the channels. <span style={{ color: C.lime }}>Connect them.</span></>} size={62} />
      <div style={{ position: 'absolute', left: 260 + 260 * p, top: 420 }}><Pop at={l0.from + 4} style={{ position: 'relative' }}><AppTile app="instagram" size={170} /></Pop></div>
      <div style={{ position: 'absolute', left: 1490 - 260 * p, top: 420 }}><Pop at={l0.from + 10} style={{ position: 'relative' }}><AppTile app="whatsapp" size={170} /></Pop></div>
      <Pop at={wordAt(l0, 'a home')} style={{ left: 860, top: 360 }}>
        <div style={{ textAlign: 'center' }}><AppTile app="website" size={220} label={false} /><div className="head" style={{ fontSize: 44, marginTop: 20, color: C.cyan }}>A website</div><div className="muted" style={{ fontSize: 28 }}>that can take the order</div></div>
      </Pop>
    </AbsoluteFill>
  );
};

// ─── 7 · The options
export const Options: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0, l1] = lines;
  const opts: [AppKey, string[], string][] = [
    ['shopify', ['Hosted store', 'Full checkout', 'Large app store'], 'Shopify:'],
    ['dukaan', ['Indian, for small sellers', 'Quick to set up', 'Low cost'], 'Dukaan:'],
    ['woo', ['Free plugin, very flexible', 'Needs hosting and updates', 'Technical upkeep'], 'WooCommerce:'],
  ];
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.lime} glow2={C.violet} />
      <Title at={l0.from} text="Three platforms made the shortlist" sub="Compared by the owner (Notion notes)" />
      <div style={{ position: 'absolute', left: 0, top: 300, width: 1920, display: 'flex', justifyContent: 'center', gap: 34 }}>
        {opts.map(([a, items, w]) => (
          <Pop key={a} at={wordAt(l1, w)} style={{ position: 'relative' }}>
            <div className="card" style={{ position: 'relative', width: 520, height: 600, padding: 40, textAlign: 'center' }}>
              <AppTile app={a} size={160} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 34, textAlign: 'left' }}>
                {items.map((x) => <div key={x} style={{ display: 'flex', gap: 14, fontSize: 30 }}><Check size={34} color={C.grey} />{x}</div>)}
              </div>
            </div>
          </Pop>
        ))}
      </div>
      <Reveal at={l1.from + 40} style={{ left: 0, top: 940, width: 1920, textAlign: 'center' }}><div className="muted" style={{ fontSize: 22 }}>Typical platform features · check current plans and fees before deciding</div></Reveal>
    </AbsoluteFill>
  );
};

// ─── 8 · The scorecard
const CRIT: [string, number, number[]][] = [
  ['Checkout and payments', 20, [5, 4, 3]], ['Ease of setup and upkeep', 15, [4, 5, 2]], ['Apps and integrations', 15, [5, 3, 4]],
  ['Analytics and data', 15, [4, 3, 3]], ['Cost', 15, [3, 5, 4]], ['Room to grow', 10, [5, 3, 4]], ['Brand and design control', 10, [4, 3, 5]],
];
export const Score: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const f = useCurrentFrame();
  const [l0, l1] = lines;
  const tot = [0, 1, 2].map((k) => CRIT.reduce((a, r) => a + r[1] / 100 * r[2][k], 0));
  const apps: AppKey[] = ['shopify', 'dukaan', 'woo'];
  const win = (r: number[]) => r.indexOf(Math.max(...r));
  const hl = useLit(l1.from);
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.lime} glow2={C.cyan} />
      <Title at={l0.from} text="Seven factors, weighted for a small team" size={58} top={70} />
      <div className="card" style={{ left: 160, top: 190, width: 1600, padding: '24px 34px', opacity: useLit(l0.from + 10) }}>
        <div style={{ display: 'flex', alignItems: 'center', paddingBottom: 14, borderBottom: `1px solid ${C.line}` }}>
          <div style={{ width: 520, fontSize: 22 }} className="muted">Factor (weight)</div>
          {apps.map((a) => <div key={a} style={{ flex: 1, textAlign: 'center' }}><AppTile app={a} size={64} labelSize={22} /></div>)}
        </div>
        {CRIT.map(([c, w, s], i) => (
          <Reveal key={c} at={l0.from + 30 + i * 22} dir="left" style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${C.line}` }}>
              <div style={{ width: 520, fontSize: 28 }}>{c} <span className="muted">({w}%)</span></div>
              {s.map((v, k) => {
                const best = k === win(s) && hl > 0;
                return <div key={k} style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: 6 }}>{[1, 2, 3, 4, 5].map((d) => <span key={d} style={{ width: 22, height: 22, borderRadius: 11, background: d <= v ? (best ? C.lime : alpha(C.text, 0.55)) : alpha(C.text, 0.08) }} />)}</div>;
              })}
            </div>
          </Reveal>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', paddingTop: 16 }}>
          <div className="head" style={{ width: 520, fontSize: 32 }}>Weighted score</div>
          {tot.map((t, k) => <div key={k} className="head" style={{ flex: 1, textAlign: 'center', fontSize: 52, color: k === 0 ? C.lime : C.text, opacity: interpolate(f, [wordAt(l1, 'came out on top'), wordAt(l1, 'came out on top') + 12], [0, 1], clamp) }}>{t.toFixed(2)}</div>)}
        </div>
      </div>
      <Reveal at={l0.from + 40} style={{ left: 160, top: 1000 }}><div style={{ display: 'flex', gap: 12, alignItems: 'center' }}><Tag t="OUR ASSESSMENT · SCORES 1–5" c={C.lime} /><span className="muted" style={{ fontSize: 20 }}>Highlighted dots = the best platform on that factor</span></div></Reveal>
    </AbsoluteFill>
  );
};

// ─── 9 · Why Shopify
export const Why: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0, l1] = lines;
  const r: [string, string, string, IconT | null, AppKey[]][] = [
    ['Checkout', 'A real cart replaced payment screenshots', 'real checkout', Rupee, []],
    ['Apps', 'Connect reviews, WhatsApp and Instagram', 'Apps connected', null, ['whatsapp', 'instagram']],
    ['Room to grow', 'More products, no rebuild', 'without being rebuilt', Bars, []],
  ];
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.lime} glow2={C.green} />
      <Reveal at={l0.from} style={{ left: 0, top: 90, width: 1920, textAlign: 'center' }}>
        <div className="head" style={{ fontSize: 62 }}>Why <AppInline app="shopify" size={66} /> Shopify</div>
        <div style={{ marginTop: 10 }}><Tag t="ACTUAL · OWNER’S RECORDED REASONS" /></div>
      </Reveal>
      <div style={{ position: 'absolute', left: 0, top: 300, width: 1920, display: 'flex', justifyContent: 'center', gap: 30 }}>
        {r.map(([t, d, w, I, apps], i) => (
          <Pop key={t} at={i === 0 ? wordAt(l0, 'checkout') : i === 1 ? wordAt(l0, 'apps') : wordAt(l0, 'room to grow')} style={{ position: 'relative' }}>
            <div className="card" style={{ position: 'relative', width: 520, height: 420, padding: 40, textAlign: 'center', borderColor: alpha(C.lime, 0.7) }}>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>{I ? <IconBadge color={C.lime} size={110}>{React.createElement(I, { size: 60, color: C.lime })}</IconBadge> : apps.map((a) => <AppTile key={a} app={a} size={100} label={false} />)}</div>
              <div className="head" style={{ fontSize: 50, marginTop: 26, color: C.lime }}>{t}</div>
              <Reveal at={wordAt(l1, w)} style={{ position: 'relative' }}><div style={{ fontSize: 30, marginTop: 14, lineHeight: 1.3 }}>{d}</div></Reveal>
            </div>
          </Pop>
        ))}
      </div>
      <Pop at={wordAt(l1, 'As a bonus')} style={{ left: 460, top: 780, width: 1000 }}>
        <div className="card" style={{ position: 'relative', padding: '24px 34px', display: 'flex', alignItems: 'center', gap: 20, borderColor: alpha(C.cyan, 0.7) }}>
          <IconBadge color={C.cyan} size={80}><Bars size={44} color={C.cyan} /></IconBadge>
          <div><div className="head" style={{ fontSize: 34 }}>Bonus: the data in one place</div><div className="muted" style={{ fontSize: 24 }}>Sessions, sales by product, traffic sources</div></div>
        </div>
      </Pop>
    </AbsoluteFill>
  );
};

// ─── 10 · Building the store
const PRODUCTS: [string, React.FC<{ size?: number; color?: string }>, string, string][] = [
  ['9 co-ord sets', Coord, '₹1,000–1,700', 'nine co-ord'], ['Anarkali set', Anarkali, '₹2,000', 'Anarkali'], ['Onam saree', Saree, '₹900', 'Onam saree'], ['Set mundu', Mundu, '₹850', 'set mundu'], ['Ajrakh skirt', Skirt, '₹1,500', 'Ajrakh'],
];
export const Build: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const f = useCurrentFrame();
  const [l0, l1, l2] = lines;
  const out = interpolate(f, [l2.from - 8, l2.from + 4], [1, 0], clamp);
  const sku = [['AAL', 'brand'], ['CRDST', 'type: co-ord set'], ['MUS', 'colour: mustard'], ['XL', 'size']];
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.lime} glow2={C.violet} />
      <div style={{ position: 'absolute', inset: 0, opacity: out }}>
        <Reveal at={l0.from} style={{ left: 0, top: 80, width: 1920, textAlign: 'center' }}>
          <div className="head" style={{ fontSize: 58 }}><AppInline app="instagram" size={56} /> posts became <AppInline app="shopify" size={56} /> product pages</div>
        </Reveal>
        <Pop at={wordAt(l1, 'Thirteen')} style={{ left: 0, top: 220, width: 1920, textAlign: 'center' }}>
          <div className="head" style={{ fontSize: 46 }}><span style={{ color: C.lime, fontSize: 90 }}>13</span> products live <Tag t="ACTUAL · STORE, 28 NOV 2026" /></div>
        </Pop>
        <div style={{ position: 'absolute', left: 0, top: 400, width: 1920, display: 'flex', justifyContent: 'center', gap: 24 }}>
          {PRODUCTS.map(([t, I, p, w], i) => (
            <Pop key={t} at={wordAt(l1, w)} style={{ position: 'relative' }}>
              <div className="card" style={{ position: 'relative', width: 310, height: 440, padding: 30, textAlign: 'center', borderColor: alpha(i === 0 ? C.lime : C.cyan, 0.6) }}>
                <div style={{ display: 'grid', placeItems: 'center', height: 180, borderRadius: 20, background: alpha(i === 0 ? C.lime : C.cyan, 0.08) }}><I size={150} color={i === 0 ? C.lime : C.cyan} /></div>
                <div className="head" style={{ fontSize: 34, marginTop: 24 }}>{t}</div>
                <div className="head" style={{ fontSize: 34, color: i === 0 ? C.lime : C.cyan, marginTop: 8 }}>{p}</div>
                <div style={{ marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 10, background: alpha(C.lime, 0.85), color: C.bg, fontSize: 18, fontWeight: 700 }}><Bag2 />Add to cart</div>
              </div>
            </Pop>
          ))}
        </div>
      </div>
      <Reveal at={l2.from - 4} dir="none" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <Title at={l2.from} text="A code for every product, size by size" size={58} />
        <div style={{ position: 'absolute', left: 0, top: 300, width: 1920, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20 }}>
          <IconBadge color={C.lime} size={160}><Coord size={110} color={C.lime} /></IconBadge>
          <Arrow size={70} color={C.grey} />
          <div className="head" style={{ fontSize: 96, fontFamily: 'monospace', color: C.lime }}><Typed text="AAL-CRDST-MUS-XL" a={l2.from + 10} b={l2.from + 70} /></div>
        </div>
        <div style={{ position: 'absolute', left: 0, top: 560, width: 1920, display: 'flex', justifyContent: 'center', gap: 22 }}>
          {sku.map(([c, d], i) => (
            <Pop key={c} at={l2.from + 80 + i * 14} style={{ position: 'relative' }}>
              <div className="card" style={{ position: 'relative', width: 340, padding: 26, textAlign: 'center', borderColor: alpha(C.lime, 0.5) }}><div className="head" style={{ fontSize: 46, fontFamily: 'monospace', color: C.lime }}>{c}</div><div style={{ fontSize: 26, marginTop: 8 }}>{d}</div></div>
            </Pop>
          ))}
        </div>
        <Reveal at={l2.from + 140} style={{ left: 0, top: 830, width: 1920, textAlign: 'center' }}><div style={{ fontSize: 32 }}>“Simple systems early save a lot of clean-up later.” <span className="muted" style={{ fontSize: 24 }}>(owner’s note)</span></div></Reveal>
      </Reveal>
    </AbsoluteFill>
  );
};
const Bag2: React.FC = () => <svg width={20} height={20} viewBox="0 0 100 100" fill="none" stroke={C.bg} strokeWidth={10}><path d="M20 34 H80 L74 88 H26 Z M36 34 V26 Q36 12 50 12 Q64 12 64 26 V34" /></svg>;

// ─── 11 · WhatsApp inside the store + trust pages
export const Trust: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0, l1] = lines;
  const t: [string, string, IconT, string][] = [['Delivery', '5–7 days, pan-India', Box, 'five to seven'], ['Returns', '30 days, unworn with tags', Check, 'thirty-day'], ['Track order', 'a page to check status', Lock, 'order tracking']];
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.green} glow2={C.cyan} />
      <Reveal at={l0.from} style={{ left: 0, top: 80, width: 1920, textAlign: 'center' }}>
        <div className="head" style={{ fontSize: 56 }}><AppInline app="whatsapp" size={58} /> moved inside <AppInline app="shopify" size={58} /> the store</div>
      </Reveal>
      <Pop at={wordAt(l0, 'size check')} style={{ left: 310, top: 200, width: 1300 }}>
        <div className="card" style={{ position: 'relative', height: 330, overflow: 'hidden', borderColor: alpha(C.cyan, 0.4) }}>
          <div style={{ height: 44, background: alpha(C.text, 0.05), display: 'flex', alignItems: 'center', gap: 10, padding: '0 18px' }}><AppInline app="shopify" size={30} /><span className="muted" style={{ fontSize: 18 }}>aalayambyanamika.com/pages/size-guide</span></div>
          <div style={{ padding: '22px 30px', display: 'flex', gap: 30 }}>
            <div style={{ flex: 1 }}><div className="head" style={{ fontSize: 34 }}>Size guide</div><div style={{ fontSize: 22, marginTop: 10, lineHeight: 1.4 }}>Our co-ords come in L, XL, XXL and XXXL. Send us your bust, waist and hip on WhatsApp, and we’ll tell you honestly which size to buy.</div></div>
            <Pop at={wordAt(l0, 'chat button')} style={{ position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderRadius: 40, background: alpha(C.green, 0.2), border: `2px solid ${C.green}`, marginTop: 120 }}><AppInline app="whatsapp" size={40} /><span style={{ fontSize: 22, fontWeight: 600 }}>Chat with us · replies within a few hours</span></div>
            </Pop>
          </div>
        </div>
      </Pop>
      <Reveal at={l1.from - 4} style={{ left: 0, top: 580, width: 1920, textAlign: 'center' }}><div className="head" style={{ fontSize: 40 }}>Trust pages: what a chat never could do</div></Reveal>
      <div style={{ position: 'absolute', left: 0, top: 670, width: 1920, display: 'flex', justifyContent: 'center', gap: 26 }}>
        {t.map(([h, d, I, w]) => (
          <Pop key={h} at={wordAt(l1, w)} style={{ position: 'relative' }}>
            <div className="card" style={{ position: 'relative', width: 480, padding: 30, display: 'flex', alignItems: 'center', gap: 20, borderColor: alpha(C.green, 0.6) }}>
              <IconBadge color={C.green} size={90}><I size={50} color={C.green} /></IconBadge>
              <div><div className="head" style={{ fontSize: 38 }}>{h}</div><div className="muted" style={{ fontSize: 24 }}>{d}</div></div>
            </div>
          </Pop>
        ))}
      </div>
      <Reveal at={l1.from + 20} style={{ left: 0, top: 900, width: 1920, textAlign: 'center' }}><Tag t="ACTUAL · STORE POLICIES" /></Reveal>
    </AbsoluteFill>
  );
};

// ─── 12 · Three channels, one system
export const Loop: React.FC<{ lines: Line[] }> = ({ lines }) => {
  const [l0] = lines;
  const n: [AppKey, string, string, number, number][] = [['instagram', 'finds her', 'Instagram finds', 300, 330], ['whatsapp', 'helps her choose', 'WhatsApp helps', 860, 330], ['shopify', 'takes the order and keeps the data', 'Shopify takes', 1420, 330]];
  return (
    <AbsoluteFill className="stage">
      <Backdrop glow={C.lime} glow2={C.violet} />
      <Title at={l0.from} text="Three channels, one system" />
      {n.map(([a, d, w, x, y], i) => (
        <React.Fragment key={a}>
          <Pop at={wordAt(l0, w)} style={{ left: x, top: y, width: 300, textAlign: 'center' }}>
            <AppTile app={a} size={190} />
            <div className="head" style={{ fontSize: 34, marginTop: 12, color: [C.violet, C.green, C.lime][i], lineHeight: 1.2 }}>{d}</div>
          </Pop>
          {i < 2 && <Reveal at={wordAt(l0, n[i + 1][2])} dir="left" style={{ left: x + 330, top: y + 70 }}><Arrow size={80} color={C.grey} /></Reveal>}
        </React.Fragment>
      ))}
      <Reveal at={l0.from + l0.durationInFrames - 20} style={{ left: 0, top: 790, width: 1920, textAlign: 'center' }}>
        <div className="head" style={{ fontSize: 96, letterSpacing: '-0.02em' }}>Aalayam</div>
        <div style={{ fontSize: 22, letterSpacing: '0.5em', color: C.cyan, marginTop: 10, fontWeight: 500 }}>BY ANAMIKA · BUILDING THE STORE</div>
      </Reveal>
    </AbsoluteFill>
  );
};
