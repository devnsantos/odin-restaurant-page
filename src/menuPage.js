import { createCards } from "./createCards";
import hamburger from "./assets/hamburger.png"
import cheeseburger from "./assets/cheeseburger.png";
import baconCheeseburger from "./assets/baconcheeseburger.png"
import fries from "./assets/fries.png";
import onionRings from "./assets/onionrings.png";
import smalldrink from "./assets/smalldrink.png"
import mediumdrink from "./assets/mediumdrink.png"
import largedrink from "./assets/largedrink.png"

function menuPage() {
    const menuDiv = document.createElement("div");
    menuDiv.classList.add("menu", "page-content")
    menuDiv.dataset.tabContent = "menu";

    const burgers = [ {picture: hamburger, title: "The Hamburger", info: "The stuff that is usually in a hamburger."}, { picture: cheeseburger, title: "The Cheeseburger", info: "Everything in The Hamburger, but with Cheese. Extra cheese costs extra."}, {picture: baconCheeseburger, title: "The Bacon Cheeseburger", info: "The best of both The Hamburger and The Cheeseburger, Bacon on the side. If you'd like Bacon in the burger, costs extra."}]
    const sides = [{picture: fries, title: "The Fries", info: "Fried Potatoes"}, {picture: onionRings, title: "Onion Rings", info: "Fried Onions"}]
    const beverages = [{picture: smalldrink, title: "Small Drink", info: "Everything you love in a diet-friendly size"}, {picture: mediumdrink, title:"Medium Drink", info: "Less diet-friendly, unless you get diet soda"
    },{picture: largedrink, title: "Large Drink", info: "Disclaimer: Not a diet-friendly option."}]

function createMenuSection({ title, items, headerClass = "menu-header" }) {
  // Section wrapper
  const sectionDiv = document.createElement("div");
  sectionDiv.classList.add("item-div");

  // Header
  const header = document.createElement("h1");
  header.textContent = title;
  header.classList.add(headerClass);
  sectionDiv.append(header);

  // Card container
  const cardContainer = document.createElement("div");
  cardContainer.classList.add("card-container");
  sectionDiv.append(cardContainer);

  // Cards
  items.forEach(item => {
    cardContainer.append(createCards(item));
  });

  return sectionDiv;
}

menuDiv.append(
    createMenuSection({title: "Burgers", items: burgers, headerClass:"burger-header"}),
    createMenuSection({title: "Sides", items: sides, headerClass:"sides-header"}),
    createMenuSection({title: "Beverages", items: beverages, headerClass:"beverage-header"})
)

    // //Burgers Section
    // const burgerDiv = document.createElement("div");
    // burgerDiv.classList.add("item-div")
    // burgerDiv.append(burgerHeader);

    // const burgerCardContainer = document.createElement("div");
    // burgerCardContainer.classList.add("card-container");
    // burgerDiv.append(burgerCardContainer);

    // burgers.forEach(item => {
    //     burgerCardContainer.append(createCards(item))
    // });
    


    // menuDiv.append(burgerHeader)
    // menuDiv.append(burgerDiv)

    return menuDiv;
}

export {menuPage};
