const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const title = document.getElementById("song-title");
const artist = document.getElementById("song-artist");
const playlist = document.getElementById("playlist");

const songs = [
    { title: "Surah Ikhlas", artist: "- Quran", src: "audio/ikhlas.mp3" },
    { title: "Surah Naas", artist: "- Quran", src: "audio/nas.mp3" }
];

let index = 0;

function loadSong(i) {
    audio.src = songs[i].src;
    title.textContent = songs[i].title;
    artist.textContent = songs[i].artist;
}

function playSong() {
    audio.play();
    playBtn.textContent = "⏸️";
}

function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶️";
}

playBtn.onclick = () => audio.paused ? playSong() : pauseSong();

nextBtn.onclick = () => {
    index = (index + 1) % songs.length;
    loadSong(index);
    playSong();
};

prevBtn.onclick = () => {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    playSong();
};

audio.ontimeupdate = () => {
    progress.value = (audio.currentTime / audio.duration) * 100 || 0;
};

progress.oninput = () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
};

volume.oninput = () => {
    audio.volume = volume.value;
};

// Playlist UI
songs.forEach((song, i) => {
    const li = document.createElement("li");
    li.textContent = song.title;
    li.onclick = () => {
        index = i;
        loadSong(index);
        playSong();
    };
    playlist.appendChild(li);
});

// INIT
loadSong(index);
