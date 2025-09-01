
const API_KEY = "AIzaSyBmHqN54qEQT66YviS64tyMPkvT8F-HDz0";

let player;

function onYouTubeIframeAPIReady() {
  player = new YT.Player("player", {
    height: "300",
    width: "100%",
    videoId: "",
    events: {
      onReady: () => console.log("Player ready")
    }
  });
}
function searchSongs() {
  const query = document.getElementById("searchBox").value;
  fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=5&q=${query}&key=${API_KEY}`)
    .then(res => res.json())
    .then(data => {
      let output = "";
      data.items.forEach(item => {
        output += `
          <div class="song" onclick="playSong('${item.id.videoId}')">
            <img src="${item.snippet.thumbnails.default.url}" />
            <span>${item.snippet.title}</span>
          </div>
        `;
      });
      document.getElementById("results").innerHTML = output;
    });
}
function playSong(videoId) {
  player.loadVideoById(videoId);
}
function logout() {
  firebase.auth().signOut().then(() => {
    window.location.href = "index.html";
  });
}
