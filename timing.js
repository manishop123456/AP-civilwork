// Timing of the services scroll, shared by ui.js (text and photos) and stage.js (stones and camera).
// The section scrolls from 0 to 1. The heading takes the first HEAD of it, then each of the six
// services gets an equal share, and inside its share every service runs the same order:
export const HEAD=.11;
export const SHARE=(1-HEAD)/6;
export const SVC={
  text:.10,      // name and text appear while the stones are still flying in
  built:.40,     // the stones have built the scene; it holds still from here
  photoIn:.52,   // the camera eases back and the photo starts to uncover, tile by tile
  photoFull:.64, // photo and text fully readable
  photoOut:.88,  // the text and photo leave first...
  photoGone:.93,
  lift:.94,      // ...then the stones lift off and build the next service in its own share
  mark:.44};     // where a link such as services.html#marble lands: scene built, photo not yet in
// section progress of point u (0 to 1) inside service i
export const at=(i,u)=>HEAD+(i+u)*SHARE;
