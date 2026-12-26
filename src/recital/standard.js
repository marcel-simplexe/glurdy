// Instrument standard. La scène vit dans o1, le motif la transforme vers o0.
// Elle ondule seule, et davantage avec les graves dès qu’une source de son est ouverte.
export const scene = `osc(14, 0.04, 0.9)
  .rotate(1.57)
  .modulate(noise(2, 0.12), a0(0.3, 0.15))
  .color(0.9, 0.7, 1.1)
  .out(o1)`
export const repos = 'src(o1).out(o0)'
// Le nom, ce que le motif évoque, son code.
export const motifs = [
  { nom: 'marée', description: 'L’horizon s’incline lentement, puis revient.',
    code: 'src(o1).rotate([0, 0.5].fast(0.2).smooth()).scale(1.3).out(o0)' },
  { nom: 'nuit', description: 'La lumière baisse et bleuit, sans s’éteindre.',
    code: 'src(o1).color(0.15, 0.25, 0.6).out(o0)' },
  { nom: 'brume', description: 'Les contrastes se dissolvent.',
    code: 'src(o1).saturate(0.2).contrast(0.4).modulate(noise(3, 0.1), 0.2).out(o0)' },
  { nom: 'orage', description: 'L’image se tord vite.',
    code: 'src(o1).modulateRotate(noise(4, 0.6), 2).contrast(2).out(o0)' },
  { nom: 'braise', description: 'Le rouge monte du sombre.',
    code: 'src(o1).saturate(0).color(1.6, 0.45, 0.1).out(o0)' },
  { nom: 'verre', description: 'L’image éclate d’un coup en facettes.',
    code: 'src(o1).kaleid(7).modulate(voronoi(8, 0.2, 0), 0.1).out(o0)' },
  { nom: 'souffle', description: 'L’image s’ouvre vers le regard, puis se retire.',
    code: 'src(o1).scale([1, 2.4].fast(0.2).smooth()).out(o0)' },
  { nom: 'mémoire', description: 'Chaque image laisse une trace dans la suivante.',
    code: 'src(o1).blend(src(o0).scale(1.01), 0.9).out(o0)' }
]
