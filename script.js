// mobile menu
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.addEventListener("click", function () {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

// dark and light mode
const themeBtn = document.querySelector(".theme-btn");
const root = document.documentElement;

function updateThemeBtn() {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  themeBtn.setAttribute("aria-label", "Switch to " + next + " mode");
}

themeBtn.addEventListener("click", function () {
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try { sessionStorage.setItem("theme", theme); } catch (e) {}
  updateThemeBtn();
});

updateThemeBtn();

// product details (used on product.html)
const products = {
  "linen-shirt": {
    name: "Linen Shirt",
    price: "$13.99",
    image: "linen.jpg",
    alt: "Shirt",
    fabric: "Linen and cotton blend",
    text: "A relaxed shirt for days when the AC is not enough. It creases a little, and we think it looks better that way. Wear it open over a tee or buttoned up with pants."
  },
  "oversized-tee": {
    name: "Oversized Tee",
    price: "$7.99",
    image: "oversized_tee.jpg",
    alt: "Tee",
    fabric: "Heavy cotton jersey",
    text: "A plain tee with dropped shoulders and a thick neck rib. No print and no slogan, so it goes with almost everything you already own."
  },
  "straight-jeans": {
    name: "Straight Jeans",
    price: "$16.99",
    image: "straight_jeans.jpg",
    alt: "Jeans",
    fabric: "Cotton denim",
    text: "Not skinny, not baggy. The leg falls straight from the knee and sits neatly on sneakers or loafers."
  },
  "midi-dress": {
    name: "Black Midi Dress",
    price: "$19.99",
    image: "midi_dress.jpg",
    alt: "Dress",
    fabric: "Soft viscose knit",
    text: "One dress, many plans. Add flats for lunch or heels for dinner. The side slit makes it easy to walk in."
  },
  "matching-set": {
    name: "Matching Set",
    price: "$23.99",
    image: "matching-set.jpg",
    alt: "Set",
    fabric: "Cotton blend",
    text: "A matching top and pants for mornings when you do not want to think. Both pieces also work well on their own."
  },
  "wide-pants": {
    name: "Wide Leg Pants",
    price: "$15.99",
    image: "wide_leg.jpg",
    alt: "Pants",
    fabric: "Poly viscose",
    text: "High waist, front pleats and a full length leg. Smart enough for office and comfortable enough for a long train ride."
  },
  "leggings": {
    name: "High Rise Leggings",
    price: "$12.99",
    image: "leggings.jpg",
    alt: "Leggings",
    fabric: "Nylon spandex blend",
    text: "High waist leggings with mesh panels that keep you cool. Good for the gym, a run or a slow Sunday."
  },
  "sweatsuit": {
    name: "Sweatsuit Set",
    price: "$20.99",
    image: "sweatsuit.jpg",
    alt: "Sweatsuit",
    fabric: "Cotton fleece",
    text: "Hoodie and sweatpants in one easy set. Good for warm-ups, travel days and doing nothing at all."
  },
  "windbreaker": {
    name: "Windbreaker",
    price: "$21.99",
    image: "windbreaker.jpg",
    alt: "Windbreaker",
    fabric: "Lightweight nylon",
    text: "A light zip-up shell for windy runs and gray mornings. Packs down small enough for a gym bag."
  },
  "denim-jacket": {
    name: "Denim Jacket",
    price: "$22.99",
    image: "denim-jacket.jpg",
    alt: "Jacket",
    fabric: "Mid weight denim",
    text: "The jacket that stays on the back of your chair all winter. Two chest pockets, two side pockets and a regular fit."
  },
  "hoodie": {
    name: "Everyday Hoodie",
    price: "$14.99",
    image: "hoodie.jpg",
    alt: "Hoodie",
    fabric: "Brushed fleece",
    text: "Soft inside, plain outside. The hood holds its shape and the pocket fits your phone and both hands."
  },
  "knit-cardigan": {
    name: "Knit Cardigan",
    price: "$17.99",
    image: "knit_cardigan.jpg",
    alt: "Cardigan",
    fabric: "Acrylic wool blend",
    text: "A light layer for cold offices and late evenings. Slightly loose, with big buttons that are easy to open."
  }
};

const params = new URLSearchParams(window.location.search);
const productName = document.getElementById("product-name");

if (productName) {
  const id = params.get("item");
  const product = products[id];

  if (product) {
    const image = document.getElementById("product-img");
    image.src = "assest/" + product.image;
    image.alt = product.alt;
    productName.textContent = product.name;
    document.getElementById("product-price").textContent = product.price;
    document.getElementById("product-text").textContent = product.text;
    document.getElementById("product-fabric").textContent = product.fabric;
    document.getElementById("product-item").value = product.name;
    document.title = product.name + " | StyleZone 247";
  } else {
    // unknown item: go to the shop instead of showing the wrong product
    window.location.replace("shop.html");
  }
}

// fill the message when someone comes from a product page
const message = document.getElementById("message");

if (message && params.get("item")) {
  message.value = "Hi, I want to order: " + params.get("item") + ", size " + (params.get("size") || "M") + ".";
}

// forms open the visitor's email app, because this site has no backend
const form = document.querySelector(".mail-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let body = "";
    new FormData(form).forEach(function (value, key) {
      if (value) body += key + ": " + value + "\n";
    });

    form.querySelector(".form-msg").textContent = "Your email app should open now. Press send there to finish.";
    window.location.href = form.getAttribute("action") +
      "?subject=" + encodeURIComponent(form.dataset.subject) +
      "&body=" + encodeURIComponent(body);
  });
}
