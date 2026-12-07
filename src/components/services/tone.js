/**
 * Shared tone styling for the services pages.
 * All classes are written as complete strings so Tailwind can find them.
 */

export const TONE = {
  cooling: {
    label: 'Cooling',
    text: 'text-iso-blue',
    bg: 'bg-iso-blue',
    border: 'border-iso-blue',
    softBg: 'bg-iso-blue/10',
    softBorder: 'border-iso-blue/30',
    ring: 'ring-iso-blue/25',
    hoverBorder: 'hover:border-iso-blue/50',
    hoverText: 'group-hover:text-iso-blue',
    dot: 'bg-iso-blue',
    accent: 'from-iso-blue via-iso-blue/60 to-transparent',
    chip: 'border-iso-blue/30 bg-iso-blue/10 text-iso-blue',
    glow: 'rgba(7, 133, 214, 0.14)',
  },
  heating: {
    label: 'Heating',
    text: 'text-iso-orange',
    bg: 'bg-iso-orange',
    border: 'border-iso-orange',
    softBg: 'bg-iso-orange/10',
    softBorder: 'border-iso-orange/30',
    ring: 'ring-iso-orange/25',
    hoverBorder: 'hover:border-iso-orange/50',
    hoverText: 'group-hover:text-iso-orange',
    dot: 'bg-iso-orange',
    accent: 'from-iso-orange via-iso-orange/60 to-transparent',
    chip: 'border-iso-orange/30 bg-iso-orange/10 text-iso-orange',
    glow: 'rgba(244, 90, 10, 0.14)',
  },
  systems: {
    label: 'Systems',
    text: 'text-navy',
    bg: 'bg-navy',
    border: 'border-navy',
    softBg: 'bg-navy/5',
    softBorder: 'border-navy/20',
    ring: 'ring-navy/15',
    hoverBorder: 'hover:border-navy/40',
    hoverText: 'group-hover:text-navy',
    dot: 'bg-navy',
    accent: 'from-navy via-navy/60 to-transparent',
    chip: 'border-navy/20 bg-navy/5 text-navy',
    glow: 'rgba(20, 44, 86, 0.10)',
  },
};

export function toneOf(tone) {
  return TONE[tone] || TONE.systems;
}
