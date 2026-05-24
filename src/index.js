import "./styles.css";
import {restaurantLoad} from "./restaurant.js";
import { menuFunc } from "./menu.js";
import {contactFunc} from "./contact.js";

//DOM Elements
const restaurantContent = document.getElementById("content");
restaurantContent.append(restaurantLoad());
const homeQual = document.getElementById("home-page");
const menuQual = document.getElementById("menu-page");
const contactQual = document.getElementById('contact-page');


//Event Listeners
homeQual.addEventListener('click', function(){
    restaurantContent.innerHTML = '';
    restaurantContent.append(restaurantLoad());
});

menuQual.addEventListener('click', function(){
    restaurantContent.innerHTML = '';
    restaurantContent.append(menuFunc());
});

contactQual.addEventListener('click', function(){
    restaurantContent.innerHTML = '';
    restaurantContent.append(contactFunc());
});