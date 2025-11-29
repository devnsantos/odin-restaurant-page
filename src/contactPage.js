function contactPage(){
    const contactDiv = document.createElement("div");
    contactDiv.classList.add("contact", "page-content");
    contactDiv.dataset.tabContent = "contact";
    //Hours of Operation
    const hoursOfOperations = document.createElement("div");
    hoursOfOperations.classList.add("hours-of-ops");

    const hoursHeader = document.createElement('h1');
    hoursHeader.textContent = "Hours of Operation";

    const hoursData = [
        {day: "Monday", time: "0900-1800"},
        {day: "Tuesday", time: "0900-1800"},
        {day: "Wednesday", time: "0900-1800"},
        {day: "Thursday", time: "0900-1800"},
        {day: "Friday", time: "0900-1800"},
        {day: "Saturday", time: "0900-2100"},
        {day: "Sunday", time: "0900-2100"}
    ]

    const hoursList = document.createElement("ul");


    hoursData.forEach(day => {
        const listItem = document.createElement("li");
        listItem.textContent = `${day.day} | ${day.time}`
        listItem.style.listStyle = "none"
        hoursList.append(listItem);

    })

    hoursOfOperations.append(hoursHeader);
    hoursOfOperations.append(hoursList);

    contactDiv.append(hoursOfOperations);
    
    //Contact (Phone Number and Email)
    const phoneDiv = document.createElement("div");
    phoneDiv.classList.add("hours-of-ops")

    const phoneHeader = document.createElement("h1");
    phoneHeader.textContent = "Contact us";

    const contactData = {
        phone: "Phone: 1-800-328-4663", 
        email: "Email: therestaurant@contact.com"
    }

    const contactInfo = document.createElement("div")
    contactInfo.classList.add("contact-info")

    const phoneNum = document.createElement("p");
    phoneNum.textContent = contactData.phone;

    const emailAdd = document.createElement("p");
    emailAdd.textContent = contactData.email;

    contactInfo.append(phoneNum);
    contactInfo.append(emailAdd);
    
    phoneDiv.append(phoneHeader);
    phoneDiv.append(contactInfo)
   

    contactDiv.append(phoneDiv)


    

    return contactDiv;
}

export {contactPage};