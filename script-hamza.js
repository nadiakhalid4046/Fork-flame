// Wait for the page to load first
document.addEventListener("DOMContentLoaded", function () {

  // Print which nav link was clicked
  var navLinks = document.querySelectorAll("nav a");
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function () {
      console.log("Opening: " + this.textContent);
    });
  }

  // Get the current html file name
  var currentFile = window.location.pathname.split("/").pop();
  if (currentFile === "") {
    currentFile = "index.html";
  }

  // Highlight the active page link
  var pageLinks = document.querySelectorAll("nav a, .category-tabs a");
  for (var j = 0; j < pageLinks.length; j++) {
    var href = pageLinks[j].getAttribute("href");
    if (href === currentFile) {
      pageLinks[j].classList.add("active");
    }
  }

  // Only run this on reviews.html since it has the form
  var reviewForm = document.querySelector(".review-form");
  if (reviewForm) {
    reviewForm.addEventListener("submit", function (event) {
      event.preventDefault(); // stop the page from reloading

      var nameInput = reviewForm.querySelector("input[type='text']");
      var ratingSelect = reviewForm.querySelector("select");
      var commentInput = reviewForm.querySelector("textarea");

      var reviewerName = nameInput ? nameInput.value.trim() : "";
      var ratingValue = ratingSelect ? ratingSelect.value : "";
      var commentText = commentInput ? commentInput.value.trim() : "";

      // Check if anything is left empty
      if (reviewerName === "" || ratingValue === "" || commentText === "") {
        alert("Please fill in your name, rating, and review.");
        return;
      }

      // Show a quick thank you message and clear the form
      alert("Thanks, " + reviewerName + "! Your " + ratingValue + "-star review was recorded.");
      reviewForm.reset();
    });
  }

});