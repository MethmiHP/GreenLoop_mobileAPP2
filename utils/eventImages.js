// utils/eventImages.js
// Central place to map event titles -> local images in /assets.
// Add/extend keywords as you like. First matching entry wins.

const IMG = {
    EWASTE: require('../assets/EwasteCollectionDay.jpg'),
    PLASTIC: require('../assets/PlasticFree.webp'),
    PAPER: require('../assets/PaperRecycle.jpg'),
    METAL: require('../assets/MetalRecycle.webp'),
    CLOTHES: require('../assets/clothes.jpg'),
    REGIFORM: require('../assets/Regiform.webp'),
    COMPOST: require('../assets/Compost.jpg'),
    GREEN_ART: require('../assets/GreenArtWorkshop-1.jpg'),
    GREEN_YOUTH: require('../assets/GreenFutureYouth.jpg'),
    EXHIBITION: require('../assets/RecyclingExhibition.jpg'),
    GENERIC1: require('../assets/1.png'),
    GENERIC2: require('../assets/2.png'),
    GENERIC3: require('../assets/3.png'),
  };
  
  // Order matters: earlier entries have higher priority.
  export const EVENT_IMAGES = [
    {
      img: IMG.EWASTE,
      keywords: ['e-waste', 'ewaste', 'e waste', 'electronics', 'computer', 'laptop', 'device', 'pcb'],
    },
    {
      img: IMG.PLASTIC,
      keywords: ['plastic', 'polythene', 'poly', 'bottle', 'bags', 'single-use'],
    },
    {
      img: IMG.PAPER,
      keywords: ['paper', 'cardboard', 'books', 'newspaper'],
    },
    {
      img: IMG.METAL,
      keywords: ['metal', 'aluminium', 'aluminum', 'steel', 'cans', 'tin'],
    },
    {
      img: IMG.CLOTHES,
      keywords: ['clothes', 'textile', 'fabric', 'garments', 'dress', 'wardrobe'],
    },
    {
      img: IMG.REGIFORM,
      keywords: ['regiform', 'styrofoam', 'foam'],
    },
    {
      img: IMG.COMPOST,
      keywords: ['organic', 'compost', 'food waste', 'garden', 'leaf', 'leaves'],
    },
    {
      img: IMG.GREEN_ART,
      keywords: ['art', 'workshop', 'kids', 'craft'],
    },
    {
      img: IMG.GREEN_YOUTH,
      keywords: ['youth', 'volunteer', 'club', 'school', 'camp'],
    },
    {
      img: IMG.EXHIBITION,
      keywords: ['exhibition', 'expo', 'fair', 'festival', 'showcase'],
    },
    // Generic "recycle" / sustainability catch-all
    {
      img: IMG.GENERIC2,
      keywords: ['recycle', 'recycling', 'green', 'eco', 'sustain', 'environment'],
    },
  ];
  
  // Normalize and pick based on title; returns a require() or null
  export function pickEventImage(title = '') {
    const t = title
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  
    for (const entry of EVENT_IMAGES) {
      if (entry.keywords.some(k => t.includes(k))) return entry.img;
    }
    return null;
  }
  
  // Handy local placeholders when there are no events in Firestore yet
  export const localPlaceholders = [
    { id: 'ph1', title: 'E-Waste Collection Day', img: IMG.EWASTE },
    { id: 'ph2', title: 'Green Art Workshop', img: IMG.GREEN_ART },
    { id: 'ph3', title: 'Plastic-Free Colombo', img: IMG.PLASTIC },
    { id: 'ph4', title: 'Paper & Cardboard Drive', img: IMG.PAPER },
  ];
  