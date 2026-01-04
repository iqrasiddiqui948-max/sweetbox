const heroSlides = document.querySelector('.hero-slides');
const heroDots = document.querySelectorAll('.hero-dot');
let heroIndex = 0;

function showHeroSlide(i) {
  heroSlides.style.transform = `translateX(-${i * 100}%)`;
  heroDots.forEach(dot => dot.classList.remove('active'));
  heroDots[i].classList.add('active');
  heroIndex = i;
}

heroDots.forEach((dot, i) => {
  dot.addEventListener('click', () => showHeroSlide(i));
});

setInterval(() => {
  heroIndex = (heroIndex + 1) % heroDots.length;
  showHeroSlide(heroIndex);
}, 4000);

let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = button.dataset.price;

    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();
    alert(name + " added to cart 🛒");
  });
});

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}
function addToCart(name, price) {
  const cartItems = document.getElementById("cart-items");

  const item = document.createElement("div");
  item.className = "cart-item";
  item.innerHTML = `
    <h3>${name}</h3>
    <p>Price: ₹${price}</p>
  `;

  cartItems.appendChild(item);
}


/* ================= TESTIMONIAL SLIDER ================= */


const slides = document.querySelector('.testimonial-cards');
const dots = document.querySelectorAll('.dot');
  const totalSlides = dots.length;
  let index = 0;
  let interval;

  function showSlide(i) {
    slides.style.transform = `translateX(-${i * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[i].classList.add('active');
    index = i;
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      showSlide(i);
      restartAutoSlide();
    });
  });

  function autoSlide() {
    index = (index + 1) % totalSlides;
    showSlide(index);
  }

  function startAutoSlide() {
    interval = setInterval(autoSlide, 4000);
  }

  function stopAutoSlide() {
    clearInterval(interval);
  }

  function restartAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
  }

  document.querySelector('.testimonial-slider')
    .addEventListener('mouseenter', stopAutoSlide);

  document.querySelector('.testimonial-slider')
    .addEventListener('mouseleave', startAutoSlide);

  startAutoSlide();
