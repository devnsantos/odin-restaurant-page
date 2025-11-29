import "./styles.css";
import { homePage } from "./homePage.js";
import {menuPage} from "./menuPage.js";
import { contactPage } from "./contactPage.js";
/* 
Restaurant will have a header navigation, The home page will be titled Menu instead.
Restaurant colors will be Orange, Blue and White.
Menu page will have a sidebar for navigating 3 categories. Wings, Sides, Drinks. 
Each category will have menu cards. 
    1. Menu cards will have a picture, short description, price, and an add to cart button.
    2. We will need an array to list the items.
    3.
Use tab browsing, each button will have it's own related div that gets appended or removed from the dom on click.
    1. Create the tab switching function for navigation. 

*/

function page() {
  const contentDiv = document.getElementById("content");

  // Add tab contents to the DOM
  contentDiv.append(homePage());
  contentDiv.append(menuPage());
  contentDiv.append(contactPage())


  // Run tab switching logic immediately
  const navItems = document.querySelectorAll(".nav-item");
  const pageContents = document.querySelectorAll(".page-content");

  navItems.forEach(button => {
    button.addEventListener("click", () => {
      const targetTab = button.dataset.tab;

      // Remove active from all buttons + content
      navItems.forEach(btn => btn.classList.remove("active"));
      pageContents.forEach(content => content.classList.remove("active"));

      // Activate selected button
      button.classList.add("active");

      // Find matching tab content
      const targetContent = document.querySelector(
        `.page-content[data-tab-content="${targetTab}"]`
      );

      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });

const heroToMenu = document.querySelector(".hero-menu-btn");
heroToMenu.addEventListener("click", () => {
  document.querySelector('[data-tab="menu"]').click();
});

}

page();