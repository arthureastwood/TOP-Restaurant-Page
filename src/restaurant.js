import "./styles.css";
import restaurantImage from './asset/Dinner.jpg';

//DOM Elements
const restaurantContent = document.getElementById("content");

export default function restaurantLoad() {
    
    const siteHeading = document.createElement('h1');
    siteHeading.classList.add('siteHeading');
    const siteHeadingText = "Arthur's Restaurant";
    siteHeading.append(siteHeadingText);
    restaurantContent.append(siteHeading);

    const restaurantPoster = document.createElement('img');
    restaurantPoster.classList.add('restaurantPoster');
    restaurantPoster.append(restaurantImage);
    restaurantContent.append(restaurantPoster);

    const restaurantMotto = document.createElement('h3');
    restaurantMotto.classList.add('restaurantMotto');
    const restaurantMottoText = "Motto: Choose Serve Eat";
    restaurantMotto.append(restaurantMottoText);
    restaurantContent.append(restaurantMotto);

    const restaurantReason = document.createElement('p');
    restaurantReason.classList.add('restaurantReason');
    const restaurantReasonText = "At Arthur's restaurant, we value our customers' tastes and preferences and we always deliver beyond their expectations and keep them coming back.";
    restaurantReason.append(restaurantReasonText);
    restaurantContent.append(restaurantReason);

    const footerYear = document.getElementById('footerYear');

    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = currentYear;
};