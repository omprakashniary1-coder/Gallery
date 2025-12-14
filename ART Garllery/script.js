document.addEventListener("DOMContentLoaded", () => {

  const searchBox = document.getElementById("searchBox");
  const viewMoreBtn = document.getElementById("viewMoreBtn");
  const gallery = document.getElementById("gallery");

  let storedImages = JSON.parse(localStorage.getItem("galleryImages")) || [];

  storedImages.forEach(img => {
    const div = document.createElement("div");
    div.className = "item";
    div.dataset.name = "uploaded";

    div.innerHTML = `
      <img src="${img.src}">
      <p>${img.name}</p>
    `;
    gallery.prepend(div);
  });

 
  let items = document.querySelectorAll(".item");

  
  if (searchBox) {
    searchBox.addEventListener("input", () => {
      const value = searchBox.value.toLowerCase();

      items.forEach(item => {
        const name = item.dataset.name.toLowerCase();
        item.style.display = name.includes(value) ? "block" : "none";
      });

      if (viewMoreBtn) {
        viewMoreBtn.style.display = value ? "none" : "block";
      }
    });
  }

 
  items.forEach((item, index) => {
    if (index >= 20) {
      item.style.display = "none";
      item.classList.add("hidden-img");
    }
  });

  if (viewMoreBtn) {
    viewMoreBtn.addEventListener("click", () => {
      items.forEach(item => item.style.display = "block");
      viewMoreBtn.style.display = "none";
    });
  }

  items.forEach(item => {

    const img = item.querySelector("img");

    // WRAPPER
    const box = document.createElement("div");
    box.className = "img-box";
    item.insertBefore(box, img);
    box.appendChild(img);

    // ICONS
    const icons = document.createElement("div");
    icons.className = "img-icons";
    icons.innerHTML = `
      <i class="fa-solid fa-heart like-btn"></i>
      <i class="fa-solid fa-download download-btn"></i>
      <i class="fa-solid fa-share share-btn"></i>
      <i class="fa-solid fa-comment comment-btn"></i>
      <i class="fa-solid fa-trash delete-btn"></i>
    `;
    
    box.appendChild(icons);

    // LIKE
    icons.querySelector(".like-btn").addEventListener("click", e => {
      e.target.classList.toggle("liked");
    });

    // DOWNLOAD
    icons.querySelector(".download-btn").addEventListener("click", () => {
      const link = document.createElement("a");
      link.href = img.src;
      link.download = "image.jpg";
      link.click();
    });
    const deleteBtn = icons.querySelector(".delete-btn");

deleteBtn.addEventListener("click", () => {
  if (!confirm("Delete this image?")) return;

  let images = JSON.parse(localStorage.getItem("galleryImages")) || [];
  images = images.filter(i => i.src !== img.src);
  localStorage.setItem("galleryImages", JSON.stringify(images));

  item.remove();
});


    // SHARE
    icons.querySelector(".share-btn").addEventListener("click", () => {
      navigator.clipboard.writeText(img.src);
      alert("Image link copied!");
    });

    // COMMENT
    icons.querySelector(".comment-btn").addEventListener("click", () => {
      const msg = prompt("Enter your comment:");
      if (msg) alert("Comment saved: " + msg);
    });

    // POPUP
    img.addEventListener("click", () => {
      popupImg.src = img.src;
      popupBg.style.display = "flex";
    });

  });

});

const popupBg = document.createElement("div");
popupBg.className = "popup-bg";
popupBg.style.display = "none";
popupBg.innerHTML = `
  <div class="popup-box">
    <img class="popup-img">
    <br>
    <button class="close-popup">Close</button>
  </div>
`;
document.body.appendChild(popupBg);

const popupImg = popupBg.querySelector(".popup-img");

popupBg.addEventListener("click", e => {
  if (e.target.classList.contains("close-popup") || e.target === popupBg) {
    popupBg.style.display = "none";
  }
});
