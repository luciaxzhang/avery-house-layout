// EDIT THIS FILE to change the words and photos on the site.
//
// To add a photo:
//   1. Put the file in the matching images/ folder.
//   2. Add a line inside that space's photos: [ ] list, like this:
//      { src: "images/kitchen/stove.jpg", caption: "The main stove" },
//
// iPhone .HEIC photos don't show in most browsers. Export them as .jpg first.

const SITE = {
  title: "Avery House Layout",
  intro: "Photos, a 3D model, and a floor plan of the dining hall, outer courtyard, library, kitchen area, and the arches along Moore Walk.",

  floorPlan: {
    // Put your real plan in images/floor-plan/ and write its path here,
    // e.g. "images/floor-plan/plan.png". While this is empty, the site
    // shows the approximate plan drawn from photos.
    image: "",
    caption: "",
  },

  spaces: [
    {
      id: "dining-hall",
      name: "Dining hall",
      description: "A tall dining room with exposed wooden roof beams and hanging lantern lights. Glass doors along one side open onto the outer courtyard, a staircase climbs behind the columns on the other to a wraparound balcony, and the end wall has a big curtained window between two colorful paintings, with a projector screen above it. The balcony continues across the opposite end, above a rounded counter with the trash can and dish drop behind it. The doors to the left of the counter go to the kitchen, and the double doors to the right go to the fireplace room. Three big round tables run down the middle, smaller four-seat tables line both sides, a long table sits at the end by the curtained window, and rectangular tables fit under the balcony, behind the columns.",
      details: [
        // Optional facts, e.g. ["Seats", "120"],
      ],
      photos: [
        { src: "images/dining-hall/dining-hall-tables.jpg", caption: "Round tables under the wooden roof beams" },
        { src: "images/dining-hall/dining-hall-from-above.jpg", caption: "The end wall with the paintings and screen, from the balcony" },
        { src: "images/dining-hall/dining-hall-kitchen-end.jpg", caption: "The opposite end: kitchen doors on the left, the counter in the middle, and the fireplace room through the doors on the right" },
        { src: "images/dining-hall/dining-hall-stairs.jpg", caption: "The staircase and balcony" },
        { src: "images/dining-hall/dining-hall-balcony.jpg", caption: "The balcony end of the room, set for a dinner" },
        { src: "images/dining-hall/dining-hall-dinner.jpg", caption: "A dinner event beside the courtyard doors" },
      ],
    },
    {
      id: "courtyard",
      name: "Outer courtyard",
      description: "A paved, open-air courtyard with a large shade tree, a row of tall arches, and wooden tables under umbrellas. The middle is lower than the sides. On the dining hall side, two sets of steps lead up, with a thin ramp running lengthwise between them. On the library side, wide steps with potted plants lead up to a raised walkway with pillars. A matching covered walkway runs along the dining hall. A covered hall behind the arches leads out to Moore Walk. There's room for a projector screen on event nights.",
      details: [],
      photos: [
        { src: "images/courtyard/courtyard-from-above.jpg", caption: "The courtyard and arches from above" },
        { src: "images/courtyard/courtyard-day.jpg", caption: "The courtyard in the daytime" },
        { src: "images/courtyard/courtyard-arches.jpg", caption: "Looking past the tree toward the arches" },
        { src: "images/courtyard/courtyard-fireplace-doors.jpg", caption: "The corner by the fireplace room. Its doors are on the slanted wall at the left, and the foyer doors are to their right" },
        { src: "images/courtyard/courtyard-foyer-doors.jpg", caption: "A closer look at the foyer doors, open, beside the fireplace room doors" },
        { src: "images/courtyard/courtyard-from-arches.jpg", caption: "Coming in through the arches, with the steps up to the dining hall side" },
        { src: "images/courtyard/courtyard-toward-moore-walk.jpg", caption: "The arches from inside the courtyard, looking out to Moore Walk" },
        { src: "images/courtyard/courtyard-2016.jpg", caption: "The slanted corner and its balcony, back when the umbrellas were green" },
        { src: "images/courtyard/courtyard-event.jpg", caption: "An event night with the projector screen set up" },
      ],
    },
    {
      id: "library",
      name: "Library",
      description: "A meeting and study room on the east side of the courtyard, with four sets of doors opening onto the covered walkway. Two long wood tables sit together in the middle of the far wall, opposite the doors, and four strips of tables run across the room toward them. A display case is on the same wall. The tables get pushed back for events, as in some of these photos. At the north end are glass-front bookcases on both sides of a portrait, where a projector screen comes down from the ceiling.",
      details: [],
      photos: [
        { src: "images/library/library-tables.jpg", caption: "The library, facing the bookcases" },
        { src: "images/library/library-bookcases.jpg", caption: "The bookcases, portrait, and podium" },
        { src: "images/library/library-dinner.jpg", caption: "An older photo of the library set for a dinner" },
      ],
    },
    {
      id: "kitchen",
      name: "Fireplace room and kitchen",
      description: "The fireplace room is a tall lounge with an arched fireplace, slate floors, small round tables, a foosball table, and a balcony above. An open doorway on its right leads to the foyer, which has the kitchen doors on a slanted wall at the back and restrooms on the right. The kitchen is behind the fireplace room, on the other side of a solid wall. Walking in from the foyer, the salad bar is on the left and the hot bar is on the right, with ovens and fryers behind it. Dessert is straight ahead. From there, a skinny hall on the left leads to the dining hall, with soda and other drinks on the right, next to dessert, and bagels, jam, and breakfast food on the left. The inside kitchen at the back has stoves, a long counter, a dishwasher, fridges, storage, and an office.",
      note: "[Kitchen photos are still in progress. Its layout here comes from a hand-drawn sketch.]",
      details: [],
      photos: [
        { src: "images/kitchen/fireplace-room.jpg", caption: "The fireplace room" },
      ],
    },
    {
      id: "moore-walk",
      name: "Arches and Moore Walk",
      description: "This is all one connected area. A covered hall runs along Moore Walk, past the courtyard and the front of the dining hall, and its dining hall end has the Avery House sign over the opening. Beside the courtyard it has arches on both sides. You can walk through to the courtyard at the middle arch, or at the last arch by the library, which leads to the short steps up to its walkway. The other arches have a low ledge. Moore Walk is a wide brick path lined with trees and lamps. During Hacktech, sign-in and sponsors usually set up under the arches, on opposite sides. The hall has a tile floor, a beamed ceiling, and wall lights.",
      details: [],
      photos: [
        { src: "images/moore-walk/avery-front.jpg", caption: "The dining hall end of the covered hall, with the Avery House sign and the arches stretching along Moore Walk" },
        { src: "images/moore-walk/moore-walk-arches.jpg", caption: "Moore Walk in the daytime, with the arches of Avery House on the left" },
        { src: "images/moore-walk/arches-day.jpg", caption: "The arches from Moore Walk. The one on the left is the way through to the courtyard." },
        { src: "images/moore-walk/hacktech-sign-in.jpg", caption: "Hacktech sign-in under the arches. Sponsors usually set up on the other side." },
        { src: "images/moore-walk/hacktech-check-in-table.jpg", caption: "Hacktech check-in, looking along the covered hall" },
        { src: "images/moore-walk/hacktech-sponsor-booth.jpg", caption: "A Hacktech sponsor booth in the same hall" },
        { src: "images/moore-walk/hacktech-evening-table.jpg", caption: "Hacktech check-in at night in the covered hall, with the courtyard steps behind" },
        { src: "images/moore-walk/arches-event.jpg", caption: "The arches from outside, during Hacktech" },
        { src: "images/moore-walk/arched-walkway.jpg", caption: "Arched walkway at dusk" },
      ],
    },
  ],
};
