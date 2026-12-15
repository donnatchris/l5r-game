import assert from "node:assert/strict";
import { test } from "node:test";
import { Province } from "../src/province.ts";

const initialState = {
  id: "province-1",
  ownerId: "player-1",
  cardIds: ["card-1"],
};

test("initializes a province with its strength, owner, and cards", () => {
  const province = new Province(initialState.id, initialState, 5);

  assert.equal(province.id, initialState.id);
  assert.equal(province.type, "province");
  assert.equal(province.ownerId, initialState.ownerId);
  assert.equal(province.strength, 5);
  assert.deepEqual(province.getCardIds(), ["card-1"]);
});

test("sets province strength to the supplied value, including zero", () => {
  const province = new Province(initialState.id, initialState, 5);

  province.setStrength(7);
  assert.equal(province.strength, 7);

  province.setStrength(0);
  assert.equal(province.strength, 0);
});

test("captures province strength and zone state in independent snapshots", () => {
  const province = new Province(initialState.id, initialState, 5);
  const snapshot = province.toSnapshot();

  assert.deepEqual(snapshot, {
    id: initialState.id,
    type: "province",
    state: initialState,
    strength: 5,
  });

  province.setStrength(4);
  province.addCard("card-2");
  assert.equal(snapshot.strength, 5);
  assert.deepEqual(snapshot.state.cardIds, ["card-1"]);

  snapshot.strength = 99;
  snapshot.state.cardIds.push("card-3");
  assert.deepEqual(province.toSnapshot(), {
    id: initialState.id,
    type: "province",
    state: { ...initialState, cardIds: ["card-1", "card-2"] },
    strength: 4,
  });
});
