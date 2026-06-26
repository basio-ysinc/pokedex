import assert from "node:assert/strict";
import test from "node:test";

import { getFavoriteSummary } from "../src/features/favorites/utils/favoriteSummary.ts";

test("returns an empty-state summary when there are no favorites", () => {
  assert.equal(
    getFavoriteSummary(0),
    "No favorites yet. Add Pokemon from the Pokedex."
  );
});

test("returns a singular summary when there is one favorite", () => {
  assert.equal(getFavoriteSummary(1), "1 Pokemon saved to your favorites.");
});

test("returns a counted summary when there are multiple favorites", () => {
  assert.equal(getFavoriteSummary(3), "3 Pokemon saved to your favorites.");
});
