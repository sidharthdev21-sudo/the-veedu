// One still showing every design-system component (for review at Gate 1).
import React from "react";
import { AbsoluteFill } from "remotion";
import { color, type, radius } from "./tokens";
import { text, SourceTag, EstimateChip, OTTag, ImpactDots, VerdictBadge, RoofMark, Veedu, StatCard, PersonaCard, RouteMap, SoWhatBand, inr } from "./components";
import { malayalam } from "../theme";

const Label: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={text(type.eyebrow, { color: color.mistText, marginBottom: 12 })}>{children}</div>
);

export const ComponentSheet: React.FC = () => (
  <AbsoluteFill style={{ background: color.cream, padding: 96 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <div style={text(type.eyebrow, { color: color.teal })}>Stop 5 of 7 · The competitors · Positioning map</div>
        <div style={text(type.h1, { color: color.ink, marginTop: 8 })}>Nobody owns the Kerala corner</div>
        <div style={text(type.body, { color: color.mistText, marginTop: 4 })}>Why this framework: it shows where customers' needs go unserved.</div>
      </div>
      <RouteMap variant="mini" current={5} />
    </div>
    <div style={{ display: "flex", gap: 40, marginTop: 48 }}>
      <div>
        <Label>Marks</Label>
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", width: 560 }}>
          <OTTag kind="O" /><OTTag kind="T" /><ImpactDots level={3} /><ImpactDots level={2} /><EstimateChip /><SourceTag>Kerala Tourism, 2025</SourceTag>
        </div>
        <div style={{ marginTop: 24 }}><VerdictBadge>Verdict: hard industry</VerdictBadge></div>
        <div style={{ display: "flex", gap: 16, alignItems: "center", marginTop: 24 }}>
          <RoofMark size={72} />
          <div><div style={text(type.h2, {})}><Veedu size={56} /></div><div style={{ fontFamily: malayalam, fontWeight: 700, fontSize: 40, color: color.terracotta }}>വീട്</div></div>
        </div>
      </div>
      <div>
        <Label>StatCard</Label>
        <div style={{ display: "flex", gap: 24 }}>
          <StatCard width={414} value={25.9} format={(n) => `${n.toFixed(1)}M`} label="visits in 2025" source="Kerala Tourism, 2025" at={-100} />
          <StatCard width={414} value={50702} format={(n) => `₹${inr(Math.round(n))} Cr`} label="tourism receipts" source="Kerala Tourism via Gulf News" at={-100} />
        </div>
      </div>
      <div>
        <Label>PersonaCard</Label>
        <PersonaCard width={300} initials="A" name="Anna, from the UK" jtbd="Wants a real Kerala home, safely booked." pain="Can't tell which listings are genuine." at={-100} />
      </div>
    </div>
    <div style={{ marginTop: 40 }}>
      <Label>RouteMap · full (scene 3), current stop 3</Label>
      <div style={{ background: color.surface, borderRadius: radius.card, padding: "40px 0" }}><RouteMap variant="full" current={3} height={360} /></div>
      <div style={{ display: "flex", gap: 24, alignItems: "center", marginTop: 24 }}><StatCard width={414} value={115} format={(n) => `₹${inr(Math.round(n))} Cr`} label="SAM, Ernakulam" source="secondary research" at={-100} estimate /><div style={text(type.body, { color: color.mistText, width: 700 })}>Estimates: dashed gold outline + est. chip. Facts: solid mist outline.</div></div>
    </div>
    <SoWhatBand at={-100} top={1680}>own the empty corner: Kerala-only, verified and bookable.</SoWhatBand>
  </AbsoluteFill>
);
