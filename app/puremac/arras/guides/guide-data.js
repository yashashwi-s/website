export const guidePublishedDate = "2026-11-06";

// Most guides share the 1470 × 956 captures in features/. A guide can use another real image with `shot`.
export function guideImage({ image, shot }) {
  return shot ?? { src: `/puremac/arras/features/${image}.webp`, width: 1470, height: 956 };
}

export const guides = {
  "photo-on-mac-desktop-without-cropping": {
    title: "Put a Photo on Your Mac Desktop Without Cropping",
    description: "Add an uncropped photo widget to your Mac desktop at its true aspect ratio. Keep portraits tall and panoramas wide without changing your wallpaper.",
    updated: "2026-11-25",
    image: "slideshow-layers",
    alt: "A tall portrait photo slideshow and a separate floating photo widget at their natural proportions on a Mac desktop",
    caption: "A portrait slideshow and a separate floating photo at their true aspect ratios on a real Mac desktop.",
    sections: [
      {
        id: "wallpaper-vs-widget",
        title: "Desktop wallpaper vs. desktop photo widget",
        paragraphs: [
          "There are two different ways people try to put a photo on a Mac desktop without cropping. If you want one image to fill your entire screen background, open System Settings → Wallpaper and change Fill Screen to Fit to Screen (which prevents cropping by adding colored bars on the sides). If you want to keep your wallpaper and place one or more uncropped photos on top of it as widgets, Apple’s built-in Photos widget forces every picture into a fixed square or rectangular WidgetKit grid and automatically crops tall portraits and wide panoramas.",
          "Arras solves the desktop widget side of the problem. Every Arras widget is an independent native AppKit window that matches your image’s true aspect ratio, so portraits stay tall, panoramas stay wide, and nothing gets sliced off by a widget grid."
        ]
      },
      {
        id: "add",
        title: "Add the original photo from Finder or Photos",
        paragraphs: [
          "Open Arras from the menu bar and choose Add → Add Photos or Videos, or drag an image file directly onto the Arras menu bar icon. You can also choose Add → Try an Example to start with bundled artwork and swap in your own image later with Photo Tools → Replace Image.",
          "Arras copies imported media into its local library on your Mac, so your desktop widget keeps displaying even if you move or reorganize the original file in Finder."
        ]
      },
      {
        id: "fit",
        title: "Resize at the photo’s natural proportions",
        paragraphs: [
          "Drag anywhere on the photo to move it across your desktop. Hover a corner and drag to resize smoothly while locking its original aspect ratio. Hold Shift while dragging to constrain movement to one axis, or hold Command to temporarily disable edge snapping.",
          "Choose the Plain or Thin Frame look in Appearance when you want the uncropped image to stay front and center. Masks (circle, squircle, arch) and Reference Tools crops are completely optional. For multi-photo slideshows, keep Dynamic sizing enabled so each picture keeps its own natural proportions instead of cropping to a Fixed box."
        ]
      },
      {
        id: "place",
        title: "Pin the photo to your desktop or float it above apps",
        paragraphs: [
          "In Arras Settings, choose a depth layer for each widget: Behind Icons, On Desktop, Above Widgets, or Floating. Set Depth to On Desktop to keep the photo beside your files, or use Lock Position so stray clicks never nudge it out of place. Save your layout as a named Setup before experimenting with a new arrangement."
        ]
      }
    ]
  },
  "mac-desktop-collage": {
    title: "Make a Photo Collage on Your Mac Desktop",
    description: "Make a photo collage that lives on your Mac desktop. Move, resize or swap any picture later, add captions and choose a glass or paper background.",
    updated: "2026-12-31",
    image: "collages",
    alt: "A paper collage and a transparent collage with individually framed photos and editable captions on a real Mac desktop",
    caption: "Paper and transparent editable collages captured on a real Mac desktop with sample photos.",
    sections: [
      {
        id: "create",
        title: "Build a group you can keep editing",
        paragraphs: [
          "Most collage makers export a single flattened JPEG, which means changing one photo or adjusting spacing forces you to rebuild the whole image. In Arras, choose Add → Create Collage in Settings (or drag one desktop photo onto another) to build a live collage directly on your Mac desktop.",
          "Pick System Glass, White Polaroid, Gallery, Ink, or Transparent as your collage style. Drag the collage background to move the entire group together, or drag any individual photo inside it to reposition, resize, or detach it."
        ]
      },
      {
        id: "arrange",
        title: "Align, style, and label each member",
        paragraphs: [
          "Hover a photo’s corner to resize it; the collage backdrop automatically grows and shrinks to fit while nearby alignment guides keep edges crisp. Select multiple rows in Settings to align, distribute, or nudge photos cleanly.",
          "Use Copy Appearance to apply a frame, mat, shadow, or tilt from one photo to another without overwriting its image or placement. Add a collage caption or place free-standing text labels with custom fonts. Depth and Space pinning belong to the collage group, while detached members keep their own standalone values."
        ]
      },
      {
        id: "save",
        title: "Save setups and portable .arras backups",
        paragraphs: [
          "Save your finished collage as a named Setup in Setups so you can switch between work, creative, and personal desktops anytime. Session Undo/Redo covers movement, resizing, and membership edits, and Export Backup writes a portable .arras archive with your layout and stored media."
        ]
      },
      {
        id: "wallpaper",
        title: "Just need a collage wallpaper?",
        paragraphs: [
          "If you want one flat picture for your background, you don’t need an app. Our free collage maker runs in your browser and downloads a wallpaper at the exact size of your MacBook screen."
        ],
        links: [
          { href: "/macbook-collage-maker", label: "Make a MacBook collage wallpaper" },
          { href: "/guides/how-to-make-a-collage-on-mac", label: "Five free ways to make a collage on a Mac" }
        ]
      }
    ]
  },
  "reference-images-on-mac-desktop": {
    title: "Keep an Image Always on Top on Mac",
    description: "Float a photo, screenshot or PDF page above every window on your Mac, free with Arras. Useful for drawing references, designs and notes.",
    updated: "2026-11-25",
    image: "appearance",
    alt: "Independently shaped photo references and transparent collages on a real Mac desktop",
    caption: "Independent photo widgets and transparent collages on a Mac desktop; any widget or collage can be set to Floating depth.",
    sections: [
      {
        id: "float",
        title: "Float a photo above your open apps",
        paragraphs: [
          "Add any image in Arras, then right-click the Arras menu bar icon → Widgets → select your photo → Float Above Windows (or set Depth to Floating in Settings). Because Arras widgets are non-activating AppKit windows, scrolling to adjust opacity or viewing a floating reference never steals keyboard focus from your editor or design app.",
          "Resize from any corner and lock its position once placed. For multiple references, such as a color palette, typography sample, and layout screenshot, group them into a collage and set the collage’s depth to Floating. Choose Pin to this Space if you only want the reference on your current desktop Space."
        ]
      },
      {
        id: "context",
        title: "Non-destructive Reference Tools, screenshots, and PDFs",
        paragraphs: [
          "On Mac, the regular grid, grayscale, two-value notan, squint, mirror, palette, measuring and fixed-time drawing are free. Pro with Reference adds the floating Study Window, boards, three to five values, a color picker, Set as Unit, square and diagonal grids and drawing classes.",
          "Open Tools → Reference Tools to apply non-destructive crop, quarter-turn rotation, horizontal/vertical flips, or grayscale (handy for checking tonal values), plus attach notes and a source link without modifying the stored original.",
          "In Settings → General → Menu bar, turn on Paste as Widget, Capture Screen Region, and Add PDF Page to turn clipboard images, screen snips, or a PDF diagram directly into a floating reference. Screen-region capture uses macOS Screen Recording permission; ordinary local photo widgets need neither Accessibility nor Full Disk Access."
        ]
      },
      {
        id: "reuse",
        title: "Privacy and reusable project setups",
        paragraphs: [
          "Save each project’s references as a named Setup so you can swap workspaces in one click, or toggle all widgets instantly with your global keyboard shortcut. Before sharing your screen in a call or recording, hide private widgets manually (screen-capture exclusion is a compatibility request and modern recorders may still include visible windows)."
        ]
      }
    ]
  },
  "fix-mac-desktop-photo-widget-black-and-white": {
    title: "Why Mac Widgets Turn Black and White, and the Fix",
    description: "Mac widgets fade to black and white when you click into an app. Set Dim widgets on desktop to Never in System Settings to keep them in color.",
    updated: "2026-12-31",
    image: "appearance",
    alt: "Full-color Mac desktop photo widgets with Arras staying vivid beside open app windows",
    caption: "Arras photos keep their color whichever app is in front.",
    quickAnswer: "macOS dims desktop widgets when you click into an app. Open System Settings → Desktop & Dock → Widgets and set Dim widgets on desktop to Never. On macOS 27 the Photos widget also has its own Always Display In Full Color switch. On older versions the main setting is called Widget style, and the choice is Full-color.",
    howToName: "How to stop Mac widgets turning black and white",
    sections: [
      {
        id: "why-monochrome",
        title: "Why your widgets lose their color",
        paragraphs: [
          "macOS switches desktop widgets to monochrome while an app is in front, so they blend into the wallpaper. Click the desktop and the color returns. That suits a clock. It’s less welcome on a photo of your family."
        ]
      },
      {
        id: "system-settings-fix",
        title: "Keep every widget in color",
        paragraphs: [
          "One setting covers all desktop widgets."
        ],
        steps: [
          { name: "Open Desktop & Dock", text: "Choose Apple menu → System Settings, then click Desktop & Dock in the sidebar." },
          { name: "Find Widgets", text: "Scroll down to the Widgets section." },
          { name: "Turn dimming off", text: "Set Dim widgets on desktop to Never. On older versions of macOS, set Widget style to Full-color." }
        ]
      },
      {
        id: "settings-explained",
        title: "What the three choices do",
        paragraphs: [
          "Automatically switches between monochrome and color. Always keeps widgets monochrome. Never keeps them in color. On older versions these are Automatic, Monochrome and Full-color."
        ]
      },
      {
        id: "arras-full-color",
        title: "Keep only your photos in color",
        paragraphs: [
          "On macOS 27, Apple’s Photos widget can stay bright while the others fade. Control-click it, choose Edit “Photos” and turn on Always Display In Full Color.",
          "Earlier versions have one setting for every widget. Arras photos are ordinary windows instead of macOS widgets, so they stay in color whichever setting you choose, on macOS 14 and later. They also keep their own shape instead of being cropped."
        ],
        links: [
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add or change a photo widget on Mac" },
          { href: "/vs/apple-photos-widget", label: "Compare Arras and Apple’s Photos widget" }
        ]
      }
    ]
  },
  "animated-gif-and-video-on-mac-desktop": {
    title: "How to Put a GIF or Video on Your Mac Desktop",
    description: "Pin animated GIFs, APNGs, and muted local videos directly on your Mac desktop alongside still photos using native Core Animation playback.",
    updated: "2026-12-31",
    image: "slideshow-layers",
    alt: "Arras desktop photo and motion widgets arranged cleanly on a macOS wallpaper",
    caption: "Combine still photos, slideshows, animated GIFs/APNGs, and muted local videos on one desktop.",
    quickAnswer: "Apple’s built-in Photos widget cannot play GIFs or videos because WidgetKit only renders static snapshots. In Arras, drag a local GIF, APNG, or video file onto the menu bar icon to loop it natively at its true aspect ratio.",
    howToName: "How to put an animated GIF or muted video on a Mac desktop",
    sections: [
      {
        id: "why-native-fails",
        title: "Why the built-in widget shows still photos",
        paragraphs: [
          "macOS WidgetKit widgets are designed for static snapshots refreshed on a system timeline, so Apple’s built-in Photos widget cannot animate GIFs or play looping video clips on your desktop. Even if you import a GIF into an Apple Photos album, the native widget only displays a frozen first frame.",
          "Arras renders animated GIF and APNG files through macOS Core Animation and supports muted local video widgets alongside still photos. All media stays stored locally on your Mac with no browser engine, streaming URLs, or cloud account required."
        ]
      },
      {
        id: "add-motion",
        title: "Add a GIF, APNG, or local video widget",
        paragraphs: [
          "You can style animated widgets with the same frames, corner radius, opacity, masks, and depth layers (Behind Icons, On Desktop, Above Widgets, or Floating) as still photographs, or combine them with still images inside an editable desktop collage."
        ],
        steps: [
          { name: "Import the animated file", text: "Open Arras from the menu bar and choose Add → Add Photos or Videos, or drag a local GIF, APNG, or video file directly onto the Arras menu bar icon." },
          { name: "Position and resize without cropping", text: "Drag the widget anywhere on your desktop and resize from any corner while keeping the clip’s natural aspect ratio." },
          { name: "Pick depth and framing", text: "Open Settings to choose a frame or Plain look, set Depth to On Desktop or Floating, and lock its position once placed." }
        ]
      },
      {
        id: "battery-and-motion",
        title: "MacBook battery life, Reduce Motion, and fullscreen hiding",
        paragraphs: [
          "Muted local video widgets in Arras automatically pause when hidden, when fully covered by another application window, and whenever macOS Low Power Mode is active.",
          "To keep your workspace distraction-free during presentations or video calls, enable automatic fullscreen hiding and conferencing-app hiding in Settings → Privacy. Arras also respects macOS Reduce Motion for interface transitions and slideshow crossfades."
        ],
        links: [
          { href: "/guides/mac-desktop-collage", label: "Build an editable desktop collage" },
          { href: "/guides/best-mac-desktop-photo-widget-apps", label: "Compare Mac photo widget apps" }
        ]
      }
    ]
  },
  "mac-desktop-slideshow-from-finder-folder": {
    title: "Play a Finder Folder as a Slideshow on Mac",
    description: "Select photos in Finder and press Option-Command-Y for a quick slideshow, or keep a folder playing on your Mac desktop while you work.",
    updated: "2026-12-29",
    shot: { src: "/puremac/arras/2.6/mac-slides.webp", width: 1280, height: 1060 },
    alt: "Slideshow timing, order and size controls in Arras on a Mac",
    caption: "Choose the order, the pace and the sizing for each slideshow.",
    quickAnswer: "Select the photos in Finder and press Option-Command-Y to play them as a Quick Look slideshow. It closes when you’re done looking. To keep a folder playing on your desktop while you work, link it to a slideshow in Arras.",
    howToName: "How to make a Mac desktop slideshow from a Finder folder",
    sections: [
      {
        id: "finder-quick-look-vs-desktop",
        title: "Play it once with Quick Look",
        paragraphs: [
          "Open the folder, press Command-A to select everything, then press Option-Command-Y. You can also press the Space bar, click the Full Screen button and then Play. Use the arrow keys to step through, and Space or Escape to close.",
          "Quick Look is made for a quick pass through your pictures. It fills the screen, so you can’t work beside it."
        ]
      },
      {
        id: "folder-vs-photos",
        title: "Keep a folder playing on the desktop",
        paragraphs: [
          "Apple’s Photos widget works from your Photos library, so it can’t play a Finder folder. Arras can link to one. Add or remove pictures in the folder and the slideshow follows."
        ],
        steps: [
          { name: "Link the folder", text: "In Arras, choose Add → Linked Folder… and select the folder. Arras asks for access to that folder only." },
          { name: "Place it", text: "Drag the slideshow into position and resize it from a corner." },
          { name: "Set the pace", text: "Open Edit Slideshow to choose the order and how often the picture changes." }
        ]
      },
      {
        id: "timing-and-sizing",
        title: "Mixing portraits and landscapes",
        paragraphs: [
          "Choose Dynamic sizing and each picture keeps its own shape and position, with nothing cropped. Choose Fixed when you’d rather every picture fill the same frame.",
          "Change pictures on a timer, by double-clicking, or from the menu bar. Arras keeps a local copy of the pictures, so the slideshow still works when the folder’s drive isn’t connected."
        ],
        links: [
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add or change a photo widget on Mac" },
          { href: "/guides/animated-gif-and-video-on-mac-desktop", label: "Put a GIF or video on the desktop" },
          { href: "/guides/mac-as-digital-photo-frame", label: "Use a Mac as a digital photo frame" }
        ]
      }
    ]
  },
  "single-photo-on-mac-desktop-without-album": {
    title: "Pin a Picture to Your Mac Desktop, No Album",
    description: "Pin one picture to your Mac desktop straight from Finder or the clipboard. You don’t need to make a one-photo album in Apple Photos.",
    updated: "2026-12-31",
    image: "collages",
    alt: "Individual uncropped desktop photo widgets styled with frames and mats on macOS",
    caption: "Place any single photo directly from Finder, Photos, or your clipboard with zero album workarounds.",
    quickAnswer: "Apple’s built-in Photos widget requires creating a dedicated one-photo album in Apple Photos. With Arras, drop any single image from Finder onto the menu bar icon, or paste it straight from your clipboard, to pin it uncropped on your desktop.",
    howToName: "How to put a single photo on a Mac desktop without an Apple Photos album",
    sections: [
      {
        id: "no-album-workaround",
        title: "Skip making an album for one picture",
        paragraphs: [
          "Apple’s built-in macOS Photos widget has no file picker and no option to select one individual image. To show a single picture with Apple’s widget, you have to import it into Apple Photos, create a dedicated one-photo album, and point the widget to that album. Even after all that, macOS still crops it into a rigid square or rectangular WidgetKit box and dims it to monochrome when another app is active.",
          "With Arras, you can place any individual JPEG, PNG, HEIC, TIFF, WebP, or GIF straight onto your desktop without touching Apple Photos at all."
        ],
        steps: [
          { name: "Drop or paste your single image", text: "Drag any photo from Finder onto the Arras menu bar icon, use Add → Add Photos or Videos, or enable Paste as Widget in Settings to place a copied image directly from your clipboard." },
          { name: "Place and resize at true proportions", text: "Drag the photo into position and resize from any corner while keeping its original aspect ratio intact." },
          { name: "Style and lock the widget", text: "Pick a look in Appearance (Plain, Thin Frame, Print, Soft Shadow, Dark Mat, or Warm Paper) and lock its position so stray clicks never move it." }
        ]
      },
      {
        id: "style-and-lock",
        title: "Frame it, place it, and lock it in place",
        paragraphs: [
          "Fine-tune mat width, corner radius, border stroke, shadow, opacity, or subtle tilt (−12° to +12°) right from Appearance controls. Choose Behind Icons, On Desktop, Above Widgets, or Floating depending on whether the photo should live beside your files or stay visible above your open windows.",
          "Right-click the widget to lock its position so it stays anchored across macOS restarts and display reconnects."
        ]
      },
      {
        id: "replace-and-backup",
        title: "Swap the photo later without redoing your layout",
        paragraphs: [
          "Arras copies your imported photo into its local library on your Mac, so moving, renaming, or tidying up the original file in Finder never leaves a broken desktop widget. When you want a fresh picture in the exact same spot, open Photo Tools → Replace Image to swap the photo while preserving your frame, size, mat, and screen coordinates.",
          "If you ever want to reuse the same frame look on a second picture, click Copy Appearance instead of recreating your settings by hand."
        ],
        links: [
          { href: "/guides/photo-on-mac-desktop-without-cropping", label: "Put a photo on Mac without cropping" },
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add & edit photo widgets on MacBook" }
        ]
      }
    ]
  },
  "pin-transparent-png-screenshot-or-pdf-on-mac-desktop": {
    title: "Pin a PNG, Screenshot or PDF to Your Mac Desktop",
    description: "Place transparent PNG stickers, one-time screen-region captures, or imported PDF pages directly on your Mac desktop or floating above apps.",
    updated: "2026-12-03",
    image: "appearance",
    alt: "Custom shaped and borderless Mac desktop image widgets arranged on macOS",
    caption: "Pin transparent PNGs with alpha preserved, quick screen snips, or reference PDF pages anywhere on your Mac.",
    quickAnswer: "Drop any transparent PNG onto Arras’s menu bar icon with the Plain look to keep its cutout alpha channel on your wallpaper. For screenshots or PDF pages, enable Capture Screen Region, Add PDF Page, and Paste as Widget in Settings → General → Menu bar.",
    howToName: "How to pin a transparent PNG, screenshot, or PDF page on a Mac desktop",
    sections: [
      {
        id: "transparent-png",
        title: "Transparent PNG stickers with full alpha preservation",
        paragraphs: [
          "Most desktop photo widgets flatten images onto an opaque white or gray card, which spoils stickers, logos and cutouts. Arras preserves full PNG alpha transparency on import so cutouts sit directly on your wallpaper, or float cleanly above your editor—with zero boxy background.",
          "Choose the Plain look in Appearance with no mat or border, then adjust opacity or slight tilt if you want a subtle graphic accent beside your desktop icons."
        ]
      },
      {
        id: "screenshot-and-pdf",
        title: "Capture a screen region or import a PDF page",
        paragraphs: [
          "When you need to pin a chart, receipt, color palette, keyboard-shortcut cheat sheet, or architecture diagram from a PDF, you do not have to export a temporary PNG first:"
        ],
        steps: [
          { name: "Enable menu bar capture commands", text: "Open Settings → General → Menu bar in Arras and turn on Capture Screen Region, Add PDF Page, and Paste as Widget." },
          { name: "Capture or pick your page", text: "Choose Add → Capture Screen Region to snip any area of your screen, or Add → Add PDF Page to select a specific page from a local PDF." },
          { name: "Float and annotate non-destructively", text: "Set Depth to Floating so the snip or PDF stays above your browser or code editor, and use Tools → Reference Tools to crop, rotate, flip, check grayscale values, or attach a note and source link." }
        ]
      },
      {
        id: "permissions-and-cleanup",
        title: "Minimal permissions and easy cleanup",
        paragraphs: [
          "Importing transparent PNGs, pasted clipboard images, and local PDF pages requires neither Screen Recording nor Full Disk Access. macOS only asks for Screen Recording permission if you use the optional Capture Screen Region command, and Arras never records your screen continuously.",
          "When a temporary reference is no longer needed, dismiss it from the menu bar or Settings, or keep separate setups for work references and personal desktop art so you can clear your screen in one click before a presentation."
        ],
        links: [
          { href: "/guides/reference-images-on-mac-desktop", label: "Pin floating reference images on Mac" },
          { href: "/vs/screenfloat", label: "Compare Arras vs ScreenFloat 2" }
        ]
      }
    ]
  },
  "best-mac-desktop-photo-widget-apps": {
    title: "Best Photo Widget Apps for Mac, Compared (2026)",
    description: "Apple’s Photos widget, Arras, Photo Widget, Smart Photo Widget, WidgetWall and PureRef compared: what each does best, what it costs and who it suits.",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/mac-desktop.webp", width: 1440, height: 900 },
    alt: "A Mac desktop with photos in walnut, gallery white and brass frames, instant prints, a stamp and a dog sticker",
    caption: "Arras on a Mac desktop. Every photo keeps its own shape and frame.",
    quickAnswer: "For an album in the macOS widget grid, use Apple’s Photos widget. For photos in their own shape, collages and Finder folders, use Arras, which is free. For clocks and calendars alongside photos, look at WidgetWall. For a large zoomable reference board, use PureRef.",
    sections: [
      {
        id: "quick-pick",
        title: "Which Mac photo widget app fits your setup?",
        paragraphs: [
          "The best Mac desktop photo widget app depends on what you actually want on your screen: a picture inside Apple’s system widget grid, an all-in-one utility dashboard, a zoomable artist canvas, or uncropped photos and editable collages directly on your wallpaper.",
          "Apple’s built-in Photos widget is free and pre-installed on macOS Sonoma and later for rotating an Apple Photos album inside the WidgetKit grid. Photo Widget by Sindre Sorhus is a clean, lightweight WidgetKit app for single photos and albums across Apple Silicon Mac, iPhone, iPad, and Vision Pro. Smart Photo Widget adds automatic subject framing, date overlays, and filters for photo collections.",
          "If you run an Intel Mac, keep photos in regular Finder folders rather than Apple Photos, or want tall portraits and wide panoramas to keep their true proportions without cropping, you will quickly run into WidgetKit’s system limits and need a native AppKit desktop app."
        ],
        table: {
          head: ["App", "Best for", "Price"],
          rows: [
            ["Photos widget by Apple", "An album in the widget grid", "Included with macOS"],
            ["Arras", "Photos in their own shape, collages and folder slideshows", "Free. Arras Pro is an optional one-time purchase"],
            ["Photo Widget", "A single photo or album in a system widget", "US$6 once. Needs macOS 26 and Apple silicon"],
            ["Smart Photo Widget", "Automatic framing and date overlays", "Free to download. Premium is US$2.99 a year or US$14.99 once"],
            ["WidgetWall", "Photos beside clocks, notes and games", "Free to start. Premium from US$1.99 a month"],
            ["PureRef", "Large reference boards for artists", "Choose what you pay for personal use"]
          ]
        }
      },
      {
        id: "free",
        title: "Which ones are free?",
        paragraphs: [
          "Apple’s Photos widget and Arras are free to keep using. WidgetWall and Smart Photo Widget are free to download and sell more inside the app. We checked these prices on the US App Store and the makers’ websites on December 31, 2026."
        ]
      },
      {
        id: "beyond-grid",
        title: "When you outgrow macOS’s fixed widget grid",
        paragraphs: [
          "Every WidgetKit photo app, including Apple’s own Photos widget, shares three macOS platform constraints: fixed Small, Medium, or Large rectangular aspect ratios that crop non-matching images, desktop-only placement behind all open app windows (often dimmed to monochrome when an app is active), and static timeline snapshots that cannot animate GIFs, loop videos, or host live multi-photo collages.",
          "WidgetWall is a strong choice if you want a broad desktop suite with clocks, timers, notes, and calendars alongside photos. Cozy focuses on curated aesthetic theme packs with matching wallpapers and folder icons. PureRef is the cross-platform standard for illustrators and 3D artists who need a dedicated zoomable infinite reference canvas across Mac, Windows, and Linux.",
          "Arras is built specifically for Mac users who want uncropped photos at their true aspect ratio, editable desktop collages with independent member resizing, linked Finder folder and Photos album slideshows, transparent PNGs, animated GIFs and muted videos, and optional Floating references—running natively on both Apple Silicon and Intel Macs (macOS 14+)."
        ]
      },
      {
        id: "pricing-and-privacy",
        title: "Pricing models, open-source trust, and local photo privacy",
        paragraphs: [
          "Before installing a desktop widget app that reads your personal photos, check two things: how it charges and where your images live. Several popular cross-device widget suites rely on recurring subscriptions or in-app pack unlocks, and some require cloud accounts.",
          "Arras stores photos locally unless you turn on private iCloud sync. It has no account or advertising. It is free on the Mac App Store as Arras: Photo Widgets: a sandboxed app that collects no data, with its source code open under the MIT License on GitHub. Everything Arras already did stays free. Arras Pro is optional, a one-time purchase that adds Desktop Decorations, Film Lab, Hanging Frames, Frame Materials and Googly Eyes styles. No subscription is involved."
        ],
        links: [
          { href: "/security", label: "Read Arras security, privacy & notarization" },
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Step-by-step MacBook setup guide" }
        ]
      },
      {
        id: "next-steps",
        title: "Compare specific apps side by side",
        paragraphs: [
          "Every head-to-head comparison below includes a feature table, primary vendor sources, and a direct note on when the other app is the better choice for your workflow:"
        ],
        links: [
          { href: "/vs/apple-photos-widget", label: "Arras vs Apple Photos Widget" },
          { href: "/vs/photo-widget-sindre-sorhus", label: "Arras vs Sindre Sorhus Photo Widget" },
          { href: "/vs/smart-photo-widget", label: "Arras vs Smart Photo Widget" },
          { href: "/vs/widgetwall", label: "Arras vs WidgetWall" },
          { href: "/vs/pureref", label: "Arras vs PureRef" },
          { href: "/vs/cozy", label: "Arras vs Cozy" },
          { href: "/vs/color-widgets", label: "Arras vs Color Widgets" },
          { href: "/vs/photostickies", label: "Arras vs PhotoStickies" },
          { href: "/vs/screenfloat", label: "Arras vs ScreenFloat 2" },
          { href: "/vs/apple-freeform", label: "Arras vs Apple Freeform" }
        ]
      }
    ]
  },
  "how-to-add-photo-widgets-on-macbook": {
    title: "Add, Change or Remove a Photo Widget on Mac",
    description: "Add a photo widget to your Mac or MacBook desktop, choose its album, change or resize it, remove it, and fix one that looks gray or is missing.",
    updated: "2026-12-31",
    image: "collages",
    alt: "Photo widgets and editable collages arranged on a MacBook desktop using Arras",
    caption: "Arras photo widgets and editable collages on a MacBook desktop. Each photo keeps its own shape.",
    quickAnswer: "Control-click the desktop, choose Edit Widgets, search for Photos and drag the Album widget onto the desktop. To choose its album, Control-click the widget and choose Edit “Photos”. To remove it, open Edit Widgets again and click the widget’s Remove button. Apple’s widget crops photos to fixed sizes. To show one whole picture straight from Finder, use a photo widget app such as Arras, which is free.",
    howToName: "How to add a photo widget on Mac and MacBook",
    sections: [
      {
        id: "built-in-method",
        title: "Add Apple’s Photos widget",
        paragraphs: [
          "Photos comes with macOS Sonoma and later. It suits an album you already keep in Apple Photos, lined up beside Calendar or Weather."
        ],
        steps: [
          { name: "Open the widget gallery", text: "Control-click the desktop wallpaper (two-finger tap on a trackpad) and choose Edit Widgets." },
          { name: "Place a Photos widget", text: "Search for Photos and drag Album onto the desktop to choose what it shows. Featured picks photos for you." },
          { name: "Choose the album", text: "Control-click the widget, choose Edit “Photos”, and pick the album it should show." }
        ]
      },
      {
        id: "change-photo",
        title: "Change the photo or album",
        paragraphs: [
          "For Apple’s widget, Control-click it, choose Edit “Photos” and select another album. It works from your Photos library, so to keep one particular picture on screen, make an album with only that photo in it.",
          "In Arras, right-click the menu bar icon, open the photo’s submenu and choose Replace Image…. The new picture takes over the same spot, size and frame."
        ],
        links: [
          { href: "/guides/change-photo-widget-on-mac", label: "No option to edit the widget? Here’s why" }
        ]
      },
      {
        id: "edit-or-resize",
        title: "Resize a photo widget",
        paragraphs: [
          "Control-click Apple’s widget and choose a different size. The sizes are fixed, and photos are cropped to fit them.",
          "An Arras photo resizes freely. Drag any corner and it keeps its proportions, so a portrait stays tall and a panorama stays wide."
        ]
      },
      {
        id: "remove",
        title: "Remove a photo widget",
        paragraphs: [
          "Control-click the wallpaper, choose Edit Widgets, then click the Remove button on the widget. To hide every widget for now, open System Settings → Desktop & Dock → Widgets and turn off Show Widgets: On Desktop.",
          "To remove an Arras photo, right-click it and choose Remove. Your original file stays where it is."
        ]
      },
      {
        id: "not-working",
        title: "Photo widget not working?",
        paragraphs: [
          "It turned gray or black and white. In System Settings → Desktop & Dock → Widgets, set Dim widgets on desktop to Never. On macOS 27 you can also Control-click the widget, choose Edit “Photos” and turn on Always Display In Full Color.",
          "It disappeared. In the same place, check that Show Widgets: On Desktop is on.",
          "It shows the wrong pictures or a blank tile. Open Photos and check that the album still exists and its pictures have downloaded, then choose the album again with Edit “Photos”."
        ],
        links: [
          { href: "/guides/fix-mac-desktop-photo-widget-black-and-white", label: "More on black and white widgets" }
        ]
      },
      {
        id: "arras-method",
        title: "Add an uncropped photo from Finder",
        paragraphs: [
          "Arras puts a single picture on your desktop in its own shape. It doesn’t need an album or an account, and it’s free on the Mac App Store."
        ],
        steps: [
          { name: "Install Arras", text: "Get Arras from the Mac App Store and open it. Its icon appears in the menu bar." },
          { name: "Add a picture", text: "Drag a JPEG, PNG, HEIC, WebP or GIF onto the menu bar icon, or choose Add → Add Photos or Videos." },
          { name: "Place it", text: "Drag the photo where you want it and resize it from a corner. Choose a frame in Appearance, or leave it plain." }
        ],
        links: [
          { href: "/guides/mac-desktop-slideshow-from-finder-folder", label: "Turn a Finder folder into a slideshow" }
        ]
      },
      {
        id: "macbook-tips",
        title: "On a MacBook with an external display",
        paragraphs: [
          "Arras remembers where each photo sits on each display. Unplug the monitor and its photos hide; plug it back in and they return to the same place.",
          "To clear photos away during calls or in full-screen apps, open Settings → Privacy in Arras."
        ],
        links: [
          { href: "/guides/best-mac-desktop-photo-widget-apps", label: "Compare Mac photo widget apps" },
          { href: "/support", label: "Get setup help" }
        ]
      }
    ]
  },
  "polaroid-photo-widget-mac-desktop": {
    title: "Polaroid-Style Photo Widgets for Mac",
    description: "Style Mac desktop photos with instant-photo Polaroid frames, handwritten-style captions, subtle tilt, and editable photo walls using Arras.",
    updated: "2026-12-03",
    shot: { src: "/puremac/arras/2.6/mac-film-lab.webp", width: 1440, height: 900 },
    alt: "Film Lab settings in Arras beside three instant prints on a Mac desktop",
    caption: "Film Lab in Arras Pro develops instant prints. The Print look is free.",
    quickAnswer: "Add your photos in Arras, open Appearance in Settings, and pick the Print or Warm Paper look (or White Polaroid for a collage). Add a subtle −4° to +5° tilt and a short caption, then use Copy Appearance to match every print in one click.",
    howToName: "How to add Polaroid photo widgets to your Mac desktop",
    sections: [
      {
        id: "polaroid-look",
        title: "Give any photo an instant print frame",
        paragraphs: [
          "Instant-photo borders look best when the proportions of the photograph stay intact instead of being squeezed into a rigid system widget box. Arras lets you frame portraits, squares, and wide prints with a crisp paper mat and soft two-layer drop shadow that sits naturally over your wallpaper."
        ],
        steps: [
          { name: "Import your favorite photos", text: "Drag one or more pictures from Finder onto the Arras menu bar icon, or choose Add → Add Photos or Videos." },
          { name: "Pick a Polaroid paper look", text: "Open Appearance in Arras Settings and choose Print or Warm Paper for standalone frames, or start with White Polaroid inside an editable collage." },
          { name: "Dial in mat width, shadow, and tilt", text: "Adjust the mat width, corner radius, border stroke, and a subtle tilt between −4° and +5° (Arras supports −12° to +12°) so the cluster feels like real prints pinned beside your workspace." }
        ]
      },
      {
        id: "captions-and-wall",
        title: "Add captions and group prints into an editable photo wall",
        paragraphs: [
          "Drag one Polaroid photo onto another to form a live editable collage, then add a collage caption or place free-standing text labels with custom fonts for dates, trips, or short notes. Unlike flattened collage images, every print inside the wall stays individually movable and resizable.",
          "Use Copy Appearance to apply your Polaroid mat, shadow, and border style to every photo in one click without replacing their images or placement. When you finish arranging your photo wall, save it in Setups (or export a portable .arras backup) so you can switch to a minimalist work desktop for calls and restore your Polaroid wall right after."
        ],
        links: [
          { href: "/guides/mac-desktop-collage", label: "Build an editable Mac desktop collage" },
          { href: "/vs/cozy", label: "Compare Arras vs Cozy for aesthetic Mac setups" }
        ]
      }
    ]
  },
  "open-pur-file-on-mac": {
    title: "Open a PureRef .pur File on Mac",
    description: "Open a .pur board with PureRef for Mac, or bring its embedded PNG and JPEG pictures into an Arras board. What each one keeps, and what it leaves out.",
    updated: "2026-12-29",
    image: "appearance",
    alt: "Independently shaped photo references and transparent collages on a real Mac desktop",
    caption: "Reference pictures placed on a Mac desktop with Arras.",
    quickAnswer: "A .pur file is a PureRef board, so PureRef for Mac opens it complete, with its layout and notes. Arras Pro with Reference can import the PNG and JPEG pictures stored inside a .pur file onto a board of its own. It doesn’t import the layout, drawings or text notes.",
    howToName: "How to import pictures from a .pur file into Arras",
    sections: [
      {
        id: "pureref",
        title: "Open the whole board in PureRef",
        paragraphs: [
          "If you need the board exactly as it was arranged, install PureRef for Mac and open the file there. It is the only one of the two that reads the layout, drawings and notes, or that can save changes back to the .pur file."
        ]
      },
      {
        id: "arras",
        title: "Bring the pictures into Arras",
        paragraphs: [
          "Use this when you want the pictures more than the arrangement: to float them above your drawing app, check their values or keep some on the desktop. Boards and .pur import need Arras Pro with Reference, a one-time purchase."
        ],
        steps: [
          { name: "Make a board", text: "In Arras, open Reference and choose New Board…." },
          { name: "Choose the file", text: "Select the .pur file. Arras copies out the PNG and JPEG pictures stored inside it." },
          { name: "Float it", text: "Choose Float Board to keep the set above your drawing app, or open one picture in Study Window." }
        ],
        links: [
          { href: "/reference", label: "See Reference for artists" },
          { href: "/pro", label: "Compare what’s free and what’s paid" }
        ]
      },
      {
        id: "limits",
        title: "If some pictures are missing",
        paragraphs: [
          "Arras only finds pictures saved inside the file as PNG or JPEG. A board holds up to 200 pictures. Your .pur file is never changed, so you can always go back to PureRef."
        ],
        links: [
          { href: "/vs/pureref", label: "Compare Arras and PureRef" }
        ]
      }
    ]
  },
  "googly-eyes-on-mac": {
    title: "Googly Eyes for Mac: Put Them on Your Photos",
    description: "Put googly eyes on a photo of your dog, cat or friend, and they follow your pointer around the Mac desktop. Free with Arras.",
    published: "2026-12-31",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/poster.webp", width: 1440, height: 810 },
    alt: "Biscuit, a puppy sticker with googly eyes, watching the pointer",
    caption: "Move your pointer or tap the photo. Luna is watching.",
    quickAnswer: "Install Arras, free on the Mac App Store, and add a photo of a person or pet. Right-click the photo and choose Googly Eyes. Arras finds the face, adds a pair of eyes, and they follow your pointer.",
    howToName: "How to put googly eyes on a photo on Mac",
    sections: [
      {
        id: "add",
        title: "Give a photo googly eyes",
        paragraphs: [
          "You need the Mac App Store version of Arras. The older download from GitHub doesn’t have Googly Eyes."
        ],
        steps: [
          { name: "Get Arras", text: "Install it from the Mac App Store and open it. Its icon appears in the menu bar." },
          { name: "Add a photo", text: "Drag a picture of a person, cat or dog onto the menu bar icon, or choose Add → Add Photos or Videos." },
          { name: "Turn on the eyes", text: "Right-click the photo on your desktop and choose Googly Eyes." },
          { name: "Make them wobble", text: "Move your pointer around, then drag the photo and let go." }
        ]
      },
      {
        id: "photos",
        title: "Which photos work",
        paragraphs: [
          "Arras looks for people, cats and dogs. Some other animals work too, such as foxes. Pick a picture with a clear view of the face. In a group photo, every face it finds gets a pair.",
          "Your Mac does the looking. The photo isn’t uploaded.",
          "No photo to hand? Choose Add → Try an Example and start with the pet portrait."
        ]
      },
      {
        id: "not-moving",
        title: "If the eyes don’t move",
        paragraphs: [
          "Check Reduce Motion in System Settings → Accessibility. Arras keeps the eyes still while it’s on.",
          "On a MacBook, Arras 2.6.0 also rests them in Low Power Mode, and when the battery is at 20% or less. Plug in, or turn off Low Power Mode, and they start again."
        ]
      },
      {
        id: "styles",
        title: "Sleepy, cross-eyed or watching each other",
        paragraphs: [
          "The classic eyes are free. Arras Pro adds Sleepy blink, Cross-eyed and Watch each other, and lets you change the size of the eyes and the color of the iris. Pro is a one-time purchase."
        ],
        links: [
          { href: "/pro", label: "See Arras Pro" },
          { href: "/guides/stickers-on-mac-desktop", label: "Turn the pet into a sticker" }
        ]
      },
      {
        id: "menu-bar",
        title: "Want them in the menu bar instead?",
        paragraphs: [
          "Sindre Sorhus makes a free app, also called Googly Eyes, that puts a pair in the menu bar. Arras puts them on your pictures, so you can run both."
        ],
        links: [
          { href: "https://sindresorhus.com/googly-eyes", label: "Googly Eyes for the menu bar" }
        ]
      }
    ]
  },
  "snow-on-mac-desktop": {
    title: "Make It Snow on Your Mac Desktop",
    description: "Let snow fall on your Mac desktop and settle on your photo frames. Free for everyone in Arras through January 7, 2027.",
    published: "2026-12-31",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/snow.webp", width: 1440, height: 810 },
    alt: "Snow settling along the tops of framed photos on a Mac desktop",
    caption: "Snow collects on each frame. Pass your pointer over it to brush it off.",
    quickAnswer: "Install Arras from the Mac App Store, open its window and choose Decorations → Snow. Snow falls across the desktop and settles on your photo frames. It’s free for everyone through January 7, 2027, and part of Arras Pro after that.",
    howToName: "How to make it snow on a Mac desktop",
    sections: [
      {
        id: "turn-on",
        title: "Turn on the snow",
        paragraphs: [
          "Snow is in the Mac App Store version of Arras."
        ],
        steps: [
          { name: "Get Arras", text: "Install it from the Mac App Store and add a photo or two, so the snow has somewhere to land." },
          { name: "Open Decorations", text: "Click the menu bar icon, choose Open Arras, then click Decorations in the sidebar." },
          { name: "Choose Snow", text: "Click Snow and use the Intensity slider to go from a few flakes to a proper snowfall." },
          { name: "Turn it off", text: "Click Turn Off in the same place. The snow goes and your photos stay." }
        ]
      },
      {
        id: "play",
        title: "Play with it",
        paragraphs: [
          "Snow builds up along the top of each frame and slowly melts. Brush it off with your pointer. Drag a photo and its snow comes along, or move the photo quickly to shake it loose."
        ]
      },
      {
        id: "battery",
        title: "Battery and Reduce Motion",
        paragraphs: [
          "The snow pauses when your photos are covered by other windows. In Low Power Mode it moves less to save battery. With Reduce Motion on, it stays still."
        ]
      },
      {
        id: "other-seasons",
        title: "Christmas lights, leaves and rain",
        paragraphs: [
          "Arras Pro has 11 more decorations. String lights hang from your frames in warm white or colors, and can twinkle or chase. There are Christmas baubles, New Year confetti, autumn leaves, spring petals, rain and fireflies, and sets for Diwali, Holi, Halloween and Ramadan.",
          "Pro is one payment, with no subscription."
        ],
        links: [
          { href: "/pro", label: "See every decoration" },
          { href: "/guides/aesthetic-macbook-widgets", label: "More desktop ideas" }
        ]
      }
    ]
  },
  "stickers-on-mac-desktop": {
    title: "How to Put Stickers on Your Mac Desktop",
    description: "Put a transparent PNG on your Mac desktop, or lift your dog out of a photo and make a sticker of your own. Move, resize and tilt it anywhere.",
    published: "2026-12-31",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/mac-desktop.webp", width: 1440, height: 900 },
    alt: "A dog sticker with a white edge among framed photos and a postage stamp on a Mac desktop",
    caption: "The dog is a sticker cut out of a photo. Its neighbors are ordinary framed pictures.",
    quickAnswer: "Drag a transparent PNG onto the Arras menu bar icon and it sits on your desktop with nothing behind it. To cut a sticker out of your own photo, open the photo’s Effects tab and choose Cutout & 3D Depth. PNG stickers are free. Cutouts are part of Arras Pro.",
    howToName: "How to put a sticker on a Mac desktop",
    sections: [
      {
        id: "png",
        title: "Use a PNG you already have",
        paragraphs: [
          "Any PNG with a transparent background works as a sticker."
        ],
        steps: [
          { name: "Get Arras", text: "Install it free from the Mac App Store and open it." },
          { name: "Drop in the PNG", text: "Drag the file onto the Arras menu bar icon." },
          { name: "Choose Plain", text: "If the sticker has a frame or mat, open its Style tab and choose Plain." },
          { name: "Stick it down", text: "Drag it into place, resize it from a corner and add a little tilt. Lock its position when you’re happy." }
        ]
      },
      {
        id: "free-cutout",
        title: "Make a transparent PNG for free",
        paragraphs: [
          "macOS can remove a background for you. In Finder, Control-click a photo and choose Quick Actions → Remove Background. Finder saves a PNG beside the original, ready to drag into Arras."
        ]
      },
      {
        id: "cutout",
        title: "Cut a sticker out of a photo in Arras",
        paragraphs: [
          "In the Arras window, click your photo, open Effects and choose Cutout & 3D Depth. Arras lifts out the person, pet or object on your Mac, without uploading the picture. Turn on the die-cut edge for a white border, like a printed sticker.",
          "Cutouts come with Arras Pro, a one-time purchase. You can preview one on your own photo before you buy."
        ],
        links: [
          { href: "/pro", label: "See Arras Pro" },
          { href: "/guides/googly-eyes-on-mac", label: "Add googly eyes, free" }
        ]
      },
      {
        id: "layers",
        title: "Keep it with your icons or above your apps",
        paragraphs: [
          "Set Depth to Behind Icons to tuck a sticker under your files, or Floating to keep it above every window. Animated stickers work too: drop in a GIF or APNG and it plays on the desktop."
        ],
        links: [
          { href: "/guides/animated-gif-and-video-on-mac-desktop", label: "Put a GIF on your desktop" },
          { href: "/guides/pin-transparent-png-screenshot-or-pdf-on-mac-desktop", label: "Pin a screenshot or PDF" }
        ]
      }
    ]
  },
  "aesthetic-macbook-widgets": {
    title: "Aesthetic MacBook Widgets: 6 Desktop Ideas",
    description: "Six desktop ideas for a MacBook, from one quiet photo to a wall of instant prints, with the widgets and settings to copy for each.",
    published: "2026-12-31",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/mac-desktop.webp", width: 1440, height: 900 },
    alt: "Framed photos, instant prints, a stamp and a dog sticker arranged on a Mac desktop",
    caption: "Different shapes sit together when the frames and colors repeat.",
    quickAnswer: "Start with a plain wallpaper, pick two or three photos that share a color, and give them the same frame. macOS has the calendar and weather widgets. Arras, free on the Mac App Store, adds photos in their own shape, collages and slideshows.",
    sections: [
      {
        id: "one-photo",
        title: "1. One quiet photo",
        paragraphs: [
          "Put a single picture in a corner and leave the rest of the desktop empty. In Arras, choose Thin Frame or Soft Shadow and resize the photo until it’s about a quarter of the screen height. This one suits a small MacBook display best."
        ]
      },
      {
        id: "instant-prints",
        title: "2. A wall of instant prints",
        paragraphs: [
          "Add five or six photos and choose the Print look. Tilt each one a few degrees, some left and some right, and let the edges overlap. Style one, then use Copy Appearance for the others."
        ],
        links: [
          { href: "/guides/polaroid-photo-widget-mac-desktop", label: "Make Polaroid-style prints" }
        ]
      },
      {
        id: "one-color",
        title: "3. One color",
        paragraphs: [
          "Take a color from your wallpaper and only use photos that have it too. Warm Paper mats work with beige, brown and green. Dark Mat works with night skies and black and white pictures."
        ]
      },
      {
        id: "calendar",
        title: "4. Photos beside your calendar",
        paragraphs: [
          "Control-click the desktop, choose Edit Widgets and add Calendar and Weather from macOS. Put one Arras photo next to them and match its height. Apple’s widgets can fade to gray while you work. To keep their color, open System Settings → Desktop & Dock and set Dim widgets on desktop to Never."
        ],
        links: [
          { href: "/guides/fix-mac-desktop-photo-widget-black-and-white", label: "Keep widgets in color" }
        ]
      },
      {
        id: "slideshow",
        title: "5. A frame that changes",
        paragraphs: [
          "Link a Finder folder or a Photos album and let one frame rotate through it. Choose Fixed sizing so the frame stays put when the picture changes. A slow pace is easier to live with."
        ],
        links: [
          { href: "/guides/mac-desktop-slideshow-from-finder-folder", label: "Play a folder as a slideshow" }
        ]
      },
      {
        id: "season",
        title: "6. Something for the season",
        paragraphs: [
          "Snow can settle on your frames in winter, and leaves in autumn. Snow is free through January 7, 2027. The other decorations are part of Arras Pro."
        ],
        links: [
          { href: "/guides/snow-on-mac-desktop", label: "Make it snow" }
        ]
      },
      {
        id: "keep-it",
        title: "Keep the look you like",
        paragraphs: [
          "Save the arrangement under Setups before you try another one, and switch back whenever you want. To hide personal photos on calls, open Settings → Privacy."
        ],
        links: [
          { href: "/mac-desktop-customization", label: "The full desktop customization guide" },
          { href: "/guides/make-mac-widgets-transparent", label: "Make widgets clear or tinted" },
          { href: "/guides/macbook-neo-widget-ideas", label: "Ideas for the MacBook Neo" }
        ]
      }
    ]
  },
  "mood-board-on-mac": {
    title: "Make a Mood Board on Your Mac Desktop",
    description: "Collect pictures, colors and labels on your Mac desktop, change them any time, and float the board above your work. Start free with Arras.",
    published: "2026-12-31",
    updated: "2026-12-31",
    image: "collages",
    alt: "Two groups of framed photos with captions arranged like mood boards on a Mac desktop",
    caption: "Each group moves as one, and every photo in it can still be moved or swapped.",
    quickAnswer: "In Arras, choose Add → Create Collage, pick your pictures and choose a background. Drag the pictures around, add labels, and set Depth to Floating to keep the board above your other windows. Collages are free.",
    howToName: "How to make a mood board on a Mac desktop",
    sections: [
      {
        id: "make",
        title: "Build the board",
        paragraphs: [
          "A collage in Arras stays editable, so you can keep changing your mind."
        ],
        steps: [
          { name: "Start a collage", text: "Install Arras free from the Mac App Store, then choose Add → Create Collage and pick your pictures." },
          { name: "Choose a background", text: "Paper-white, ink, glass or fully transparent." },
          { name: "Arrange it", text: "Drag a picture to move it and pull a corner to resize it. The board grows to fit." },
          { name: "Label it", text: "Add a caption, or place text anywhere, in any font on your Mac." }
        ]
      },
      {
        id: "collect",
        title: "Collect as you browse",
        paragraphs: [
          "Copy an image from a website, then choose Add → More Sources → Paste as Widget in the Arras window. You can capture part of the screen from the same menu. Drag the new picture onto the board to add it."
        ]
      },
      {
        id: "float",
        title: "Keep it in view",
        paragraphs: [
          "Set the board’s Depth to Floating and it stays above Figma, Pages or whatever you’re working in. Save each project’s board as a Setup and switch between them."
        ],
        links: [
          { href: "/guides/reference-images-on-mac-desktop", label: "Keep an image always on top" }
        ]
      },
      {
        id: "reference",
        title: "Bigger boards for drawing",
        paragraphs: [
          "Pro with Reference adds boards of up to 200 pictures, made from a folder, a selection of images or a PureRef file. Float the whole board, put it away with one click, and study color and values as you draw. It’s a one-time purchase."
        ],
        links: [
          { href: "/reference", label: "See Reference boards" },
          { href: "/vs/pureref", label: "Arras and PureRef compared" }
        ]
      },
      {
        id: "freeform",
        title: "When Freeform is a better fit",
        paragraphs: [
          "Apple’s Freeform is free and already on your Mac. Choose it for an endless canvas, drawing, or a board you edit with other people. Choose Arras when you want the board on the desktop itself, or floating beside your work."
        ],
        links: [
          { href: "/vs/apple-freeform", label: "Arras and Freeform compared" }
        ]
      }
    ]
  },
  "how-to-make-a-collage-on-mac": {
    title: "How to Make a Collage on a Mac: 5 Free Ways",
    description: "Make a photo collage on a Mac or MacBook for free with your browser, Shortcuts, Freeform, Preview or Photos. Steps for each and which one to pick.",
    published: "2026-12-31",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/collage-grid.webp", width: 1440, height: 936 },
    alt: "Seven photos fitted together edge to edge as a MacBook wallpaper",
    caption: "Made with our free collage maker at the size of a MacBook Air screen.",
    quickAnswer: "For a wallpaper, use our free MacBook collage maker: add photos, choose your Mac and download the picture. To stay in Apple’s own apps, combine photos into a grid with Shortcuts, arrange them by hand in Freeform or paste them together in Preview. The Photos app has no collage button, but it can print a contact sheet.",
    howTo: false,
    sections: [
      {
        id: "which",
        title: "Which one should you use?",
        paragraphs: ["All five are free. Four of them are already on your Mac."],
        table: {
          head: ["What you want", "Use"],
          rows: [
            ["A wallpaper that fits your MacBook", "The free collage maker"],
            ["A quick grid from your photo library", "Shortcuts"],
            ["To arrange photos by hand, with text and shapes", "Freeform"],
            ["To join two or three pictures", "Preview"],
            ["A page of small photos to print", "A contact sheet in Photos"]
          ]
        }
      },
      {
        id: "browser",
        title: "1. Make a wallpaper collage in your browser",
        paragraphs: ["The MacBook collage maker works in Safari, Chrome and other browsers. It draws the picture on your Mac, so your photos aren’t uploaded."],
        steps: [
          { name: "Add your photos", text: "Open the collage maker and drop your pictures on the preview." },
          { name: "Choose your Mac", text: "The collage is made at that screen’s exact size." },
          { name: "Pick a layout", text: "Fill the screen, keep whole photos or scatter instant prints. Shuffle until you like it." },
          { name: "Download it", text: "In Finder, Control-click the file and choose Set Desktop Picture." }
        ],
        links: [{ href: "/macbook-collage-maker", label: "Open the free collage maker" }]
      },
      {
        id: "shortcuts",
        title: "2. Make a grid with Shortcuts",
        paragraphs: ["Shortcuts comes with macOS and can combine photos into one picture. Build this once and you can run it again with other photos."],
        steps: [
          { name: "Start a shortcut", text: "Open Shortcuts and click the plus button." },
          { name: "Add Select Photos", text: "Search the actions for it, add it, and turn on Select Multiple." },
          { name: "Add Combine Images", text: "Set it to In a Grid. You can set the spacing between pictures too." },
          { name: "Add Save File", text: "Turn on Ask Where to Save if you want to choose the folder each time." },
          { name: "Run it", text: "Click the play button and pick your photos." }
        ]
      },
      {
        id: "freeform",
        title: "3. Arrange photos by hand in Freeform",
        paragraphs: [
          "Freeform is Apple’s whiteboard app. Drag photos from Finder or Photos onto a new board, then move, resize and overlap them as you like. You can add text, shapes and sticky notes.",
          "When it’s done, choose File → Export as PDF. If you want a picture instead, press Shift-Command-4 and drag around the board."
        ],
        links: [{ href: "/vs/apple-freeform", label: "Arras and Freeform compared" }]
      },
      {
        id: "preview",
        title: "4. Join a few pictures in Preview",
        paragraphs: ["Preview has no collage feature, but you can paste pictures onto a bigger canvas."],
        steps: [
          { name: "Make a canvas", text: "Copy any photo, then choose File → New from Clipboard." },
          { name: "Make it larger", text: "Choose Tools → Adjust Size, turn off Scale proportionally and type the size you need." },
          { name: "Clear it", text: "Press Command-A and then Delete, so the canvas is empty." },
          { name: "Paste your photos", text: "Copy each picture and paste it. Drag it into place and resize it from a corner before you paste the next one." }
        ]
      },
      {
        id: "contact-sheet",
        title: "5. Print a contact sheet from Photos",
        paragraphs: ["In Photos, select the pictures, choose File → Print and pick Contact Sheet. You can set the number of columns. To keep it as a file, save it as a PDF from the print window."]
      },
      {
        id: "keep-changing",
        title: "Make a collage you can still change tomorrow",
        paragraphs: [
          "Everything above gives you one finished picture. Swapping a photo later means making it again.",
          "Arras builds the collage on the desktop itself. Every photo stays a separate piece, so you can drag it, resize it, swap it or give it a frame whenever you like. Group a few and they move together. It’s free on the Mac App Store."
        ],
        links: [{ href: "/guides/mac-desktop-collage", label: "Make a collage on your desktop" }]
      }
    ]
  },
  "change-photo-widget-on-mac": {
    title: "How to Change the Photo Widget on a Mac",
    description: "Choose which album or photo your Mac’s Photos widget shows, change its size, and find out why there is no option to edit it.",
    published: "2026-12-31",
    updated: "2026-12-31",
    image: "appearance",
    alt: "Photos in round, arched and rectangular frames on a Mac desktop, made with Arras",
    caption: "These photos are in Arras, where each one can be swapped without moving it.",
    quickAnswer: "Control-click the widget, choose Edit “Photos” and pick another album. If there’s no album to pick, you added the Featured widget, which chooses photos for you. Remove it, open Edit Widgets, and add the Photos widget called Album.",
    howToName: "How to change the album in the Mac Photos widget",
    sections: [
      {
        id: "featured-or-album",
        title: "Check which Photos widget you have",
        paragraphs: ["macOS has two Photos widgets that look almost the same on the desktop. Only one lets you choose the pictures."],
        table: {
          head: ["Widget", "What it shows", "Can you choose?"],
          rows: [
            ["Featured", "Photos your Mac picks from your library", "No"],
            ["Album", "One album, shuffled through the day", "Yes, any album"]
          ]
        }
      },
      {
        id: "change-album",
        title: "Change the album",
        paragraphs: ["This works with the Album widget."],
        steps: [
          { name: "Open the widget’s options", text: "Control-click the widget and choose Edit “Photos”." },
          { name: "Pick an album", text: "Click the current album’s name. You can choose Favorites, a smart album or one of your own." },
          { name: "Finish", text: "Click Done. The widget starts showing pictures from the new album." }
        ]
      },
      {
        id: "no-edit",
        title: "There’s no option to edit",
        paragraphs: [
          "You probably have the Featured widget. Control-click it and choose Remove Widget. Then Control-click the wallpaper, choose Edit Widgets, search for Photos and drag Album onto the desktop.",
          "Some widgets have nothing to set up. If Edit isn’t in the menu when you Control-click one, that widget can’t be changed."
        ]
      },
      {
        id: "one-photo",
        title: "Show one particular photo",
        paragraphs: ["The Album widget shuffles, so it won’t stay on a picture you choose. The way around it is to make a new album in Photos, put only that picture in it, and choose that album in the widget."],
        links: [{ href: "/guides/single-photo-on-mac-desktop-without-album", label: "Put a single photo on your desktop without an album" }]
      },
      {
        id: "size",
        title: "Change the size or remove it",
        paragraphs: ["Control-click the widget and choose another size, such as Small, Medium or Large. The photo is cropped to fit each one. To take it off the desktop, choose Remove Widget from the same menu."]
      },
      {
        id: "color",
        title: "Stop it turning gray",
        paragraphs: ["On macOS 27, Control-click the widget, choose Edit “Photos” and turn on Always Display In Full Color. On earlier versions, or to keep every widget in color, use the setting for dimming desktop widgets."],
        links: [{ href: "/guides/fix-mac-desktop-photo-widget-black-and-white", label: "Keep Mac widgets in color" }]
      },
      {
        id: "arras",
        title: "Choose any photo, in any shape",
        paragraphs: [
          "Arras is a free Mac app that puts the exact picture you pick on your desktop. It works with files from Finder as well as your photo library, and it doesn’t crop them.",
          "To change a photo later, right-click the Arras menu bar icon, open that photo’s submenu and choose Replace Image…. The new picture keeps the same place, size and frame."
        ],
        links: [
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add a photo widget from the start" },
          { href: "/vs/apple-photos-widget", label: "Arras and Apple’s Photos widget compared" }
        ]
      }
    ]
  },
  "make-mac-widgets-transparent": {
    title: "How to Make Mac Widgets Transparent or Clear",
    description: "Make Mac widgets see-through with the Clear style, tint them any color, or go back to solid. Plus what to do on older versions of macOS.",
    published: "2026-12-31",
    updated: "2026-12-31",
    image: "collages",
    alt: "A photo collage on a paper background beside one with a transparent background on a Mac desktop",
    caption: "A paper collage and a transparent one in Arras. The wallpaper shows between the photos.",
    quickAnswer: "On macOS 26 or later, open System Settings → Appearance and set Icon & widget style to Clear. Your widgets and app icons turn to clear glass. Choose Default to make them solid again.",
    howToName: "How to make Mac widgets transparent",
    sections: [
      {
        id: "clear",
        title: "Make widgets clear",
        paragraphs: ["You need macOS 26 or later."],
        steps: [
          { name: "Open Appearance", text: "Choose Apple menu → System Settings, then click Appearance in the sidebar." },
          { name: "Choose Clear", text: "Find Icon & widget style and select Clear. You can keep it light, keep it dark or let it follow the time of day." },
          { name: "Set how clear the glass is", text: "On macOS 27, drag the Liquid Glass slider all the way to the left for the clearest look." }
        ]
      },
      {
        id: "styles",
        title: "What each style does",
        paragraphs: ["The style applies to your app icons and your widgets together. macOS can’t make only one widget clear."],
        table: {
          head: ["Style", "How widgets look"],
          rows: [
            ["Default", "Solid, in their usual colors"],
            ["Dark", "Solid, on a dark background"],
            ["Clear", "See-through, with the wallpaper showing"],
            ["Tinted", "One color of your choice on a dark background"]
          ]
        }
      },
      {
        id: "color",
        title: "Make widgets colorful",
        paragraphs: ["Choose Tinted, then pick a color. To get the original colors back, choose Default. If the color still disappears when you open an app, macOS is dimming your widgets, which is a separate setting."],
        links: [{ href: "/guides/fix-mac-desktop-photo-widget-black-and-white", label: "Stop widgets turning gray" }]
      },
      {
        id: "readable",
        title: "If the text is hard to read",
        paragraphs: ["Try a plainer wallpaper first. You can also open System Settings → Accessibility → Display and turn on Reduce transparency, which gives menus and widgets a more solid background."]
      },
      {
        id: "older-macos",
        title: "On macOS Sonoma or Sequoia",
        paragraphs: ["There’s no Clear style on these versions. The closest thing is to let widgets fade into the wallpaper: open System Settings → Desktop & Dock and set Widget style to Monochrome."]
      },
      {
        id: "photos",
        title: "Make a photo see-through",
        paragraphs: [
          "Clear glass changes the widget’s background, not the photo in it. To let your wallpaper show through a picture, use Arras, a free photo widget app. Select a photo and lower its opacity, down to 10 percent.",
          "You can also use a PNG with a transparent background, or give a collage a transparent background so only the photos show. Both work on macOS 14 and later."
        ],
        links: [
          { href: "/guides/stickers-on-mac-desktop", label: "Put a transparent PNG on your desktop" },
          { href: "/guides/mac-desktop-collage", label: "Make a transparent collage" }
        ]
      }
    ]
  },
  "macbook-neo-widget-ideas": {
    title: "MacBook Neo Widget Ideas for a Small Screen",
    description: "Five desktop layouts for the 13-inch MacBook Neo, with colors for silver, blush, citrus and indigo and a wallpaper size that fits exactly.",
    published: "2026-12-31",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/collage-prints.webp", width: 1440, height: 900 },
    alt: "Seven instant prints scattered on a blush background, sized for a MacBook Neo screen",
    caption: "A 2408 × 1506 wallpaper for the MacBook Neo, made with our free collage maker.",
    quickAnswer: "The MacBook Neo has a 13-inch, 2408 × 1506 screen, so two or three widgets are plenty. Put a photo and your calendar down one side, match them to your Mac’s color, and leave the middle clear for windows.",
    sections: [
      {
        id: "room",
        title: "Make some room first",
        paragraphs: [
          "Open System Settings → Desktop & Dock and turn on Automatically hide and show the Dock. Then Control-click the desktop and choose Use Stacks, which sorts loose files into a few neat piles.",
          "Keep widgets to one side. macOS stacks your files on the right, so the left edge is usually the easiest place."
        ]
      },
      {
        id: "one-column",
        title: "1. One tidy column",
        paragraphs: ["Add a small Calendar widget and a small Weather widget from Edit Widgets. Put one portrait photo under them and make it the same width. It reads as a single strip and leaves most of the screen free."],
        links: [{ href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add a photo widget" }]
      },
      {
        id: "match-color",
        title: "2. Match your MacBook",
        paragraphs: ["Pick photos that pick up the color of the lid, then use the same shade behind them."],
        table: {
          head: ["Your Neo", "Photos that suit it", "Background"],
          rows: [
            ["Silver", "Black and white, snow, city streets", "White or pale gray"],
            ["Blush", "Sunsets, flowers, skin tones", "Warm pink or cream"],
            ["Citrus", "Lemons, summer grass, yellow doors", "Soft yellow or white"],
            ["Indigo", "Night skies, the sea, dusk", "Deep blue or black"]
          ]
        }
      },
      {
        id: "prints",
        title: "3. A few instant prints",
        paragraphs: ["Three small prints with a slight tilt look good in the top corner. In Arras, choose the Print look, tilt each one a few degrees and let the edges overlap."],
        links: [{ href: "/guides/polaroid-photo-widget-mac-desktop", label: "Make Polaroid-style prints" }]
      },
      {
        id: "wallpaper",
        title: "4. A collage that fits the screen",
        paragraphs: ["If you’d rather have no widgets at all, put the photos in the wallpaper. Our collage maker has a MacBook Neo size, and an option that leaves room for your desktop icons."],
        links: [{ href: "/macbook-collage-maker", label: "Make a MacBook Neo collage wallpaper" }]
      },
      {
        id: "study",
        title: "5. One desktop for class, one for home",
        paragraphs: ["Keep Reminders, Calendar and one calm photo for class. Fill the desktop with friends and trips for the evening. In Arras you can save each arrangement as a Setup and switch from the menu bar."]
      },
      {
        id: "apps",
        title: "Which apps to use",
        paragraphs: ["Calendar, Weather, Reminders and Clock widgets come with macOS. Arras adds photos in their own shape, frames, collages and slideshows. It’s free on the Mac App Store, and it runs on the MacBook Neo and any other Mac with macOS 14 or later."],
        links: [
          { href: "/guides/aesthetic-macbook-widgets", label: "Six aesthetic MacBook layouts" },
          { href: "/guides/make-mac-widgets-transparent", label: "Make widgets clear or tinted" }
        ]
      }
    ]
  },
  "desktop-pets-for-mac": {
    title: "Desktop Pets for Mac: 7 to Try for Free",
    description: "Seven pet apps for Mac that are free to download, with cats, dogs and tiny creatures for the Dock, menu bar or desktop, and what each one needs.",
    published: "2026-12-31",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/mac-desktop.webp", width: 1440, height: 900 },
    alt: "A golden retriever cut out as a sticker among framed photos on a Mac desktop",
    caption: "Your own dog as a desktop sticker, made with Arras.",
    quickAnswer: "Dockitty puts a cat in your Dock, Macopet walks a dachshund along the bottom of the screen, and Pets Therapy lets pixel animals wander over your windows. All seven apps here are free to download from the Mac App Store. To put your own pet on the desktop, cut it out of a photo and add it as a sticker.",
    sections: [
      {
        id: "list",
        title: "Seven desktop pet apps",
        paragraphs: ["We read each app’s Mac App Store page on December 31, 2026. We haven’t tested them ourselves."],
        table: {
          head: ["App", "The pet", "Needs", "Paid extras"],
          rows: [
            [{ href: "https://apps.apple.com/app/id6743999434", label: "Dockitty" }, "A cat that lives in your Dock", "macOS 14.6", "Yes"],
            [{ href: "https://apps.apple.com/app/id6830164265", label: "Macopet" }, "A dachshund that lives along the bottom of the screen and on your windows", "macOS 13", "Yes"],
            [{ href: "https://apps.apple.com/app/id1575542220", label: "Pets Therapy" }, "Pixel animals that walk along your windows, from more than 100 kinds", "macOS 12", "Yes"],
            [{ href: "https://apps.apple.com/app/id6760296752", label: "Wandow" }, "A dog that sits at the edge of the screen and reacts to your pointer", "macOS 15.5", "Yes"],
            [{ href: "https://apps.apple.com/app/id6754293545", label: "Sheepo Desktop" }, "Sheep you collect by finishing focus sessions and breaks", "macOS 13.1", "None listed"],
            [{ href: "https://apps.apple.com/app/id6822832831", label: "Nuzzle" }, "A pixel pet in the menu bar that pops out for short visits", "macOS 14", "None listed"],
            [{ href: "https://apps.apple.com/app/id6813994296", label: "Pibochi" }, "A menu bar pet that grows as you use your Mac", "macOS 14", "Yes"]
          ]
        }
      },
      {
        id: "choose",
        title: "Which kind to pick",
        paragraphs: [
          "A menu bar pet stays out of the way, so it suits a small MacBook screen. A Dock pet is easy to see but disappears if you hide the Dock. A pet that walks over your windows is the most fun, and the most distracting in a meeting.",
          "Anything that moves all day uses some battery. If your MacBook runs down faster than usual, quit the pet when you’re unplugged."
        ]
      },
      {
        id: "your-own",
        title: "Put your own pet on the desktop",
        paragraphs: ["These steps use a photo you already have. Arras is a free photo widget app for Mac, and we make it."],
        steps: [
          { name: "Cut out your pet", text: "In Finder, Control-click the photo and choose Quick Actions → Remove Background. Finder saves a PNG next to the original." },
          { name: "Add it to the desktop", text: "Drag the PNG onto the Arras menu bar icon." },
          { name: "Place it", text: "Drag your pet to a corner and resize it. Set Depth to Floating if you want it above your windows." }
        ],
        links: [{ href: "/guides/stickers-on-mac-desktop", label: "More ways to make stickers" }]
      },
      {
        id: "eyes",
        title: "Give it googly eyes",
        paragraphs: ["Arras can add a pair of eyes to any photo, and they follow your pointer around the screen. The Classic eyes are free."],
        links: [{ href: "/guides/googly-eyes-on-mac", label: "Try the eyes on a sample photo" }]
      },
      {
        id: "gif",
        title: "Use an animated GIF",
        paragraphs: ["If you have a GIF of a walking cat or a bouncing slime, drop it on the Arras menu bar icon. It plays on the desktop with a transparent background if the file has one."],
        links: [{ href: "/guides/animated-gif-and-video-on-mac-desktop", label: "Put a GIF on your Mac desktop" }]
      }
    ]
  },
  "mac-as-digital-photo-frame": {
    title: "How to Use a Mac as a Digital Photo Frame",
    description: "Turn a Mac, MacBook or iMac into a photo frame with a screen saver, a full-screen slideshow, or framed photos on the desktop while you work.",
    published: "2026-12-31",
    updated: "2026-12-31",
    shot: { src: "/puremac/arras/2.6/mac-slides.webp", width: 1280, height: 1060 },
    alt: "Slideshow timing, order and size controls in Arras on a Mac",
    caption: "Slideshow settings in Arras.",
    quickAnswer: "For a Mac nobody is using, set your photos as the screen saver in System Settings → Wallpaper → Screen Saver, and stop the display from turning off. For a Mac you’re working on, keep a framed slideshow on the desktop with Arras, which is free.",
    howToName: "How to show your photos as a Mac screen saver",
    sections: [
      {
        id: "compare",
        title: "Three ways to do it",
        paragraphs: ["The right one depends on whether you need the Mac at the same time."],
        table: {
          head: ["Method", "Good for", "Can you work?"],
          rows: [
            ["Screen saver", "An iMac or old MacBook on a shelf", "No, it stops when you touch the Mac"],
            ["Slideshow in Photos", "Showing an album to visitors", "No, it fills the screen"],
            ["Photos on the desktop", "A Mac you use every day", "Yes"]
          ]
        }
      },
      {
        id: "screen-saver",
        title: "Use your photos as the screen saver",
        paragraphs: ["This is built into macOS and starts by itself when the Mac is idle."],
        steps: [
          { name: "Open the screen savers", text: "Choose Apple menu → System Settings → Wallpaper, click Screen Saver and select Custom." },
          { name: "Choose Photos", text: "Scroll down to Other and click Photos." },
          { name: "Pick the pictures", text: "Click Options, then choose a folder or part of your photo library." },
          { name: "Pick a style", text: "Click Style to choose how the photos change, then click OK." }
        ]
      },
      {
        id: "stay-on",
        title: "Keep the display on",
        paragraphs: [
          "Plug the Mac in. Open System Settings → Lock Screen and set Turn display off on power adapter when inactive to Never. Otherwise the screen goes dark after a few minutes.",
          "Set it back when you’re done. A display that’s always on uses more electricity, and a Mac that never locks is open to anyone nearby."
        ]
      },
      {
        id: "photos",
        title: "Play an album in Photos",
        paragraphs: ["In Photos, open an album, select the pictures, then Control-click one and choose Play Slideshow. Press Escape to stop."],
        links: [{ href: "/guides/mac-desktop-slideshow-from-finder-folder", label: "Play a folder from Finder" }]
      },
      {
        id: "desktop",
        title: "Keep a photo frame on the desktop",
        paragraphs: [
          "Arras puts a framed slideshow on your desktop, behind your windows. Choose a Finder folder or a Photos album and set how often it changes. New pictures in the folder join in by themselves.",
          "Give it a frame and leave it on Fixed sizing, so it stays the same size as the pictures change. If you have a second display, put the frame there and it’s always in view."
        ],
        links: [
          { href: "/guides/mac-desktop-slideshow-from-finder-folder", label: "Set up a folder slideshow" },
          { href: "/pro", label: "See the wood and metal frames in Pro" }
        ]
      },
      {
        id: "ipad",
        title: "Use an old iPad instead",
        paragraphs: ["An iPad on a stand makes a good photo frame and uses less power than a Mac. You can add the Photos widget to its Home Screen, or start a slideshow in the Photos app."]
      }
    ]
  }
};
