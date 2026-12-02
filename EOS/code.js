const photos = ["img1.jpeg", "img2.jpeg"];
let current = 0;

const img = document.getElementById("profilePhoto");

function show(index) {
  current = (index + photos.length) % photos.length;
  img.src = photos[current];
}

document.getElementById("nextBtn").addEventListener("click", () => show(current + 1));
document.getElementById("prevBtn").addEventListener("click", () => show(current - 1));
img.addEventListener("click", () => show(current + 1));