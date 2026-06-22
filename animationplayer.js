const img = document.getElementById('sealImg');
const stage = document.getElementById('videoContainer'); // remiember change this !!!!!!!!!!!!!!!!!!!!! 
const totalVideos = 1; // 

let currentVideoIndex = 0;
let isVideoPlaying = false;

// 1. Array containing the exact screenshots of your videos' last frames
const lastFrames = [
    "images/lastframe0.png", // Last frame image for video 0
];

// do it 
function playNextVideo() {
    // update our stuff 
    isVideoPlaying = true;
    img.style.pointerEvents = 'none';
    stage.style.display = 'block';
    stage.style.pointerEvents = 'none';

    const activeVideo = document.getElementById(`vid${currentVideoIndex}`);
    activeVideo.style.display = 'block';

    // ok but fr do it 
    activeVideo.play();
}

function videoFinished() {
    isVideoPlaying = false;

    // 2. Set the background image to the current video's last frame screenshot
    stage.style.backgroundImage = `url('${lastFrames[currentVideoIndex]}')`;

    stage.style.pointerEvents = 'auto';
}

// what to do click 
function handleStageClick() {
    if (isVideoPlaying) return;

    const completedVideo = document.getElementById(`vid${currentVideoIndex}`);

    // ADVANCE THE TRACKER FIRST
    currentVideoIndex++;

    if (currentVideoIndex < totalVideos) {
        // 1. Reveal and start the new video track immediately
        playNextVideo();

        // 2. Safely hide the old track now that it is fully covered
        completedVideo.style.display = 'none';
    } else {
        // move on to details page 
       
    }
    // else dont even try... ! 
}

function resetPlaylist() {
    currentVideoIndex = 0;
    isVideoPlaying = false;
    stage.style.display = 'none';
    stage.style.pointerEvents = 'none';

    // 3. Clear the background image if you ever need to reset back to the landing view
    stage.style.backgroundImage = '';

    for (let i = 0; i < totalVideos; i++) {
        const vid = document.getElementById(`vid${i}`);
        vid.style.display = 'none';
        vid.currentTime = 0;
    }
    img.style.pointerEvents = 'auto';
}