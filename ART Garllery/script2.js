const fileInput = document.getElementById("fileInput");
const uploadBox = document.getElementById("uploadBox");
const fileName = document.getElementById("fileName");
const submitBtn = document.getElementById("submitBtn");

let selectedFile = null;

/* =========================
   FILE SELECT (BROWSE)
========================= */
fileInput.addEventListener("change", () => {
  selectedFile = fileInput.files[0];

  if (selectedFile) {
    fileName.textContent = "Selected: " + selectedFile.name;
    fileName.style.color = "#22C55E";
  }
});

/* =========================
   DRAG OVER
========================= */
uploadBox.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadBox.style.borderColor = "#f3c623";
});

/* =========================
   DRAG LEAVE
========================= */
uploadBox.addEventListener("dragleave", () => {
  uploadBox.style.borderColor = "#666";
});

/* =========================
   DROP FILE
========================= */
uploadBox.addEventListener("drop", (e) => {
  e.preventDefault();

  selectedFile = e.dataTransfer.files[0];

  if (selectedFile && selectedFile.type.startsWith("image/")) {
    fileName.textContent = "Selected: " + selectedFile.name;
    fileName.style.color = "#22C55E";
  } else {
    alert("Please upload an image file only");
    selectedFile = null;
  }

  uploadBox.style.borderColor = "#666";
});

/* =========================
   SUBMIT → SAVE TO GALLERY
========================= */
submitBtn.addEventListener("click", () => {
  if (!selectedFile) {
    alert("Please select an image first");
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    let images = JSON.parse(localStorage.getItem("galleryImages")) || [];

    images.push({
      src: reader.result,
      name: selectedFile.name
    });

    localStorage.setItem("galleryImages", JSON.stringify(images));

    alert("Image added to Gallery successfully!");

    /* RESET */
    fileInput.value = "";
    fileName.textContent = "No file selected";
    fileName.style.color = "#fff";
    selectedFile = null;
  };

  reader.readAsDataURL(selectedFile);
});
