// Builds the page from content.js. You shouldn't need to edit this file.

// Make an element with optional text and class.
function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

const viewer = document.getElementById("viewer");

// A photo that opens larger when clicked.
function makePhoto(src, caption, altText) {
  const button = make("button", "", "photo");
  button.type = "button";
  const image = make("img");
  image.loading = "lazy"; // wait to load until it's nearly on screen
  image.alt = caption || altText;
  image.onerror = () => { // no small copy: use the full photo
    image.onerror = () => button.replaceWith(make("p", `Photo not found: ${src}`, "empty"));
    image.src = src;
  };
  image.src = src.replace("images/", "images/small/");
  button.append(image);
  button.onclick = () => {
    document.getElementById("viewer-image").src = src;
    document.getElementById("viewer-image").alt = image.alt;
    document.getElementById("viewer-caption").textContent = caption || "";
    viewer.showModal();
  };
  return button;
}

document.getElementById("close").onclick = () => viewer.close();
viewer.onclick = (event) => {
  if (event.target === viewer) viewer.close(); // click outside the photo
};

document.title = SITE.title;
document.getElementById("title").textContent = SITE.title;
document.getElementById("intro").textContent = SITE.intro;

if (SITE.floorPlan.image) {
  const plan = document.getElementById("plan");
  plan.replaceChildren(makePhoto(SITE.floorPlan.image, SITE.floorPlan.caption, "Floor plan"));
  if (SITE.floorPlan.caption) plan.append(make("figcaption", SITE.floorPlan.caption));
}

const model = makeModelViewer(MODEL);
if (model) document.getElementById("model").append(model);
else document.querySelectorAll('#model, a[href="#model"]').forEach((element) => element.remove());

for (const space of SITE.spaces) {
  const link = make("a", space.name, space.id);
  link.href = `#${space.id}`;
  document.getElementById("space-links").append(link);

  const section = make("section", "", `space ${space.id}`);
  section.id = space.id;

  const words = make("div", "", "words");
  words.append(make("h2", space.name), make("p", space.description));
  if (space.note) {
    const note = make("p", space.note);
    note.className = "note";
    words.append(note);
  }
  if (space.details.length) {
    const list = make("dl");
    for (const [label, value] of space.details) {
      list.append(make("dt", label), make("dd", value));
    }
    words.append(list);
  }

  const photos = make("div", "", "photos");
  for (const photo of space.photos) {
    const figure = make("figure");
    figure.append(makePhoto(photo.src, photo.caption, space.name));
    if (photo.caption) figure.append(make("figcaption", photo.caption));
    photos.append(figure);
  }
  if (!space.photos.length) photos.append(make("p", "Photos coming soon", "empty"));

  section.append(words);
  if (model && MODEL.views[space.id]) {
    const button = make("button", "See it in 3D", "see-3d");
    button.type = "button";
    button.onclick = () => {
      document.getElementById("model").scrollIntoView();
      model.goTo(space.id);
    };
    words.append(button);
  }
  section.append(photos);
  document.getElementById("spaces").append(section);
}
