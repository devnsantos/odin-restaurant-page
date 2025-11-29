function homePage () {
    const homeDiv = document.createElement("div");
    homeDiv.classList.add("hero", "page-content", "active")
    homeDiv.dataset.tabContent = "home"
    //Introduction
    const introductionDiv = document.createElement("div")
    introductionDiv.classList.add("introduction")

    const introHeading= document.createElement("h1");
    introHeading.textContent = "Welcome to The Restaurant";

    const introMessage = document.createElement("p");
    introMessage.textContent = "Where the food speaks for itself, because we ran out of adjectives."

    const menuButton = document.createElement("button");
    menuButton.textContent = "Check our menu";
    menuButton.classList.add("hero-menu-btn");
    // menuButton.dataset.tab = "menu";


    introductionDiv.appendChild(introHeading);
    introductionDiv.appendChild(introMessage);
    introductionDiv.appendChild(menuButton);

    homeDiv.append(introductionDiv)

    return homeDiv;
}

export {homePage};