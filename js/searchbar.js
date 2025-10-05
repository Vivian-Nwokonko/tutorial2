
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const cartItems = document.querySelectorAll(".cart-item");

  function filterCartItems() {
    const filter = searchInput.value.toLowerCase();
    cartItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(filter) ? "block" : "none";
    });
  }

  // Trigger search when button is clicked
  searchButton.addEventListener("click", filterCartItems);

  // Also allow pressing "Enter" to trigger search
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      e.preventDefault(); // prevent form submission or page refresh
      filterCartItems();
    }
  });
