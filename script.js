// Data arrays/objects for Oakridge Roasters
const roasts = [
  {
    id: "creekside",
    name: "Creekside House Blend",
    roastLevel: "medium",
    notes: "Milk chocolate, roasted almond, brown sugar",
    brewMethod: "Drip machines & moka pots",
    price: "$16"
  },
  {
    id: "highland",
    name: "Highland Reserve (Ethiopia)",
    roastLevel: "light",
    notes: "Bright citrus acidity and floral aroma",
    brewMethod: "Pour-over & Chemex",
    price: "$19"
  },
  {
    id: "ironwood",
    name: "Ironwood Espresso",
    roastLevel: "dark",
    notes: "Syrupy crema, dark cocoa, toasted caramel",
    brewMethod: "Espresso & milk drinks",
    price: "$18"
  }
];

const storageKeys = {
  favoriteRoast: "oakridgeFavoriteRoast",
  savedEmail: "oakridgeSavedEmail"
};

// --- Feature 1: Roast Filter & Saved Favorite (products.html) ---
function initProductsFeature() {
  const filterSelect = document.getElementById("roast-filter");
  const resultsContainer = document.getElementById("roast-results");
  const favoriteBanner = document.getElementById("favorite-banner");

  if (!filterSelect || !resultsContainer) return;

  function renderRoasts(selectedLevel) {
    const filtered = selectedLevel === "all"
      ? roasts
      : roasts.filter((item) => item.roastLevel === selectedLevel);

    const savedFavId = localStorage.getItem(storageKeys.favoriteRoast);
    resultsContainer.innerHTML = "";

    filtered.forEach((roast) => {
      const card = document.createElement("article");
      const isFav = roast.id === savedFavId;

      card.innerHTML = `
        <h3>${roast.name} (${roast.price})</h3>
        <p><strong>Roast Level:</strong> ${roast.roastLevel.toUpperCase()}</p>
        <p><strong>Tasting Notes:</strong> ${roast.notes}</p>
        <p><strong>Best For:</strong> ${roast.brewMethod}</p>
        <button type="button" class="fav-btn" data-id="${roast.id}">
          ${isFav ? "★ Saved as Favorite" : "☆ Save as Favorite"}
        </button>
      `;
      resultsContainer.appendChild(card);
    });

    attachFavoriteListeners(selectedLevel);
  }

  function attachFavoriteListeners(currentLevel) {
    const buttons = resultsContainer.querySelectorAll(".fav-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const roastId = btn.getAttribute("data-id");
        localStorage.setItem(storageKeys.favoriteRoast, roastId);
        updateFavoriteBanner();
        renderRoasts(currentLevel);
      });
    });
  }

  function updateFavoriteBanner() {
    if (!favoriteBanner) return;
    const savedId = localStorage.getItem(storageKeys.favoriteRoast);
    const match = roasts.find((r) => r.id === savedId);
    favoriteBanner.textContent = match
      ? `Your saved favorite roast: ${match.name} (${match.roastLevel} roast).`
      : "No favorite roast saved yet. Click 'Save as Favorite' on any coffee below.";
  }

  filterSelect.addEventListener("change", (event) => {
    renderRoasts(event.target.value);
  });

  updateFavoriteBanner();
  renderRoasts("all");
}

// --- Feature 2: Custom Form Validation & Pre-fill (contact.html) ---
function initContactForm() {
  const form = document.querySelector("form");
  if (!form) return;

  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const statusMsg = document.getElementById("form-status");

  // Restore saved email from localStorage if available
  const savedEmail = localStorage.getItem(storageKeys.savedEmail);
  if (savedEmail && emailInput) {
    emailInput.value = savedEmail;
  }

  function showError(input, message) {
    clearError(input);
    const err = document.createElement("span");
    err.className = "error-message";
    err.setAttribute("role", "alert");
    err.textContent = message;
    input.parentNode.appendChild(err);
    input.classList.add("input-error");
  }

  function clearError(input) {
    input.classList.remove("input-error");
    const existing = input.parentNode.querySelector(".error-message");
    if (existing) existing.remove();
  }

  function validateForm() {
    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 1. Name required & minimum length
    if (nameInput) {
      if (nameInput.value.trim().length < 2) {
        showError(nameInput, "Please enter your full name (at least 2 characters).");
        isValid = false;
      } else {
        clearError(nameInput);
      }
    }

    // 2. Email format validation
    if (emailInput) {
      if (!emailPattern.test(emailInput.value.trim())) {
        showError(emailInput, "Please enter a valid email address (example: name@domain.com).");
        isValid = false;
      } else {
        clearError(emailInput);
      }
    }

    // 3. Message minimum length
    if (messageInput) {
      if (messageInput.value.trim().length < 15) {
        showError(messageInput, "Please enter a message of at least 15 characters.");
        isValid = false;
      } else {
        clearError(messageInput);
      }
    }

    return isValid;
  }

  form.setAttribute("novalidate", "true");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (validateForm()) {
      if (emailInput) {
        localStorage.setItem(storageKeys.savedEmail, emailInput.value.trim());
      }
      if (statusMsg) {
        statusMsg.textContent = "Thank you! Your inquiry passed validation and your email has been remembered for next time.";
        statusMsg.style.color = "#6B3E26";
      }
      form.reset();
      if (emailInput) emailInput.value = localStorage.getItem(storageKeys.savedEmail) || "";
    } else if (statusMsg) {
      statusMsg.textContent = "Please fix the highlighted fields above before submitting.";
      statusMsg.style.color = "#991B1B";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initProductsFeature();
  initContactForm();
});
