

// WAVORA - Music Player

const songs = [
    {
        title: "Perfect",
        artist: "Ed Sheeran",
        src: "Songs/Ed Sheeran - Perfect-1-1.mp3"
    },
    {
        title: "Golden Hour",
        artist: "JVKE",
        src: "Songs/JVKE - golden hour.mp3"
    },
    {
        title: "Until I Found You",
        artist: "Stephen Sanchez",
        src: "Songs/Stephen Sanchez - Until I Found You (Official Video).mp3"
    }
];

// HTML Elements
const audio = document.getElementById("audio-player");
const playBtn = document.getElementById("play-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const playlist = document.getElementById("playlist");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

let currentSong = 0;
let isPlaying = false;

// Format seconds into minutes
function formatTime(time) {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

// Load a song
function loadSong(index) {
    currentSong = (index + songs.length) % songs.length;

    const song = songs[currentSong];

    audio.src = song.src;
    audio.load();

    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;

    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";

    renderPlaylist();
}

// Play song
async function playSong() {
    try {
        await audio.play();
        isPlaying = true;
        playBtn.textContent = "Ⅱ";
    } catch (error) {
        console.error("Audio playback error:", error);
        isPlaying = false;
        playBtn.textContent = "▶";
    }
}

// Pause song
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
}

// Play/Pause toggle
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// Next song
function nextSong() {
    loadSong(currentSong + 1);
    playSong();
}

// Previous song
function previousSong() {
    loadSong(currentSong - 1);
    playSong();
}

// Display playlist
function renderPlaylist() {
    playlist.innerHTML = "";

    songs.forEach((song, index) => {
        const item = document.createElement("div");

        item.className = "playlist-item";

        if (index === currentSong) {
            item.classList.add("active");
        }

        item.innerHTML = `
            <div class="song-number">0${index + 1}</div>
            <div class="song-details">
                <h3>${song.title}</h3>
                <p>${song.artist}</p>
            </div>
            <span class="song-play">▶</span>
        `;

        item.addEventListener("click", () => {
            loadSong(index);
            playSong();
        });

        playlist.appendChild(item);
    });
}

// Play/Pause button
playBtn.addEventListener("click", togglePlay);

// Next and Previous buttons
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", previousSong);

// Update progress and current time
audio.addEventListener("timeupdate", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        progress.value = (audio.currentTime / audio.duration) * 100;
        currentTime.textContent = formatTime(audio.currentTime);
    }
});

// Update total duration
audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

// Seek song using progress bar
progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

// Volume control
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Automatically play next song when current song ends
audio.addEventListener("ended", nextSong);

// Handle playback errors
audio.addEventListener("error", () => {
    console.error("Unable to load song:", audio.src);
});

// Initial setup
audio.volume = volume.value;
loadSong(0);
