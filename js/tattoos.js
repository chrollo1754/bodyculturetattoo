/* ==========================================================
   THE TATTOO LIST: the only file to edit when adding work.
   ----------------------------------------------------------
   • The FIRST 8 show on the homepage under "Recent work";
     ALL of them show on gallery.html, in this order.
   • Each photo comes in two sizes with the same file name:
       images/work/work-48.jpg     full size (1080 × 1350), opens in the viewer
       images/work/sm/work-48.jpg  half size (540 × 675), used on the cards
     Portrait 4:5 is the card shape.
   • style must be one of the keys in STYLES below.
   • Missing photos show a labelled grey box, so the page never breaks.
   • Optional video: add  video: "work-03.mp4"  to an entry and put the
     file in  videos/work/ . The card gets a "Video" badge and the viewer
     plays it (silent, looping) instead of the photo. Keep the photo too:
     it shows on the card and while the video loads.
       e.g. { file: "work-03.jpg", video: "work-03.mp4", title: "Wolf", ... }
   ========================================================== */

const STYLES = {
  spiritual:    "Spiritual",
  fineline:     "Fine line & script",
  realism:      "Realism & portraits",
  animals:      "Animals & pets",
  blackwork:    "Blackwork & tribal",
  illustrative: "Illustrative & surreal",
  dark:         "Dark art & skulls",
};

const TATTOOS = [
  // ---- Recent work (homepage shows these first 8) ----
  { file: "work-05.jpg", title: "Lord Shiva",                  style: "spiritual",    placement: "Shoulder and upper arm" },
  { file: "work-41.jpg", title: "Chhatrapati Shivaji Maharaj", style: "realism",      placement: "Chest" },
  { file: "work-13.jpg", title: "Matching dog portraits",      style: "animals",      placement: "Forearms" },
  { file: "work-04.jpg", title: "Red lilies",                  style: "fineline",     placement: "Hip and thigh" },
  { file: "work-34.jpg", title: "Maa",                         style: "realism",      placement: "Forearm" },
  { file: "work-15.jpg", title: "Fox and blossoms",            style: "animals",      placement: "Thigh" },
  { file: "work-06.jpg", title: "Lord Hanuman",                style: "spiritual",    placement: "Shoulder and upper arm" },
  { file: "work-29.jpg", title: "Oni mask",                    style: "dark",         placement: "Forearm" },

  // ---- Rest of the portfolio (gallery page) ----
  // work-31 is also the homepage's featured piece (images/featured.jpg)
  { file: "work-31.jpg", title: "Lion back piece",             style: "blackwork",    placement: "Full back" },
  { file: "work-47.jpg", title: "Neo-tribal back piece",       style: "blackwork",    placement: "Upper back and spine" },
  { file: "work-01.jpg", title: "Balance",                     style: "fineline",     placement: "Forearm" },
  { file: "work-02.jpg", title: "Crucifix",                    style: "spiritual",    placement: "Forearm" },
  { file: "work-03.jpg", title: "Sri Yantra mandala",          style: "spiritual",    placement: "Forearm" },
  { file: "work-07.jpg", title: "Three eyes",                  style: "blackwork",    placement: "Neck" },
  { file: "work-08.jpg", title: "Lord Buddha",                 style: "spiritual",    placement: "Forearm" },
  { file: "work-09.jpg", title: "Reflection",                  style: "blackwork",    placement: "Forearm" },
  { file: "work-10.jpg", title: "Lord Buddha sleeve",          style: "spiritual",    placement: "Forearm" },
  { file: "work-11.jpg", title: "Koi pair",                    style: "animals",      placement: "Hip and thigh" },
  { file: "work-12.jpg", title: "Anatomy",                     style: "realism",      placement: "Thigh" },
  { file: "work-14.jpg", title: "Red neo-tribal",              style: "blackwork",    placement: "Arm" },
  { file: "work-16.jpg", title: "Winged piston",               style: "illustrative", placement: "Forearm" },
  { file: "work-17.jpg", title: "Statue and rose",             style: "illustrative", placement: "Forearm and hand" },
  { file: "work-18.jpg", title: "Spartan warrior",             style: "realism",      placement: "Forearm" },
  { file: "work-19.jpg", title: "Chakra snake",                style: "spiritual",    placement: "Forearm" },
  { file: "work-20.jpg", title: "Skull",                       style: "dark",         placement: "Forearm" },
  { file: "work-21.jpg", title: "Lighthouse",                  style: "realism",      placement: "Forearm" },
  { file: "work-22.jpg", title: "Floral vine",                 style: "fineline",     placement: "Hip and thigh" },
  { file: "work-23.jpg", title: "Lilies",                      style: "fineline",     placement: "Thigh" },
  { file: "work-24.jpg", title: "Swallow",                     style: "animals",      placement: "Chest and shoulder" },
  { file: "work-25.jpg", title: "Eagle and sun",               style: "illustrative", placement: "Forearm" },
  { file: "work-26.jpg", title: "Gothic cross",                style: "blackwork",    placement: "Forearm" },
  { file: "work-27.jpg", title: "Third eye",                   style: "illustrative", placement: "Forearm" },
  { file: "work-28.jpg", title: "Melting eyes",                style: "illustrative", placement: "Forearm" },
  { file: "work-30.jpg", title: "Lion",                        style: "animals",      placement: "Forearm" },
  { file: "work-32.jpg", title: "Skull sleeve",                style: "dark",         placement: "Forearm" },
  { file: "work-33.jpg", title: "Believe",                     style: "fineline",     placement: "Back of the leg" },
  { file: "work-35.jpg", title: "Patchwork symbols",           style: "fineline",     placement: "Chest and stomach" },
  { file: "work-36.jpg", title: "Trishul and lotus",           style: "spiritual",    placement: "Upper back" },
  { file: "work-37.jpg", title: "Star vine",                   style: "fineline",     placement: "Shoulder" },
  { file: "work-38.jpg", title: "Poodle",                      style: "animals",      placement: "Upper arm" },
  { file: "work-39.jpg", title: "Lord Shiva and Nandi",        style: "spiritual",    placement: "Forearm" },
  { file: "work-40.jpg", title: "Tribal dog",                  style: "blackwork",    placement: "Forearm" },
  { file: "work-42.jpg", title: "Matching lobsters",           style: "fineline",     placement: "Arms" },
  { file: "work-43.jpg", title: "Compass and wolf",            style: "realism",      placement: "Forearm" },
  { file: "work-44.jpg", title: "No rain, no flowers",         style: "fineline",     placement: "Upper arm" },
  { file: "work-45.jpg", title: "Smiling mask",                style: "illustrative", placement: "Upper arm" },
  { file: "work-46.jpg", title: "Starburst",                   style: "fineline",     placement: "Sternum" },
];
