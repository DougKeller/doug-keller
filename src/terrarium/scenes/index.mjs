// Every place, in the order of the trip.
import hakone from "./hakone.mjs";
import kanazawa from "./kanazawa.mjs";
import kyoto from "./kyoto.mjs";
import nara from "./nara.mjs";
import osaka from "./osaka.mjs";
import tokyo from "./tokyo.mjs";

export const PLACES = [tokyo, kanazawa, hakone, kyoto, nara, osaka];
export const NAMES = { tokyo: "Tokyo", kanazawa: "Kanazawa", hakone: "Hakone", kyoto: "Kyoto", nara: "Nara", osaka: "Osaka" };

export const placeById = (id) => {
  const def = PLACES.find((p) => p.id === id);
  if (!def) throw new Error(`no place named "${id}"`);
  return def;
};
