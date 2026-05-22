export const contactFunc = function(){
    const contactDiv = document.createElement('div');
    contactDiv.classList.add('contact-div');
    const contactDivText = "For any inquiries and feedback on your experience at Arthur's restaurant, reach out to us on:";
    const contactDivnum = "Tel: +1 4566 242 642";
    const contactDivemail = "Email: arthurest@hotmail.com";
    contactDiv.append(contactDivText);
    contactDiv.append(contactDivnum);
    contactDiv.append(contactDivemail);
    return contactDiv;
};