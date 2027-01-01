const photosGuide = "guides/photo-on-mac-desktop-without-cropping";
const collageGuide = "guides/mac-desktop-collage";
const referenceGuide = "guides/reference-images-on-mac-desktop";
const gifGuide = "guides/animated-gif-and-video-on-mac-desktop";
const arrasSource = ["Arras feature documentation", "https://github.com/yashashwi-s/Arras/blob/main/FEATURES.md"];

export const comparisonPublishedDate = "2026-11-25";
// When competitor sources were last checked (shown on each page).
export const comparisonDate = "2026-12-03";
// When the Arras side of the comparisons last changed (2.6 content).
export const comparisonRevised = "2027-01-01";

export const comparisons = {
  "apple-photos-widget": {
    name: "Apple Photos widget",
    title: "Arras vs Apple’s Photos Widget on Mac and MacBook",
    description: "Compare Arras with macOS’s built-in Photos widget: true aspect ratios, Finder folders, floating layers, and editable collages vs. Apple’s widget grid.",
    image: "appearance",
    imageAlt: "Arras photo widgets with different shapes and frames on a Mac desktop",
    caption: "A real Arras desktop with several independently placed photo widgets.",
    rows: [
      ["Choose the image", "Import any exact Finder file, clipboard image, or Photos album.", "The Album widget shows an album you choose. The Featured widget picks photos for you."],
      ["Size and shape", "Resize freely at true aspect ratio in Dynamic mode; optional masks.", "Fixed Small, Medium, or Large widget sizes with auto-crop."],
      ["Placement & color", "Behind Icons, On Desktop, Above Widgets, or Floating; always full color.", "Desktop or Notification Center; fades to monochrome unless you turn that off. On macOS 27 the Photos widget has its own full-color switch."],
      ["Motion & collages", "Editable live collages, animated GIF/APNG, and muted local videos.", "Still Photos library images only."],
    ],
    sections: [
      ["One photograph, the way you framed it", "A portrait of a person and a wide photograph of a room ask for different amounts of space. In Arras, add each directly from Finder or Photos and give each a frame that follows the image. If you want the portrait near your files and the room photo next to an open app, set the second widget to Floating."],
      ["Use them side by side", "Apple’s widget comes with macOS and sits in the same gallery as Calendar and Weather. You don’t have to remove anything to try Arras. Leave your calendar and weather where they are, then put one photo next to them in its own shape. The difference is easiest to see with a tall portrait."],
      ["A two-photo setup to try", "Start with a tall photo and a panorama. In Arras, choose Add Photos or Videos, then drag and resize each image. Leave them on the desktop or set one to Floating. For a rotating slideshow, keep Dynamic sizing to preserve each image’s proportions or choose Fixed to fill a consistent frame."],
    ],
    guide: [photosGuide, "Put a photo on your Mac desktop without cropping"],
    sources: [["Apple’s guide to desktop widgets", "https://support.apple.com/en-us/guide/mac-help/mchl52be5da5/mac"], ["Apple’s description of the Photos album widget", "https://images.apple.com/mideast/macos/sonoma/pdf/en/macOS_All_New_Features_om.pdf"], arrasSource],
  },
  "smart-photo-widget": {
    name: "Smart Photo Widget",
    title: "Arras vs Smart Photo Widget for Mac",
    description: "Smart Photo Widget auto-frames and rotates collections. Arras gives you full control of each photo’s aspect ratio, editable collage, and depth layer.",
    image: "slideshow-layers",
    imageAlt: "An Arras slideshow beside a separate floating photo reference on a Mac desktop",
    caption: "In Arras, a slideshow and a separate reference can share the same desktop.",
    rows: [
      ["Select and frame", "Choose an exact file and preserve its proportions with Dynamic sizing.", "Automatically frames photos for the selected widget size."],
      ["Build a rotation", "Link Finder folders or Photos albums, choose timing and reorder images.", "Automatically rotates a collection and offers options for skipping unwanted photos."],
      ["Add visual context", "Style the frame, group pictures in an editable collage and add captions.", "Offers picture frames and optional date, time and photo information overlays."],
    ],
    sections: [
      ["Automatic framing or your own", "Smart Photo Widget picks how each photo is framed for its widget size, rotates a collection and can skip screenshots or blurry pictures. In Arras you decide. Link a folder or an album and put the pictures in the order you like. The photo is shown whole, so there’s no framing to get wrong."],
      ["When each photo should stay in its own shape", "Choose Arras for an uncropped panorama, a portrait in a particular corner or a slideshow you want to compose by hand. Keep one picture fixed while another rotates. The two windows can have separate shapes and layers, so your slideshow can sit on the desktop while your reference stays above a working window."],
      ["A setup for albums and individual photos", "Start with a linked Finder folder or Photos album for the changing widget. Set the sizing to Dynamic, then add a standalone photo for the image you always want to see. If you prefer the desktop to stay visually still, choose on-click advancement."],
    ],
    guide: [photosGuide, "Set up uncropped photo widgets"],
    sources: [["Cromulent Labs feature list", "https://www.cromulent-labs.com/smart-photo-widget/"], ["Smart Photo Widget on the App Store", "https://apps.apple.com/us/app/smart-photo-widget/id1551076448?platform=mac"], arrasSource],
  },
  "widgetwall": {
    name: "WidgetWall",
    title: "WidgetWall Alternative for Mac: Arras Compared",
    description: "WidgetWall is a broad desktop widget suite. Arras focuses on uncropped photos, editable desktop collages, folder slideshows, and floating references.",
    image: "collages",
    imageAlt: "Two editable Arras collages with independent frames and captions on a Mac desktop",
    caption: "Arras keeps the individual photos editable inside each collage.",
    rows: [
      ["Desktop focus", "Uncropped photos, slideshows, floating references, and editable collages.", "Broad widget suite including clocks, timers, notes, calendars, and photos."],
      ["Image arrangement", "Move and resize each picture in a collage, then move the whole group by its background.", "Offers a Photos widget alongside Video and customizable desktop stickers."],
      ["How to get it", "Free on the Mac App Store, with optional Arras Pro; MIT-licensed source.", "Free to start, and its Photos widget is free. Premium is US$1.99 a month, US$19.99 a year, or a one-time purchase (US App Store, December 31, 2026)."],
    ],
    sections: [
      ["A dashboard or a photo wall", "WidgetWall is a large set of widgets, and photos are one of them. Arras is only about photos, and it shows: every picture keeps its own shape, you choose the size and the frame, and you can group a few into a collage that moves as one. Your macOS clock and calendar widgets still fit around them."],
      ["Is WidgetWall free?", "The app is free to download, with a set of free widgets that includes Clock, Photos, Timer and Video. Others, such as Calendar, Weather, Music and Sticky Notes, need Premium. Arras is free too, and its photo widgets, collages and slideshows stay free. Arras Pro is a one-time purchase for extras such as frame materials and Film Lab."],
      ["What an editable collage changes", "A desktop collage in Arras is a group of individually editable photos. Drag the background to move the group out of the way, then resize a single member when you need to see it more clearly. Add a caption to the collage or place text beside an image, and save the arrangement as a Setup."],
      ["A useful way to try Arras", "Add three images of different proportions and group them into one collage. Try a paper background for a photo wall, or a transparent background to let the wallpaper show through. Keep a separate slideshow outside the group so it can rotate independently."],
    ],
    guide: [collageGuide, "Make an editable Mac desktop collage"],
    sources: [["WidgetWall by Amico Apps", "https://amicoapps.com/app/widgetwall/"], ["WidgetWall features and purchase options", "https://apps.apple.com/us/app/widgetwall/id1618466427?mt=12"], arrasSource],
  },
  "pureref": {
    name: "PureRef",
    title: "PureRef Alternative for Mac: Arras Compared",
    description: "Arras floats your references above Photoshop or Figma, with a free grid, notan and palette beside the picture. See how it compares with PureRef on Mac.",
    image: "slideshow-layers",
    imageAlt: "Arras showing a desktop slideshow and a separate reference set to Floating",
    caption: "The Floating reference is independent from the slideshow on the desktop.",
    rows: [
      ["Working surface", "Independent desktop images, editable collages and floating boards. With Pro with Reference, Mac can import PNG and JPEG pictures from .pur files, excluding layout, notes and drawings.", "Dedicated zoomable infinite canvas for large reference collections."],
      ["Above your work", "Set any widget or collage to Floating for free. Pro with Reference adds a resizable Study Window with adjustable opacity and board navigation.", "Offers Always on Top and a documented free-floating mode."],
      ["Studying the picture", "Grid, grayscale, two-value notan, squint, mirror, palette, measuring and timed drawing are free. Pro with Reference adds three to five values, a color picker, unit measurements, square grids, diagonals and drawing classes.", "Shows the canvas in grayscale, picks colors, and adds notes and drawings to it."],
      ["Platforms", "Mac, with iPhone and iPad coming soon.", "Mac, Windows and Linux."],
      ["Price", "Free. Pro with Reference is a one-time purchase.", "Pay what you want for personal use. Commercial work needs a paid license (January 1, 2027)."],
    ],
    sections: [
      ["Keep a few references within reach", "A palette, a sketch and a crop of your current brief often work best as small windows next to the work itself. In Arras, set each to Floating, give it a note or source link, and keep it where you want it. The rest of your desktop can keep its photos or slideshows at another layer."],
      ["Boards of up to 200 pictures", "PureRef puts everything on one canvas that you pan and zoom, and it also runs on Windows and Linux. Arras Pro with Reference makes boards from a folder, a selection of images or the pictures inside a .pur file, up to 200 at a time. Float the whole board, step through it in the Study Window and check values or color while you draw."],
      ["Try an everyday reference setup", "Add two images in Arras. Leave the first on the desktop and set the second to Floating. Enable the Screenshot or PDF command in Settings → General → Menu bar if your reference is a region or page. Use Reference Tools for a crop, flip or note, then save the layout if you want it again tomorrow."],
    ],
    guide: [referenceGuide, "Pin floating reference images on your Mac"],
    sources: [["PureRef product overview", "https://www.pureref.com/"], ["PureRef handbook", "https://www.pureref.com/handbook/features/"], arrasSource],
  },
  "photo-widget-sindre-sorhus": {
    name: "Photo Widget by Sindre Sorhus",
    title: "Arras vs Photo Widget by Sindre Sorhus",
    description: "Compare Arras and Sindre Sorhus’s Photo Widget on Mac: uncropped AppKit windows, Intel + Apple Silicon support, and floating collages vs. WidgetKit.",
    image: "appearance",
    imageAlt: "Custom Arras photo widgets in round, arch and rectangle frames",
    caption: "Independently placed Arras widgets can have different shapes and sizes.",
    rows: [
      ["Photo source", "Add a single photo, a Finder folder, clipboard image, or Photos album.", "Create a widget for a single picture, a slideshow or a Photos album."],
      ["Layout & layers", "Free aspect ratio sizing, editable collages, and Floating depth above apps.", "System widget gallery sizes on the desktop layer."],
      ["Platforms", "Apple Silicon and Intel Macs with macOS 14+. iPhone and iPad are coming soon.", "Available on macOS, iOS and visionOS. The Mac app needs macOS 26 or later and Apple Silicon."],
      ["Price", "Free on the Mac App Store, with optional Arras Pro as a one-time purchase.", "US$6, one-time purchase for all platforms (December 31, 2026)."],
    ],
    sections: [
      ["In the grid or in its own shape", "Photo Widget places a picture in the macOS widget grid, at one of the system’s sizes. Arras gives each picture its own dimensions and position, so a tall portrait can sit beside a wide view and both are shown whole. It’s also free, and runs on macOS 14 and on Intel Macs."],
      ["How to arrange photos as a group", "In Arras, add the photos you want to keep together and drag one onto the other to start a collage. Place a caption near the picture it describes. Move the collage by its background, then adjust one member if the layout needs a little more space."],
      ["If your desktop is usually covered by other apps", "Start with a single photo and choose the Floating layer. It stays above your work while your other photos keep their places on the desktop. A macOS widget stays behind your windows, so you only see it when you clear them away."],
    ],
    guide: [collageGuide, "Make an editable Mac desktop collage"],
    sources: [["Photo Widget by Sindre Sorhus", "https://sindresorhus.com/photo-widget"], arrasSource],
  },
  "photowidget-vatsal": {
    name: "PhotoWidget by Vatsal Vaghasiya",
    title: "Arras vs the open-source PhotoWidget for Mac",
    description: "Compare two MIT-licensed Mac photo widget apps: WidgetKit Fill/Fit grid boxes vs. Arras’s uncropped AppKit windows, collages, and floating layers.",
    image: "slideshow-layers",
    imageAlt: "An uncropped Arras slideshow and a standalone floating photo",
    caption: "A portrait slideshow stays tall while a separate Arras widget floats above apps.",
    rows: [
      ["Show an exact photo", "Import a file directly, or choose a specific photo from your library.", "Choose a particular image or shuffle an album from the widget’s settings."],
      ["Fit the picture", "The window follows the picture’s proportions in Dynamic sizing.", "Fit preserves the picture within a fixed widget; Fill makes the image cover it."],
      ["Desktop integration", "Arrange independent panels, choose their depth and save named setups.", "Add macOS widgets in four standard sizes through Edit Widgets."],
    ],
    sections: [
      ["Four sizes or any size", "Vatsal Vaghasiya’s PhotoWidget adds a picture to the macOS widget grid in one of four sizes, and you choose whether it fits or fills the box. In Arras there’s no box. The frame takes the photo’s shape and you drag a corner until it’s the size you want."],
      ["When the widget should follow the image", "A tall portrait may look best with a tall window, and a panorama may need a much wider one. Arras uses independent windows so those two pieces can be resized and arranged by hand. Set one to Floating if it should stay next to an app while the other remains on the desktop."],
      ["Choose the license and installation you prefer", "Both projects have MIT-licensed source. Arras is free on the Mac App Store, which is where it receives updates; its final direct download stays on GitHub. See each project’s installation instructions for how to install and update the release you choose."],
    ],
    guide: [photosGuide, "Set up uncropped photo widgets"],
    sources: [["PhotoWidget source and documented features", "https://github.com/Vatsal057/PhotoWidget"], ["Arras installation guide", "https://tryarras.tech/#install"], arrasSource],
  },
  "photostickies": {
    name: "PhotoStickies",
    title: "Arras vs PhotoStickies for Mac desktop",
    description: "Compare Arras and PhotoStickies on macOS: editable collages, Finder folder slideshows, GIF/video widgets, and saved setups vs. classic image stickies.",
    image: "appearance",
    imageAlt: "Modern styled Arras photo widgets with custom shapes and frames on a Mac desktop",
    caption: "Arras brings modern macOS 14+ frames, editable collages, slideshows, and saved setups to borderless desktop photos.",
    rows: [
      ["Core focus", "Uncropped photo widgets, editable collages, slideshows, GIF/video, and floating references.", "Classic floating image windows and live webcam/URL image feeds."],
      ["Styling & layout", "Polaroid/Gallery frames, mats, masks, alignment guides, and saved desktop setups.", "Minimal floating frames with basic sizing and opacity."],
      ["Modern macOS", "Built for macOS 14+ (Apple Silicon & Intel) with Shortcuts, updated through the Mac App Store.", "Long-standing utility last updated in 2021 on the Mac App Store."],
    ],
    sections: [
      ["If you liked PhotoStickies’ borderless freedom", "PhotoStickies earned loyal Mac fans by letting you stick any picture anywhere on screen without a fixed widget grid. Arras keeps that same borderless, true-aspect-ratio freedom while adding modern macOS 14+ support, Apple Silicon native performance, editable photo collages, linked Finder folder slideshows, and saved desktop setups."],
      ["Kept up to date", "PhotoStickies was last updated on the Mac App Store in August 2021. It can also show pictures from a webcam or a web address, which Arras doesn’t do. Arras keeps your photos on your Mac, and new versions arrive through the App Store."],
      ["Try a sticky-photo setup in Arras", "Drag any image or transparent PNG onto Arras’s menu bar icon, pick the Plain look, and set Depth to Floating or On Desktop. Lock the position when you want it to stay put across restarts."],
    ],
    guide: [photosGuide, "Pin a photo on your Mac desktop without cropping"],
    sources: [["PhotoStickies on the Mac App Store", "https://apps.apple.com/us/app/photostickies/id447313635?mt=12"], arrasSource],
  },
  "color-widgets": {
    name: "Color Widgets",
    title: "Color Widgets for MacBook vs Arras: Photo Widgets",
    description: "Compare Arras and Color Widgets on Mac: private, uncropped native photo widgets with zero subscription vs. themed cross-device widget packs.",
    image: "collages",
    imageAlt: "Uncropped Arras desktop photo collages with glass and paper styling on macOS",
    caption: "Arras keeps your Mac desktop focused on uncropped photos and collages with no subscription or account.",
    rows: [
      ["Pricing & account", "Free on the Mac App Store; optional one-time Arras Pro; no account or subscription.", "Freemium with subscription/in-app purchases for premium themes and packs."],
      ["Photo proportions", "True aspect ratio windows plus editable live collages and floating depth.", "Fixed WidgetKit grid sizes geared toward themed aesthetic packs."],
      ["Widget scope", "Mac desktop photos, slideshows and references.", "Broad aesthetic widget catalog across iOS, iPadOS, and macOS (clocks, calendars, quotes)."],
    ],
    sections: [
      ["Themed widget suites vs. native photo craft", "Color Widgets is popular for matching iPhone, iPad, and Mac themes with clocks, calendars, and stylized icons. If you specifically want real photographs on your Mac desktop without forced cropping, subscriptions, or accounts, Arras offers independent Mac desktop frames."],
      ["Local privacy and one-time ownership", "Arras stores your photos locally on your Mac with no account sign-in. It is free on the Mac App Store, its source code is open, and the optional Arras Pro unlock is a single one-time purchase rather than a subscription."],
    ],
    guide: [gifGuide, "Put an animated GIF or video on your Mac desktop"],
    sources: [["Color Widgets on the App Store", "https://apps.apple.com/us/app/color-widgets/id1531594277"], arrasSource],
  },
  "screenfloat": {
    name: "ScreenFloat 2",
    title: "Arras vs ScreenFloat 2 for Mac floating references",
    description: "Compare Arras and ScreenFloat 2 on macOS: persistent desktop photo widgets, collages, and pinned snips vs. a dedicated screenshot floating library.",
    image: "slideshow-layers",
    imageAlt: "A floating Arras reference image alongside a desktop slideshow on macOS",
    caption: "Use Arras when your floating references live alongside persistent desktop photos and collages.",
    rows: [
      ["Primary strength", "Desktop photo widgets, editable collages, slideshows, and optional floating references.", "Dedicated screenshot capture, floating shots, OCR/text detection, and Shots Browser."],
      ["Reference tools", "Non-destructive crop, rotate, flip, grayscale, notes, source link, PDF/region capture.", "Annotations, redaction, barcode/text recognition, iCloud sync, and screen recordings."],
      ["Desktop presence", "Four depth layers from Behind Icons to Floating, plus saved desktop setups.", "Focused on temporary and archived floating captures above your work."],
    ],
    sections: [
      ["Dedicated screenshot power tool vs. desktop visual workspace", "ScreenFloat 2 is purpose-built for people who take dozens of screenshots a day and want OCR, annotations, redaction, and an organized Shots Browser synced across devices. Arras is built for keeping visual references, photos, and editable collages as part of your Mac desktop, with optional screen-region capture and PDF pinning when you need them."],
      ["When to pick Arras", "Choose Arras if you want a free, open-source native Mac app from the Mac App Store that handles both everyday desktop photo widgets/collages and floating reference images without switching tools."],
    ],
    guide: [referenceGuide, "Pin a floating reference image above windows on Mac"],
    sources: [["ScreenFloat 2 by Eternal Storms", "https://eternalstorms.at/ScreenFloat/"], arrasSource],
  },
  "apple-freeform": {
    name: "Apple Freeform",
    title: "Arras vs Apple Freeform for Mac desktop moodboards",
    description: "Compare Arras and Apple Freeform on Mac: live editable photo collages directly on your desktop vs. an infinite collaborative whiteboard app.",
    image: "collages",
    imageAlt: "An editable Mac desktop moodboard collage made with Arras",
    caption: "Arras turns your actual Mac desktop into an always-visible editable moodboard.",
    rows: [
      ["Where it lives", "Directly on your Mac desktop (or floating above apps) with no window chrome.", "Inside a standalone Freeform app window you open when brainstorming."],
      ["Editing & canvas", "Editable photo collages with frames, captions, alignment guides, and saved setups.", "Infinite canvas with drawing, sticky notes, shapes, and iCloud collaboration."],
      ["Best fit", "Always-visible desktop moodboards, photo frames, and rotating slideshows.", "Team brainstorming, diagramming, and cross-device Apple whiteboards."],
    ],
    sections: [
      ["Always-visible desktop moodboard vs. whiteboard app", "Apple Freeform is a great free infinite canvas for sketching ideas and collaborating over iCloud, but it stays tucked inside an application window. Arras puts your moodboard directly on your Mac desktop, or floats a compact collage above your active workspace, so your visual references stay visible all day."],
      ["Switch moodboards in one click", "With Arras Saved Setups, you can keep separate desktop moodboards for different projects and switch between them instantly while keeping every photo individually movable and resizable."],
    ],
    guide: [collageGuide, "Make an editable photo collage on your Mac desktop"],
    sources: [["Apple Freeform user guide", "https://support.apple.com/guide/freeform/welcome/mac"], arrasSource],
  },
  "cozy": {
    name: "Cozy",
    title: "Arras vs Cozy for aesthetic Mac desktop widgets",
    description: "Compare Arras and Cozy on Mac: uncropped native photo widgets, live collages, and a free app with optional one-time Pro vs. curated aesthetic theme packs.",
    image: "collages",
    imageAlt: "Aesthetic Mac desktop setup with editable Arras photo collages and framed photos",
    caption: "Arras lets you build an aesthetic Mac desktop around your own uncropped photos and collages.",
    rows: [
      ["Design approach", "Uncropped photo widgets, Polaroid/Gallery frames, and live editable collages.", "Curated aesthetic desktop packages with matching wallpapers, folder icons, and themed widgets."],
      ["Photo flexibility", "Any aspect ratio, Finder folder slideshows, animated GIFs/videos, and Floating depth.", "Stylized retro/postcard frames focused on preset visual themes."],
      ["Pricing & license", "Free on the Mac App Store with MIT-licensed source; optional one-time Arras Pro.", "Commercial aesthetic suite with paid theme/app access."],
    ],
    sections: [
      ["Curated theme packs vs. your own photography", "Cozy is popular on r/macsetups for cohesive one-click aesthetic setups combining matching wallpapers, folder icons, and stylized widgets. Arras is built for people who want their own photographs, artwork, GIFs, and references to stay uncropped and freely arranged, with Polaroid, Gallery, Glass, and Paper looks you can tailor yourself."],
      ["Themes come and go, your photos are yours", "Cozy sells matching wallpapers, icons and widgets. Arras is free and starts from your own pictures. Pick a wallpaper you like, add two or three photos that share a color with it, and give them the same frame. It looks put together, and nobody else has the same one."],
    ],
    guide: ["guides/polaroid-photo-widget-mac-desktop", "Add Polaroid photo widgets to your Mac desktop"],
    sources: [["Cozy for Mac", "https://cozyapp.app/"], arrasSource],
  },
};
