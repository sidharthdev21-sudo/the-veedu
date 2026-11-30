import React from 'react';
import { C, alpha } from '../theme';

// Original, simplified glyphs drawn for this video (not official logos). 100 × 100 viewBox.
type P = { size?: number; color?: string };
const S: React.FC<P & { children: React.ReactNode; fill?: boolean }> = ({ size = 48, color = C.text, children }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

// ── App / platform glyphs
export const Camera: React.FC<P> = (p) => <S {...p}><rect x={16} y={16} width={68} height={68} rx={20} /><circle cx={50} cy={50} r={15} /><circle cx={70} cy={30} r={3} fill={p.color} /></S>;
export const ChatPhone: React.FC<P> = (p) => <S {...p}><path d="M50 12 A38 38 0 1 1 20 74 L12 90 L28 82 A38 38 0 0 0 50 12 Z" /><path d="M38 34 Q36 46 46 56 Q56 66 66 64 L68 58 L60 54 L56 58 Q48 54 44 46 L48 42 L44 34 Z" strokeWidth={4} /></S>;
export const Bag: React.FC<P> = (p) => <S {...p}><path d="M20 34 H80 L74 88 H26 Z" /><path d="M36 34 V26 Q36 12 50 12 Q64 12 64 26 V34" /><path d="M40 56 Q50 66 60 56" /></S>;
export const Shopfront: React.FC<P> = (p) => <S {...p}><path d="M14 40 L22 16 H78 L86 40 Q86 50 76 50 Q68 50 66 42 Q62 50 50 50 Q38 50 34 42 Q32 50 24 50 Q14 50 14 40 Z" /><path d="M22 50 V86 H78 V50 M42 86 V66 H58 V86" /></S>;
export const Plugin: React.FC<P> = (p) => <S {...p}><path d="M24 30 H40 V22 Q40 14 48 14 Q56 14 56 22 V30 H72 V46 H80 Q88 46 88 54 Q88 62 80 62 H72 V80 H24 Z" /></S>;
export const Website: React.FC<P> = (p) => <S {...p}><rect x={10} y={18} width={80} height={64} rx={10} /><path d="M10 34 H90" /><circle cx={20} cy={26} r={2} fill={p.color} /><circle cx={28} cy={26} r={2} fill={p.color} /><path d="M24 48 H50 M24 60 H44 M60 48 H76 V70 H60 Z" /></S>;

// ── Clothing glyphs
export const Coord: React.FC<P> = (p) => <S {...p}><path d="M32 10 L44 10 Q50 18 56 10 L68 10 L80 22 L72 30 L68 26 V48 H32 V26 L28 30 L20 22 Z" /><path d="M34 54 H66 L68 92 H54 L50 66 L46 92 H32 Z" /></S>;
export const Anarkali: React.FC<P> = (p) => <S {...p}><path d="M36 10 Q50 20 64 10 L76 22 L68 30 L64 26 V40 L84 90 H16 L36 40 V26 L32 30 L24 22 Z" /><path d="M30 70 Q50 76 70 70" strokeWidth={4} /></S>;
export const Saree: React.FC<P> = (p) => <S {...p}><path d="M40 10 Q52 12 58 22 L70 90 H30 L36 40 Q30 28 40 10 Z" /><path d="M58 22 Q70 30 78 22 M58 22 L64 50" /><path d="M32 80 H68" strokeWidth={4} /></S>;
export const Mundu: React.FC<P> = (p) => <S {...p}><rect x={22} y={14} width={56} height={30} rx={4} /><path d="M22 36 H78" strokeWidth={4} /><path d="M24 52 H76 L80 90 H20 Z" /><path d="M21 82 H79" strokeWidth={4} /></S>;
export const Skirt: React.FC<P> = (p) => <S {...p}><path d="M34 14 H66 V24 L88 86 Q50 96 12 86 L34 24 Z" /><path d="M34 24 H66" /><path d="M18 76 Q50 86 82 76" strokeWidth={4} /></S>;

// ── Coloured app tile with label
export const APPS = {
  instagram: { name: 'Instagram', I: Camera, c: C.violet },
  whatsapp: { name: 'WhatsApp', I: ChatPhone, c: C.green },
  shopify: { name: 'Shopify', I: Bag, c: C.lime },
  dukaan: { name: 'Dukaan', I: Shopfront, c: C.cyan },
  woo: { name: 'WooCommerce', I: Plugin, c: C.violet },
  website: { name: 'Website', I: Website, c: C.cyan },
};
export type AppKey = keyof typeof APPS;
export const AppTile: React.FC<{ app: AppKey; size?: number; label?: boolean; labelSize?: number }> = ({ app, size = 120, label = true, labelSize }) => {
  const a = APPS[app];
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: size * 0.12 }}>
      <div style={{ width: size, height: size, borderRadius: size * 0.28, display: 'grid', placeItems: 'center', background: `linear-gradient(150deg, ${alpha(a.c, 0.3)}, ${alpha(a.c, 0.08)})`, border: `2px solid ${alpha(a.c, 0.8)}`, boxShadow: `0 0 ${size * 0.3}px ${alpha(a.c, 0.3)}` }}>
        <a.I size={size * 0.6} color={a.c} />
      </div>
      {label && <div className="head" style={{ fontSize: labelSize ?? size * 0.24, color: C.text, whiteSpace: 'nowrap' }}>{a.name}</div>}
    </div>
  );
};
/** Small inline app glyph for use inside text lines. */
export const AppInline: React.FC<{ app: AppKey; size?: number }> = ({ app, size = 40 }) => {
  const a = APPS[app];
  return <span style={{ display: 'inline-grid', placeItems: 'center', width: size, height: size, borderRadius: size * 0.28, background: alpha(a.c, 0.18), border: `1.5px solid ${alpha(a.c, 0.7)}`, verticalAlign: 'middle', margin: '0 6px' }}><a.I size={size * 0.68} color={a.c} /></span>;
};
