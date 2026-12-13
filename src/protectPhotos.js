// Makes personal travel photos harder to save: no right-click menu and no
// dragging on them. (No website can block screenshots; the watermark in
// App.css marks the photos as mine when that happens.)

const PHOTO_AREAS = ".memoir-hero, .memoir-slides, .memoir-postcards";

function isPersonalPhoto(target) {
  return target instanceof HTMLImageElement && Boolean(target.closest(PHOTO_AREAS));
}

export function protectPhotos() {
  const block = (event) => {
    if (isPersonalPhoto(event.target)) event.preventDefault();
  };

  document.addEventListener("contextmenu", block);
  document.addEventListener("dragstart", block);
}
