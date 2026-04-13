history.scrollRestoration = "manual";

console.log("Good Clothing website JS loaded.");

document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const header = document.querySelector("header");
  const cartBtn = document.getElementById("cart-btn");
  const cartModal = document.getElementById("cart-modal");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartCount = document.getElementById("cart-count");
  const productGrid = document.getElementById("product-grid");
  const filters = document.getElementById("filters");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartSubtotal = document.getElementById("cart-subtotal");
  const testimonialsGrid = document.querySelector(".testimonial-grid");
  const collectionTitle = document.getElementById("collection-title");
  const summaryCartItems = document.getElementById("summary-cart-items");

  // --- Dummy Data ---
  const products = [
    {
      id: 1,
      name: "Vintage Denim Jacket",
      price: 85.0,
      collection: "vintage",
      image:
        "https://images.unsplash.com/photo-1543087902-3847411c56f3?q=80&w=1887",
    },
    {
      id: 2,
      name: "Classic White Tee",
      price: 25.0,
      collection: "b2bd",
      image:
        "https://images.unsplash.com/photo-1581655353564-df123a164d2b?q=80&w=1887",
    },
    {
      id: 3,
      name: "Smile Graphic Hoodie",
      price: 65.0,
      collection: "smile",
      image:
        "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?q=80&w=1887",
    },
    {
      id: 4,
      name: "Retro Windbreaker",
      price: 75.0,
      collection: "vintage",
      image:
        "https://images.unsplash.com/photo-1563240629-5431aff52b53?q=80&w=1887",
    },
    {
      id: 5,
      name: "Essential Black Jeans",
      price: 90.0,
      collection: "b2bd",
      image:
        "https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=1887",
    },
    {
      id: 6,
      name: "Happy Dayz Tee",
      price: 30.0,
      collection: "smile",
      image:
        "https://images.unsplash.com/photo-1576551335133-8a6dea459afe?q=80&w=2070",
    },
    {
      id: 7,
      name: "80s Style Corduroys",
      price: 70.0,
      collection: "vintage",
      image:
        "https://images.unsplash.com/photo-1614745529436-fce76a70a369?q=80&w=1887",
    },
    {
      id: 8,
      name: "Minimalist Crewneck",
      price: 55.0,
      collection: "b2bd",
      image:
        "https://images.unsplash.com/photo-1620799140408-edc6d5f9650d?q=80&w=1972",
    },
  ];

  const testimonials = [
    {
      stars: 5,
      text: "Amazing quality! My second time buying, and I'm just as impressed as the first. Fast shipping and great service. I'll definitely shop again.",
      author: "Jenny Wilson",
      status: "Verified Buyer",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      stars: 5,
      text: "The clothes fit perfectly, the fabric is great, and the designs are even better in person. Super fast, and the customer service was so helpful.",
      author: "Wade Warren",
      status: "Verified Buyer",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      stars: 4,
      text: "The shipping was quick, and the packaging was so friendly. I'm beyond impressed and will definitely be shopping here again! Super fast delivery.",
      author: "Kristin Watson",
      status: "Verified Buyer",
      avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    },
  ];

  let cart = JSON.parse(localStorage.getItem("good-clothing-cart")) || [];

  // --- Functions ---

  // Render Products in Grid
  const renderProducts = (filteredProducts) => {
    if (!productGrid) return;
    setTimeout(() => {
      // Simulate loading
      productGrid.innerHTML = "";
      const productsToRender = filteredProducts || products;

      productsToRender.forEach((product) => {
        const productCard = document.createElement("div");
        productCard.className = "product-card fade-in-up"; // Add animation class
        productCard.innerHTML = `
                <div class="product-image" style="background-image: url('${
                  product.image
                }');"></div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="add-to-cart-btn" data-id="${
                      product.id
                    }">Add to Cart</button>
                </div>
            `;
        productGrid.appendChild(productCard);
      });
      // Trigger animation for newly added cards
      observeAnimatedElements();
    }, 800);
  };

  // Render Items in Cart Modal
  const renderCart = () => {
    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="cart-empty-msg">Your cart is empty.</p>';
    } else {
      cart.forEach((item) => {
        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";
        cartItem.innerHTML = `
                    <div class="cart-item-img" style="background-image: url('${
                      item.image
                    }');"></div>
                    <div class="cart-item-info">
                        <span class="cart-item-name">${item.name}</span>
                        <span class="cart-item-price">$${item.price.toFixed(
                          2
                        )}</span>
                        <span class="cart-item-quantity">Quantity: ${
                          item.quantity
                        }</span>
                    </div>
                    <button class="cart-item-remove" data-id="${
                      item.id
                    }">&times;</button>
                `;
        cartItemsContainer.appendChild(cartItem);
      });
    }

    // Update count and subtotal
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? "flex" : "none";
    cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  };

  const renderTestimonials = () => {
    if (!testimonialsGrid) return; // Only run on homepage
    setTimeout(() => {
      // Simulate loading
      testimonialsGrid.innerHTML = "";
      testimonials.forEach((testimonial) => {
        const card = document.createElement("div");
        card.className = "testimonial-card fade-in-up"; // Add animation class

        let starsHTML = "";
        for (let i = 0; i < 5; i++) {
          starsHTML += `<span>${
            i < testimonial.stars ? "&#9733;" : "&#9734;"
          }</span>`;
        }

        card.innerHTML = `
        <div>
          <div class="card-top-decoration">
            <span class="stub-line"></span>
            <div class="testimonial-stars">${starsHTML}</div>
            <span class="stub-line"></span>
          </div>
          <p class="testimonial-text">${testimonial.text}</p>
        </div>
        <div class="testimonial-meta">
          <div class="testimonial-author">
            ${testimonial.author}
            <span>${testimonial.status}</span>
          </div>
        </div>
      `;
        testimonialsGrid.appendChild(card);
      });
      // Trigger animation for newly added cards
      observeAnimatedElements();
    }, 1000);
  };

  const updateCart = () => {
    renderCart();
    // Save cart to local storage whenever it's updated
    localStorage.setItem("good-clothing-cart", JSON.stringify(cart));
  };

  // Add Item to Cart
  const addToCart = (productId) => {
    const product = products.find((p) => p.id === productId);
    const cartItem = cart.find((item) => item.id === productId);

    if (cartItem) {
      cartItem.quantity++;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    updateCart();
  };

  // Remove Item from Cart
  const removeFromCart = (productId) => {
    cart = cart.filter((item) => item.id !== productId);
    updateCart();
  };

  const renderCheckoutSummary = () => {
    if (!summaryCartItems) return; // Only run on checkout page

    summaryCartItems.innerHTML = "";
    if (cart.length === 0) {
      summaryCartItems.innerHTML = "<p>No items in cart.</p>";
      return;
    }

    let subtotal = 0;
    cart.forEach((item) => {
      const itemElement = document.createElement("div");
      itemElement.className = "summary-cart-item";
      itemElement.innerHTML = `
              <div class="summary-item-img" style="background-image: url('${
                item.image
              }')"></div>
              <div class="summary-item-info">
                  <div class="summary-item-name">${item.name}</div>
                  <div class="summary-item-quantity">Qty: ${item.quantity}</div>
              </div>
              <div class="summary-item-price">$${(
                item.price * item.quantity
              ).toFixed(2)}</div>
          `;
      summaryCartItems.appendChild(itemElement);
      subtotal += item.price * item.quantity;
    });

    const shipping = 10;
    const total = subtotal + shipping;

    document.getElementById(
      "summary-subtotal"
    ).textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById(
      "summary-shipping"
    ).textContent = `$${shipping.toFixed(2)}`;
    document.getElementById("summary-total").textContent = `$${total.toFixed(
      2
    )}`;
  };

  // --- Event Listeners ---

  // Open/Close Cart Modal
  cartBtn.addEventListener("click", () => cartModal.classList.add("open"));
  closeCartBtn.addEventListener("click", () =>
    cartModal.classList.remove("open")
  );
  cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) {
      cartModal.classList.remove("open");
    }
  });

  // Product Filtering and Navigation
  if (filters) {
    filters.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") {
        const collection = e.target.dataset.collection;

        if (collection === "all") {
          document
            .querySelector(".filter-btn.active")
            .classList.remove("active");
          e.target.classList.add("active");
          renderProducts(products); // Render all on homepage
        } else {
          // Navigate to collections page with query param
          window.location.href = `collections.html?collection=${collection}`;
        }
      }
    });
  }

  // --- Page Specific Logic ---
  const pageUrl = new URL(window.location.href);
  const pathname = window.location.pathname;

  if (pathname.includes("collections.html")) {
    const collectionParam = pageUrl.searchParams.get("collection");
    // We are on the collections.html page
    const filtered = products.filter((p) => p.collection === collectionParam);
    if (collectionTitle) {
      collectionTitle.textContent = `${
        collectionParam.charAt(0).toUpperCase() + collectionParam.slice(1)
      } Collection`;
    }
    renderProducts(filtered);
  } else if (pathname.includes("shop.html")) {
    // We are on the shop.html page
    renderProducts(products); // Render all products
  } else if (pathname.includes("checkout.html")) {
    renderCheckoutSummary();
  } else {
    // We are on the index.html page
    renderTestimonials();
  }

  // Add to Cart / Remove from Cart
  document.body.addEventListener("click", (e) => {
    // Use .closest to handle clicks on child elements of the button
    const clickedCartBtn = e.target.closest(".cart-btn-header");
    if (clickedCartBtn) {
      cartModal.classList.add("open");
    }

    if (e.target.classList.contains("add-to-cart-btn")) {
      const productId = parseInt(e.target.dataset.id);
      addToCart(productId);
      // Optional: show quick confirmation
      e.target.textContent = "Added!";
      setTimeout(() => {
        e.target.textContent = "Add to Cart";
      }, 1000);
    }

    if (e.target.classList.contains("cart-item-remove")) {
      const productId = parseInt(e.target.dataset.id);
      removeFromCart(productId);
    }

    if (e.target.classList.contains("btn-checkout")) {
      window.location.href = "checkout.html";
    }
  });

  // Smooth Scrolling for nav links
  document.querySelectorAll('nav a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    });
  });

  // --- Initial Load ---
  updateCart();

  // --- Intersection Observer for Animations ---
  let observer;
  const observeAnimatedElements = () => {
    const animatedElements = document.querySelectorAll(".fade-in-up");

    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1,
    };

    if (observer) observer.disconnect();

    observer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, options);

    animatedElements.forEach((el) => {
      observer.observe(el);
    });
  };

  observeAnimatedElements(); // Initial call for static content
});
