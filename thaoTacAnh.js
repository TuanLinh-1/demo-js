let currentIndex = 0;
const images = ["her/1.jpg",
  "her/2.jpg",
  "her/3.jpg",
  "her/4.jpg",
  "her/5.jpg",
  "her/6.jpg",
  "her/7.jpg",
  "her/8.jpg",
  "her/9.jpg",
  "her/10.jpg",
  "her/11.jpg",
  "her/12.jpg",
  "her/13.jpg",
  "her/14.jpg",
  "her/15.jpg",
  "her/16.jpg",
  "her/17.jpg",
  "her/18.jpg",
  "her/19.jpg",
  "her/20.jpg",
  "her/21.jpg",
  "her/21.jpg",
  "her/23.jpg",
  "her/24.jpg",
  "her/25.jpg",
  "her/26.jpg",
  "her/27.jpg",
  "her/28.jpg",
  "her/29.jpg",
  "her/30.jpg",
  "her/31.jpg",
  "her/32.jpg",
  "her/33.jpg",
  "her/34.jpg"]; // hoặc push tự động khi render

function openLightbox(index) {
  currentIndex = index;
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = images[currentIndex];
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function changeImage(n) {
  currentIndex += n;
  if (currentIndex < 0) currentIndex = images.length - 1;
  if (currentIndex >= images.length) currentIndex = 0;
  document.getElementById("lightbox-img").src = images[currentIndex];
}
