const openBtn = document.getElementById("openInvitation");
const invitation = document.getElementById("invitation");
const cover = document.getElementById("cover");

openBtn.addEventListener("click", () => {

    confetti({
        particleCount: 200,
        spread: 120,
        origin: { y: 0.6 }
    });

    cover.style.display = "none";
    invitation.style.display = "block";

});

const eventDate =
new Date("2027-01-01 18:00:00").getTime(); // PERSONALIZAR

setInterval(() => {

    const now = new Date().getTime();

    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

}, 1000);

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click", () => {

    if(!playing){

        music.play();

        musicBtn.innerHTML = "❚❚";

        playing = true;

    }else{

        music.pause();

        musicBtn.innerHTML = "♪";

        playing = false;
    }

});