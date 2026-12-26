// Instrument standard. La scène vit dans o1, le motif la transforme vers o0.
export const scene = `osc(14, 0.04, 0.9)
  .rotate(1.57)
  .modulate(noise(2, 0.12), 0.15)
  .color(0.9, 0.7, 1.1)
  .out(o1)`
export const repos = 'src(o1).out(o0)'
// Le nom, ce que le motif évoque, son code.
export const motifs = [
  { nom: 'marée', description: 'L’horizon s’incline lentement.',
    code: 'src(o1).rotate(vers(0, 0.5, 10)).scale(vers(1, 1.3, 10)).out(o0)' },
  { nom: 'nuit', description: 'La lumière baisse et bleuit, sans s’éteindre.',
    code: 'src(o1).color(vers(1, 0.15, 8), vers(1, 0.25, 8), vers(1, 0.6, 8)).out(o0)' },
  { nom: 'brume', description: 'Les contrastes se dissolvent.',
    code: 'src(o1).saturate(vers(1, 0.2, 12)).contrast(vers(1, 0.4, 12)).modulate(noise(3, 0.1), vers(0, 0.2, 12)).out(o0)' },
  { nom: 'orage', description: 'L’image se tord vite.',
    code: 'src(o1).modulateRotate(noise(4, 0.6), vers(0, 2, 1.5)).contrast(vers(1, 2, 1.5)).out(o0)' },
  { nom: 'braise', description: 'Le rouge monte du sombre.',
    code: 'src(o1).saturate(vers(1, 0, 6)).color(vers(1, 1.6, 6), vers(1, 0.45, 6), vers(1, 0.1, 6)).out(o0)' },
  { nom: 'verre', description: 'L’image éclate d’un coup en facettes.',
    code: 'src(o1).kaleid(7).modulate(voronoi(8, 0.2, 0), 0.1).out(o0)' },
  { nom: 'souffle', description: 'L’image s’ouvre vers le regard.',
    code: 'src(o1).scale(vers(1, 2.4, 14)).out(o0)' },
  { nom: 'mémoire', description: 'Chaque image laisse une trace dans la suivante.',
    code: 'src(o1).blend(src(o0).scale(1.01), vers(0, 0.9, 5)).out(o0)' }
]
