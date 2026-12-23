# Avery House Layout

A one-page site with photos, descriptions, and a floor plan of the Avery House
dining hall, outer courtyard, library, kitchen area, and Moore Walk. Plain HTML, CSS, and JavaScript:
nothing to install.

**See it:** double-click `index.html`.

**Change words or photos:** put photos in the matching `images/` folder, then
edit `content.js`. Instructions are at the top of that file.

**Keep the page fast:** after adding photos, run `sh make-small.sh` (Mac only). It
makes the small copies in `images/small/` that the page shows first. A photo without
a small copy still works; it just loads slower.

**Add the real floor plan:** put the image in `images/floor-plan/` and set
`floorPlan.image` in `content.js`. It replaces the approximate plan drawn in `index.html`.

**3D model:** `models.js` lists the walls, tables, and other objects in each
space, estimated from photos, plus the labels and the view for each space. `viewer3d.js` draws them.
