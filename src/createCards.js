function createCards(options){
    const cardDiv = document.createElement("div")
    cardDiv.classList.add("menu-card");

    const cardPicture = document.createElement("img");
    cardPicture.src = options.picture
    cardPicture.style.height = "80%";
    cardPicture.style.borderRadius = "20px"
    cardPicture.style.border = "2px solid black"

    const cardTitle = document.createElement("h2")
    cardTitle.textContent = options.title;
    const cardInfo = document.createElement("p")
    cardInfo.textContent = options.info;


    cardDiv.append(cardPicture);
    cardDiv.append(cardTitle);
    cardDiv.append(cardInfo);
   
    return cardDiv;
}

export {createCards}