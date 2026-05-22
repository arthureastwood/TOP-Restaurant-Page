import restaurantImage from './asset/Dinner.jpg';

export const restaurantLoad = function(){
    const homePage = document.createElement('div');
    const siteHeading = document.createElement('h1');
    siteHeading.classList.add('siteHeading');
    const siteHeadingText = "Arthur's Restaurant";
    siteHeading.append(siteHeadingText);

    const restaurantPosterDiv = document.createElement('div');
    const restaurantPoster = document.createElement('img');
    restaurantPoster.classList.add('restaurantPoster');
    restaurantPoster.src = restaurantImage;
    restaurantPosterDiv.append(restaurantPoster);

    const restaurantMotto = document.createElement('h3');
    restaurantMotto.classList.add('restaurantMotto');
    const restaurantMottoText = "Motto: Choose Serve Eat";
    restaurantMotto.append(restaurantMottoText);

    const restaurantReason = document.createElement('p');
    restaurantReason.classList.add('restaurantReason');
    const restaurantReasonText = "At Arthur's restaurant, we value our customers' tastes and preferences and we always deliver beyond their expectations and keep them coming back.";
    restaurantReason.append(restaurantReasonText);

    const footerYear = document.getElementById('footerYear');

    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = currentYear;

    homePage.append(siteHeading);
    homePage.append(restaurantPosterDiv);
    homePage.append(restaurantMotto);
    homePage.append(restaurantReason);

    return homePage;
};