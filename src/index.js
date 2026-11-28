import "./styles.css";
import {restaurantLoad} from "./restaurant.js";
import { foodFunc } from "./food.js";
import {contactFunc} from "./contact.js";
import { drinksFunc } from "./drinks.js";

//DOM Elements
const restaurantContent = document.getElementById("content");
restaurantContent.append(restaurantLoad());
const homeQual = document.getElementById("home-page");
const foodQual = document.getElementById("food-page");
const contactQual = document.getElementById('contact-page');
const drinksPage = document.getElementById("drinks-page");


//Event Listeners
homeQual.addEventListener('click', function(){
    restaurantContent.innerHTML = '';
    restaurantContent.append(restaurantLoad());
});

foodQual.addEventListener('click', function(){
    restaurantContent.innerHTML = '';
    restaurantContent.append(foodFunc());
});

drinksPage.addEventListener('click', () => {
    restaurantContent.innerHTML = '';
    restaurantContent.append(drinksFunc());
});

contactQual.addEventListener('click', function(){
    restaurantContent.innerHTML = '';
    restaurantContent.append(contactFunc());
});