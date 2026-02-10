<script>
  function playFromTimestamp() {
    const audio = document.getElementById("song");
    audio.currentTime = 30; 
    audio.play();
  }
</script>
<script>
const heartsContainer = document.querySelector(".hearts");

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 4 + "s";
  heart.style.opacity = Math.random();

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

// spawn hearts continuously
setInterval(createHeart, 500);
</script>
