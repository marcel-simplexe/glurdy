// Proposition. Rend une fonction du temps, qu’Hydra accepte à la place d’un nombre.
// Le mouvement commence à la première image jouée et s’arrête sur la valeur d’arrivée.
export function vers(depart, arrivee, secondes, regulier = false) {
  if (![depart, arrivee, secondes].every(Number.isFinite) || secondes <= 0) {
    throw Error('vers(départ, arrivée, secondes) attend trois nombres, avec une durée positive')
  }
  let debut
  return ({ time }) => {
    debut ??= time
    const u = Math.min(1, Math.max(0, (time - debut) / secondes))
    return depart + (arrivee - depart) * (regulier ? u : u * u * (3 - 2 * u))
  }
}
