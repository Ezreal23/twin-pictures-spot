// scenes.js — maps each level to its painter. A painter draws one panel;
// side 0 is the original picture, side 1 is its twin with the planted
// differences from differences.js.

import { paintCafe } from './cafe-scene.js';
import { paintGarden } from './garden-scene.js';
import { paintHarbor } from './harbor-scene.js';

export const SCENE_PAINTERS = {
  cafe: paintCafe,
  garden: paintGarden,
  harbor: paintHarbor,
};
