document.addEventListener("DOMContentLoaded", function () {
  const btn = document.querySelector(".collapsible");
  const content = document.querySelector(".content-box");

  btn.addEventListener("click", function () {
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });
});
