const toggleBtn = document.querySelector(".nav-toggle");
const mobileNav = document.querySelector(".mobile-nav");

toggleBtn.addEventListener("click", () => {
  mobileNav.classList.toggle("show");
});

// LIVE SEARCH FILTER (For Gallery Page)

const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("keyup", function () {
    let filter = searchInput.value.toLowerCase();
    let images = document.querySelectorAll(".gallery-item");

    images.forEach(img => {
      let title = img.getAttribute("data-title").toLowerCase();
      if (title.includes(filter)) {
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });
  });
}


const sendBtn = document.getElementById("sendBtn");
const formMsg = document.getElementById("formMessage");
const contactPopup = document.getElementById("contactPopup");
const closeContactPopup = document.getElementById("closeContactPopup");

if (sendBtn) {
  sendBtn.addEventListener("click", () => {

    
    formMsg.innerText = "✔ Your message has been sent successfully!";
    formMsg.style.color = "green";

    contactPopup.style.display = "flex";

    // remove green text after 3 sec
    setTimeout(() => {
      formMsg.innerText = "";
    }, 3000);
  });
}

// close popup
if (closeContactPopup) {
  closeContactPopup.addEventListener("click", () => {
    contactPopup.style.display = "none";
  });
}


document.getElementById("year").textContent = new Date().getFullYear();



// POPUP VIEW MORE (MODAL IMAGE PREVIEW)

const createPopup = () => {
  let popup = document.createElement("div");
  popup.id = "popupModal";
  popup.style.position = "fixed";
  popup.style.top = "0";
  popup.style.left = "0";
  popup.style.width = "100%";
  popup.style.height = "100%";
  popup.style.background = "rgba(0,0,0,0.8)";
  popup.style.display = "none";
  popup.style.justifyContent = "center";
  popup.style.alignItems = "center";
  popup.style.zIndex = "9999";

  popup.innerHTML = `
        <div style="background:white;padding:20px;border-radius:10px;max-width:80%;">
            <img id="popupImg" src="" style="width:100%;border-radius:10px;">
            <br><br>
            <button id="closePopup" style="padding:8px 16px;background:black;color:white;border:none;border-radius:8px;">Close</button>
        </div>
    `;

  document.body.appendChild(popup);

  document.getElementById("closePopup").onclick = () => {
    popup.style.display = "none";
  };
};
createPopup();

// Function for gallery items (use onclick="openImg('img.jpg')")

function openImg(src) {
  document.getElementById("popupImg").src = src;
  document.getElementById("popupModal").style.display = "flex";
}
