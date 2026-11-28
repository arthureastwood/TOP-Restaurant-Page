import lemonade from './asset/lemonade-drink.jpg';
import raspberry from './asset/raspberry-3.jpg';

export const drinksFunc = function(){
    const drinksDiv = document.createElement('div');
    drinksDiv.classList.add('drinksDiv');
    const lemonadeDiv = document.createElement('div');
    lemonadeDiv.classList.add('menu-item');
    const lemonadeImg = document.createElement('img');
    lemonadeImg.src = lemonade;
    const lemonadeTextDiv = document.createElement('div');
    lemonadeTextDiv.classList.add('menu-text');
    const lemonadeTextTitle = document.createElement('p');
    const lemonadeName = "Icy Lemonade";
    lemonadeTextTitle.append(lemonadeName);
    const lemonadeTextPrice = document.createElement('p');
    const lemonadePrice = "Price: $15";
    lemonadeTextPrice.append(lemonadePrice);
    lemonadeTextDiv.appendChild(lemonadeTextTitle);
    lemonadeTextDiv.appendChild(lemonadeTextPrice);
    lemonadeDiv.appendChild(lemonadeImg);
    lemonadeDiv.appendChild(lemonadeTextDiv);

    const raspberryDiv = document.createElement('div');
    raspberryDiv.classList.add('menu-item');
    const raspberryImg = document.createElement('img');
    raspberryImg.src = raspberry;
    const raspberryTextDiv = document.createElement('div');
    raspberryTextDiv.classList.add('menu-text');
    const raspberryTextTitle = document.createElement('p');
    const raspberryName = "Icy Raspberry";
    raspberryTextTitle.append(raspberryName);
    const raspberryTextPrice = document.createElement('p');
    const raspberryPrice = "Price: $10";
    raspberryTextPrice.append(raspberryPrice);
    raspberryTextDiv.appendChild(raspberryTextTitle);
    raspberryTextDiv.appendChild(raspberryTextPrice);
    raspberryDiv.appendChild(raspberryImg);
    raspberryDiv.appendChild(raspberryTextDiv);

    drinksDiv.appendChild(lemonadeDiv);
    drinksDiv.appendChild(raspberryDiv);

    return drinksDiv;
};