// The day Arras 2.6 becomes public: the earliest App Store release (see the app's
// docs/APP_STORE_METADATA.md release checklist). Update it to the actual release
// day before deploying, because RSS and the sitemap date the launch from it.
export const launchDate = "2026-12-29";

export const launchPages = {
  "iphone-ipad": {
    label: "iPhone & iPad",
    title: "Coming Soon: Photo Widgets for iPhone & iPad | Arras",
    description: "Arras is coming soon to iPhone and iPad, with framed photos for your Home Screen, Lock Screen and StandBy. Take a look, and get the Mac app free today.",
  },
  reference: {
    label: "Reference",
    title: "Reference Boards for Artists & Designers on Mac | Arras",
    description: "Float reference pictures above Photoshop, Figma or any drawing app on your Mac. Add a grid, check values, pick colors and import PureRef pictures.",
  },
  pro: {
    label: "Pro & pricing",
    title: "Arras Pro Pricing | One-Time Purchases for Mac",
    description: "Compare free photo widgets, Arras Pro, Pro with Reference and the Reference Upgrade. Check US prices, Family Sharing and what earlier buyers already own.",
  },
};

const media = "/puremac/arras/2.6/";

function still(name, alt, width = 1440, height = 810, sizes = "(max-width: 900px) 90vw, (max-width: 1400px) 44vw, 600px") {
  const src = media + name + ".webp";
  const widths = name === "vertical-poster" ? [320, 432, 480] : [320, 480, 720, 960];
  const candidates = widths.filter(size => size < width);
  const srcSet = [...candidates.map(size => media + name + "-" + size + ".webp " + size + "w"), src + " " + width + "w"].join(", ");
  return { src, srcSet, sizes, width, height, alt };
}

const mac = (name, alt) => still("mac-" + name, alt, 1440, 900);
const phone = (name, alt) => still("iphone-" + name, alt, 660, 1134, "(max-width: 600px) 45vw, (max-width: 900px) 29vw, 310px");
const tablet = (name, alt) => still("ipad-" + name, alt, 960, 982);

export const launchAssets = {
  film: {
    src: media + "launch.mp4",
    webm: media + "launch.webm",
    loop: media + "launch-loop.mp4",
    verticalLoop: media + "vertical-loop.mp4",
    poster: media + "poster.webp",
    verticalPoster: media + "vertical-poster.webp",
    duration: "PT46.933S",
    transcript: "Electric guitar and drums. Biscuit, a puppy with Googly Eyes, follows the pointer. A print moves in Quick Controls. Three stickers pop up. Snow settles on a frame and shakes loose, followed by rain, petals, lights and confetti. Biscuit tries four materials and four Film Lab stocks. On iPhone, a pinch and a drag reframe his photo. Six looks appear. The music softens as his widget turns over to show a note. On iPad, a coastal view gives way to a still life and its two-tone study. Prints pile up on the desktop. Biscuit lands on top. Good boy. Arras for Mac, iPhone and iPad.",
    landscape: still("poster", "My Mac has a watchdog. Biscuit follows the pointer with Googly Eyes.", 1440, 810, "(max-width: 900px) 600px, (max-width: 1700px) 51vw, 890px"),
    vertical: still("vertical-poster", "Biscuit watches the pointer", 648, 1152, "min(72vw, 28svh, 320px)"),
    uploadDate: "2026-12-12",
  },
  event: still("snow", "Snow settling on a desktop of framed photos on Mac"),
  devices: still("devices", "Photo widgets on an iPhone Home Screen beside a lighthouse photo in iPad Reference"),
  notan: still("notan", "A kitten photo reduced to a two-tone notan study in iPad Reference", 960, 1360),
  lights: still("lights", "String lights hanging from the top edge of every photo on a Mac desktop", 1280, 720),
  mac: mac("desktop", "A Mac desktop with photos in walnut, gallery white and brass frames, instant prints, a stamp and a dog sticker"),
  window: mac("compact-window", "The compact Mac window listing every desktop photo"),
  controls: mac("quick-controls", "Quick Controls in the menu bar with a map of the desktop and visibility switches"),
  snow: mac("snow", "One Mac desktop with Snow, String Lights and Spring Petals side by side"),
  lab: mac("film-lab", "Film Lab settings on Mac beside three instant prints"),
  boards: still("mac-reference-boards", "Evening light board on Mac showing a lighthouse, its palette and three more references", 1440, 1000),
  study: still("mac-reference", "Mac Study Window with a macaw, opacity slider, navigation arrows and palette", 1280, 1120),
  values: still("values", "The same kitten separated into four values on iPad", 960, 1360),
  picker: still("picker", "Color picker reading #DDA82E on a macaw’s yellow feathers", 924, 1502, "(max-width: 700px) 36vw, 350px"),
  unit: still("unit", "The measured lighthouse reads 4.80 × unit", 924, 1502, "(max-width: 700px) 36vw, 350px"),
  grid: still("grid", "Square grid and diagonals over a lighthouse photo", 924, 1502, "(max-width: 700px) 36vw, 350px"),
  classes: still("classes", "Class setup with 15 poses over 28 minutes and an optional chime", 1080, 640),
  hills: still("hills", "A study of light and shadow on rolling green hills", 1024, 610),
  style: still("mac-style", "Arch shape selected in the Mac Style editor", 1280, 1060),
  slides: still("mac-slides", "Slideshow timing, order and size controls on Mac", 1280, 1060),
  collage: still("mac-collage", "Edit Collage with five materials, spacing and label controls", 1280, 1060),
  privacy: still("mac-privacy", "Hide photos during calls or when an app fills the screen", 1280, 1060),
  backup: still("mac-backup", "Saved Setups, Export Backup and Import Backup", 1280, 1060),
  setup: still("mac-controls", "Alignment, keyboard shortcut and Smart Setup Switching on Mac", 1280, 1060),
  inbox: mac("icloud-inbox", "The same framed photos on a Mac desktop and an iPhone Home Screen"),
  phone: phone("home-screen", "A framed kitten, dog and lighthouse in iPhone Home Screen widgets"),
  crop: phone("crop", "One photo of a cat cropped for Medium, Large and Small widgets"),
  looks: phone("six-looks", "One dog photo in Plain, Gallery, Instant, Dark, Brass and Walnut frames"),
  note: phone("back-note", "An instant print of a kitten and the note on its back"),
  standby: phone("lock-screen-standby", "A circular Lock Screen widget and two StandBy photo widgets"),
  slideshow: phone("photo-frame", "Photo Frame playing a lighthouse photo full screen on iPhone"),
  sync: phone("icloud", "The same photo library on iPhone and on a Mac desktop"),
  tablet: tablet("extra-large", "Extra Large, Large and Medium photo widgets on an iPad Home Screen"),
  wide: tablet("wide-crop", "The wide crop for a coastal photo on iPad"),
  styles: tablet("frame-styles", "An iPad library with a different frame on each photo"),
  reference: still("ipad-reference", "A lighthouse photo and its palette in the iPad Reference tab", 960, 1360),
  frame: tablet("photo-frame", "Photo Frame playing a framed photo of Positano on iPad"),
};
