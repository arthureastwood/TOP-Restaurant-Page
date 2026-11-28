import menuBurger from './asset/burger.jpg';
import menuChicken from './asset/chicken-wings.jpg';

export const foodFunc = function(){
    const foodPageDiv = document.createElement('div');
    foodPageDiv.classList.add('food-page-container');
    const burgerDiv = document.createElement('div');
    burgerDiv.classList.add('menu-item');
    const menuImgBurger = document.createElement('img');
    menuImgBurger.src = menuBurger;
    burgerDiv.appendChild(menuImgBurger);
    const menuTextBurgerDiv = document.createElement('div');
    const burgerNamePar = document.createElement('p');
    const burgerPricePar = document.createElement('p');
    menuTextBurgerDiv.classList.add('menu-text');
    const burgerName = "Burger";
    const burgerPrice = "Price: $5";
    burgerNamePar.append(burgerName);
    burgerPricePar.append(burgerPrice);
    menuTextBurgerDiv.appendChild(burgerNamePar);
    menuTextBurgerDiv.appendChild(burgerPricePar);
    burgerDiv.appendChild(menuTextBurgerDiv);
    

    foodPageDiv.appendChild(burgerDiv);

    const chickenDiv = document.createElement('div');
    chickenDiv.classList.add('menu-item');
    const menuImgChicken = document.createElement('img');
    menuImgChicken.src = menuChicken;
    chickenDiv.appendChild(menuImgChicken);
    const menuTextChickenDiv = document.createElement('div');
    const chickenNamePar = document.createElement('p');
    const chickenPricePar = document.createElement('p');
    menuTextChickenDiv.classList.add('menu-text');
    const chickenName = "Chicken wings";
    const chickenPrice = "Price: $10";
    chickenNamePar.append(chickenName);
    chickenPricePar.append(chickenPrice);
    menuTextChickenDiv.appendChild(chickenNamePar);
    menuTextChickenDiv.appendChild(chickenPricePar);
    chickenDiv.appendChild(menuTextChickenDiv);
    

    foodPageDiv.appendChild(chickenDiv);

    return foodPageDiv;
};