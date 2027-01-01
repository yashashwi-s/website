export const guidePublishedDate = "2026-11-06";

// Most guides share the 1470 × 956 captures in features/. A guide can use another real image with `shot`.
export function guideImage({ image, shot }) {
  return shot ?? { src: `/puremac/arras/features/${image}.webp`, width: 1470, height: 956 };
}

// The composed desktop scenes in 2.6/ also have a social card. Use the result as a guide's main picture or a section's figure.
const scene = (name, alt, caption) => ({
  shot: { src: `/puremac/arras/2.6/${name}.webp`, width: 1920, height: 1200 },
  social: `/puremac/arras/2.6/${name}-social.jpg`,
  alt,
  caption,
});

export const guides = {
  "best-mac-desktop-photo-widget-apps": {
    title: "6 Best Photo Widget Apps for Mac and MacBook (2027)",
    description: "Six photo widget apps for Mac compared on price, size and cropping. Our pick, Arras, is free, shows any photo in its own shape and makes collages.",
    updated: "2027-01-01",
    ...scene("macbook-photo-wall", "Framed photos, instant prints and a dog sticker arranged on a MacBook desktop with Arras", "Nine photos on one MacBook desktop, each in its own shape and frame."),
    quickAnswer: "Arras is our pick for the best photo widget on a Mac. It’s free on the Mac App Store, shows any photo in its own shape, and does collages, folder slideshows, GIFs and videos too. It runs on every Mac with macOS 14 or later, including Intel models.",
    sections: [
      {
        id: "quick-pick",
        title: "The best photo widget apps for Mac, compared",
        paragraphs: [
          "I make Arras, so of course it’s first. Here’s what each app does and what it costs, so you can check the reasoning. Prices are from the US App Store and the makers’ websites on December 31, 2026."
        ],
        table: {
          head: ["App", "What it shows", "How it looks", "Price"],
          rows: [
            [{ href: "/photo-widget-mac", label: "1. Arras" }, "Photos, collages, slideshows, GIFs, videos and stickers", "Any shape and size, with frames", "Free. Optional one-time Pro"],
            [{ href: "/vs/photo-widget-sindre-sorhus", label: "2. Photo Widget" }, "One photo, a slideshow or an album", "macOS widget sizes", "US$6. Needs macOS 26 and Apple silicon"],
            [{ href: "/vs/smart-photo-widget", label: "3. Smart Photo Widget" }, "Collections with automatic framing", "macOS widget sizes", "Free to download. Premium is US$2.99 a year or US$14.99 once"],
            [{ href: "/vs/widgetwall", label: "4. WidgetWall" }, "Photos among clocks, timers and games", "Themed desktop widgets", "Free to start. Premium from US$1.99 a month"],
            [{ href: "/vs/apple-photos-widget", label: "5. Apple’s Photos widget" }, "One album, or photos your Mac picks", "Cropped to fixed sizes", "Included with macOS"],
            [{ href: "/vs/photostickies", label: "6. PhotoStickies" }, "Floating pictures and webcam feeds", "Plain floating windows", "Free. Last updated in 2021"]
          ]
        }
      },
      {
        id: "why-arras",
        title: "Why Arras comes first",
        paragraphs: [
          "A photo widget has one job: show the photo. Most Mac widgets start with a fixed box and trim your picture until it fits. A tall portrait loses its top and bottom. A panorama loses its ends.",
          "Arras works the other way round. The frame takes the shape of the photo, and you drag a corner to make it any size you like."
        ],
        figure: scene("photo-widget-sizes", "A lighthouse photo trimmed to small, medium and large widget sizes, beside the whole photo in a white frame", "One photo in three fixed widget sizes, and the same photo in Arras.")
      },
      {
        id: "more-than-one",
        title: "Collages, slideshows and everything else",
        paragraphs: [
          "Drag one photo onto another and you have a collage. Every picture in it can still be moved, resized or swapped next week. Link a Finder folder or a Photos album and one frame plays through it. Drop in a GIF and it moves. Pick a pet photo, switch on googly eyes, and it watches your pointer.",
          "All of that is free. Arras Pro is a single payment for extras such as brass frames, instant film and seasonal decorations. There’s no subscription."
        ],
        figure: scene("collage-on-macbook", "A photo collage on a paper background on a MacBook desktop", "A collage in Arras. Each photo is still a separate piece."),
        links: [
          { href: "/guides/mac-desktop-collage", label: "Make a desktop collage" },
          { href: "/guides/mac-desktop-slideshow-from-finder-folder", label: "Play a folder as a slideshow" }
        ]
      },
      {
        id: "macbook",
        title: "The best photo widget for a MacBook",
        paragraphs: [
          "Screen space is tight on a MacBook, so size matters more. An Arras photo can be as small as you want and still show the whole picture. It keeps its color when you open an app, and your photos hide for full-screen apps and calls if you turn that on in Settings → Privacy.",
          "Plug in a monitor and Arras remembers where each photo sits on each screen. Unplug it, and everything on the MacBook stays where you left it."
        ],
        links: [
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add a photo widget to a MacBook" },
          { href: "/guides/macbook-neo-widget-ideas", label: "Layouts for the MacBook Neo" }
        ]
      },
      {
        id: "free",
        title: "Which photo widgets are free?",
        paragraphs: [
          "Arras and Apple’s Photos widget are free to use for as long as you like. With Arras, that covers unlimited photos, collages and slideshows. WidgetWall and Smart Photo Widget are free to download and charge for some features. Photo Widget is a paid app."
        ]
      },
      {
        id: "privacy",
        title: "Where your photos go",
        paragraphs: [
          "Nowhere. Arras keeps them on your Mac. There’s no account and no advertising, and Apple’s privacy label for the app says Data Not Collected. iCloud sync is there if you want it and off until you turn it on. The source code is public, so anyone can check."
        ],
        links: [{ href: "/security", label: "How Arras handles your photos" }]
      },
      {
        id: "how-we-chose",
        title: "How we compared them",
        paragraphs: [
          "We looked at five things: whether the photo is cropped, where the pictures can come from, whether you can group them, which Macs it runs on, and what it costs over time. For the other apps we used their App Store pages and their makers’ websites. Each comparison lists its sources."
        ],
        links: [
          { href: "/vs/apple-photos-widget", label: "Arras and Apple’s Photos widget" },
          { href: "/vs/photo-widget-sindre-sorhus", label: "Arras and Photo Widget" },
          { href: "/vs/widgetwall", label: "Arras and WidgetWall" },
          { href: "/vs/smart-photo-widget", label: "Arras and Smart Photo Widget" },
          { href: "/vs/photostickies", label: "Arras and PhotoStickies" },
          { href: "/vs/color-widgets", label: "Arras and Color Widgets" },
          { href: "/vs/cozy", label: "Arras and Cozy" }
        ]
      }
    ]
  },
  "how-to-add-photo-widgets-on-macbook": {
    title: "How to Add a Photo Widget on a MacBook: 2 Free Ways",
    description: "Put any photo you like on your MacBook desktop in about a minute, or show an album with Apple’s widget. Steps for both, and how to change the photo later.",
    updated: "2027-01-01",
    ...scene("photo-widgets-beside-work-mac", "Four framed photos on a MacBook desktop beside an open document", "Photo widgets beside your work on a MacBook, made with Arras."),
    quickAnswer: "For one particular photo, install Arras free from the Mac App Store and drag the picture onto its menu bar icon. For an album, Control-click the desktop, choose Edit Widgets, search for Photos and drag the Album widget onto the desktop. Then Control-click it and choose Edit “Photos” to pick the album.",
    howToName: "How to add a photo widget on a MacBook",
    sections: [
      {
        id: "arras-method",
        title: "Add any photo with Arras",
        paragraphs: [
          "This works with any picture on your Mac, and it takes about a minute. The photo keeps its own shape, so nothing is cut off."
        ],
        steps: [
          { name: "Install Arras", text: "Get Arras free from the Mac App Store and open it. Its icon appears in the menu bar." },
          { name: "Add a picture", text: "Drag a JPEG, PNG, HEIC, WebP or GIF from Finder onto the menu bar icon, or choose Add → Add Photos or Videos." },
          { name: "Place it", text: "Drag the photo where you want it. Pull a corner to make it bigger or smaller." },
          { name: "Give it a frame", text: "Pick a look such as Thin Frame, Print or Soft Shadow, or leave it plain." }
        ],
        figure: scene("macbook-photo-wall", "Framed photos, instant prints and a dog sticker on a MacBook desktop", "Add as many photos as you like and frame each one differently."),
        links: [
          { href: "/guides/photo-frames-for-mac-desktop", label: "See the frames" },
          { href: "/guides/mac-desktop-slideshow-from-finder-folder", label: "Turn a folder into a slideshow" }
        ]
      },
      {
        id: "built-in-method",
        title: "Add an album with Apple’s Photos widget",
        paragraphs: [
          "This widget comes with macOS Sonoma and later. It shows pictures from your Photos library, trimmed to a fixed size."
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
          "In Arras, right-click the menu bar icon, open the photo’s submenu and choose Replace Image…. The new picture takes over the same spot, size and frame.",
          "For Apple’s widget, Control-click it, choose Edit “Photos” and select another album. To keep one picture on screen, you have to make an album with only that photo in it."
        ],
        figure: scene("replace-photo-same-frame", "The same walnut frame on a Mac desktop before and after its photo is replaced", "Replace Image swaps the photo and keeps the frame."),
        links: [
          { href: "/guides/change-photo-widget-on-mac", label: "No option to edit the widget? Here’s why" }
        ]
      },
      {
        id: "edit-or-resize",
        title: "Resize a photo widget",
        paragraphs: [
          "Drag any corner of an Arras photo and it scales smoothly. A portrait stays tall and a panorama stays wide.",
          "Apple’s widget comes in a few fixed sizes. Control-click it to choose another one, and the photo is trimmed to fit."
        ]
      },
      {
        id: "remove",
        title: "Remove a photo widget",
        paragraphs: [
          "Right-click an Arras photo and choose Remove. Your original file stays where it is.",
          "For Apple’s widget, Control-click it and choose Remove Widget. To hide every macOS widget for now, open System Settings → Desktop & Dock → Widgets and turn off Show Widgets: On Desktop."
        ]
      },
      {
        id: "not-working",
        title: "Photo widget not working?",
        paragraphs: [
          "It turned gray or black and white. In System Settings → Desktop & Dock → Widgets, set Dim widgets on desktop to Never. Arras photos stay in color without changing anything.",
          "It disappeared. In the same place, check that Show Widgets: On Desktop is on.",
          "It keeps changing the picture. Apple’s Album widget shuffles through the album. Use a one-photo album, or pin the photo with Arras."
        ],
        links: [
          { href: "/guides/fix-mac-desktop-photo-widget-black-and-white", label: "Fix a black and white widget" }
        ]
      },
      {
        id: "macbook-tips",
        title: "On a MacBook with an external display",
        paragraphs: [
          "Arras remembers where each photo sits on each display. Unplug the monitor and its photos hide. Plug it back in and they return to the same place.",
          "To clear photos away during calls or in full-screen apps, open Settings → Privacy in Arras."
        ],
        links: [
          { href: "/guides/best-mac-desktop-photo-widget-apps", label: "The best photo widgets for Mac" },
          { href: "/guides/aesthetic-macbook-widgets", label: "Six desktop ideas to copy" }
        ]
      }
    ]
  },
  "photo-frames-for-mac-desktop": {
    title: "Photo Frames for Mac: Hang a Picture on Your Desktop",
    description: "Put a framed photo on your Mac desktop in walnut, white or brass, or make it an instant print. See each frame on a real photo and add one in a minute.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("photo-frames-mac", "One mountain photo in walnut, gallery white, brass, film negative, postage stamp and torn paper frames", "The six frame materials in Arras, on the same photo."),
    quickAnswer: "Install Arras free from the Mac App Store, drag a photo onto its menu bar icon, then open the photo’s Effects tab and choose a Frame Material. Walnut and Gallery white are free right now. Simple frames, mats and instant-print borders are always free.",
    howToName: "How to put a photo frame on a Mac desktop",
    sections: [
      {
        id: "add",
        title: "Hang your first photo",
        paragraphs: ["The frame follows the shape of the picture, so a portrait gets a tall frame and a landscape gets a wide one."],
        steps: [
          { name: "Get Arras", text: "Install it from the Mac App Store and open it." },
          { name: "Add a photo", text: "Drag one from Finder onto the Arras icon in the menu bar." },
          { name: "Choose the frame", text: "In the Arras window, click the photo, open Effects and pick a Frame Material." },
          { name: "Hang it", text: "Drag it into place, pull a corner to size it, then lock its position." }
        ]
      },
      {
        id: "which-frame",
        title: "Which frame suits which photo",
        paragraphs: ["A frame should pick up something already in the picture. These pairings are a good place to start."],
        table: {
          head: ["Frame", "Good with"],
          rows: [
            ["Walnut", "Landscapes, old towns, anything with warm light"],
            ["Gallery white", "Architecture, minimal photos, black and white"],
            ["Brass", "Portraits, paintings, night skies"],
            ["Film negative", "Street photos, gigs, a set of travel shots"],
            ["Postage stamp", "Landmarks, animals, small bright pictures"],
            ["Torn paper", "Notes, sketches, family snapshots"]
          ]
        }
      },
      {
        id: "instant-prints",
        title: "Instant prints and photo-booth strips",
        paragraphs: [
          "For something less formal, use a print. The Print look puts a white border around any photo and is always free. Film Lab adds film stocks with their own color, and can develop the picture slowly, the way a real one does. You can write a line along the bottom too.",
          "Tilt each print a few degrees and let the edges overlap. Straight rows look like a contact sheet."
        ],
        figure: scene("instant-prints-mac", "A cat photo as a classic, square and wide instant print, expired film, a half-frame pair and a photo-booth strip", "One photo on six film stocks."),
        links: [{ href: "/guides/polaroid-photo-widget-mac-desktop", label: "Make Polaroid-style prints" }]
      },
      {
        id: "wall",
        title: "Arrange a gallery wall",
        paragraphs: [
          "Put the largest frame in first, a little off center. Add two or three smaller ones around it and keep the gaps between them about the same. Two kinds of frame are enough for one wall.",
          "When you like it, save it under Setups. You can switch to an empty desktop for work and bring the wall back in one click."
        ],
        figure: scene("evening-macbook-desktop", "Six framed photos hung as a gallery wall on a MacBook with a dusk wallpaper", "Walnut, white and brass on a dark wallpaper.")
      },
      {
        id: "free",
        title: "What’s free and what’s in Pro",
        paragraphs: [
          "Thin frames, mats, borders, shadows, rounded corners and arches are free for good, and so is the Print look. Walnut, Gallery white and Classic Instant are free for now as well.",
          "Brass, film negative, postage stamp and torn paper come with Arras Pro, along with the other film stocks and frames that hang from a nail, a pin or tape. It’s one payment. You can try any of them on your own photo before you decide."
        ],
        links: [
          { href: "/pro", label: "See everything in Pro" },
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add a photo widget to your Mac" }
        ]
      }
    ]
  },
  "mac-desktop-collage": {
    title: "Mac Desktop Collage: Photos You Can Move and Swap",
    description: "Make a photo collage that lives on your MacBook desktop. Drag one photo onto another to start, then move, resize or swap any picture whenever you like.",
    updated: "2027-01-01",
    ...scene("glass-collage-on-macbook", "Four photos in a glass collage on a MacBook desktop", "A collage on glass. The wallpaper shows through the background."),
    quickAnswer: "In Arras, which is free, drag one desktop photo onto another and they become a collage. Drag the background to move the whole group, or drag a single photo to rearrange it. You can add, swap or resize pictures whenever you like.",
    howToName: "How to make a photo collage on a Mac desktop",
    sections: [
      {
        id: "create",
        title: "Start a collage",
        figure: scene("collage-on-macbook", "The same four photos in a collage on white paper", "The same collage on paper. Change the background whenever you like."),
        paragraphs: ["Most collage makers hand you a finished JPEG. To change one photo you have to make it again. This kind stays open."],
        steps: [
          { name: "Get Arras", text: "Install it free from the Mac App Store and open it." },
          { name: "Pick your photos", text: "Choose Add → Create Collage, or drag one photo on your desktop onto another." },
          { name: "Choose a background", text: "Glass, white paper, gallery, ink or transparent." }
        ]
      },
      {
        id: "arrange",
        title: "Arrange it",
        paragraphs: [
          "Drag a photo to move it and pull a corner to resize it. The background grows and shrinks to fit, and guides appear when edges line up. Start with one large picture and two or three smaller ones, and keep the gaps even.",
          "Add a caption underneath, or place text anywhere in any font on your Mac. When one photo looks right, use Copy Appearance to give the others the same frame."
        ]
      },
      {
        id: "save",
        title: "Save it and start another",
        paragraphs: [
          "Save the arrangement under Setups, then switch between collages from the menu bar. One for work, one for home. Undo covers moves and resizing, and Export Backup saves everything, photos included, in one file."
        ]
      },
      {
        id: "wallpaper",
        title: "Just need a collage wallpaper?",
        paragraphs: [
          "For one flat picture as a background, use our free collage maker. It runs in your browser and downloads a wallpaper at the exact size of your MacBook screen."
        ],
        links: [
          { href: "/macbook-collage-maker", label: "Make a MacBook collage wallpaper" },
          { href: "/guides/how-to-make-a-collage-on-mac", label: "Six free ways to make a collage on a Mac" }
        ]
      }
    ]
  },
  "decorate-mac-desktop": {
    title: "How to Decorate Your MacBook Desktop: 5 Ideas",
    description: "Framed photos, string lights, falling petals, snow and stickers for your MacBook desktop. Five ideas with the steps, and which ones cost nothing.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("string-lights-mac-desktop", "String lights glowing along the tops of framed photos on a Mac desktop", "String lights hang from the frames you already have."),
    quickAnswer: "Start with two or three photos in matching frames, then add one decoration for the season. In Arras, open the window and choose Decorations for string lights, petals, leaves or snow. Snow is free for everyone through January 7, 2027.",
    howToName: "How to decorate a Mac desktop",
    sections: [
      {
        id: "photos",
        title: "1. Hang a few photos",
        paragraphs: ["Photos do more for a desktop than any theme pack, because nobody else has yours. Two or three is plenty on a laptop."],
        steps: [
          { name: "Get Arras", text: "Install it free from the Mac App Store." },
          { name: "Add your photos", text: "Drag them from Finder onto the Arras icon in the menu bar." },
          { name: "Frame them", text: "Give them the same frame, or two that go together." }
        ],
        links: [{ href: "/guides/photo-frames-for-mac-desktop", label: "Choose a frame" }]
      },
      {
        id: "lights",
        title: "2. Turn on string lights",
        paragraphs: ["Click Decorations in the Arras window, then String lights. They hang along the top of each photo. Choose Warm for a quiet evening look or Multicolor for a party, and let them twinkle or chase."]
      },
      {
        id: "season",
        title: "3. Match the season",
        paragraphs: ["Petals drift down in spring, leaves pile up along your frames in autumn, and there’s rain, fireflies and New Year confetti. Diwali, Holi, Halloween, Christmas and Ramadan have sets of their own."],
        figure: scene("spring-petals-mac-desktop", "Pink petals drifting across a Mac desktop with framed photos", "Spring petals.")
      },
      {
        id: "snow",
        title: "4. Let it snow",
        paragraphs: ["Snow falls across the desktop and settles on top of each frame. Brush it off with your pointer, or drag a photo quickly and shake it loose."],
        figure: scene("snow-mac-desktop", "Snow settled along the tops of framed photos on a Mac desktop", "Snow collects on the frames and slowly melts."),
        links: [{ href: "/guides/snow-on-mac-desktop", label: "Make it snow" }]
      },
      {
        id: "friends",
        title: "5. Add something silly",
        paragraphs: ["Cut your dog out of a photo and stick them beside your icons. Put googly eyes on your boss’s holiday picture, or your own. The eyes follow your pointer around the screen."],
        figure: scene("pets-googly-eyes-mac", "Pet photos with googly eyes on a Mac desktop", "Classic googly eyes are free."),
        links: [
          { href: "/guides/googly-eyes-on-mac", label: "Try the googly eyes" },
          { href: "/guides/stickers-on-mac-desktop", label: "Make a sticker" }
        ]
      },
      {
        id: "battery",
        title: "Will it slow down your Mac?",
        paragraphs: ["Decorations pause when windows cover your photos, and they move less in Low Power Mode. With Reduce Motion on they stay still. Turn them off in one click when you need to concentrate."]
      },
      {
        id: "free",
        title: "What it costs",
        paragraphs: ["Arras is free, with as many photos, collages and slideshows as you like. Snow is free through January 7, 2027. After that, all twelve decorations are part of Arras Pro, which is one payment and not a subscription."],
        links: [{ href: "/pro", label: "See all the decorations" }]
      }
    ]
  },
  "widget-apps-for-mac": {
    title: "Best Widgets for MacBook and Mac: 7 Apps (2027)",
    description: "Seven widget apps worth a place on your MacBook desktop, one for each job: photos, calendar, weather, to-dos, batteries, habits and deliveries.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("macbook-neo-one-column", "A calendar widget, a weather widget and a framed photo in one column on a pink MacBook", "A calendar, the weather and one good photo cover most desktops."),
    quickAnswer: "Start with Arras for photos, Fantastical for your calendar, Mercury Weather for the forecast and Things for to-dos. Arras is free. Add AllMyBatteries, Streaks or Parcel if you need them, and stop at four or five widgets.",
    sections: [
      {
        id: "list",
        title: "The best Mac widget app for each job",
        paragraphs: [
          "Pick one good app per job. I make Arras and have no connection to the others. Prices are from the US App Store on January 1, 2027."
        ],
        table: {
          head: ["App", "Use it for", "Price"],
          rows: [
            [{ href: "/photo-widget-mac", label: "Arras" }, "Photos, collages, slideshows and stickers", "Free. Optional one-time Pro"],
            [{ href: "https://apps.apple.com/app/id975937182", label: "Fantastical" }, "Your calendar", "Free to download. More with a subscription"],
            [{ href: "https://apps.apple.com/app/id1621800675", label: "Mercury Weather" }, "The forecast", "Free to download"],
            [{ href: "https://apps.apple.com/app/id904280696", label: "Things 3" }, "To-dos", "US$49.99 once"],
            [{ href: "https://apps.apple.com/app/id1621263412", label: "AllMyBatteries" }, "Battery levels for your Mac, iPhone and AirPods", "Free to download"],
            [{ href: "https://apps.apple.com/app/id963034692", label: "Streaks" }, "Habits", "US$5.99 once"],
            [{ href: "https://apps.apple.com/app/id375589283", label: "Parcel" }, "Deliveries", "Free for three at a time. US$6.99 a year for more"]
          ]
        }
      },
      {
        id: "photos",
        title: "Photos: Arras",
        paragraphs: [
          "A desktop full of numbers gets dull quickly. Arras puts your own pictures on it, in their own shape, with a frame if you like one. Portraits stay tall, panoramas stay wide and nothing is trimmed to fit a box.",
          "Group photos into a collage, play a folder as a slideshow, drop in a GIF or cut your dog out as a sticker. Photos stay on your Mac, and you don’t need an account. It’s free, and works on macOS 14 and later."
        ],
        figure: scene("macbook-photo-wall", "Framed photos and instant prints arranged on a MacBook desktop", "A photo wall made with Arras."),
        links: [
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add a photo widget" },
          { href: "/guides/best-mac-desktop-photo-widget-apps", label: "The best photo widgets for Mac" }
        ]
      },
      {
        id: "calendar",
        title: "Calendar and weather",
        paragraphs: [
          "Apple’s Calendar and Weather widgets are already on your Mac, so try those first. Fantastical has a long list of widgets and takes plain sentences like “Lunch with Sam on Friday at 1”. Mercury Weather draws the forecast as a colored chart, which is easier to read at a glance than a row of icons."
        ]
      },
      {
        id: "todo",
        title: "To-dos and habits",
        paragraphs: [
          "Things shows your lists on the desktop or in Notification Center. It’s a paid app, with a 15-day trial on its maker’s website. If you only need a shopping list, Apple’s Reminders widget is enough. Streaks is for the things you want to do every day, like reading or stretching."
        ]
      },
      {
        id: "small-jobs",
        title: "Batteries and deliveries",
        paragraphs: [
          "AllMyBatteries keeps track of your Mac, iPhone, Watch and AirPods in one place. Parcel shows what’s arriving and when. The free version follows up to three deliveries."
        ]
      },
      {
        id: "add",
        title: "How to add widgets to a Mac desktop",
        paragraphs: ["Most of these apps add their widgets to the macOS gallery. Arras has its own menu bar icon, so you can add a photo without opening the gallery."],
        steps: [
          { name: "Install the app and open it once", text: "macOS lists its widgets after the first launch." },
          { name: "Open the gallery", text: "Control-click the wallpaper and choose Edit Widgets." },
          { name: "Drag one out", text: "Search for the app and drag a widget onto the desktop." },
          { name: "Add a photo", text: "Drag any picture from Finder onto the Arras menu bar icon." }
        ]
      },
      {
        id: "tidy",
        title: "How many is too many?",
        paragraphs: [
          "On a laptop, one column of three or four looks good and leaves room to work. If the widgets fade to gray when you open an app, open System Settings → Desktop & Dock and set Dim widgets on desktop to Never."
        ],
        links: [
          { href: "/guides/aesthetic-macbook-widgets", label: "Six desktop layouts to copy" },
          { href: "/guides/make-mac-widgets-transparent", label: "Make widgets clear or tinted" }
        ]
      }
    ]
  },
  "aesthetic-macbook-widgets": {
    title: "Aesthetic MacBook Widgets: 6 Layouts to Copy",
    description: "Six MacBook desktop layouts, from one quiet photo to a wall of instant prints. Each one lists the widgets and settings to use on your own Mac.",
    published: "2026-12-31",
    updated: "2027-01-01",
    ...scene("evening-macbook-desktop", "Six framed photos arranged as a gallery wall on a MacBook with a dusk wallpaper", "Different shapes sit together when the frames and colors repeat."),
    quickAnswer: "Start with a plain wallpaper, pick two or three photos that share a color, and give them the same frame. macOS has the calendar and weather widgets. Arras, free on the Mac App Store, adds photos in their own shape, collages and slideshows.",
    sections: [
      {
        id: "one-photo",
        title: "1. One quiet photo",
        figure: scene("single-photo-mac-desktop", "One mountain photo in a walnut frame on a MacBook desktop", "One photo and a lot of space."),
        paragraphs: [
          "Put a single picture in a corner and leave the rest of the desktop empty. In Arras, choose Thin Frame or Soft Shadow and resize the photo until it’s about a quarter of the screen height. This one suits a small MacBook display best."
        ]
      },
      {
        id: "instant-prints",
        title: "2. A wall of instant prints",
        figure: scene("macbook-neo-prints", "Three instant prints overlapping in the corner of a MacBook", "Tilt them a few degrees and let the edges touch."),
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
        figure: scene("spring-petals-mac-desktop", "Pink petals drifting across framed photos on a MacBook", "Petals for spring."),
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
  "desktop-pets-for-mac": {
    title: "Desktop Pet for Mac: Use Your Own Dog or Cat",
    description: "Put your own pet on your MacBook screen, with googly eyes that follow your pointer, free. Plus seven animated desktop pets and what each one needs.",
    published: "2026-12-31",
    updated: "2027-01-01",
    ...scene("dog-sticker-above-windows", "A golden retriever sticker sitting on top of an open window on a Mac", "Your own dog as a desktop pet, made with Arras."),
    quickAnswer: "The best desktop pet is the one you already have. Cut your dog or cat out of a photo with Finder’s Remove Background, then drag the picture onto Arras, which is free. Your pet sits on the desktop or on top of your windows. For an animated character, Dockitty, Macopet and Pets Therapy are free to download.",
    howToName: "How to put your own pet on a Mac desktop",
    sections: [
      {
        id: "your-own",
        title: "Put your own pet on the desktop",
        paragraphs: ["Any clear photo works. One where your pet is sitting, with the whole body in view, looks best on a window. Arras is a free photo widget app for Mac, and we make it."],
        steps: [
          { name: "Cut out your pet", text: "In Finder, Control-click the photo and choose Quick Actions → Remove Background. Finder saves a PNG next to the original." },
          { name: "Add it to the desktop", text: "Drag the PNG onto the Arras menu bar icon." },
          { name: "Place it", text: "Drag your pet to a corner and resize it. Set Depth to Floating to sit it on top of your windows." }
        ],
        links: [{ href: "/guides/stickers-on-mac-desktop", label: "More ways to make stickers" }]
      },
      {
        id: "eyes",
        title: "Give it googly eyes",
        paragraphs: ["Turn on Googly Eyes for the photo and your pet watches your pointer. The eyes wobble when you pick the picture up. The Classic pair is free."],
        figure: scene("pets-googly-eyes-mac", "Pet photos wearing googly eyes on a Mac desktop", "Every pet looks at your pointer."),
        links: [{ href: "/guides/googly-eyes-on-mac", label: "Try the eyes on a sample photo" }]
      },
      {
        id: "gif",
        title: "Use an animated GIF",
        paragraphs: ["If you have a GIF of a walking cat or a bouncing slime, drop it on the Arras menu bar icon. It plays on the desktop with a transparent background if the file has one."],
        links: [{ href: "/guides/animated-gif-and-video-on-mac-desktop", label: "Put a GIF on your Mac desktop" }]
      },
      {
        id: "list",
        title: "Seven animated pet apps",
        paragraphs: ["These apps bring a pet of their own. The details come from each app’s Mac App Store page on December 31, 2026. All seven are free to download."],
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
          "A sticker of your own pet stays where you put it, so it works on a small screen and during a meeting. A pet that walks over your windows is fun for an afternoon and harder to work beside.",
          "Anything that moves all day uses some battery. If your MacBook runs down faster than usual, quit the animated pet when you’re unplugged."
        ]
      }
    ]
  },
  "macbook-neo-widget-ideas": {
    title: "MacBook Neo Widget Ideas: 5 Layouts That Fit",
    description: "Five widget layouts for the 13-inch MacBook Neo, with colors to match silver, blush, citrus and indigo, and the wallpaper size that fits exactly.",
    published: "2026-12-31",
    updated: "2027-01-01",
    ...scene("macbook-neo-colors", "Four MacBooks in silver, blush, citrus and indigo, each with photos that match its color", "Photos matched to the four MacBook Neo colors."),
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
        figure: scene("macbook-neo-one-column", "A calendar, the weather and one framed photo in a single column", "Everything on the left, the rest of the screen free."),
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
        figure: scene("macbook-neo-prints", "Three instant prints overlapping in the corner of a MacBook with a dusk wallpaper", "Three prints, each tilted a little."),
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
  "mac-desktop-slideshow-from-finder-folder": {
    title: "How to Play a Slideshow from a Folder on Mac",
    description: "Start a slideshow from any Finder folder with one shortcut, without importing into Photos. Or keep the folder playing on your desktop while you work.",
    updated: "2027-01-01",
    ...scene("folder-slideshow-mac", "A framed mountain photo with four more photos waiting behind it", "One frame on your desktop plays through the whole folder."),
    quickAnswer: "Select the photos in Finder and press Option-Command-Y to play them as a Quick Look slideshow. It closes when you’re done looking. To keep a folder playing on your desktop while you work, link it to a slideshow in Arras.",
    howToName: "How to make a Mac desktop slideshow from a Finder folder",
    sections: [
      {
        id: "finder-quick-look-vs-desktop",
        title: "View photos in Finder as a slideshow",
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
  "polaroid-photo-widget-mac-desktop": {
    title: "Polaroid-Style Photo Widget for MacBook and Mac",
    description: "Turn your photos into instant prints on your MacBook desktop, with white borders, handwritten captions and a little tilt. Free, and easy to rearrange.",
    updated: "2027-01-01",
    ...scene("instant-prints-mac", "A cat photo as a classic, square and wide instant print, expired film, a half-frame pair and a photo-booth strip", "Film stocks in Film Lab. The Print look is always free."),
    quickAnswer: "Add your photos in Arras and choose the Print look for a white border like an instant photo. Tilt each one a few degrees and let the edges overlap. Print is free. Film Lab adds film colors, slow developing and handwritten captions.",
    howToName: "How to make Polaroid-style photos on a Mac desktop",
    sections: [
      {
        id: "polaroid-look",
        title: "Make a print",
        paragraphs: ["You can do this with any photo, tall, square or wide."],
        steps: [
          { name: "Add your photos", text: "Drag one or more from Finder onto the Arras menu bar icon." },
          { name: "Choose Print", text: "Open the photo’s Style tab and choose Print. Warm Paper gives a softer, cream-colored edge." },
          { name: "Tilt it", text: "Three or four degrees is enough. Lean some left and some right." },
          { name: "Match the rest", text: "Use Copy Appearance on the first print, then paste it onto the others." }
        ]
      },
      {
        id: "film",
        title: "Use real film colors",
        paragraphs: [
          "Film Lab has six stocks, from a clean classic print to expired film with a warm leak of light. Set a photo to develop over a minute, or leave it overnight and see it in the morning. Shake the print by dragging it and it develops faster.",
          "Classic Instant is free right now. The other five are part of Arras Pro."
        ]
      },
      {
        id: "captions-and-wall",
        title: "Build a wall of prints",
        figure: scene("macbook-neo-prints", "Three captioned instant prints on a MacBook with a dusk wallpaper", "Short captions, small tilts."),
        paragraphs: [
          "Five or six prints make a wall. Overlap the corners, leave one straight and keep captions short: a place, a date, a name.",
          "Drag one print onto another to group them so they move together. Save the wall under Setups, and you can clear the desktop for a call and bring it back afterwards."
        ],
        links: [
          { href: "/guides/photo-frames-for-mac-desktop", label: "Wood, brass and white frames" },
          { href: "/guides/mac-desktop-collage", label: "Make a desktop collage" }
        ]
      }
    ]
  },
  "googly-eyes-on-mac": {
    title: "Googly Eyes for Mac: Free, on Your Own Photos",
    description: "Stick googly eyes on a photo of your dog, cat or friend and watch them follow your pointer around the MacBook screen. Free, and silly on purpose.",
    published: "2026-12-31",
    updated: "2027-01-01",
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
          "On a MacBook, Arras 2.6.0 also rested them in Low Power Mode and on a low battery. Version 2.6.1 keeps them moving, so update Arras in the App Store if yours go still."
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
  "stickers-on-mac-desktop": {
    title: "How to Add Stickers to Your MacBook Desktop",
    description: "Put transparent PNG stickers on your MacBook desktop, or lift your dog out of a photo and make your own. Move, resize and tilt them anywhere.",
    published: "2026-12-31",
    updated: "2027-01-01",
    ...scene("dog-sticker-above-windows", "A golden retriever sticker with a white edge sitting on top of an open window", "A sticker cut out of an ordinary photo."),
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
  "snow-on-mac-desktop": {
    title: "How to Make It Snow on Your Mac or MacBook Screen",
    description: "Watch snow fall on your Mac desktop and pile up on your photo frames, then shake it off. Free for everyone in Arras through January 7, 2027.",
    published: "2026-12-31",
    updated: "2027-01-01",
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
        figure: scene("string-lights-mac-desktop", "String lights glowing along the tops of framed photos on a Mac desktop", "String lights in warm white."),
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
  "photo-on-mac-desktop-without-cropping": {
    title: "How to Put a Picture on Your Mac Desktop, Uncropped",
    description: "Put a whole picture on your Mac desktop, small or large, with nothing cut off. Tall portraits stay tall and panoramas stay wide. Free, in about a minute.",
    updated: "2027-01-01",
    ...scene("photo-widget-sizes", "A lighthouse photo trimmed to small, medium and large widget sizes, beside the whole photo in a white frame", "One photo in three fixed widget sizes, and the same photo in Arras."),
    quickAnswer: "Install Arras free from the Mac App Store and drag a photo onto its menu bar icon. The photo sits on your desktop in its own shape, with nothing cut off, and you can resize it from any corner.",
    howToName: "How to put a photo on a Mac desktop without cropping it",
    sections: [
      {
        id: "wallpaper-vs-widget",
        title: "Why photos get cropped",
        paragraphs: [
          "The photo widgets in macOS come in fixed sizes, close to square or twice as wide. Your photo is trimmed to fill the box. A tall portrait loses the most.",
          "If you want the photo as your wallpaper, open System Settings → Wallpaper and change Fill Screen to Fit to Screen. The whole picture shows, with a plain color on either side."
        ]
      },
      {
        id: "add",
        title: "Add the whole photo with Arras",
        paragraphs: ["In Arras the frame takes the photo’s shape."],
        steps: [
          { name: "Add the photo", text: "Drag it from Finder onto the Arras icon in the menu bar, or choose Add → Add Photos or Videos." },
          { name: "Move it", text: "Drag it anywhere. Hold Shift to move in a straight line, or Command to stop it snapping to other photos." },
          { name: "Resize it", text: "Point at a corner and drag. The proportions never change." }
        ]
      },
      {
        id: "fit",
        title: "Slideshows and shapes",
        paragraphs: [
          "For a slideshow, choose Dynamic sizing and each picture keeps its own shape as it comes up. Fixed sizing fills one frame every time and trims to do it.",
          "If you’d like a circle or an arch, those are there too. They’re a choice, and you can undo them."
        ]
      },
      {
        id: "place",
        title: "Keep it where you put it",
        paragraphs: [
          "Lock the photo’s position so a stray click can’t move it. Set Depth to On Desktop to keep it with your files, or Floating to keep it above your windows. Arras keeps its own copy, so you can tidy up the original file without losing the photo on your desktop."
        ],
        links: [
          { href: "/guides/photo-frames-for-mac-desktop", label: "Choose a frame for it" },
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "More about photo widgets on a MacBook" }
        ]
      }
    ]
  },
  "reference-images-on-mac-desktop": {
    title: "How to Keep an Image Always on Top on Mac",
    description: "Float a photo, screenshot or PDF page above every window on your Mac, free. Keep it beside your drawing, design, recipe or notes while you work.",
    updated: "2027-01-01",
    ...scene("floating-photo-above-window-mac", "A framed parrot photo floating above an open document on a Mac", "A photo set to Floating stays above the window you’re working in."),
    quickAnswer: "Add the picture in Arras, right-click the Arras menu bar icon, open the photo’s submenu under Widgets and choose Float Above Windows. The picture stays on top of your other apps, and typing or drawing underneath carries on as normal.",
    howToName: "How to keep an image on top of other windows on a Mac",
    sections: [
      {
        id: "float",
        title: "Float a photo above your windows",
        paragraphs: ["This is free, and works with as many pictures as you need."],
        steps: [
          { name: "Add the picture", text: "Drag it onto the Arras menu bar icon." },
          { name: "Float it", text: "Right-click the icon, open Widgets, choose your photo and select Float Above Windows. You can also set Depth to Floating in the Arras window." },
          { name: "Place it", text: "Drag it beside your canvas, resize it from a corner and lock its position." }
        ]
      },
      {
        id: "context",
        title: "Screenshots, PDF pages and drawing tools",
        paragraphs: [
          "Open Settings → General → Menu bar and turn on Paste as Widget, Capture Screen Region and Add PDF Page. Then a copied image, part of your screen or one page of a PDF can go straight onto the desktop. macOS asks for permission the first time you capture the screen.",
          "Tools → Reference Tools can crop, turn, flip or gray a picture without changing the original. The regular grid, notan, squint, mirror, palette, measuring and timed drawing are free as well.",
          "Arras Pro with Reference adds the Study Window, boards of up to 200 pictures, three to five values, a color picker, unit measuring, more grids and drawing classes."
        ],
        links: [
          { href: "/guides/keep-references-on-top-of-figma", label: "Keep references on top of Figma" },
          { href: "/guides/grid-over-photo-for-drawing-mac", label: "Put a grid over a photo" },
          { href: "/reference", label: "See the drawing tools" }
        ]
      },
      {
        id: "reuse",
        title: "Keep each project’s pictures together",
        paragraphs: [
          "Group a palette, a sketch and a photo into one collage and float the whole thing. Save it as a Setup, and next week you can bring that project back in one click. To keep a picture on a single desktop Space, choose Pin to this Space.",
          "Before you share your screen, hide anything private with your shortcut. Recent screen recorders can still pick up a window that’s visible."
        ]
      }
    ]
  },
  "keep-references-on-top-of-figma": {
    title: "Figma Reference Images: Keep Them on Top on a Mac",
    description: "Keep reference images above Figma while you zoom and pan, and out of the design file. Copy colors straight from them and give each project its own board.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("design-references-beside-work-mac", "A café identity open in a design window on a Mac, with three reference photos floating beside it", "Three photos set to Floating stay above the design while you work on it."),
    quickAnswer: "Drag a picture onto the Arras menu bar icon. Right-click the icon, open Widgets, choose the picture and select Float Above Windows. It now stays above Figma, Illustrator, your browser and every other window. Floating is free, for as many pictures as you like.",
    howToName: "How to keep reference images on top of Figma on a Mac",
    sections: [
      {
        id: "float",
        title: "Float a picture above your file",
        paragraphs: [
          "Paste references into the design file and you end up zooming out to see them, zooming in to work, and deleting them before handover. A floating picture keeps its size while you zoom around the canvas, and never ends up in the file."
        ],
        steps: [
          { name: "Add the picture", text: "Get Arras free from the Mac App Store, open it, then drag an image onto its menu bar icon." },
          { name: "Float it", text: "Right-click the icon, open Widgets, choose the picture and select Float Above Windows." },
          { name: "Park it", text: "Drag it over a quiet corner of the canvas and pull a corner to resize it. Lock its position so you can’t nudge it by accident." }
        ]
      },
      {
        id: "collect",
        title: "Collect from the web as you go",
        paragraphs: [
          "Copy an image in your browser, then choose Add → More Sources → Paste as Widget. Found a layout you like? Choose Capture Region from the same menu and drag around it. macOS asks for permission the first time you capture the screen.",
          "Working from a brand PDF? Add PDF Page puts a single page on your desktop, so the logo rules stay in view while you lay things out."
        ]
      },
      {
        id: "projects",
        title: "Give each project its own board",
        paragraphs: [
          "Group a project’s pictures into a collage, float the collage and save everything as a Setup. On Monday you can bring back the café, and after lunch switch to the bank. This part is free.",
          "For a bigger collection, Pro with Reference has boards of up to 200 pictures. Make one from a folder, press Float Board to bring out the whole set, and put it away when you’re done."
        ],
        figure: scene("design-reference-board-mac", "A reference board named Café rebrand with five pictures in the Arras window on a Mac", "A Reference board for one project. Its palette sits below the picture."),
        links: [
          { href: "/guides/mood-board-on-mac", label: "Make a mood board on your desktop" },
          { href: "/reference", label: "See Reference boards" }
        ]
      },
      {
        id: "colors",
        title: "Take the colors with you",
        paragraphs: [
          "Open a photo under Reference in the Arras window and you’ll see six colors from it. Click one to copy its hex code, then paste that into Figma’s fill field. With Pro with Reference you can also point at an exact spot and read its color."
        ],
        links: [{ href: "/guides/hex-color-from-image-on-mac", label: "Get a hex color from an image" }]
      },
      {
        id: "full-screen",
        title: "If you work in full screen",
        paragraphs: [
          "Use the Study Window in Pro with Reference. It follows you to every Space and sits beside full-screen apps. ⌘← and ⌘→ move through the board, and the slider takes the picture down to 35% opacity, so you can lay a screenshot over your own version and compare the spacing."
        ]
      },
      {
        id: "calls",
        title: "Before you share your screen",
        paragraphs: [
          "Client work has a habit of turning up in the wrong meeting. Set a shortcut in Arras that hides everything, or let it hide your pictures during calls. Share only the Figma window and the floating pictures are usually left out, but do a quick test first."
        ]
      }
    ]
  },
  "reference-image-apps-for-mac": {
    title: "5 Best Reference Image Apps for Mac, Compared (2027)",
    description: "Five ways to keep reference photos beside your canvas on a Mac, for drawing, painting or design. What each does best, and what it costs in 2027.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("reference-beside-canvas-mac", "A half-painted macaw on a MacBook with the reference photo open in a floating Study Window beside it", "The Arras Study Window beside a painting in progress."),
    quickAnswer: "Choose Arras to float references above your drawing or design app, with a grid, value studies and color tools beside the picture. Floating images and the basic study tools are free. PureRef gives you one large canvas to arrange by hand, and Eagle is built for sorting thousands of saved files.",
    sections: [
      {
        id: "shortlist",
        title: "Five apps compared",
        paragraphs: [
          "I make Arras, so I know it far better than the others. Their prices and features come from each maker’s own site."
        ],
        table: {
          head: ["App", "Good for", "Works on", "Price"],
          rows: [
            [{ label: "Arras", href: "/reference" }, "Floating pictures above your work and studying them as you draw", "macOS 14 or later", "Free. Pro with Reference is US$19.99 once, or US$14.99 through January 4, 2027"],
            [{ label: "PureRef", href: "https://www.pureref.com" }, "Arranging a pile of images on one canvas", "Mac, Windows, Linux", "Pay what you want for personal use, paid license for commercial work"],
            [{ label: "Eagle", href: "https://eagle.cool" }, "Tagging and searching a large image library", "Mac, Windows", "US$34.95 once, for two devices"],
            [{ label: "Milanote", href: "https://milanote.com" }, "Boards you build with a team online", "Web, Mac, Windows, phones", "Free up to 100 items, then from US$9.99 a month billed yearly"],
            [{ label: "Freeform", href: "/vs/apple-freeform" }, "Loose notes and sketches with a few pictures", "Built into the Mac", "Free"]
          ]
        }
      },
      {
        id: "draw",
        title: "If you draw or paint",
        paragraphs: [
          "You’ll look at the reference every few seconds, so it should sit right beside the canvas. In Arras, any photo on your desktop can float above Photoshop, Krita or Clip Studio Paint. Open it under Reference and you get a grid, grayscale, two-value notan, a mirror, a palette, a measuring tool and timed drawing. All of that is free.",
          "Pro with Reference adds a resizable Study Window with an opacity slider, studies in three to five values, a color picker and drawing classes. It’s a one-time purchase."
        ],
        links: [
          { href: "/guides/grid-over-photo-for-drawing-mac", label: "Put a grid over a photo" },
          { href: "/guides/value-study-from-photo-mac", label: "Make a value study" }
        ]
      },
      {
        id: "design",
        title: "If you design",
        paragraphs: [
          "Keep one board per client. You can make one from a folder of up to 200 pictures, float the lot over Figma and put it away with one click. Click a color under any picture to copy its hex code."
        ],
        figure: scene("design-reference-board-mac", "A reference board named Café rebrand with five pictures in the Arras window on a Mac", "One board for one project, with the photo’s palette underneath."),
        links: [{ href: "/guides/keep-references-on-top-of-figma", label: "Keep references on top of Figma" }]
      },
      {
        id: "pureref",
        title: "Coming from PureRef",
        paragraphs: [
          "Choose New Board… in Arras and pick your .pur file. Arras copies out the PNG and JPEG pictures and makes a board from them. The arrangement, notes and drawings stay in the original file, which Arras never changes, so you can use both apps.",
          "Boards and .pur import are part of Pro with Reference."
        ],
        links: [
          { href: "/guides/open-pur-file-on-mac", label: "Open a .pur file on Mac" },
          { href: "/vs/pureref", label: "Arras and PureRef compared" }
        ]
      },
      {
        id: "start",
        title: "Start with one picture",
        paragraphs: [
          "Download Arras, drag in the reference you need today and float it. You’ll know within one drawing whether you want it there."
        ],
        links: [{ href: "/guides/reference-images-on-mac-desktop", label: "Keep an image always on top" }]
      }
    ]
  },
  "grid-over-photo-for-drawing-mac": {
    title: "How to Put a Grid on a Photo for Drawing on a Mac",
    description: "Add a drawing grid to any photo on your Mac, free. Match it to your paper, copy the picture one box at a time, and turn it off without touching the photo.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("grid-over-photo-for-drawing-mac", "A macaw photo with a square grid in Arras beside a pencil drawing on paper with the same grid", "The same boxes on the photo and the paper. Copy one at a time."),
    quickAnswer: "Add the photo to Arras, free on the Mac App Store. Open Reference in the Arras window, click Grid and choose 2 × 2, 3 × 3, 4 × 4, 6 × 6 or 8 × 8. Draw the same number of boxes on your paper and copy the picture box by box.",
    howToName: "How to put a drawing grid over a photo on a Mac",
    sections: [
      {
        id: "add",
        title: "Add the grid",
        paragraphs: [
          "The lines are only drawn over the picture while you look at it, so there’s nothing to erase from the photo later."
        ],
        steps: [
          { name: "Add the photo", text: "Install Arras and drag the photo onto its menu bar icon." },
          { name: "Open Reference", text: "Click Reference in the sidebar of the Arras window and select the photo." },
          { name: "Choose a grid", text: "Click Grid and pick a size, or press G to step through them." },
          { name: "Zoom in", text: "Press = to go closer and 0 to see the whole picture again. The grid stays fixed to the photo." }
        ]
      },
      {
        id: "paper",
        title: "Match the grid to your paper",
        paragraphs: [
          "The regular grid splits each side of the photo into equal parts, so the photo and the paper need the same shape. Choose Crop & Notes… and trim the photo until it matches. Your original file isn’t changed.",
          "Then divide the paper the same way. On an 8 × 10 inch sheet, a 4 × 4 grid means a line every 2 inches across and every 2½ inches down.",
          "Prefer true squares? Square Cells, in Pro with Reference, makes every box a square whatever shape the photo is. Choose 4 and you get four squares along the short side. On a sheet 8 inches wide, rule 2-inch squares and stop where the photo stops."
        ]
      },
      {
        id: "size",
        title: "Which grid size to use",
        paragraphs: [
          "Start with the largest boxes you can copy from. With too many, it’s easy to get every line right and still miss the pose."
        ],
        table: {
          head: ["Grid", "Use it for"],
          rows: [
            ["3 × 3", "Placing the subject and the horizon"],
            ["4 × 4", "Most drawings, including animals and buildings"],
            ["6 × 6", "Portraits, where a small slip in the eyes shows"],
            ["8 × 8", "Large paper and busy scenes"]
          ]
        }
      },
      {
        id: "copy",
        title: "Copy one box at a time",
        paragraphs: [
          "Look for the places where an outline crosses a grid line. Mark those points on the same lines on your paper, then join them. Do the big outline first, across every box, before you draw any detail.",
          "Halfway through, press M to mirror the photo and hold your drawing up to a mirror. Mistakes you’ve stopped noticing become easy to see."
        ]
      },
      {
        id: "measure",
        title: "Check proportions without a grid",
        paragraphs: [
          "Press R and drag a line across the picture to read its length and angle. That’s free. In Pro with Reference you can measure a head, choose Set as Unit, and read every other length in heads."
        ],
        figure: scene("measure-proportions-photo-mac", "An arctic fox in Arras with a measuring line that reads 2.54 times the unit", "The head is the unit here. From ears to paws, this fox is 2.54 heads tall."),
        links: [{ href: "/reference", label: "See all the drawing tools" }]
      }
    ]
  },
  "value-study-from-photo-mac": {
    title: "Turn a Photo into a Value Study or Notan on a Mac",
    description: "See a photo in two, three, four or five flat values before you paint it. Two-value notan is free on your Mac, with a slider to find the best shapes.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("value-study-from-photo-mac", "A macaw photo beside the same photo reduced to five, four, three and two values", "One photo in five, four, three and two values, all from Arras."),
    quickAnswer: "Add the photo to Arras and open Reference. Press V to step from the original to grayscale, values and squint. Two values, also called notan, is free and has a threshold slider. Three, four and five values come with Pro with Reference.",
    howToName: "How to make a value study from a photo on a Mac",
    sections: [
      {
        id: "make",
        title: "Make the study",
        paragraphs: [
          "Value means how light or dark a color is. A yellow feather and a pale blue sky can share the same value, which is hard to believe until the color is gone."
        ],
        steps: [
          { name: "Add the photo", text: "Install Arras free from the Mac App Store and drag your photo onto its menu bar icon." },
          { name: "Open Reference", text: "Click Reference in the sidebar of the Arras window and select the photo." },
          { name: "Choose Values", text: "Start with 2. Everything turns black or white." },
          { name: "Move the slider", text: "Drag Threshold until the subject still reads as one clear shape. With three or more values, the slider is called Balance and moves every boundary together." }
        ]
      },
      {
        id: "read",
        title: "What to look for",
        paragraphs: [
          "Look at the macaw above. In two values, its beak, wing and crown join into one dark shape, and the yellow chest disappears into the light. You could recognize the bird from that alone, so the composition works.",
          "With three values, the background gets a middle tone. With four, the chest turns gray and separates from the white cheek. If a photo is a muddle in two values, try another crop before you paint it."
        ]
      },
      {
        id: "how-many",
        title: "How many values to use",
        paragraphs: [
          "Arras splits the photo by perceived lightness, so the steps follow how light each color looks to you."
        ],
        table: {
          head: ["Values", "Use it for"],
          rows: [
            ["Two", "Thumbnails, and choosing between photos"],
            ["Three", "Blocking in light, middle and dark"],
            ["Four or five", "A plan to keep beside you as you paint"]
          ]
        }
      },
      {
        id: "squint",
        title: "Squint without squinting",
        paragraphs: [
          "Squint blurs the detail away and keeps the color, much like half-closing your eyes. Use it near the end, when you’re tempted to paint every feather. Grayscale keeps the detail and drops the color. Both are free."
        ],
        figure: scene("study-views-mac", "The same photo in three Arras windows set to grayscale, squint and four values", "Grayscale, Squint and four Values, side by side.")
      },
      {
        id: "paint",
        title: "Keep it beside your painting",
        paragraphs: [
          "The Study Window in Pro with Reference floats above your painting app with every view one key away. Point the color picker at any part of the photo to read its value from 0 for black to 100 for white, even while you’re looking at it in gray.",
          "Only need a gray copy of the picture? Preview can do that. Choose Tools → Adjust Color and drag Saturation to the left."
        ],
        links: [
          { href: "/reference", label: "See Reference for artists and designers" },
          { href: "/guides/grid-over-photo-for-drawing-mac", label: "Put a grid over the same photo" }
        ]
      }
    ]
  },
  "gesture-drawing-with-your-own-photos": {
    title: "Gesture Drawing Timer for Your Own Photos on Mac",
    description: "Practice gesture and figure drawing from photos you choose, 30 seconds to 10 minutes each. Free, works offline, with a 15-minute session to try first.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("gesture-drawing-your-own-photos-mac", "Timed drawing in Arras, with the session settings beside a running pose", "Choose a session, press Start, and the next photo appears when the time is up."),
    quickAnswer: "Add your photos to Arras, open Reference and click Timed Drawing. Choose 30 seconds, 1, 2, 5 or 10 minutes, pick how many photos to draw and press Start. It’s free, it works offline and your photos stay on your Mac.",
    howToName: "How to run a timed gesture drawing session with your own photos",
    sections: [
      {
        id: "start",
        title: "Set up a session",
        paragraphs: [
          "Every photo you’ve added to Arras on its own can be in the session. Pictures inside a collage are left out."
        ],
        steps: [
          { name: "Add your photos", text: "Get Arras free from the Mac App Store, choose Add → Add Photos or Videos and select ten or more pictures." },
          { name: "Open the timer", text: "Click Reference in the sidebar, then Timed Drawing." },
          { name: "Choose the time", text: "Pick a time per photo, then 5, 10, 20 or all of them." },
          { name: "Press Start", text: "Space pauses. ← and → move between photos. The clock turns orange for the last five seconds." }
        ]
      },
      {
        id: "fifteen",
        title: "A 15-minute session to try",
        paragraphs: [
          "Draw ten photos at 30 seconds each. Don’t rub anything out. You only have time for the tilt of the shoulders and where the weight sits, and that’s the exercise.",
          "Then draw five photos at two minutes each. Start with the same quick lines and use the extra time for the big shapes of the head, ribs and hips. Turn on Chime between photos so you can keep your eyes on the paper."
        ]
      },
      {
        id: "photos",
        title: "Which photos to use",
        paragraphs: [
          "Pick pictures where you can see the whole body and something is happening: a friend mid-throw, a dog shaking off water, a dancer, a market stall. Hands and faces can have a session of their own.",
          "Use photos you took, or ones you’re allowed to use. To keep your desktop clear, hide the widgets once they’re added. They’ll still be there under Reference."
        ]
      },
      {
        id: "classes",
        title: "Sessions that get longer as you go",
        paragraphs: [
          "Pro with Reference has three ready-made classes. Each one starts quickly and slows down."
        ],
        table: {
          head: ["Class", "Poses", "Time"],
          rows: [
            ["Warm-up", "10 × 30 sec, 5 × 1 min", "10 minutes"],
            ["Class", "8 × 30 sec, 4 × 1 min, 2 × 5 min, 1 × 10 min", "28 minutes"],
            ["Long study", "4 × 1 min, 2 × 5 min, 1 × 15 min, 1 × 30 min", "59 minutes"]
          ]
        },
        links: [{ href: "/reference", label: "See the drawing classes" }]
      },
      {
        id: "harder",
        title: "Make the same photos harder",
        paragraphs: [
          "Run the set again with Mirror turned on and the poses feel new. Turn on Grayscale to draw light and dark without the color pulling at you. With Pro with Reference, keep a board for hands, one for animals and one for people, then run a session from whichever you need."
        ],
        links: [{ href: "/guides/value-study-from-photo-mac", label: "Study light and dark in a photo" }]
      }
    ]
  },
  "hex-color-from-image-on-mac": {
    title: "How to Get a Hex Code from an Image on Mac",
    description: "Find the hex code of any color on your Mac screen with an app you already have, or copy a whole palette from a photo. Free, with the sRGB setting to check.",
    published: "2027-01-01",
    updated: "2027-01-01",
    ...scene("hex-color-from-photo-mac", "The Arras color picker reading #D3554E from a tulip photo beside a poster that uses the same red", "The red in the poster came from the tulip."),
    quickAnswer: "Open Digital Color Meter, which is already on your Mac. Choose View → Display Values → as Hexadecimal, point at the color and press Shift-Command-C to copy it. To get several colors from a photo, open it in Arras under Reference and click a color in the palette to copy its hex code.",
    howToName: "How to get a hex color from an image on a Mac",
    sections: [
      {
        id: "digital-color-meter",
        title: "Find a hex code with Digital Color Meter",
        paragraphs: [
          "This works on anything you can see, including websites and video."
        ],
        steps: [
          { name: "Open it", text: "Press Command-Space, type Digital Color Meter and press Return." },
          { name: "Show hex codes", text: "Choose View → Display Values → as Hexadecimal." },
          { name: "Choose sRGB", text: "Set the pop-up menu in the window to Display in sRGB. Web and most design tools use it." },
          { name: "Copy the color", text: "Point at the color and press Shift-Command-C. Press Command-L first if you want to hold the position." }
        ],
        links: [{ href: "https://support.apple.com/guide/digital-color-meter/welcome/mac", label: "Apple’s Digital Color Meter guide" }]
      },
      {
        id: "palette",
        title: "A whole palette: Arras",
        paragraphs: [
          "Picking colors from a photo one pixel at a time usually gives you near misses. Arras looks at the whole picture and shows six colors from it."
        ],
        steps: [
          { name: "Add the photo", text: "Get Arras free from the Mac App Store and drag your photo onto its menu bar icon." },
          { name: "Open Reference", text: "Click Reference in the sidebar of the Arras window and select the photo." },
          { name: "Click a color", text: "Its hex code is copied. Paste it into Figma, Canva or your CSS." }
        ]
      },
      {
        id: "exact",
        title: "An exact spot in the photo",
        paragraphs: [
          "The color picker in Pro with Reference always reads the photo’s original colors, even while you’re viewing it in gray. It averages a small square of pixels, so a speck of noise doesn’t end up as your brand color. Click the code to copy it.",
          "Beside each code is its value, from 0 for black to 100 for white. Two colors with close values will be hard to read on top of each other, so look for a wide gap between your text and its background."
        ],
        links: [{ href: "/reference", label: "See the color picker" }]
      },
      {
        id: "different",
        title: "Why the same color gives two codes",
        paragraphs: [
          "Mac screens can show more colors than a typical web image uses, so macOS converts each one for your display. Digital Color Meter starts out showing the display’s own numbers. Choose Display in sRGB and they should land much closer to the code in the file.",
          "Night Shift and True Tone change how a color looks to you. Turn them off before you choose colors by eye."
        ]
      },
      {
        id: "use",
        title: "Use the color in Pages or Keynote",
        paragraphs: [
          "Open the Colors window, click the sliders at the top and choose RGB Sliders. Paste the code into Hex Color # and press Return. Drag the color into the swatches at the bottom to keep it for next time."
        ],
        links: [{ href: "/guides/keep-references-on-top-of-figma", label: "Keep the photo beside your design" }]
      }
    ]
  },
  "fix-mac-desktop-photo-widget-black-and-white": {
    title: "Why Are My Mac Widgets Black and White? How to Fix",
    description: "Your Mac widgets aren’t broken. macOS drains their color when you click into an app, and one setting stops it. Here’s where it is, and what it does.",
    updated: "2027-01-01",
    ...scene("photo-beside-gray-widgets-mac", "Gray calendar and weather widgets beside a photo in full color while a document is open", "The calendar and weather have faded behind an open window. The Arras photo hasn’t."),
    quickAnswer: "macOS dims desktop widgets when you click into an app. Open System Settings → Desktop & Dock → Widgets and set Dim widgets on desktop to Never. On macOS 27 the Photos widget also has its own Always Display In Full Color switch. On older versions the main setting is called Widget style, and the choice is Full-color.",
    howToName: "How to stop Mac widgets turning black and white",
    sections: [
      {
        id: "why-monochrome",
        title: "Why Mac widgets turn gray",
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
    title: "GIF Wallpaper for Mac: Put a GIF or Video on Your Desktop",
    description: "macOS can’t play a GIF as wallpaper. Here’s how to put a moving GIF or silent video on your Mac desktop, behind your icons, at any size. Free.",
    updated: "2027-01-01",
    image: "slideshow-layers",
    alt: "A photo slideshow and a floating picture on a Mac desktop, made with Arras",
    caption: "GIFs and videos sit on the desktop beside your still photos.",
    quickAnswer: "Install Arras free from the Mac App Store and drag the GIF or video onto its menu bar icon. It plays on a loop on your desktop, in its own shape. Videos play without sound.",
    howToName: "How to put a GIF or video on a Mac desktop",
    sections: [
      {
        id: "add-motion",
        title: "Add a GIF or video",
        paragraphs: ["GIF, APNG and ordinary video files all work, and Live Photos do too."],
        steps: [
          { name: "Drop it in", text: "Drag the file onto the Arras menu bar icon, or choose Add → Add Photos or Videos." },
          { name: "Place it", text: "Drag it where you want it and pull a corner to resize it." },
          { name: "Choose a look", text: "Pick Plain for a GIF with a transparent background, or give a video a frame." }
        ]
      },
      {
        id: "gif-wallpaper",
        title: "Use a GIF as your Mac wallpaper",
        paragraphs: [
          "The wallpaper settings in macOS have no option for a moving GIF. You can get very close with Arras. Add the GIF, pull a corner until it’s as large as you want, then set its Depth to Behind Icons. Your files and folders sit on top of it, just as they do on a wallpaper.",
          "A GIF keeps its own shape, so a square one won’t reach every edge of the screen. Choose a plain wallpaper in a matching color and the join is hard to spot. Small GIFs turn soft when you stretch them, so start with the largest version you can find."
        ]
      },
      {
        id: "why-native-fails",
        title: "Why it doesn’t move in Apple’s widget",
        paragraphs: [
          "macOS widgets show a still picture that updates now and then. Put a GIF in the album for Apple’s Photos widget and you’ll see one frame of it. Arras plays the file itself."
        ]
      },
      {
        id: "battery-and-motion",
        title: "Battery and quiet moments",
        paragraphs: [
          "Videos pause when they’re hidden, when a window covers them and in Low Power Mode. One short loop in a corner is easier to live with than several at once.",
          "To hide everything during calls or in full-screen apps, open Settings → Privacy in Arras."
        ],
        links: [
          { href: "/guides/desktop-pets-for-mac", label: "Put a pet on your desktop" },
          { href: "/guides/stickers-on-mac-desktop", label: "Add stickers" },
          { href: "/guides/mac-desktop-collage", label: "Mix GIFs and photos in a collage" }
        ]
      }
    ]
  },
  "single-photo-on-mac-desktop-without-album": {
    title: "How to Pin a Picture to Your Mac Desktop",
    description: "Pin one picture to your Mac desktop straight from Finder or the clipboard, at any size. No need to make a one-photo album in Apple Photos first.",
    updated: "2027-01-01",
    ...scene("single-photo-mac-desktop", "One mountain photo in a walnut frame on a MacBook desktop", "One photo, straight from Finder."),
    quickAnswer: "Drag the picture from Finder onto the Arras menu bar icon. It appears on your desktop, whole, and stays there. Arras is free on the Mac App Store. Apple’s Photos widget can only show one particular picture if you make an album with nothing else in it.",
    howToName: "How to pin a single picture to a Mac desktop",
    sections: [
      {
        id: "no-album-workaround",
        title: "Pin the picture",
        paragraphs: ["JPEG, PNG, HEIC, TIFF, WebP and GIF files all work."],
        steps: [
          { name: "Add it", text: "Drag the file onto the Arras menu bar icon. For something you’ve copied, turn on Paste as Widget in Settings → General → Menu bar and paste it." },
          { name: "Size it", text: "Drag it into place and pull a corner. The picture keeps its shape." },
          { name: "Lock it", text: "Right-click it and lock its position so it can’t be knocked." }
        ]
      },
      {
        id: "style-and-lock",
        title: "Make it look good",
        paragraphs: [
          "Choose Thin Frame, Print, Soft Shadow, Dark Mat or Warm Paper, or leave it plain. You can also round the corners, change the shadow, fade it or tilt it a little.",
          "Set Depth to Behind Icons if the picture sits under your files, or Floating if you want it above every window."
        ],
        links: [{ href: "/guides/photo-frames-for-mac-desktop", label: "See all the frames" }]
      },
      {
        id: "replace-and-backup",
        title: "Change the picture later",
        figure: scene("replace-photo-same-frame", "The same walnut frame before and after its photo is replaced", "Replace Image swaps the photo and keeps the frame."),
        paragraphs: [
          "Open Photo Tools → Replace Image and pick another one. It takes the same place, size and frame. Arras keeps its own copy, so moving or renaming the original file changes nothing on your desktop."
        ],
        links: [
          { href: "/guides/photo-on-mac-desktop-without-cropping", label: "Show a photo without cropping" },
          { href: "/guides/how-to-add-photo-widgets-on-macbook", label: "Add a photo widget on a MacBook" }
        ]
      }
    ]
  },
  "pin-transparent-png-screenshot-or-pdf-on-mac-desktop": {
    title: "How to Pin a Screenshot or PDF to Your Mac Desktop",
    description: "Keep part of your screen, one page of a PDF or a transparent PNG on your Mac desktop, or floating above your apps. Free, with the steps for each.",
    updated: "2027-01-01",
    ...scene("floating-photo-above-window-mac", "A picture floating above an open document on a Mac", "Anything you pin can float above your windows."),
    quickAnswer: "Drag a PNG onto the Arras menu bar icon and choose the Plain look to keep its transparent background. For screenshots and PDF pages, open Settings → General → Menu bar in Arras and turn on Capture Screen Region and Add PDF Page.",
    howToName: "How to pin a PNG, screenshot or PDF page to a Mac desktop",
    sections: [
      {
        id: "transparent-png",
        title: "Pin a transparent PNG",
        paragraphs: [
          "Logos, stickers and cutouts look wrong on a white card. Arras keeps the transparent parts transparent, so only the shape shows on your wallpaper. If you see a border, choose Plain in the picture’s Style tab."
        ],
        links: [{ href: "/guides/stickers-on-mac-desktop", label: "Make a sticker from a photo" }]
      },
      {
        id: "screenshot-and-pdf",
        title: "Pin a screenshot or a PDF page",
        paragraphs: ["Good for a timetable, a color palette, a recipe or a list of shortcuts you keep looking up."],
        steps: [
          { name: "Turn on the commands", text: "Open Settings → General → Menu bar and switch on Capture Screen Region, Add PDF Page and Paste as Widget." },
          { name: "Pick what to keep", text: "Choose Add → Capture Screen Region and drag around it, or Add → Add PDF Page and choose the page." },
          { name: "Keep it in view", text: "Set Depth to Floating. Use Tools → Reference Tools to crop or turn it, or to add a note." }
        ]
      },
      {
        id: "permissions-and-cleanup",
        title: "What Arras asks for",
        paragraphs: [
          "Pictures, pasted images and PDF pages need no special permission. macOS asks about screen recording the first time you capture part of the screen, and Arras only looks when you use that command.",
          "When you’re finished with something, right-click it and choose Remove."
        ],
        links: [
          { href: "/guides/reference-images-on-mac-desktop", label: "Keep an image always on top" },
          { href: "/vs/screenfloat", label: "Arras and ScreenFloat compared" }
        ]
      }
    ]
  },
  "open-pur-file-on-mac": {
    title: "How to Open a .pur File on a Mac (PureRef Boards)",
    description: "Someone sent you a .pur file? Open it with PureRef for Mac, or bring its pictures into an Arras board. What each one keeps, and what gets left out.",
    updated: "2027-01-01",
    ...scene("design-reference-board-mac", "A Reference board with five pictures and a color palette in the Arras window on a Mac", "A Reference board in Arras. Import a .pur file and its pictures arrive on a board like this one."),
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
  "mood-board-on-mac": {
    title: "How to Make a Mood Board on a MacBook (Free)",
    description: "Collect pictures, colors and labels on your MacBook desktop, rearrange them any time, and float the board above your work. Free, with no account.",
    published: "2026-12-31",
    updated: "2027-01-01",
    ...scene("collage-on-macbook", "Four summer photos arranged as a mood board on a MacBook desktop", "A mood board in Arras. Every picture can still be moved or swapped."),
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
        title: "Why not use a whiteboard app?",
        paragraphs: [
          "A board in Freeform or Miro lives inside that app’s window. Close it and the pictures are gone until you go looking for them. A board on your desktop is there every time you glance up, so it keeps doing its job while you work on something else."
        ],
        links: [
          { href: "/vs/apple-freeform", label: "Arras and Freeform compared" }
        ]
      }
    ]
  },
  "how-to-make-a-collage-on-mac": {
    title: "How to Make a Collage on a Mac or MacBook: 6 Free Ways",
    description: "Six free ways to make a photo collage on a MacBook: on the desktop, as a wallpaper in your browser, or with Shortcuts, Freeform, Preview or Photos.",
    published: "2026-12-31",
    updated: "2027-01-01",
    ...scene("collage-on-macbook", "Four photos in a collage on a MacBook desktop", "A desktop collage made with Arras. Each photo is still a separate piece."),
    quickAnswer: "Use Arras, a free Mac app, for a collage you can keep changing: drag one photo onto another on your desktop and they become a group. For a single picture to use as a wallpaper, open our free MacBook collage maker, add photos and download it. The Photos app has no collage button.",
    howTo: false,
    sections: [
      {
        id: "which",
        title: "Which one should you use?",
        paragraphs: ["All six are free. We make the first two."],
        table: {
          head: ["What you want", "Use"],
          rows: [
            ["A collage you can change any time", "Arras"],
            ["A wallpaper that fits your MacBook", "The free collage maker"],
            ["A quick grid from your photo library", "Shortcuts"],
            ["To arrange photos by hand, with text and shapes", "Freeform"],
            ["To join two or three pictures", "Preview"],
            ["A page of small photos to print", "A contact sheet in Photos"]
          ]
        }
      },
      {
        id: "arras",
        title: "1. Make it on your desktop with Arras",
        paragraphs: ["Most collage tools give you one flat picture, so changing a photo means starting again. In Arras every photo stays a separate piece. Move it, resize it or swap it a month later."],
        steps: [
          { name: "Get Arras", text: "Install it free from the Mac App Store and open it." },
          { name: "Add your photos", text: "Choose Add → Create Collage and pick them, or drag one desktop photo onto another." },
          { name: "Choose a background", text: "White paper, ink, glass, or nothing at all." },
          { name: "Arrange it", text: "Drag photos around and pull a corner to resize. The background grows to fit. Add a caption if you like." }
        ],
        figure: scene("glass-collage-on-macbook", "The same four photos on a glass background", "The same collage on glass."),
        links: [{ href: "/guides/mac-desktop-collage", label: "More about desktop collages" }]
      },
      {
        id: "browser",
        title: "2. Make a wallpaper collage in your browser",
        figure: { shot: { src: "/puremac/arras/2.6/collage-grid.webp", width: 1440, height: 936 }, alt: "Seven photos fitted together edge to edge as a MacBook wallpaper", caption: "Made with the collage maker at the size of a MacBook Air screen." },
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
        title: "3. Make a grid with Shortcuts",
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
        title: "4. Arrange photos by hand in Freeform",
        paragraphs: [
          "Freeform is Apple’s whiteboard app. Drag photos from Finder or Photos onto a new board, then move, resize and overlap them as you like. You can add text, shapes and sticky notes.",
          "When it’s done, choose File → Export as PDF. If you want a picture instead, press Shift-Command-4 and drag around the board."
        ],
        links: [{ href: "/vs/apple-freeform", label: "Arras and Freeform compared" }]
      },
      {
        id: "preview",
        title: "5. Join a few pictures in Preview",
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
        title: "6. Print a contact sheet from Photos",
        paragraphs: ["In Photos, select the pictures, choose File → Print and pick Contact Sheet. You can set the number of columns. To keep it as a file, save it as a PDF from the print window."]
      }
    ]
  },
  "change-photo-widget-on-mac": {
    title: "How to Change the Photo Widget on a Mac: Pick an Album",
    description: "Choose which album or photo your MacBook’s photo widget shows, change its size, and find out what to do when there’s no option to edit it.",
    published: "2026-12-31",
    updated: "2027-01-01",
    ...scene("replace-photo-same-frame", "The same walnut frame before and after its photo is replaced", "In Arras you can swap a photo and keep its place, size and frame."),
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
        title: "Choose the album your widget shows",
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
        title: "Skip the albums: use any photo",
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
    description: "Make the widgets on your MacBook see-through with the Clear style, tint them any color, or go back to solid. Plus what to do on older versions of macOS.",
    published: "2026-12-31",
    updated: "2027-01-01",
    ...scene("glass-collage-on-macbook", "Four photos on a see-through glass background on a MacBook desktop", "A glass collage in Arras, with the wallpaper showing through."),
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
  "mac-as-digital-photo-frame": {
    title: "Turn a Mac or iMac into a Digital Photo Frame: 3 Ways",
    description: "Give an old iMac or a spare MacBook a new job as a photo frame: a screen saver, a full-screen slideshow, or framed photos on the desktop while you work.",
    published: "2026-12-31",
    updated: "2027-01-01",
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
  },
};
