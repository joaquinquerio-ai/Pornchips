function openModal(videoSrc) {
    document.getElementById("modalVideo").src = videoSrc;
    document.getElementById("videoModal").style.display = "block";
}

function closeModal() {
    const modal = document.getElementById("videoModal");
    modal.style.display = "none";
    document.getElementById("modalVideo").src = ""; // Detiene el video
}
