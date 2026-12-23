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
      description: "A tall dining room with exposed wooden roof beams and hanging lantern lights. Glass doors along one side open onto the outer courtyard, a staircase climbs behind the columns on the other to a wraparound balcony, and the end wall has a big curtained window between two colorful paintings, with a projector screen above it. The balcony continues across the opposite end, above the door to the kitchen. Seating is at round wooden tables.",
      details: [
        // Optional facts, e.g. ["Seats", "120"],
      ],
      photos: [
        { src: "images/dining-hall/dining-hall-tables.jpg", caption: "Round tables under the wooden roof beams" },
        { src: "images/dining-hall/dining-hall-group.jpg", caption: "The end wall and staircase, seen from above" },
        { src: "images/dining-hall/dining-hall-balcony.jpg", caption: "The balcony end of the room, set for a dinner" },
        { src: "images/dining-hall/dining-hall-dinner.jpg", caption: "A dinner event beside the courtyard doors" },
      ],
    },
    {
      id: "courtyard",
      name: "Outer courtyard",
      description: "A paved, open-air courtyard with a large shade tree, a row of tall arches, and wooden tables under umbrellas. A few steps join its two levels, and covered walkways run along the building. A covered hall behind the arches leads out to Moore Walk. There's room for a projector screen on event nights.",
      details: [],
      photos: [
        { src: "images/courtyard/courtyard-from-above.jpg", caption: "The courtyard and arches from above" },
        { src: "images/courtyard/courtyard-day.jpg", caption: "The courtyard in the daytime. Photo: Caltech" },
        { src: "images/courtyard/courtyard-arches.jpg", caption: "Looking past the tree toward the arches" },
        { src: "images/courtyard/courtyard-event.jpg", caption: "An event night with the projector screen set up" },
      ],
    },
    {
      id: "library",
      name: "Library",
      description: "A meeting and study room on the east side of the courtyard, with four sets of doors opening onto the covered walkway. It has rectangular wood tables and a display case on the right-hand wall. At the north end are glass-front bookcases on both sides of a portrait, where a projector screen comes down from the ceiling.",
      details: [],
      photos: [
        { src: "images/library/library-tables.jpg", caption: "The library in 2026, facing the bookcases. From Avery House's rotation video" },
        { src: "images/library/library-bookcases.jpg", caption: "The bookcases, portrait, and podium. From Avery House's rotation video" },
        { src: "images/library/library-dinner.jpg", caption: "An older photo of the library set for a dinner. Photo: Caltech Dining" },
      ],
    },
    {
      id: "kitchen",
      name: "Fireplace room and kitchen",
      description: "The fireplace room is a tall lounge with an arched fireplace, slate floors, small round tables, a foosball table, and a balcony above. An open doorway on its right leads to the foyer, which has the kitchen doors on a slanted wall at the back and restrooms on the right. The kitchen has two parts. The open kitchen, through the door from the dining hall, has a serving counter with fryers and an oven behind it. The inside kitchen runs behind the fireplace, with stoves, a long counter, a dishwasher, fridges, storage, and an office. [Kitchen photos are still in progress. Its layout here comes from a hand-drawn sketch.]",
      details: [],
      photos: [
        { src: "images/kitchen/fireplace-room.jpg", caption: "The fireplace room" },
      ],
    },
    {
      id: "moore-walk",
      name: "Arches and Moore Walk",
      description: "This is all one connected area. A covered hall runs between the courtyard and Moore Walk, with arches along both sides. You can walk through to the courtyard at the middle arch, next to the small steps. The other arches have a low ledge. Moore Walk is a wide brick path lined with trees and lamps. During Hacktech, sign-in and sponsors usually set up under the arches, on opposite sides. The hall has a tile floor, a beamed ceiling, and wall lights.",
      details: [],
      photos: [
        { src: "images/moore-walk/avery-front.jpg", caption: "The outside of Avery House, with the arches stretching along Moore Walk" },
        { src: "images/moore-walk/arches-day.jpg", caption: "The arches from Moore Walk. The one on the left is the way through to the courtyard." },
        { src: "images/moore-walk/hacktech-sign-in.jpg", caption: "Hacktech sign-in under the arches. Sponsors usually set up on the other side." },
        { src: "images/moore-walk/hacktech-check-in-table.jpg", caption: "Hacktech check-in, looking along the covered hall" },
        { src: "images/moore-walk/hacktech-sponsor-booth.jpg", caption: "A Hacktech sponsor booth in the same hall" },
        { src: "images/moore-walk/hacktech-evening-table.jpg", caption: "Hacktech check-in at night in the covered hall, with the courtyard steps behind" },
        { src: "images/moore-walk/arches-event.jpg", caption: "The arches from outside, during Hacktech" },
        { src: "images/moore-walk/arched-walkway.jpg", caption: "Arched walkway at dusk" },
        { src: "images/moore-walk/moore-walk-morning.jpg", caption: "Moore Walk with the moon low in the sky" },
      ],
    },
  ],
};
