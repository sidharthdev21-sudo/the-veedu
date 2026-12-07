// Phone screens for Part 2, redrawn as vector UI (no screenshots). Each screen is shown as a
// large "hero crop": the top of a phone, 480px wide, so every label stays ≥ 28px.
// Sample data (host names, prices) is labelled as such on screen.
import React from "react";
import { color, type, radius, border } from "../design/tokens";
import { text, RoofMark } from "../design/components";
import { malayalam } from "../theme";
import { useEnter, Mark } from "../route/ui";

export const PW = 480; // phone width
const PAD = 24;

/** Phone top: bezel, status bar, then children. The bottom fades into the cream background. */
export const Phone: React.FC<{ x: number; y?: number; h: number; children: React.ReactNode; at: number }> = ({ x, y = 0, h, children, at }) => {
  const e = useEnter();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: PW, height: h, ...e(at) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "56px 56px 0 0", border: `14px solid ${color.ink}`, borderBottom: "none", background: color.cream, overflow: "hidden", boxSizing: "border-box" }}>
        <div style={{ height: 52, display: "flex", alignItems: "center", justifyContent: "space-between", padding: `0 ${PAD + 8}px`, ...text(type.table, { color: color.ink, fontWeight: 700 }) }}>
          <span>9:41</span>
          <span style={{ width: 120, height: 30, borderRadius: 15, background: color.ink }} />
          <span style={{ letterSpacing: 2 }}>▮▮▮</span>
        </div>
        <div style={{ padding: `0 ${PAD - 8}px` }}>{children}</div>
      </div>
      {/* fade the cropped bottom into the page */}
      <div style={{ position: "absolute", left: -8, right: -8, bottom: 0, height: 90, background: `linear-gradient(to bottom, transparent, ${color.cream})` }} />
    </div>
  );
};

// ---------- small UI parts ----------
const Pill: React.FC<{ children: React.ReactNode; on?: boolean; tone?: "teal" | "gold" | "green" }> = ({ children, on, tone = "teal" }) => {
  const bg = on ? color.teal : tone === "gold" ? color.surface : color.surface;
  const fg = on ? color.cream : tone === "gold" ? color.goldDeep : color.ink;
  return <span style={text(type.table, { color: fg, background: bg, border: `${border}px solid ${on ? color.teal : color.mist}`, borderRadius: radius.pill, padding: "2px 16px", whiteSpace: "nowrap", fontWeight: 600 })}>{children}</span>;
};
export const VerifiedChip: React.FC = () => (
  <span style={text(type.table, { color: color.greenDeep, background: color.green10, borderRadius: radius.chip, padding: "2px 12px", fontWeight: 800, whiteSpace: "nowrap" })}>✓ Verified</span>
);
const GradeChip: React.FC = () => (
  <span style={text(type.table, { color: color.goldDeep, background: color.surface, border: `${border}px solid ${color.goldDeep}`, borderRadius: radius.chip, padding: "0 12px", fontWeight: 700, whiteSpace: "nowrap" })}>Gold grade</span>
);
const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: color.surface, border: `${border}px solid ${color.mist}`, borderRadius: 20, padding: 18, marginTop: 14, ...style }}>{children}</div>
);
const House: React.FC<{ h?: number }> = ({ h = 150 }) => (
  <svg width="100%" height={h} viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" style={{ display: "block", borderRadius: 16, background: color.teal10 }}>
    <rect x={0} y={110} width={400} height={40} fill={color.teal} opacity={0.25} />
    <path d="M140 70 L200 30 L260 70 Z" fill={color.terracotta} />
    <rect x={152} y={70} width={96} height={46} fill={color.surface} />
    <rect x={190} y={86} width={20} height={30} fill={color.teal} />
    <path d="M60 116 C60 80 66 60 72 44 M72 44 q-24 -6 -40 10 M72 44 q20 -10 40 4" stroke={color.green} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M300 128 h50 l-8 8 h-34 z" fill={color.ink} opacity={0.7} />
  </svg>
);

// ---------- screens ----------
export const ExploreScreen: React.FC<{ areasAt: number; badgeAt: number }> = ({ areasAt, badgeAt }) => {
  const e = useEnter();
  return (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6 }}>
        <RoofMark size={36} />
        <span style={text({ ...type.h3, family: "serif" }, { color: color.terracotta })}>The Veedu</span>
      </div>
      <div style={text(type.h2, { color: color.ink, marginTop: 10, fontSize: 48 })}>Find your home in Kochi</div>
      <div style={{ display: "flex", gap: 10, marginTop: 16, overflow: "hidden", ...e(areasAt) }}>
        <Pill on>Fort Kochi</Pill><Pill>Cherai</Pill><Pill>Kadamakudy</Pill>
      </div>
      <Card style={{ padding: 0, overflow: "hidden" }}>
        <div style={{ position: "relative" }}>
          <House h={160} />
          <div style={{ position: "absolute", left: 14, top: 14, display: "flex", gap: 8, ...e(badgeAt) }}><VerifiedChip /><GradeChip /></div>
        </div>
        <div style={{ padding: "12px 18px" }}>
          <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>Mariamma's heritage home</div>
          <div style={text(type.table, { color: color.mistText })}>Fort Kochi · hosted by Mariamma</div>
        </div>
      </Card>
    </>
  );
};

export const ListingScreen: React.FC<{ hostAt: number; doAt: number; proofAt: number }> = ({ hostAt, doAt, proofAt }) => {
  const e = useEnter();
  return (
    <>
      <House h={130} />
      <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 14, ...e(hostAt) }}>
        <div style={{ width: 64, height: 64, borderRadius: 32, background: color.teal, display: "grid", placeItems: "center", ...text(type.table, { color: color.cream, fontWeight: 800 }) }}>MJ</div>
        <div>
          <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>Meet Mariamma & Joseph</div>
          <div style={text(type.table, { color: color.mistText })}>“Stay with us, eat what we eat.”</div>
        </div>
      </div>
      <Card style={{ ...e(doAt) }}>
        <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>What you'll do here</div>
        <div style={text(type.table, { color: color.ink })}>Sunrise canoe · Kerala lunch</div>
      </Card>
      <Card style={{ background: color.teal10, borderColor: color.teal, ...e(proofAt) }}>
        <div style={text(type.table, { color: color.teal, fontWeight: 800 })}>✓ Checked in person</div>
        <div style={text(type.table, { color: color.ink })}>Visited 12 Nov · rooms, safety, kitchen</div>
      </Card>
    </>
  );
};

export const EnquiryScreen: React.FC<{ at: number }> = ({ at }) => {
  const e = useEnter();
  return (
    <>
      <div style={text(type.h3, { color: color.ink, textAlign: "center", marginTop: 6 })}>Send an enquiry</div>
      <Card><div style={text(type.table, { color: color.ink })}>18–21 Dec · 2 adults</div><div style={text(type.table, { color: color.ink })}>+ Sunrise canoe</div></Card>
      <Card style={{ background: color.teal10, borderColor: color.teal }}>
        <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>No payment now.</div>
        <div style={text(type.table, { color: color.ink })}>Host replies on WhatsApp.</div>
      </Card>
      <div style={{ marginTop: 18, background: color.greenDeep, borderRadius: 16, padding: "14px 0", textAlign: "center", ...text(type.table, { color: color.cream, fontWeight: 800 }), ...e(at) }}>Send on WhatsApp</div>
    </>
  );
};

export const PayScreen: React.FC<{ stepsAt: number }> = ({ stepsAt }) => {
  const e = useEnter();
  const steps = ["You pay: UPI or card", "The Veedu holds it", "Released after check-in"];
  return (
    <>
      <div style={text(type.h3, { color: color.ink, textAlign: "center", marginTop: 6 })}>Confirm & pay</div>
      <Card style={{ background: color.green10, borderColor: color.greenDeep }}><div style={text(type.table, { color: color.greenDeep, fontWeight: 800 })}>✓ Host confirmed your stay</div></Card>
      <div style={text(type.table, { color: color.ink, fontWeight: 800, marginTop: 16 })}>How your money is protected</div>
      {steps.map((s, i) => (
        <div key={s} style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 10, ...e(stepsAt + i * 8) }}>
          <span style={{ width: 40, height: 40, borderRadius: 20, flexShrink: 0, background: i === 1 ? color.terracotta : color.teal, display: "grid", placeItems: "center", ...text(type.table, { color: color.cream, fontWeight: 800 }) }}>{i + 1}</span>
          <span style={text(type.table, { color: color.ink, fontWeight: i === 1 ? 800 : 500 })}>{s}</span>
        </div>
      ))}
    </>
  );
};

export const HostScreen: React.FC<{ at: number }> = ({ at }) => {
  const e = useEnter();
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
        <div style={text({ ...type.h3, family: "serif" }, { color: color.ink })}>Namaskaram, Mariamma</div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 10, ...e(at) }}>
        <Pill on>EN</Pill><span style={{ fontFamily: malayalam, fontSize: 30, color: color.ink, border: `${border}px solid ${color.mist}`, borderRadius: 999, padding: "0 16px" }}>മല</span>
      </div>
      <Card>
        <div style={text(type.table, { color: color.mistText })}>New enquiry</div>
        <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>Ananya R. · 18–21 Dec</div>
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          <span style={{ flex: 1, textAlign: "center", border: `${border}px solid ${color.mist}`, borderRadius: 12, padding: "6px 0", ...text(type.table, { color: color.ink, fontWeight: 700 }) }}>Decline</span>
          <span style={{ flex: 1, textAlign: "center", background: color.teal, borderRadius: 12, padding: "6px 0", ...text(type.table, { color: color.cream, fontWeight: 800 }) }}>Accept</span>
        </div>
      </Card>
    </>
  );
};

export const PayoutScreen: React.FC<{ at: number }> = ({ at }) => {
  const e = useEnter();
  return (
    <>
      <div style={text({ ...type.h3, family: "serif" }, { color: color.ink, marginTop: 6 })}>Payouts</div>
      <Card style={{ borderColor: color.goldDeep, ...e(at) }}>
        <div style={text(type.table, { color: color.ink, fontWeight: 800 })}>Welcome: 0% commission</div>
        <div style={text(type.table, { color: color.ink })}>First 5 bookings</div>
        <div style={{ height: 14, borderRadius: 7, background: color.teal10, marginTop: 10 }}><div style={{ width: "60%", height: 14, borderRadius: 7, background: color.gold }} /></div>
        <div style={text(type.table, { color: color.mistText, marginTop: 4 })}>3 of 5 used</div>
      </Card>
      <Card style={{ background: color.teal, borderColor: color.teal }}>
        <div style={text(type.table, { color: color.cream })}>Next payout, after check-in</div>
        <div style={text({ ...type.display, size: 56 }, { color: color.cream })}>₹12,600</div>
      </Card>
    </>
  );
};

const CHECKS = ["State certificate matches", "Owner lives on site", "Rooms match photos", "Fire & first-aid kit"];
export const VerifyScreen: React.FC<{ ats: number[]; grantAt: number }> = ({ ats, grantAt }) => {
  const e = useEnter();
  return (
    <>
      <div style={text(type.h3, { color: color.ink, textAlign: "center", marginTop: 6 })}>Verification visit</div>
      <div style={text(type.table, { color: color.mistText, textAlign: "center" })}>Thomas's lakeside home</div>
      <Card style={{ padding: "6px 18px" }}>
        {CHECKS.map((c, i) => (
          <div key={c} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0", borderTop: i ? `1px solid ${color.mist}` : "none" }}>
            <span style={{ position: "relative", width: 32, height: 32, flexShrink: 0 }}>
              <span style={{ position: "absolute", inset: 0, border: `${border}px solid ${color.mist}`, borderRadius: 8 }} />
              <span style={{ position: "absolute", inset: -4, ...e(ats[i]) }}><Mark m="Y" size={40} /></span>
            </span>
            <span style={text(type.table, { color: color.ink })}>{c}</span>
          </div>
        ))}
      </Card>
      <div style={{ marginTop: 16, borderRadius: 16, padding: "12px 0", textAlign: "center", background: color.mist, position: "relative", overflow: "hidden", ...text(type.table, { color: color.cream, fontWeight: 800 }) }}>
        <div style={{ position: "absolute", inset: 0, background: color.teal, ...e(grantAt) }} />
        <span style={{ position: "relative" }}>Grant Verified badge</span>
      </div>
    </>
  );
};
