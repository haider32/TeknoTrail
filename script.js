
const navbar = document.getElementById('navbar');

if (navbar) {
  const stickyOffset = navbar.offsetTop + 100;
  let stickyScheduled = false;
  function handleStickyNavbar() {
    if (stickyScheduled) return;
    stickyScheduled = true;
    requestAnimationFrame(() => {
      if (window.pageYOffset > stickyOffset) {
        navbar.classList.add('sticky');
      } else {
        navbar.classList.remove('sticky');
      }
      stickyScheduled = false;
    });
  }
  window.addEventListener('scroll', handleStickyNavbar, { passive: true });
}

const testimonials = [
  {
    img: 'https://images.unsplash.com/photo-1642364861013-2c33f2dcfbcf', 
    quote:
      'Amazing selection and fast shipping! Found exactly what I needed for my new setup.',
    author: 'Alex Johnson',
  },
  {
    img: 'https://images.unsplash.com/photo-1659353220441-9207b962a133',
    quote:
      'Highly recommended for anyone looking for smart networking solutions.',
    author: 'Maria Garcia',
  },
  {
    img: 'https://images.unsplash.com/photo-1733796941440-9935f13a1cec',
    quote:
      '"They simplified complex problems with smart solutions." Impressed with both the speed and accuracy of their work',
    author: 'David Smith',
  },
  {
    img: 'https://images.unsplash.com/photo-1700832161143-de261675534b', 
    quote:
      '"A reliable partner for all our networking needs." Their team knows exactly what they re doing.',
    author: 'Sam Lee',
  },
];

let currentSlide = 0;
const sliderContent = document.querySelector(
  '.testimonial-slider .slider-content'
);
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let autoSlideInterval; 

function renderSlider() {
  if (!sliderContent) return; 
  sliderContent.innerHTML = ''; 
  testimonials.forEach((testimonial, index) => {
    const slideDiv = document.createElement('div');
    slideDiv.classList.add('testimonial-slide', 'animate-on-scroll');

    slideDiv.innerHTML = `
                <img src="${testimonial.img}" alt="Customer ${testimonial.author}">
                <blockquote>"${testimonial.quote}"</blockquote>
                <p class="author">- ${testimonial.author}</p>
            `;
    sliderContent.appendChild(slideDiv);
  });        
}

function showSlide(index) {
  if (!sliderContent) return; 
  const slides = sliderContent.querySelectorAll('.testimonial-slide');
  if (slides.length === 0) return; 

  if (index >= slides.length) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide = index;
  }
 
  slides.forEach((slide) => slide.classList.remove('active'));
  
  slides[currentSlide].classList.add('active');
}

function startAutoSlide() {
  stopAutoSlide(); 
  autoSlideInterval = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 5000); 
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}


if (nextBtn && prevBtn) {
  nextBtn.addEventListener('click', () => {
    showSlide(currentSlide + 1);
    stopAutoSlide(); 
  });

  prevBtn.addEventListener('click', () => {
    showSlide(currentSlide - 1);
    stopAutoSlide();
  });
}

renderSlider(); 
showSlide(currentSlide); 
startAutoSlide(); 

const currentYearSpan = document.getElementById('currentYear');
if (currentYearSpan) {
  currentYearSpan.textContent = new Date().getFullYear();
}

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');

function changeNavOnScroll() {
  if (!navLinks || navLinks.length === 0) return; 

  let currentSection = '';
  const offset = navbar ? navbar.offsetHeight + 20 : 100;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (pageYOffset >= sectionTop - offset) {
      currentSection = section.getAttribute('id');
    }
  });

  if (
    window.innerHeight + window.pageYOffset >=
    document.body.offsetHeight - 50
  ) {
    const lastSection = sections[sections.length - 1];
    if (lastSection) currentSection = lastSection.id;
  }

  navLinks.forEach((link) => {
    link.classList.remove('active');
    const linkHref = link.getAttribute('href');
    if (linkHref === `#${currentSection}`) {
      link.classList.add('active');
    }
  });

  if (pageYOffset < sections[0].offsetTop - offset) {
    navLinks.forEach((link) => link.classList.remove('active'));
    const homeLink = document.querySelector(
      '.navbar-nav .nav-link[href="#hero"]'
    );
    if (homeLink) homeLink.classList.add('active');
  }
}
window.addEventListener('scroll', changeNavOnScroll, { passive: true });
changeNavOnScroll();

 function showProductModal(name, img, desc, price, buyLink, specs = []) {
  document.getElementById('modalProductName').textContent = name;
  document.getElementById('modalProductImage').src = img;
  document.getElementById('modalProductDesc').textContent = desc;
  document.getElementById('modalProductPrice').textContent = price;
  document.getElementById('modalBuyLink').href = buyLink;

  const specList = document.getElementById('modalProductSpecs');
  specList.innerHTML = '';
  specs.forEach(spec => {
    const li = document.createElement('li');
    li.innerHTML = `<i class="fas fa-check-circle text-success me-2"></i>${spec}`;
    specList.appendChild(li);
  });

  const modal = new bootstrap.Modal(document.getElementById('productModal'));
  modal.show();
  
}

const animatedElements = document.querySelectorAll('.animate-on-scroll');
let animRafScheduled = false;
function handleScrollAnimation() {
  if (animRafScheduled) return;
  animRafScheduled = true;
  requestAnimationFrame(() => {
    const triggerBottom = window.innerHeight * 0.85;
    animatedElements.forEach((el) => {
      const boxTop = el.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        el.classList.add('visible');
      } else {
        el.classList.remove('visible');
      }
    });
    animRafScheduled = false;
  });
}

window.addEventListener('scroll', handleScrollAnimation, { passive: true });
window.addEventListener('load', handleScrollAnimation);


let cart = [];

function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartDisplay();
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartDisplay();
}
function increaseQty(name) {
  const item = cart.find(i => i.name === name);
  if (item) {
    item.qty++;
    updateCartDisplay();
  }
}

function decreaseQty(name) {
  const item = cart.find(i => i.name === name);
  if (item && item.qty > 1) {
    item.qty--;
  } else {
    cart = cart.filter(i => i.name !== name);
  }
  updateCartDisplay();
}


function updateCartDisplay() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const mobileCartCount = document.getElementById("mobile-cart-count");
  const cartTotal = document.getElementById("cart-total");
  const checkoutLink = document.getElementById("checkout-whatsapp");
  const checkoutEmailBtn = document.getElementById("checkout-email");
  const cartError = document.getElementById("cartError");

  cartItems.innerHTML = '';
  let total = 0;
  let count = 0;
  let message = "Hi, I want to buy:%0A";

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <h6 class="mb-1">${item.name}</h6>
          <p class="mb-1 small text-muted">AED ${item.price} x ${item.qty} = <strong>AED ${item.price * item.qty}</strong></p>
        </div>
        <div class="d-flex align-items-center gap-1">
          <button class="qty-btn" onclick="event.stopPropagation(); decreaseQty('${item.name}')">−</button>
          <span class="mx-1">${item.qty}</span>
          <button class="qty-btn" onclick="event.stopPropagation(); increaseQty('${item.name}')">+</button>
          <button class="remove-btn" onclick="event.stopPropagation(); removeFromCart('${item.name}')">&times;</button>
        </div>
      </div>
    `;

    cartItems.appendChild(li);
    message += `• ${item.name} (x${item.qty}) - AED ${item.price * item.qty}%0A`;
  });

  cartCount.textContent = count;
  if (mobileCartCount) mobileCartCount.textContent = count;

  cartTotal.textContent = `Total: AED ${total}`;
  checkoutLink.href = `https://wa.me/918726879756?text=${message}Total: AED ${total}`;

  const hasItems = count > 0;
  if (checkoutLink) {
    checkoutLink.classList.toggle("disabled", !hasItems);
    checkoutLink.style.pointerEvents = hasItems ? "auto" : "none";
    checkoutLink.style.opacity = hasItems ? "1" : "0.6";
  }
  if (checkoutEmailBtn) {
    checkoutEmailBtn.classList.toggle("disabled", !hasItems);
    checkoutEmailBtn.style.pointerEvents = hasItems ? "auto" : "none";
    checkoutEmailBtn.style.opacity = hasItems ? "1" : "0.6";
  }
  if (cartError) {
    cartError.classList.add("d-none");
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const whatsappBtn = document.getElementById('checkout-whatsapp');
  const emailBtn = document.getElementById('checkout-email');
  const cartError = document.getElementById('cartError');

  function showCartErrorIfEmpty(e) {
    const totalCount = document.getElementById('cart-count');
    const count = parseInt(totalCount?.textContent || '0', 10);
    if (count <= 0) {
      e.preventDefault();
      if (cartError) {
        cartError.textContent = 'No products added.';
        cartError.classList.remove('d-none');
      } else {
        alert('No products added.');
      }
    }
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', showCartErrorIfEmpty);
  }
  if (emailBtn) {
    emailBtn.addEventListener('click', showCartErrorIfEmpty);
    emailBtn.addEventListener('click', (e) => {
      const totalCount = document.getElementById('cart-count');
      const count = parseInt(totalCount?.textContent || '0', 10);
      if (count > 0) {
        showCODModal();
      }
    });
  }
});

// disable checkout when items are 0
// if (count === 0) {
//   checkoutLink.href = "#";
//   checkoutLink.classList.add("disabled");
//   checkoutLink.style.pointerEvents = "none";
//   checkoutLink.style.opacity = "0.5";
// } else {
//   checkoutLink.href = `https://wa.me/918726879756?text=${message}Total: AED ${total}`;
//   checkoutLink.classList.remove("disabled");
//   checkoutLink.style.pointerEvents = "auto";
//   checkoutLink.style.opacity = "1";
// }



// function openCartSidebar() {
//   document.getElementById("cart-sidebar").classList.add("open");
// }
// function openCartSidebar() {
//   const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
//   cartModal.show();
// }
// document.addEventListener("click", function (event) {
//   const toggle = document.getElementById("cartDropdownToggle");
//   const dropdown = document.getElementById("cartDropdown");
//   if (!toggle.contains(event.target) && !dropdown.contains(event.target)) {
//     dropdown.classList.remove("show");
//   }
// });
function positionCartDropdown(anchorEl) {
  const dropdown = document.getElementById("cartDropdown");
  if (!dropdown || !anchorEl) return;

  const rect = anchorEl.getBoundingClientRect();

  dropdown.style.position = "fixed";
  dropdown.style.top = `${rect.bottom + 8}px`;
  dropdown.style.left = "auto";
  dropdown.style.right = "auto";

  const dropdownWidth = Math.min(300, window.innerWidth - 16);
  let left = rect.right - dropdownWidth;
  if (left < 8) left = 8;
  dropdown.style.transform = "none";
  dropdown.style.width = `${dropdownWidth}px`;
  dropdown.style.left = `${left}px`;
}

function toggleCartDropdown(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const dropdown = document.getElementById("cartDropdown");
  if (!dropdown) return;

  const anchor = (event && event.currentTarget) || document.getElementById("cartDropdownToggle") || document.getElementById("cartDropdownToggleMobile");
  positionCartDropdown(anchor);
  dropdown.classList.toggle("show");
}

// Close cart if clicking outside
document.addEventListener("click", function (event) {
  const dropdownDesktop = document.getElementById("cartDropdown");
  const dropdownMobile = document.getElementById("cartDropdownMobile");
  const desktopToggle = document.getElementById("cartDropdownToggle");
  const mobileToggle = document.getElementById("cartDropdownToggleMobile");

  const clickedInsideCart =
    (dropdownDesktop && dropdownDesktop.contains(event.target)) ||
    (dropdownMobile && dropdownMobile.contains(event.target));

  const clickedToggle =
    (desktopToggle && desktopToggle.contains(event.target)) ||
    (mobileToggle && mobileToggle.contains(event.target));

  if (!clickedInsideCart && !clickedToggle) {
    dropdownDesktop && dropdownDesktop.classList.remove("show");
    dropdownMobile && dropdownMobile.classList.remove("show");
  }
});

// Attach event listeners for both icons
// Attach event listeners for both icons
document.addEventListener("DOMContentLoaded", function () {
  const mobileCartIcon = document.getElementById("cartDropdownToggleMobile");
  const desktopCartToggle = document.getElementById("cartDropdownToggle");
  [mobileCartIcon, desktopCartToggle].forEach((el) => {
    if (!el) return;
    el.addEventListener("click", toggleCartDropdown);
    el.addEventListener("touchstart", toggleCartDropdown);
  });
  window.addEventListener("resize", () => {
    const dropdown = document.getElementById("cartDropdown");
    if (dropdown && dropdown.classList.contains("show")) {
      const anchor = document.getElementById("cartDropdownToggle") || document.getElementById("cartDropdownToggleMobile");
      positionCartDropdown(anchor);
    }
  });
});








window.addEventListener("load", () => {
  document.getElementById("preloader").style.display = "none";
});

function openCartSidebar() {
  const dropdown = document.getElementById("cartDropdown");
  if (!dropdown) return;
  const anchor = document.getElementById("cartDropdownToggleMobile") || document.getElementById("cartDropdownToggle");
  positionCartDropdown(anchor);
  dropdown.classList.add("show");
}

// const phrases = [

//   "Smarter Networks.",
//   "Stronger Security.",
//   "Seamless Connectivity."
// ];
// let i = 0, j = 0, currentPhrase = "", isDeleting = false;
// const el = document.getElementById("typed-headline");

// function type() {
//   const fullPhrase = phrases[i];

//   if (!isDeleting && j <= fullPhrase.length) {
//     currentPhrase = fullPhrase.substring(0, j++);
//   } else if (isDeleting && j >= 0) {
//     currentPhrase = fullPhrase.substring(0, j--);
//   }

//   el.textContent = currentPhrase;

//   if (!isDeleting && j === fullPhrase.length + 1) {
//     isDeleting = true;
//     setTimeout(type, 1500); // Pause before deleting
//     return;
//   }

//   if (isDeleting && j === -1) {
//     isDeleting = false;
//     i = (i + 1) % phrases.length;
//     setTimeout(type, 500);
//     return;
//   }

//   setTimeout(type, isDeleting ? 50 : 100);
// }

// type();


const phrases = [
  "Smarter Networks.",
  "Stronger Security.",
  "Seamless Connectivity."
];
let phraseIndex = 0;
let charIndex = 0;
let currentPhraseText = "";
let isDeleting = false;
const typedTextElement = document.getElementById("typed-text");

function type() {
  const fullPhrase = phrases[phraseIndex];

  if (!isDeleting && charIndex <= fullPhrase.length) {
    currentPhraseText = fullPhrase.substring(0, charIndex++);
  } else if (isDeleting && charIndex >= 0) {
    currentPhraseText = fullPhrase.substring(0, charIndex--);
  }

  typedTextElement.textContent = currentPhraseText;

  if (!isDeleting && charIndex === fullPhrase.length + 1) {
    isDeleting = true;
    setTimeout(type, 1500); // Pause before deleting
    return;
  }

  if (isDeleting && charIndex === -1) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(type, 500);
    return;
  }

  setTimeout(type, isDeleting ? 40 : 90);
}

type();


function showSuggestions(query) {
  const isMobileSearch = document.activeElement && document.activeElement.id === 'productSearchMobile';
  const suggestionsBox = isMobileSearch
    ? document.getElementById("searchSuggestionsMobile")
    : document.getElementById("searchSuggestions");

  suggestionsBox.innerHTML = "";
  const input = query.trim().toLowerCase();

  if (!input) {
    suggestionsBox.style.display = "none";
    return;
  }

  const productCards = document.querySelectorAll(".product-card");
  let hasMatch = false;

  productCards.forEach((card) => {
    const name = card.querySelector(".card-title")?.textContent.toLowerCase() || "";
    const category = card.closest("section")?.querySelector("h2")?.textContent.toLowerCase() || "";

    if (name.includes(input) || category.includes(input)) {
      const li = document.createElement("li");
      li.textContent = name;
      li.onclick = () => {
        const inputBox = document.getElementById("productSearch") || document.getElementById("productSearchMobile");
        inputBox.value = name;
        suggestionsBox.style.display = "none";
        filterProducts();
      };
      suggestionsBox.appendChild(li);
      hasMatch = true;
    }
  });

  if (!hasMatch) {
    const li = document.createElement("li");
    li.textContent = "No product found";
    li.className = "text-danger";
    suggestionsBox.appendChild(li);
  }

  suggestionsBox.style.display = "block";
}


function searchOnEnter(event) {
  event.preventDefault();
  filterProducts();
  const ss = document.getElementById("searchSuggestions");
  const ssm = document.getElementById("searchSuggestionsMobile");
  if (ss) ss.style.display = "none";
  if (ssm) ssm.style.display = "none";
}
function filterProducts() {
  const input = document.getElementById("productSearch");
  const filter = input.value.toLowerCase();

  const productCards = document.querySelectorAll(".product-card");
  let matches = 0;
  let firstMatchElement = null;

  productCards.forEach(card => {
    const title = card.querySelector(".card-title")?.textContent.toLowerCase() || "";
    const desc = card.querySelector(".card-text")?.textContent.toLowerCase() || "";
    const category = card.closest("section")?.querySelector("h2")?.textContent.toLowerCase() || "";

    const match = title.includes(filter) || desc.includes(filter) || category.includes(filter);
    const col = card.closest(".col-lg-3, .col-md-6, .col-6");

    if (col) {
      col.style.display = match ? "" : "none";
      if (match) {
        if (!firstMatchElement) firstMatchElement = col;
        matches++;
      }
    }
  });

  const notFound = document.getElementById("noProductFound");
  if (notFound) notFound.remove();

  if (matches === 0) {
    const notFoundDiv = document.createElement("div");
    notFoundDiv.id = "noProductFound";
    notFoundDiv.className = "text-center text-danger mt-4 w-100";
    notFoundDiv.innerHTML = "<h5>No products found.</h5>";

    const container = document.querySelector("#products .row, #Firewall .row");
    if (container) container.appendChild(notFoundDiv);
  }

  // ✅ Scroll to first matching product
  if (firstMatchElement) {
    firstMatchElement.scrollIntoView({ behavior: "smooth", block: "center" });

    // ✅ Optional: temporary highlight
    firstMatchElement.classList.add("highlight-product");
    setTimeout(() => {
      firstMatchElement.classList.remove("highlight-product");
    }, 2000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    const viewButton = card.querySelector('button[onclick^="showProductModal"]');

    if (viewButton) {
      card.style.cursor = 'pointer';
      card.addEventListener('click', (e) => {
        // Avoid double-trigger when clicking on interactive children
        const target = e.target;
        if (target && (target.tagName === 'BUTTON' || target.closest('button'))) return;
        viewButton.click();
      });
    }
  });
});


// function showCODModal() {
//   const codModal = new bootstrap.Modal(document.getElementById("codModal"));
//   codModal.show();
// }

// function submitCOD(event) {
//   event.preventDefault();

//   const name = document.getElementById("codName").value.trim();
//   const phone = document.getElementById("codPhone").value.trim();
//   const address = document.getElementById("codAddress").value.trim();

//   if (!name || !phone || !address) {
//     alert("Please fill in all fields.");
//     return;
//   }

//   let message = `Cash on Delivery Order:%0A%0A*Name:* ${name}%0A*Phone:* ${phone}%0A*Address:* ${address}%0A%0A*Order Details:*%0A`;

//   let total = 0;
//   cart.forEach(item => {
//     total += item.price * item.qty;
//     message += `• ${item.name} (x${item.qty}) - AED ${item.price * item.qty}%0A`;
//   });

//   message += `%0A*Total Amount:* AED ${total}`;

//   const whatsappLink = `https://wa.me/918726879756?text=${message}`;
//   window.open(whatsappLink, "_blank");
// }
function showCODModal() {
  const modal = new bootstrap.Modal(document.getElementById('codModal'));
  modal.show();
}

function submitCODOrder() {
  const name = document.getElementById('codName').value.trim();
  const email = document.getElementById('codEmail').value.trim();
  const phone = document.getElementById('codPhone').value.trim();
  const address = document.getElementById('codAddress').value.trim();

  if (!name || !email || !phone || !address) {
    alert('Please fill in all fields.');
    return;
  }

  let orderDetails = "Cash on Delivery Order:%0A";
  let total = 0;

  cart.forEach(item => {
    orderDetails += `• ${item.name} (x${item.qty}) - AED ${item.price * item.qty}%0A`;
    total += item.price * item.qty;
  });

  orderDetails += `%0ATotal: AED ${total}`;
  orderDetails += `%0A%0ACustomer Info:%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0AAddress: ${address}`;

  const mailtoLink = `mailto:sales@teknotrail.com?subject=COD Order from ${name}&body=${orderDetails}`;
  window.location.href = mailtoLink;

  const modal = bootstrap.Modal.getInstance(document.getElementById('codModal'));
  modal.hide();
}


