// services/chat.js
// Client-only fallback: generates reuse ideas locally (no backend).

// Small idea bank (expand anytime)
const IDEAS = {
    plastic: [
      'Cut bottles into herb planters (easy).',
      'Make a bird feeder from a cleaned bottle (easy).',
      'Create a storage caddy by joining two bottle halves (easy).',
    ],
    paper: [
      'Shred and use as compost carbon layer (easy).',
      'Fold seedling pots from waste paper (easy).',
      'Make gift wrap or origami decorations (easy).',
    ],
    metal: [
      'Clean tins → pencil holders or tool cups (easy).',
      'Flatten can tabs into simple keychains (easy).',
    ],
    polythene: [
      'Weave strong bags from polythene strips (medium).',
      'Use clean sheets as drawer liners (easy).',
    ],
    ewaste: [
      'Remove batteries safely and take to a certified recycler (safety first).',
      'Reuse old cables as labeled spares; avoid DIY on mains-powered items.',
    ],
    clothes: [
      'Cut worn T-shirts into cleaning rags (easy).',
      'Upcycle denim into tote bags (medium).',
    ],
    regiform: [
      'Use as padding for fragile items (easy).',
      'Make seed-starting trays; poke drainage holes (easy).',
    ],
  };
  
  function localReuseIdeas({ items = [], city = '', district = '' }) {
    const where = city || district || 'your area';
    const clean = (s) => String(s || '').toLowerCase().trim();
    const uniq = new Set();
    const lines = [
      `Here are some reuse ideas for ${items.length ? items.join(', ') : 'your items'} in ${where}:`,
    ];
  
    for (const raw of items) {
      const key = clean(raw);
      const list = IDEAS[key] || [];
      for (const idea of list) {
        const sig = `${key}:${idea}`;
        if (!uniq.has(sig)) {
          lines.push(`• (${key}) ${idea}`);
          uniq.add(sig);
        }
        if (uniq.size >= 8) break;
      }
      if (uniq.size >= 8) break;
    }
  
    if (uniq.size === 0) {
      lines.push('• Try simple upcycling: planters, organizers, or donate items in good condition.');
    }
    lines.push('For e-waste or hazardous items, prefer certified recycling centers nearby.');
    return lines.join('\n');
  }
  
  // Keep this API stable so you can drop in a Cloud Function later.
  export async function sendMessage({ text, items = [], city = '', district = '' }) {
    // Ignore `text` for now (you can use it to vary tone later)
    return localReuseIdeas({ items, city, district });
  }
  