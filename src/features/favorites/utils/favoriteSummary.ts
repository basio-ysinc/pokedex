export function getFavoriteSummary(count: number) {
  if (count === 0) {
    return "No favorites yet. Add Pokemon from the Pokedex.";
  }

  if (count === 1) {
    return "1 Pokemon saved to your favorites.";
  }

  return `${count} Pokemon saved to your favorites.`;
}
