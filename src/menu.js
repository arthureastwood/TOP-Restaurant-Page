import menuChips from './asset/Puddings.jpg';
import menuChicken from './asset/Fruity-Chicken.jpg';
import menuEgg from './asset/Egg-Sandwich.jpg';
import menuVeg from './asset/Vegetables.jpg';

export const menuFunc = function(){
    const menuPageDiv = document.createElement('div');
    const chipsDiv = document.createElement('div');
    chipsDiv.classList.add('menu-item');
    const menuImgChips = document.createElement('img');
    menuImgChips.src = menuChips;
    chipsDiv.append(menuImgChips);
    const menuTextChipsDiv = document.createElement('div');
    const chipsNamePar = document.createElement('p');
    const chipsPricePar = document.createElement('p');
    menuTextChipsDiv.classList.add('menu-text');
    const chipsName = "Menu Item: Crispy Chips";
    const chipsPrice = "Price: $5";
    chipsNamePar.append(chipsName);
    chipsPricePar.append(chipsPrice);
    menuTextChipsDiv.append(chipsNamePar);
    menuTextChipsDiv.append(chipsPricePar);
    chipsDiv.append(menuTextChipsDiv);
    

    menuPageDiv.append(chipsDiv);

    const chickenDiv = document.createElement('div');
    chickenDiv.classList.add('menu-item');
    const menuImgChicken = document.createElement('img');
    menuImgChicken.src = menuChicken;
    chickenDiv.append(menuImgChicken);
    const menuTextChickenDiv = document.createElement('div');
    const chickenNamePar = document.createElement('p');
    const chickenPricePar = document.createElement('p');
    menuTextChickenDiv.classList.add('menu-text');
    const chickenName = "Menu Item: Fruity Chicken";
    const chickenPrice = "Price: $10";
    chickenNamePar.append(chickenName);
    chickenPricePar.append(chickenPrice);
    menuTextChickenDiv.append(chickenNamePar);
    menuTextChickenDiv.append(chickenPricePar);
    chickenDiv.append(menuTextChickenDiv);
    

    menuPageDiv.append(chickenDiv);

    const eggDiv = document.createElement('div');
    eggDiv.classList.add('menu-item');
    const menuImgEggSandwich = document.createElement('img');
    menuImgEggSandwich.src = menuEgg;
    eggDiv.append(menuImgEggSandwich);
    const menuTextEggDiv = document.createElement('div');
    const eggNamePar = document.createElement('p');
    const eggPricePar = document.createElement('p');
    menuTextEggDiv.classList.add('menu-text');
    const eggName = "Menu Item: Egg Sandwich";
    const eggPrice = "Price: $5";
    eggNamePar.append(eggName);
    eggPricePar.append(eggPrice);
    menuTextEggDiv.append(eggNamePar);
    menuTextEggDiv.append(eggPricePar);
    eggDiv.append(menuTextEggDiv);
    

    menuPageDiv.append(eggDiv);

    const vegDiv = document.createElement('div');
    vegDiv.classList.add('menu-item');
    const menuImgVeg = document.createElement('img');
    menuImgVeg.src = menuVeg;
    vegDiv.append(menuImgVeg);
    const menuTextVegDiv = document.createElement('div');
    const vegNamePar = document.createElement('p');
    const vegPricePar = document.createElement('p');
    menuTextVegDiv.classList.add('menu-text');
    const vegName = "Menu Item: Vegetables";
    const vegPrice = "Price: $3";
    vegNamePar.append(vegName);
    vegPricePar.append(vegPrice)
    menuTextVegDiv.append(vegNamePar);
    menuTextVegDiv.append(vegPricePar);
    vegDiv.append(menuTextVegDiv);
    
    
    menuPageDiv.append(vegDiv);

    return menuPageDiv;
};