export const guidePublishedDate = "2026-11-06";

export const guides = {
  "photo-on-mac-desktop-without-cropping": {
    title: "Put a photo on your Mac desktop without cropping",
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
    title: "Make an editable photo collage on your Mac desktop",
    description: "Build a live Mac desktop photo collage with independent photos, glass or paper frames, captions, and alignment guides, without flattening the layout.",
    updated: "2026-11-25",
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
          "Save your finished collage as a named Setup in Settings → Saved Setups so you can switch between work, creative, and personal desktops anytime. Session Undo/Redo covers movement, resizing, and membership edits, and Export Backup writes a portable .arras archive with your layout and stored media."
        ]
      }
    ]
  },
  "reference-images-on-mac-desktop": {
    title: "Pin a floating reference image above windows on Mac",
    description: "Float a photo, screenshot, or PDF page above your Mac apps with Arras. Keep visual references visible while designing, coding, or writing.",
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
          "In Settings → Menu bar, enable Paste as Widget, Capture Screen Region, and Add PDF Page to turn clipboard images, screen snips, or a PDF diagram directly into a floating reference. Screen-region capture uses macOS Screen Recording permission; ordinary local photo widgets need neither Accessibility nor Full Disk Access."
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
    title: "Fix Mac desktop photo widget turning black and white",
    description: "Stop macOS Sonoma, Sequoia, and newer from turning desktop photo widgets monochrome or faded when you click into an app window.",
    updated: "2026-12-03",
    image: "appearance",
    alt: "Full-color Mac desktop photo widgets with Arras staying vivid beside open app windows",
    caption: "Arras photo widgets render in full color regardless of macOS’s dimmed desktop widget tinting.",
    quickAnswer: "Open System Settings → Desktop & Dock → Widgets and change Widget style from Automatic to Full-color to stop Apple’s Photos widget from fading. If you want full-color photos while keeping system widgets monochrome, place your photos with Arras instead.",
    howToName: "How to stop Mac desktop photo widgets from turning black and white",
    sections: [
      {
        id: "why-monochrome",
        title: "Why macOS turns desktop photo widgets black and white",
        paragraphs: [
          "Starting in macOS Sonoma, Apple’s desktop widget style defaults to Automatic. Whenever you focus an application window instead of the desktop, macOS fades native WidgetKit widgets into a tinted monochrome look so they blend into the wallpaper. That works fine for a clock or calendar, but it washes out family photos, artwork, and moodboards.",
          "macOS actually offers three Widget style modes: Automatic (vivid only while the desktop is focused, desaturated the moment you click any app), Monochrome (always tinted to match your wallpaper), and Full-color (always vivid). None of those settings let you keep your Calendar muted while keeping your Photos widget colorful, because Apple applies Widget style globally across every WidgetKit widget.",
          "You can fix this either in macOS System Settings for Apple’s built-in Photos widget, or by using a native AppKit photo widget like Arras that always renders photos in full color."
        ]
      },
      {
        id: "system-settings-fix",
        title: "Method 1: Force full color in macOS System Settings",
        paragraphs: [
          "If you only want to fix Apple’s built-in Photos widget and do not mind all of your other desktop widgets staying brightly colored too, change one macOS preference:"
        ],
        steps: [
          { name: "Open Desktop & Dock settings", text: "Open System Settings on your Mac and select Desktop & Dock in the sidebar." },
          { name: "Find the Widgets controls", text: "Scroll down to the Widgets section and locate the Widget style dropdown." },
          { name: "Switch to Full-color", text: "Change Widget style from Automatic (or Monochrome) to Full-color so desktop widgets stop desaturating when an app window is active." }
        ]
      },
      {
        id: "arras-full-color",
        title: "Method 2: Keep photos full color while other widgets stay monochrome",
        paragraphs: [
          "If you like monochrome system widgets for clocks and weather but want your photos to stay rich and uncropped, place your photos with Arras instead of WidgetKit. Because Arras renders independent AppKit photo windows rather than WidgetKit tiles, macOS never applies monochrome widget tinting to them.",
          "Each photo keeps its natural colors and true aspect ratio whether your focus is on the desktop, Safari, or a full-width editor. When you actually want a softer or black-and-white study for a single reference picture, Arras lets you lower opacity per widget, enable hover-reveal, or toggle non-destructive grayscale inside Reference Tools without affecting any other photo."
        ],
        links: [
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add photo widgets on Mac & MacBook" },
          { href: "/vs/apple-photos-widget", label: "Compare Arras vs Apple’s Photos widget" }
        ]
      }
    ]
  },
  "animated-gif-and-video-on-mac-desktop": {
    title: "Put an animated GIF or video on your Mac desktop",
    description: "Pin animated GIFs, APNGs, and muted local videos directly on your Mac desktop alongside still photos using native Core Animation playback.",
    updated: "2026-12-03",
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
          "Arras renders animated GIF and APNG files directly through macOS Core Animation—without running an app-side per-frame timer loop—and supports muted local video widgets alongside still photos. All media stays stored locally on your Mac with no browser engine, streaming URLs, or cloud account required."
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
          "Looping media should never drain a MacBook battery while you are working inside another app. Muted local video widgets in Arras automatically pause when hidden, when fully covered by another application window, and whenever macOS Low Power Mode is active.",
          "To keep your workspace distraction-free during presentations or video calls, enable automatic fullscreen hiding and conferencing-app hiding in Arras → Privacy. Arras also respects macOS Reduce Motion for interface transitions and slideshow crossfades."
        ],
        links: [
          { href: "/guides/mac-desktop-collage", label: "Build an editable desktop collage" },
          { href: "/guides/best-mac-desktop-photo-widget-apps", label: "Compare Mac photo widget apps" }
        ]
      }
    ]
  },
  "mac-desktop-slideshow-from-finder-folder": {
    title: "Mac & MacBook Desktop Slideshow From a Finder Folder",
    description: "Create a persistent Mac & MacBook desktop slideshow linked to a Finder folder—unlike Finder Quick Look’s temporary fullscreen view—with zero cropping.",
    updated: "2026-12-03",
    image: "slideshow-layers",
    alt: "A Mac desktop slideshow widget rotating photos from a linked collection beside a floating reference",
    caption: "Linked Finder folders and Photos albums rotate on a timer or on click while keeping a managed local snapshot.",
    quickAnswer: "Finder’s built-in Option + Space Quick Look slideshow only runs as a temporary fullscreen overlay and closes as soon as you switch apps. To run a persistent Finder-folder slideshow right on your Mac or MacBook desktop while you work, link the folder in Arras.",
    howToName: "How to make a persistent Mac desktop slideshow from a Finder folder",
    sections: [
      {
        id: "finder-quick-look-vs-desktop",
        title: "Finder Quick Look slideshow vs. a persistent desktop slideshow",
        paragraphs: [
          "macOS Finder already includes a quick way to view photos in a folder as a slideshow: select the images in Finder and press Option + Space (or open Quick Look and click Full Screen, then Play). That built-in viewer is handy for reviewing a shoot for two minutes, but it takes over your entire MacBook screen and disappears the instant you press Escape or switch to another app.",
          "Meanwhile, Apple’s built-in Photos desktop widget only reads from the Apple Photos library—it cannot point at a regular Finder folder. If your project renders, travel shots, or design references live in Finder folders, you would normally have to duplicate them into Apple Photos first and still accept fixed rectangular cropping.",
          "Arras bridges that gap with a persistent desktop slideshow widget linked directly to any Finder folder. It stays visible on your desktop (or floats above apps) across restarts while you work normally, and updates when you add or remove images in that folder."
        ]
      },
      {
        id: "folder-vs-photos",
        title: "Link a Finder folder directly",
        paragraphs: [
          "Arras keeps a managed local snapshot of your linked folder so your desktop slideshow keeps running cleanly offline, without requiring Full Disk Access—only access to the specific folder you choose."
        ],
        steps: [
          { name: "Create a linked slideshow in Arras", text: "Open Arras from the menu bar, open Settings, and add a new slideshow linked to a Finder folder (or an Apple Photos album)." },
          { name: "Choose your Finder folder", text: "Select the local folder containing your images so Arras builds its managed local snapshot and places the slideshow on your desktop." },
          { name: "Set sizing and cadence", text: "Open the slideshow row in Settings → Edit Slideshow to pick Dynamic or Fixed sizing and choose your rotation interval." }
        ]
      },
      {
        id: "timing-and-sizing",
        title: "Choose Dynamic proportions, Fixed framing, and cadence",
        paragraphs: [
          "In Edit Slideshow, choose how often your Mac or MacBook rotates pictures: on double-click, every 30 seconds, every 5 minutes, hourly, daily, or a custom interval. You can also advance or step back anytime from the menu bar or automate transitions with Apple Shortcuts.",
          "Use Dynamic sizing when your Finder folder mixes vertical portraits and wide landscapes—Arras remembers an independent true-aspect-ratio frame for each picture so nothing gets cropped. Choose Fixed sizing when you want every slide to fill one consistent frame beside your desktop icons. On a MacBook connected to external monitors, Arras restores each display’s slideshow frame automatically when you reconnect."
        ],
        links: [
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add & edit photo widgets on MacBook" },
          { href: "/guides/best-mac-desktop-photo-widget-apps", label: "Compare Mac photo widget apps" }
        ]
      }
    ]
  },
  "single-photo-on-mac-desktop-without-album": {
    title: "Put a single photo on Mac desktop without an album",
    description: "Display one exact picture on your Mac desktop directly from Finder or the clipboard, without creating a single-photo album in Apple Photos.",
    updated: "2026-12-03",
    image: "collages",
    alt: "Individual uncropped desktop photo widgets styled with frames and mats on macOS",
    caption: "Place any single photo directly from Finder, Photos, or your clipboard with zero album workarounds.",
    quickAnswer: "Apple’s built-in Photos widget requires creating a dedicated one-photo album in Apple Photos. With Arras, drop any single image from Finder onto the menu bar icon—or paste it straight from your clipboard—to pin it uncropped on your desktop.",
    howToName: "How to put a single photo on a Mac desktop without an Apple Photos album",
    sections: [
      {
        id: "no-album-workaround",
        title: "Skip making an album for one picture",
        paragraphs: [
          "Apple’s built-in macOS Photos widget has no file picker and no option to select one individual image. To show a single picture with Apple’s widget, you have to import it into Apple Photos, create a dedicated one-photo album, and point the widget to that album—and even after all that, macOS still crops it into a rigid square or rectangular WidgetKit box and dims it to monochrome when another app is active.",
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
    title: "Pin a transparent PNG, screenshot, or PDF on Mac",
    description: "Place transparent PNG stickers, one-time screen-region captures, or imported PDF pages directly on your Mac desktop or floating above apps.",
    updated: "2026-12-03",
    image: "appearance",
    alt: "Custom shaped and borderless Mac desktop image widgets arranged on macOS",
    caption: "Pin transparent PNGs with alpha preserved, quick screen snips, or reference PDF pages anywhere on your Mac.",
    quickAnswer: "Drop any transparent PNG onto Arras’s menu bar icon with the Plain look to keep its cutout alpha channel on your wallpaper. For screenshots or PDF pages, enable Capture Screen Region, Add PDF Page, and Paste as Widget in Settings → Menu bar.",
    howToName: "How to pin a transparent PNG, screenshot, or PDF page on a Mac desktop",
    sections: [
      {
        id: "transparent-png",
        title: "Transparent PNG stickers with full alpha preservation",
        paragraphs: [
          "Most desktop photo widgets flatten images onto an opaque white or gray card, which ruins stickers, brand marks, UI cutouts, and exported Figma illustrations. Arras preserves full PNG alpha transparency on import so cutouts sit directly on your wallpaper—or float cleanly above your editor—with zero boxy background.",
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
          { name: "Enable menu bar capture commands", text: "Open Arras Settings → Menu bar and enable Capture Screen Region, Add PDF Page, and Paste as Widget." },
          { name: "Capture or pick your page", text: "Choose Add → Capture Screen Region to snip any area of your screen, or Add → Add PDF Page to select a specific page from a local PDF." },
          { name: "Float and annotate non-destructively", text: "Set Depth to Floating so the snip or PDF stays above your browser or code editor, and use Tools → Reference Tools to crop, rotate, flip, check grayscale values, or attach a note and source link." }
        ]
      },
      {
        id: "permissions-and-cleanup",
        title: "Minimal permissions and easy cleanup",
        paragraphs: [
          "Importing transparent PNGs, pasted clipboard images, and local PDF pages requires neither Screen Recording nor Full Disk Access. macOS only asks for Screen Recording permission if you use the optional Capture Screen Region command, and Arras never records your screen continuously.",
          "When a temporary reference is no longer needed, dismiss it from the menu bar or Settings—or keep separate Saved Setups for work references and personal desktop art so you can clear your screen in one click before a presentation."
        ],
        links: [
          { href: "/guides/reference-images-on-mac-desktop", label: "Pin floating reference images on Mac" },
          { href: "/vs/screenfloat", label: "Compare Arras vs ScreenFloat 2" }
        ]
      }
    ]
  },
  "best-mac-desktop-photo-widget-apps": {
    title: "Best Mac desktop photo widget apps compared (2026)",
    description: "Honest comparison of Mac desktop photo widget apps: Apple Photos Widget, Arras, Sindre Sorhus Photo Widget, Smart Photo Widget, WidgetWall, and PureRef.",
    updated: "2026-12-09",
    image: "collages",
    alt: "Editable Mac desktop photo collages and widgets built with Arras on macOS",
    caption: "Different Mac photo widget tools excel at different setups: native WidgetKit grids, broad utility suites, floating boards, or uncropped desktop collages.",
    quickAnswer: "Use Apple’s built-in Photos widget for a simple album inside the macOS widget grid, Sindre Sorhus’s Photo Widget for lightweight Apple-ecosystem WidgetKit tiles, WidgetWall or Color Widgets for multi-widget dashboards, PureRef for an infinite artist board, or Arras for free open-source uncropped photos, editable collages, Finder folder slideshows, and floating references on Mac.",
    sections: [
      {
        id: "quick-pick",
        title: "Which Mac photo widget app fits your setup?",
        paragraphs: [
          "The best Mac desktop photo widget app depends on what you actually want on your screen: a picture inside Apple’s system widget grid, an all-in-one utility dashboard, a zoomable artist canvas, or uncropped photos and editable collages directly on your wallpaper.",
          "Apple’s built-in Photos widget is free and pre-installed on macOS Sonoma and later for rotating an Apple Photos album inside the WidgetKit grid. Photo Widget by Sindre Sorhus is a clean, lightweight WidgetKit app for single photos and albums across Apple Silicon Mac, iPhone, iPad, and Vision Pro. Smart Photo Widget adds automatic subject framing, date overlays, and filters for photo collections.",
          "If you run an Intel Mac, keep photos in regular Finder folders rather than Apple Photos, or want tall portraits and wide panoramas to keep their true proportions without cropping, you will quickly run into WidgetKit’s system limits and need a native AppKit desktop app."
        ]
      },
      {
        id: "beyond-grid",
        title: "When you outgrow macOS’s fixed widget grid",
        paragraphs: [
          "Every WidgetKit photo app—including Apple’s own Photos widget—shares three macOS platform constraints: fixed Small, Medium, or Large rectangular aspect ratios that crop non-matching images, desktop-only placement behind all open app windows (often dimmed to monochrome when an app is active), and static timeline snapshots that cannot animate GIFs, loop videos, or host live multi-photo collages.",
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
    title: "Add Photo Widgets on Mac & MacBook (Free, Uncropped)",
    description: "Learn how to add, edit, and resize photo widgets on Mac and MacBook for free—using Apple’s built-in Photos widget or uncropped Finder widgets in Arras.",
    updated: "2026-12-09",
    image: "collages",
    alt: "Photo widgets and editable collages arranged on a MacBook desktop using Arras",
    caption: "Arras photo widgets and editable collages on a MacBook desktop, preserving each photo’s original proportions.",
    quickAnswer: "To add a built-in photo widget on MacBook, two-finger tap (right-click) your desktop, choose Edit Widgets, search for Photos, and drag a size onto your wallpaper. For free uncropped photo widgets directly from Finder or your clipboard—without creating Apple Photos albums—install Arras and drop any image onto its menu bar icon.",
    howToName: "How to add and edit photo widgets on Mac and MacBook",
    sections: [
      {
        id: "built-in-method",
        title: "Add the built-in Photos widget on MacBook",
        paragraphs: [
          "On macOS Sonoma, Sequoia, and newer, Apple includes a built-in Photos widget at no extra cost. It works best if your favorite pictures already live in an Apple Photos album and you want them neatly aligned beside Calendar or Weather."
        ],
        steps: [
          { name: "Open the macOS widget gallery", text: "Two-finger tap on your MacBook trackpad (or right-click anywhere on your Mac desktop) and choose Edit Widgets." },
          { name: "Place a Photos widget", text: "Search for Photos in the gallery, pick Small, Medium, or Large, and drag the widget onto your desktop." },
          { name: "Pick an album and fix monochrome dimming", text: "Right-click the placed widget and choose Edit Widget to select an Apple Photos album. If it fades to black and white when you click an app, open System Settings → Desktop & Dock → Widgets and set Widget style to Full-color." }
        ],
        links: [
          { href: "/guides/fix-mac-desktop-photo-widget-black-and-white", label: "Fix monochrome Mac photo widgets" }
        ]
      },
      {
        id: "arras-method",
        title: "Method 2: Add uncropped photo widgets from Finder or Photos with Arras",
        paragraphs: [
          "Apple’s built-in widget always crops portraits and panoramas to a fixed rectangle and cannot open a single file from Finder. If you want free, uncropped photo widgets on your MacBook—plus editable collages, folder slideshows, animated GIFs, or floating references—use Arras, free on the Mac App Store."
        ],
        steps: [
          { name: "Install and open Arras", text: "Get Arras free from the Mac App Store using the button on this site, then open it from Applications. Its controls live in your Mac menu bar." },
          { name: "Add any image from Finder, Photos, or clipboard", text: "Click the Arras menu bar icon and choose Add → Add Photos or Videos, or drag any JPEG, PNG, HEIC, WebP, or GIF onto the menu bar icon." },
          { name: "Arrange, frame, and choose a depth layer", text: "Drag the photo into place, resize from any corner at its true aspect ratio, and choose a frame or depth layer (Behind Icons, On Desktop, Above Widgets, or Floating) in Settings." }
        ],
        links: [
          { href: "/guides/mac-desktop-slideshow-from-finder-folder", label: "Create a desktop slideshow from a Finder folder" }
        ]
      },
      {
        id: "edit-or-resize",
        title: "How to edit or resize a photo widget on Mac",
        paragraphs: [
          "To edit Apple’s built-in Photos widget, right-click the widget on your desktop and choose Edit Widget to switch albums, or pick a different Small, Medium, or Large preset. Apple’s WidgetKit boxes cannot be freely resized or dragged to custom aspect ratios.",
          "To edit or resize an Arras photo widget, drag anywhere on the image to reposition it and hover any corner to resize smoothly while locking its original proportions. Hold Shift while dragging to move cleanly along one axis, or open Settings → Appearance to adjust mats, Polaroid or Gallery frames, rounded shapes, shadow, opacity, or subtle tilt.",
          "Need to swap the picture without losing its size and placement? Choose Photo Tools → Replace Image. Want to reuse the same frame look on another photo? Use Copy Appearance. Once your layout feels right, right-click the widget to Lock Position so trackpad taps never nudge it."
        ]
      },
      {
        id: "macbook-tips",
        title: "Best settings for MacBook displays and external monitors",
        paragraphs: [
          "Arras remembers each widget’s exact frame per display. When you unplug your MacBook from an external monitor at your desk, widgets placed on that monitor hide cleanly instead of piling onto your laptop screen, and return to their saved coordinates when you reconnect.",
          "To save battery and memory on your MacBook while watching videos or working in full-screen apps, enable automatic fullscreen hiding in Arras → Privacy. If you want to compare Arras with other Mac widget apps—or need help moving a library from the direct download to the Mac App Store edition—check the links below."
        ],
        links: [
          { href: "/guides/best-mac-desktop-photo-widget-apps", label: "Compare the best Mac desktop photo widget apps" },
          { href: "/support", label: "Setup help & edition support" }
        ]
      }
    ]
  },
  "polaroid-photo-widget-mac-desktop": {
    title: "Add instant photo widgets to your Mac desktop",
    description: "Style Mac desktop photos with instant-photo Polaroid frames, handwritten-style captions, subtle tilt, and editable photo walls using Arras.",
    updated: "2026-12-03",
    image: "appearance",
    alt: "Polaroid and Gallery framed photo widgets with captions arranged on a Mac desktop",
    caption: "Polaroid and instant-photo frames with custom mats, captions, and subtle tilt on a real Mac desktop.",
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
          { name: "Pick a Polaroid paper look", text: "Open Appearance in Arras Settings and choose Print or Warm Paper for standalone frames—or start with White Polaroid inside an editable collage." },
          { name: "Dial in mat width, shadow, and tilt", text: "Adjust the mat width, corner radius, border stroke, and a subtle tilt between −4° and +5° (Arras supports −12° to +12°) so the cluster feels like real prints pinned beside your workspace." }
        ]
      },
      {
        id: "captions-and-wall",
        title: "Add captions and group prints into an editable photo wall",
        paragraphs: [
          "Drag one Polaroid photo onto another to form a live editable collage, then add a collage caption or place free-standing text labels with custom fonts for dates, trips, or short notes. Unlike flattened collage images, every print inside the wall stays individually movable and resizable.",
          "Use Copy Appearance to apply your Polaroid mat, shadow, and border style to every photo in one click without replacing their images or placement. When you finish arranging your photo wall, save it in Settings → Saved Setups (or export a portable .arras backup) so you can switch to a minimalist work desktop for calls and restore your Polaroid wall right after."
        ],
        links: [
          { href: "/guides/mac-desktop-collage", label: "Build an editable Mac desktop collage" },
          { href: "/vs/cozy", label: "Compare Arras vs Cozy for aesthetic Mac setups" }
        ]
      }
    ]
  }
};
