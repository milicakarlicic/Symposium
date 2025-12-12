// Lightbox and image preview
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let galleryImages = [];
let currentIndex = 0;

// Handle thumbnail click
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("thumb")) {
    const src = e.target.getAttribute("src");
    const galleryData = e.target.getAttribute("data-gallery");

    if (galleryData) {
      galleryImages = galleryData.split(",");
      currentIndex = galleryImages.indexOf(src);
    } else {
      galleryImages = [src];
      currentIndex = 0;
    }

    showImage(currentIndex);
    lightbox.classList.remove("hidden");
  }
});

// Show selected image
function showImage(index) {
  lightboxImg.src = galleryImages[index];
}

// If the clicked target is NOT the image itself, close the lightbox
lightbox.addEventListener("click", (event) => {
  if (event.target !== lightboxImg) {
    lightbox.classList.add("hidden");
  }
});

// Close on Esc, navigate with arrows
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;

  if (e.key === "Escape") {
    lightbox.classList.add("hidden");
  } else if (e.key === "ArrowRight") {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    showImage(currentIndex);
  } else if (e.key === "ArrowLeft") {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    showImage(currentIndex);
  }
});

// Benchmark table toggle with button highlight
document.querySelectorAll(".benchmark").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-benchmark");

    // Hide all tables
    document.querySelectorAll(".result-table").forEach(tbl => {
      tbl.style.display = "none";
    });

    // Remove 'active' class from all buttons
    document.querySelectorAll(".benchmark").forEach(b => {
      b.classList.remove("active");
    });

    // Add 'active' class to the clicked button
    btn.classList.add("active");

    // Show the selected table
    const selected = document.getElementById(id);
    if (selected) selected.style.display = "block";
  });
});

// Toggle additional info visibility
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".toggle-config").forEach(btn => {
    btn.addEventListener("click", () => {
      const pre = btn.nextElementSibling;
      pre.classList.toggle("hidden");
      btn.textContent = pre.classList.contains("hidden") ? "Show Configuration" : "Hide Configuration";
    });
  });

  document.querySelectorAll(".toggle-gc-summary").forEach(btn => {
    btn.addEventListener("click", () => {
      const pre = btn.nextElementSibling;
      pre.classList.toggle("hidden");
      btn.textContent = pre.classList.contains("hidden") ? "Show GC Summary" : "Hide GC Summary";
    });
  });

  document.querySelectorAll(".toggle-formula-construction").forEach(btn => {
    btn.addEventListener("click", () => {
      const pre = btn.nextElementSibling;
      pre.classList.toggle("hidden");
      btn.textContent = pre.classList.contains("hidden") ? "Show Eden Formula Construction" : "Hide Eden Formula Construction";
    });
  });

  document.querySelectorAll(".toggle-formula-counters").forEach(btn => {
    btn.addEventListener("click", () => {
      const pre = btn.nextElementSibling;
      pre.classList.toggle("hidden");
      btn.textContent = pre.classList.contains("hidden") ? "Show Eden Factor Formula Counters" : "Hide Eden Factor Formula Counters";
    });
  });
});
