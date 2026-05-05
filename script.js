const board = document.getElementById("photoBoard");

// prevent browser from opening image
["dragenter", "dragover", "dragleave", "drop"].forEach(event => {
  document.body.addEventListener(event, (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
});

document.body.addEventListener("dragover", () => {
  board.classList.add("dragover");
});

document.body.addEventListener("dragleave", () => {
  board.classList.remove("dragover");
});

document.body.addEventListener("drop", (e) => {
  board.classList.remove("dragover");

  const files = e.dataTransfer.files;
  if (!files || files.length === 0) return;

  for (let file of files) {
    if (!file.type.startsWith("image/")) continue;

    const reader = new FileReader();

    reader.onload = (event) => {
      const img = document.createElement("img");
      img.src = event.target.result;

      // random café-polaroid tilt
      img.style.setProperty("--r", (Math.random() * 10 - 5));

      board.appendChild(img);
    };

    reader.readAsDataURL(file);
  }
});