// BIRTHDAY DESIGN — edit these settings, save, then refresh the page.
// size is a percentage. x moves right and y moves down. Use negatives for left/up.
// x and y are percentages of the screen width and height. angle is in degrees.
// Keep the commas and quotation marks. Use show: false to hide an object.
window.birthdayDesign = {
  // A playful birthday puzzle. Keep all six digits in quotes, including any leading zero.
  // Anyone with the site files can read these settings.
  birthdayPin: "122005",
  birthdayClue: "Hint — it’s your birthday, my love!",
  pinFormat: "MMDDYY",

  // Adjust both the lettering and the girl together. Width is capped on phones.
  heading: { size: 140, x: 0, y: -5.3, angle: 0, show: true },

  // Fine-tune each cutout. Empty image strings keep the original pictures.
  // To replace a cutout, put a new file in art and use e.g. image: "art/girl.png".
  // You can also use text: "Happy Birthday, Ana!" instead of the cut-paper title.
  lettering: { size: 100, x: 0, y: 0, angle: 0, show: true, image: "", text: "" },
  girl:      { size: 100, x: 0, y: 0, angle: 0, show: true, image: "" },
  kitten:    { size: 100, x: 0, y: 0, angle: 0, show: true, image: "" },

  // Decorations on the paper behind the card and book
  ribbon:    { size: 100, x: 0, y: 0, angle: 0, show: true, image: "" },
  stamp:     { size: 100, x: 0, y: 0, angle: 0, show: true, image: "" },
  flowers:   { size: 100, x: 0, y: 0, angle: 0, show: true, image: "" },
  envelope:  { size: 100, x: 0, y: 0, angle: 0, show: true, image: "" },
  showPostmark: true, // The wavy lines on the background stamp
  showGingham: true,
  showDottedLines: true,
  showConfetti: true,
  animateConfetti: true,

  // BOOK COVER — each piece is independent of the background and pages.
  // Set show to false to remove one. To swap one, use image: "art/my-bow.png".
  coverBow:     { show: true, image: "", size: 100, x: 0, y: 0, angle: 0 },
  coverFlowers: { show: true, image: "", size: 100, x: 0, y: 0, angle: 0 },
  coverStamp:   { show: true, image: "", size: 100, x: 0, y: 0, angle: 0 },

  // INSIDE THE BOOK — change one type of sticker on all the pages that use it.
  // For example, set stamp.show to false here to hide only the page stamps.
  pageStickers: {
    stamp:   { show: true, image: "", size: 100, x: 0, y: 0, angle: 0 },
    bow:     { show: true, image: "", size: 100, x: 0, y: 0, angle: 0 },
    flowers: { show: true, image: "", size: 100, x: 0, y: 0, angle: 0 },
    mail:    { show: true, image: "", size: 100, x: 0, y: 0, angle: 0 },
  },

  // ONE PAGE — photo is beside the Polaroid. note is above the text on a two-page spread.
  // Choose "stamp", "bow", "flowers", "mail", a file path or false (without quotes).
  // Example for January only: { photo: false, note: "art/my-heart.png" }
  monthlyStickers: {
    January:   { photo: "stamp",   note: "flowers" },
    February:  { photo: "bow",     note: "mail" },
    March:     { photo: "flowers", note: "bow" },
    April:     { photo: "mail",    note: "stamp" },
    May:       { photo: "bow",     note: "flowers" },
    June:      { photo: "stamp",   note: "mail" },
    July:      { photo: "flowers", note: "bow" },
    August:    { photo: "mail",    note: "flowers" },
    September: { photo: "bow",     note: "stamp" },
    October:   { photo: "stamp",   note: "mail" },
    November:  { photo: "flowers", note: "stamp" },
    December:  { photo: "mail",    note: "bow" },
    Letter:    { note: "bow" },
  },

  // Music starts when she taps Open Our Memories. Put an MP3 next to index.html
  // and enter its filename below, e.g. musicFile: "our-song.mp3".
  // Leave it empty to play the included music. The volume ranges from 0 to 1.
  musicFile: "",
  musicVolume: 0.58,

  // Type the song name below. Set it to "" to use the MP3 filename.
  musicTitle: "Nothing - Bruno Major",
  // Replace album-cover.jpg or give a path here, e.g. "our-photo.jpg".
  // Empty keeps the bundled cover.
  albumCover: "",

  // The gift button is on the greeting. The music button is inside the book.
  giftButton:  { size: 100, x: 0, y: 0, angle: 0, text: "Unlock" },
  musicButton: { size: 100, x: 0, y: 0, angle: 0 },

  // Use hex colors or CSS color names.
  colors: {
    paperCenter: "#fffdf5", paper: "#fff7e9", paperEdge: "#ffe9d9",
    gingham: "#ea6f85", titleText: "#ae354f",
    buttonTop: "#ee8190", buttonBottom: "#e36577",
    buttonShadow: "#bc4d60", buttonText: "#fffdf5"
  },

  // Optional phone-only changes. Remove the two slashes on a line to use it.
  phone: {
    // girl: { size: 95, x: -1, y: 1 },
    // kitten: { size: 90 },
    // ribbon: { show: false },
  },

  // Extra stickers for the opening. Remove the two slashes to try the example.
  // Here x and y locate the center from the top left. Width is a screen percentage.
  stickers: [
    // { image: "art/bow.webp", x: 80, y: 55, width: 9, angle: 15 },
  ]
};
