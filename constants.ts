
import { Station, BuilderRole, Scenario, Artifact } from './types';

export const STATIONS: Station[] = [
  {
    id: 'khufu',
    name: 'The Great Pyramid of Khufu',
    description: 'The oldest and largest of the three pyramids in the Giza pyramid complex.',
    history: 'Built over a 20-year period concluding around 2560 BC, it remained the tallest man-made structure in the world for over 3,800 years.',
    image: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?q=80&w=1000&auto=format&fit=crop',
    panoramaUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'khafre',
    name: 'Pyramid of Khafre',
    description: 'The second-tallest and second-largest of the Ancient Egyptian Pyramids of Giza.',
    history: 'Built for Pharaoh Khafre, it retains a prominent casing of limestone at its peak, giving a glimpse of how the pyramids originally looked.',
    image: '/Khafre.jpg',
    panoramaUrl: '/Khafre.jpg'
  },
  {
    id: 'menkaure',
    name: 'Pyramid of Menkaure',
    description: 'The smallest of the three main pyramids of Giza.',
    history: 'Constructed to serve as the tomb of the fourth-dynasty Egyptian Pharaoh Menkaure. It was originally encased in pink granite.',
    image: '/menkaure.webp',
    panoramaUrl: '/menkaure.webp'
  },
  {
    id: 'sphinx',
    name: 'The Great Sphinx',
    description: 'A limestone statue of a reclining sphinx, a mythical creature with the head of a human and the body of a lion.',
    history: 'Facing directly from West to East, it stands on the Giza Plateau on the west bank of the Nile. It is generally believed to represent Pharaoh Khafre.',
    image: '/Sphinx.jpg',
    panoramaUrl: '/Sphinx.jpg'
  }
];

export const BUILDER_ROLES: BuilderRole[] = [
  {
    id: 'architect',
    title: 'Hemiunu (Royal Architect)',
    description: 'The mastermind behind the mathematics and structural integrity.',
    promptSuffix: 'as an elite Egyptian architect, wearing fine white linen robes, holding a papyrus scroll and a wooden measuring rod.',
    icon: '📐'
  },
  {
    id: 'stonemason',
    title: 'Master Stonemason',
    description: 'Precision carver of the limestone casing and granite blocks.',
    promptSuffix: 'as a master stonemason, muscles visible from labor, wearing a simple loincloth, holding a copper chisel and a diorite hammer.',
    icon: '⚒️'
  },
  {
    id: 'scribe',
    title: 'Royal Scribe',
    description: 'Keeping the tallies of rations, workers, and stellar alignments.',
    promptSuffix: 'as an Egyptian scribe, sitting cross-legged, holding a reed pen and a palette with black and red ink.',
    icon: '🪶'
  },
  {
    id: 'foreman',
    title: 'Workforce Foreman',
    description: 'The leader of a gang of builders, ensuring harmony and pace.',
    promptSuffix: 'as a pyramid workforce foreman, wearing a distinctive headcloth, holding a staff of authority.',
    icon: '🏺'
  }
];

export const SCENARIOS: Scenario[] = [
  {
    id: 'construction',
    title: 'Pyramid Construction Site',
    description: 'Among the massive blocks and scaffolding of a rising wonder.',
    prompt: 'on a bustling Old Kingdom construction site with massive stone blocks being hauled on wooden sledges over sand ramps, limestone dust in the air.',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'market',
    title: 'Ancient Egyptian Market',
    description: 'The vibrant trade center near the Nile harbor.',
    prompt: 'in a vibrant ancient Egyptian market with stalls selling figs, beer, fine linen, and pottery, with common people and merchants bartering in the background.',
    image: '/ancient-market.webp'
  },
  {
    id: 'royal',
    title: 'Royal Procession',
    description: 'A ceremonial parade of the Pharaoh and his court.',
    prompt: 'amidst a grand royal procession with guards in armor, ceremonial fans, priests chanting, and the Pharaoh\'s golden palanquin visible in the distance.',
    image: 'https://images.unsplash.com/photo-1539768942893-daf53e448371?q=80&w=800&auto=format&fit=crop'
  }
];

export const ARTIFACTS: Artifact[] = [
  {
    id: 'chisel_khufu',
    name: 'Copper Chisel',
    stationId: 'khufu',
    description: 'A hardened copper tool used for shaping stone.',
    significance: 'Copper was the primary metal for tools during the pyramid construction. Master masons used these to carve the precise casing stones of the Great Pyramid.',
    icon: '🔨'
  },
  {
    id: 'papyrus_khafre',
    name: 'Accounting Papyrus',
    stationId: 'khafre',
    description: 'Fragments of a scribe\'s administrative record.',
    significance: 'These records show the complex logistics of feeding thousands of workers, detailing daily rations of bread and beer provided by the state.',
    icon: '📜'
  },
  {
    id: 'amulet_menkaure',
    name: 'Worker\'s Amulet',
    stationId: 'menkaure',
    description: 'A small faience Eye of Horus amulet.',
    significance: 'Found in the workers\' village, such amulets were worn for protection and health, showing the personal spiritual lives of the pyramid builders.',
    icon: '🧿'
  },
  {
    id: 'offering_sphinx',
    name: 'Votive Bowl',
    stationId: 'sphinx',
    description: 'A ceramic bowl used for ritual offerings.',
    significance: 'Throughout centuries, pilgrims left offerings at the paws of the Sphinx, which was later worshiped as Horemakhet, "Horus of the Horizon".',
    icon: '🥣'
  }
];
