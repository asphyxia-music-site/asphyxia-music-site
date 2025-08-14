
export type Track = {
  id: string
  title: string
  description: string
  priceCents: number
  artwork: string
  demoSrc: string
  fileKey: string // storage key for full-resolution file
}

export type Product = Track | Pack

export type Pack = {
  id: string
  title: string
  description: string
  priceCents: number
  artwork: string
  demoSrc: string
  fileKey: string
  tracks: string[] // ids of tracks in the pack
}

// Simple in-repo catalog (edit to match your releases)
export const tracks: Track[] = [
  {
    id: 't1',
    title: 'Haze State',
    description: 'Dark lo-fi grunge hip hop single. 320kbps MP3 + WAV included.',
    priceCents: 299,
    artwork: '/art/haze-state.jpg',
    demoSrc: '/demos/haze-state-clip.mp3',
    fileKey: 'full/haze-state.zip'
  },
  {
    id: 't2',
    title: 'Agony Pulse',
    description: 'Brooding DnB x alt guitar. 320kbps MP3 + WAV included.',
    priceCents: 299,
    artwork: '/art/agony-pulse.jpg',
    demoSrc: '/demos/agony-pulse-clip.mp3',
    fileKey: 'full/agony-pulse.zip'
  },
  {
    id: 't3',
    title: 'Static Crown',
    description: 'Industrial trap textures with eerie pads.',
    priceCents: 299,
    artwork: '/art/static-crown.jpg',
    demoSrc: '/demos/static-crown-clip.mp3',
    fileKey: 'full/static-crown.zip'
  },
  {
    id: 't4',
    title: 'Neon Collapse',
    description: 'Dystopian synths with heavy drums.',
    priceCents: 299,
    artwork: '/art/neon-collapse.jpg',
    demoSrc: '/demos/neon-collapse-clip.mp3',
    fileKey: 'full/neon-collapse.zip'
  },
  {
    id: 't5',
    title: 'Glass Ritual',
    description: 'Ambient intro blooms into weighty bass.',
    priceCents: 299,
    artwork: '/art/glass-ritual.jpg',
    demoSrc: '/demos/glass-ritual-clip.mp3',
    fileKey: 'full/glass-ritual.zip'
  }
]

export const packs: Pack[] = [
  {
    id: 'p1',
    title: 'Haze State — 5 Track Pack',
    description: 'Five-track bundle with exclusive artwork and a bundle discount.',
    priceCents: 999,
    artwork: '/art/pack-haze.jpg',
    demoSrc: '/demos/pack-haze-clip.mp3',
    fileKey: 'full/pack-haze.zip',
    tracks: ['t1','t2','t3','t4','t5']
  }
]

export function getProductById(id: string): Product | undefined {
  return tracks.find(t => t.id === id) || packs.find(p => p.id === id)
}

export const currency = 'eur'
