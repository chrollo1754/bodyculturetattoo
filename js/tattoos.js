/* ==========================================================
   THE TATTOO LIST: the only file to edit when adding work.
   ----------------------------------------------------------
   • Newest first. The FIRST 8 show on the homepage under
     "Recent work"; ALL of them show on gallery.html.
   • Put each photo in  images/work/  with the same file name.
   • style must be one of the keys in STYLES below.
   • Missing photos show a labelled grey box, so the page never breaks.
   • Optional video: add  video: "work-03.mp4"  to an entry and put the
     file in  videos/work/ . The card gets a "Video" badge and the viewer
     plays it (silent, looping) instead of the photo. Keep the photo too:
     it shows on the card and while the video loads.
       e.g. { file: "work-03.jpg", video: "work-03.mp4", title: "Wolf", ... }
   ========================================================== */

const STYLES = {
  spiritual: "Spiritual",
  mandala:   "Mandala & lotus",
  animals:   "Animals",
  script:    "Script & memorial",
  fineline:  "Fine line",
};

const TATTOOS = [
  // ---- Recent work (homepage shows these first 8) ----
  { file: "work-01.jpg", title: "Krishna",            style: "spiritual", placement: "Forearm" },
  { file: "work-02.jpg", title: "Lotus mandala",      style: "mandala",   placement: "Upper arm" },
  { file: "work-03.jpg", title: "Wolf",               style: "animals",   placement: "Forearm" },
  { file: "work-04.jpg", title: "Family & birth date", style: "script",   placement: "Wrist" },
  { file: "work-05.jpg", title: "Fine line floral",   style: "fineline",  placement: "Collarbone" },
  { file: "work-06.jpg", title: "444",                style: "script",    placement: "Ankle" },
  { file: "work-07.jpg", title: "Shiva",              style: "spiritual", placement: "Shoulder" },
  { file: "work-08.jpg", title: "Elephant",           style: "animals",   placement: "Calf" },

  // ---- Rest of the portfolio (gallery page) ----
  { file: "work-09.jpg", title: "Mandala sleeve",     style: "mandala",   placement: "Half sleeve" },
  { file: "work-10.jpg", title: "Minimal line",       style: "fineline",  placement: "Finger" },
  { file: "work-11.jpg", title: "Memorial portrait",  style: "script",    placement: "Forearm" },
  { file: "work-12.jpg", title: "Om",                 style: "spiritual", placement: "Neck" },
  { file: "work-13.jpg", title: "Lion",               style: "animals",   placement: "Upper arm" },
  { file: "work-14.jpg", title: "Dotwork lotus",      style: "mandala",   placement: "Back" },
  { file: "work-15.jpg", title: "Script name",        style: "script",    placement: "Wrist" },
  { file: "work-16.jpg", title: "Fine line moon",     style: "fineline",  placement: "Ear" },
  { file: "work-17.jpg", title: "Trishul",            style: "spiritual", placement: "Forearm" },
  { file: "work-18.jpg", title: "Eagle",              style: "animals",   placement: "Chest" },
  { file: "work-19.jpg", title: "Ornamental mandala", style: "mandala",   placement: "Thigh" },
  { file: "work-20.jpg", title: "Handwriting",        style: "script",    placement: "Forearm" },
  { file: "work-21.jpg", title: "Fine line butterfly", style: "fineline", placement: "Shoulder" },
  { file: "work-22.jpg", title: "Ganesha",            style: "spiritual", placement: "Upper arm" },
  { file: "work-23.jpg", title: "Snake",              style: "animals",   placement: "Forearm" },
  { file: "work-24.jpg", title: "Mandala hand",       style: "mandala",   placement: "Hand" },
  { file: "work-25.jpg", title: "Heartbeat line",     style: "script",    placement: "Wrist" },
  { file: "work-26.jpg", title: "Minimal symbol",     style: "fineline",  placement: "Ankle" },
  { file: "work-27.jpg", title: "Buddha",             style: "spiritual", placement: "Back" },
  { file: "work-28.jpg", title: "Koi",                style: "animals",   placement: "Calf" },
  { file: "work-29.jpg", title: "Geometric lotus",    style: "mandala",   placement: "Forearm" },
  { file: "work-30.jpg", title: "Constellation",      style: "fineline",  placement: "Back of neck" },
  { file: "work-31.jpg", title: "Mahadev",            style: "spiritual", placement: "Chest" },
  { file: "work-32.jpg", title: "Lotus & dots",       style: "mandala",   placement: "Spine" },
  { file: "work-33.jpg", title: "Owl",                style: "animals",   placement: "Upper arm" },
  { file: "work-34.jpg", title: "Mother's name",      style: "script",    placement: "Forearm" },
  { file: "work-35.jpg", title: "Fine line wave",     style: "fineline",  placement: "Wrist" },
];
