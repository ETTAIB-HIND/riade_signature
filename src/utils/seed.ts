/** Petit entier stable dérivé d'un texte (sert à répartir des données d'exemple de façon reproductible). */
export function toneSeed(id: string): number {
  let sum = 0
  for (let i = 0; i < id.length; i += 1) sum += id.charCodeAt(i)
  return sum
}
