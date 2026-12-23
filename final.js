// ===== Easy settings =====
// Add your GIF files here. Put them in the assets/ folder,
// then list the path below. Leave "" for an empty slot.
const GIFS = [
  "assets/13442497363295825.gif",
  "assets/gif2.gif",
  "assets/gif3.gif",
];
// ========================

const gallery = document.getElementById("gifGallery");
const restartBtn = document.getElementById("restartBtn");

/* ---------- Render GIFs ---------- */
GIFS.forEach((src) => {
  if (!src) return; // skip empty slots

  const img = document.createElement("img");
  img.src = src;
  img.alt = "celebration gif";
  img.className = "gif-item";
  // Hide a gif if the file is missing/broken instead of showing a broken icon
  img.onerror = () => img.remove();
  gallery.appendChild(img);
});

/* ---------- Restart: go back to the first question ---------- */
restartBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});
