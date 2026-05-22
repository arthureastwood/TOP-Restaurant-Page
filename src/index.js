import "./styles.css";
import {restaurantLoad} from "./restaurant.js";
import {contactFunc} from "./contact.js";

//DOM Elements
const restaurantContent = document.getElementById("content");
const homeQual = document.getElementById("home-page");
const menuQual = document.getElementById("menu-page");
const contactQual = document.getElementById('contact-page');

restaurantContent.append(restaurantLoad);

//Event Listeners
homeQual.addEventListener('click', function(){
    restaurantContent.innerHTML = '';
    restaurantContent.append(restaurantLoad());
});

contactQual.addEventListener('click', function(){
    restaurantContent.innerHTML = '';
    restaurantContent.append(contactFunc());
});