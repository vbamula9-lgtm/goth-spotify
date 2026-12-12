let songIndex = 0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.getElementById('masterPlay');
let masterBackward = document.getElementById('masterBackward');
let masterForward = document.getElementById('masterForward');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let songItemPlays = Array.from(document.getElementsByClassName('songItemPlay'));
let searchInput = document.getElementById('searchInput');

let songs = [
    { songName: "Hot Gum", filePath: "1.mp3", coverPath: "1.jpg" },
    { songName: "I See Red", filePath: "2.mp3", coverPath: "2.jpg" },
    { songName: "Earned It", filePath: "3.mp3", coverPath: "3.jpg" },
    { songName: "Bad Boys", filePath: "4.mp3", coverPath: "4.jpg" },
    { songName: "Kalyani", filePath: "5.mp3", coverPath: "5.jpg" }
];

// Reset all track icons to Play state
const makeAllPlays = () => {
    songItemPlays.forEach((element) => {
        element.innerHTML = '<i class="fa-solid fa-play"></i>';
    });
};

// Highlight active track card
const highlightActiveSong = (index) => {
    songItems.forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
};

// Load and play a specific track by index
const playSongAtIndex = (index) => {
    songIndex = index;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();

    makeAllPlays();
    songItemPlays[songIndex].innerHTML = '<i class="fa-solid fa-pause"></i>';
    masterPlay.innerHTML = '<i class="fa-solid fa-pause"></i>';
    gif.style.opacity = 1;
    highlightActiveSong(songIndex);
};

// Master Play / Pause Toggle
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.innerHTML = '<i class="fa-solid fa-pause"></i>';
        songItemPlays[songIndex].innerHTML = '<i class="fa-solid fa-pause"></i>';
        gif.style.opacity = 1;
        highlightActiveSong(songIndex);
    } else {
        audioElement.pause();
        masterPlay.innerHTML = '<i class="fa-solid fa-play"></i>';
        makeAllPlays();
        gif.style.opacity = 0;
    }
});

// Update Seekbar
audioElement.addEventListener('timeupdate', () => {
    if (!isNaN(audioElement.duration)) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        myProgressBar.value = progress;
    }
});

// Scrub Seekbar
myProgressBar.addEventListener('input', () => {
    if (!isNaN(audioElement.duration)) {
        audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
    }
});

// Individual Song Play / Pause Buttons
songItemPlays.forEach((element) => {
    element.addEventListener('click', (e) => {
        let clickedIndex = parseInt(e.currentTarget.id);

        // If clicking the currently playing song, toggle pause/play
        if (songIndex === clickedIndex && !audioElement.paused) {
            audioElement.pause();
            e.currentTarget.innerHTML = '<i class="fa-solid fa-play"></i>';
            masterPlay.innerHTML = '<i class="fa-solid fa-play"></i>';
            gif.style.opacity = 0;
        } else {
            playSongAtIndex(clickedIndex);
        }
    });
});

// Next Track Button
masterForward.addEventListener('click', () => {
    let nextIndex = (songIndex + 1) % songs.length;
    playSongAtIndex(nextIndex);
});

// Previous Track Button
masterBackward.addEventListener('click', () => {
    let prevIndex = (songIndex - 1 + songs.length) % songs.length;
    playSongAtIndex(prevIndex);
});

// Auto-play next track when current track finishes
audioElement.addEventListener('ended', () => {
    let nextIndex = (songIndex + 1) % songs.length;
    playSongAtIndex(nextIndex);
});

// Live Search Filter
searchInput.addEventListener('input', (e) => {
    let query = e.target.value.toLowerCase().trim();

    songItems.forEach((item) => {
        let title = item.querySelector('.songName').innerText.toLowerCase();
        item.style.display = title.includes(query) ? 'flex' : 'none';
    });
});