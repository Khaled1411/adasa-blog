const PALETTE = {
  emerald: {
    text: "text-emerald-400",
    bg: "bg-emerald-400/10",
    ring: "ring-emerald-400/30",
    dot: "bg-emerald-400",
  },
  purple: {
    text: "text-purple-400",
    bg: "bg-purple-400/10",
    ring: "ring-purple-400/30",
    dot: "bg-purple-400",
  },
  blue: {
    text: "text-blue-400",
    bg: "bg-blue-400/10",
    ring: "ring-blue-400/30",
    dot: "bg-blue-400",
  },
  orange: {
    text: "text-ember-400",
    bg: "bg-ember-500/10",
    ring: "ring-ember-500/30",
    dot: "bg-ember-500",
  },
};

const FALLBACK = PALETTE.orange;

export function getCategoryStyle(colorName) {
  return PALETTE[colorName] || FALLBACK;
}

export function getCategoryColorByName(categories, name) {
  const found = categories.find((c) => c.name === name);
  return getCategoryStyle(found?.color);
}
