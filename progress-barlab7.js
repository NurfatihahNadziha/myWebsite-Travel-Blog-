document.addEventListener("DOMContentLoaded", function () {
  let progress = 0;
  const bar = document.getElementById("progress-bar");
  const button = document.getElementById("increase-progress");

  button.addEventListener("click", function () {
    if (progress < 100) {
      progress += 10;
      bar.style.width = progress + "%";
    }
  });
});
