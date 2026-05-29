const swatches = document.querySelectorAll(".swatch");
const sizes = document.querySelectorAll(".sizes button");
const selectedColor = document.querySelector("#selectedColor");
const selectedSize = document.querySelector("#selectedSize");
const heroShoe = document.querySelector("#heroShoe");
const productShoe = document.querySelector("#productShoe");
const minusQty = document.querySelector("#minusQty");
const plusQty = document.querySelector("#plusQty");
const qtyValue = document.querySelector("#qtyValue");
const addToBag = document.querySelector("#addToBag");
const bagCount = document.querySelector("#bagCount");
const bagStatus = document.querySelector("#bagStatus");

let quantity = 1;
let bagItems = 0;
let chosenSize = "";
let chosenColor = "Black / Copper";

const updateShoeImage = (image, color) => {
  [heroShoe, productShoe].forEach((shoe) => shoe.classList.add("is-changing"));

  window.setTimeout(() => {
    [heroShoe, productShoe].forEach((shoe) => {
      shoe.src = image;
      shoe.alt = shoe.id === "heroShoe"
        ? `Coppers Forge 01 sneaker in ${color}`
        : `Side view of Coppers Forge 01 in ${color}`;
      shoe.classList.remove("is-changing");
    });
  }, 140);
};

swatches.forEach((swatch) => {
  swatch.addEventListener("click", () => {
    swatches.forEach((item) => item.classList.remove("is-active"));
    swatch.classList.add("is-active");
    chosenColor = swatch.dataset.color;
    selectedColor.textContent = chosenColor;
    updateShoeImage(swatch.dataset.image, chosenColor);
  });
});

sizes.forEach((size) => {
  size.addEventListener("click", () => {
    sizes.forEach((item) => item.classList.remove("is-active"));
    size.classList.add("is-active");
    chosenSize = size.dataset.size;
    selectedSize.textContent = `US ${chosenSize}`;
    bagStatus.textContent = "Free city shipping on the first drop.";
  });
});

minusQty.addEventListener("click", () => {
  quantity = Math.max(1, quantity - 1);
  qtyValue.textContent = quantity;
});

plusQty.addEventListener("click", () => {
  quantity = Math.min(9, quantity + 1);
  qtyValue.textContent = quantity;
});

addToBag.addEventListener("click", () => {
  if (!chosenSize) {
    bagStatus.textContent = "Choose a size before adding Forge 01 to your bag.";
    selectedSize.textContent = "Select";
    return;
  }

  bagItems += quantity;
  bagCount.textContent = bagItems;
  bagStatus.textContent = `${quantity} x Forge 01 ${chosenColor} in US ${chosenSize} added to your bag.`;
});
