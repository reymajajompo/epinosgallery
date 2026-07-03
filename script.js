const photos = [
    "images/Gebi (1).JPG",
    "images/Gebi (2).JPG",
    "images/Gebi (3).JPG",
    "images/Gebi (4).JPG",
    "images/Gebi (5).JPG",
    "images/Gebi (6).JPG",
    "images/Gebi (7).JPG",
    "images/Gebi (8).JPG",
    "images/Gebi (9).JPG",
    "images/Gebi (10).JPG",
    "images/Gebi (11).jpg",
    "images/Gebi (12).JPG",
    "images/Gebi (13).JPG",
    "images/Gebi (14).JPG",
    "images/Gebi (15).JPG",
    "images/Gebi(16).jpg",
    "images/Gebi(17).jpg",
    "images/Gebi(18).jpg",
    "images/Gebi(19).jpg",
    "images/Gebi(20).jpg",
    "images/Gebi(21).jpg",
    "images/Gebi(22).jpg",
    "images/Gebi(23).jpg"
];

function createPhoto() {

    const frame = document.createElement("div");
    frame.classList.add("polaroid");

    const img = document.createElement("img");
    img.src = photos[Math.floor(Math.random() * photos.length)];

    frame.appendChild(img);

    frame.style.left = Math.random() * 100 + "vw";
    frame.style.animationDuration = (8 + Math.random() * 6) + "s";

    const angle = Math.random() * 40 - 20;

    frame.style.setProperty("--rotate", angle + "deg");

    document.body.appendChild(frame);

    setTimeout(() => {
        frame.remove();
    },15000);

}

setInterval(createPhoto, 250);