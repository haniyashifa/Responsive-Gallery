// Array of images with captions and favorite flag
const images = [
  { url: "https://picsum.photos/id/1015/600/400", caption: "Mountain Lake", favorite: true },
  { url: "https://picsum.photos/id/1025/600/400", caption: "Golden Retriever", favorite: false },
  { url: "https://picsum.photos/id/1035/600/400", caption: "Autumn Forest", favorite: true },
  { url: "https://picsum.photos/id/1041/600/400", caption: "City Skyline", favorite: false },
  { url: "https://picsum.photos/id/1052/600/400", caption: "Desert Dunes", favorite: true },
  { url: "https://picsum.photos/id/1062/600/400", caption: "Ocean Waves", favorite: false }
];

const gallery = document.getElementById("gallery");
const toggleThemeBtn = document.getElementById("toggle-theme");
const filterBtn = document.getElementById("filter-favorites");

let showFavorites = false;

// Function to render gallery dynamically
function renderGallery() {
  gallery.innerHTML = "";
  const filteredImages = showFavorites ? images.filter(img => img.favorite) : images;

  for (let i = 0; i < filteredImages.length; i++) {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = filteredImages[i].url;
    img.alt = filteredImages[i].caption;

    const caption = document.createElement("div");
    caption.classList.add("caption");
    caption.textContent = filteredImages[i].caption;

    card.appendChild(img);
    card.appendChild(caption);
    gallery.appendChild(card);
  }
}

// Theme toggle
toggleThemeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Filter favorites
filterBtn.addEventListener("click", () => {
  showFavorites = !showFavorites;
  filterBtn.textContent = showFavorites ? "⭐ Show All" : "⭐ Show Favorites Only";
  renderGallery();
});

// Initial render
renderGallery();
