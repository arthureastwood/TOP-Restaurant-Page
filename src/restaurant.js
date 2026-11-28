export const restaurantLoad = function(){
    const homePage = document.createElement('div');
    homePage.classList.add('site-background');
    const siteHeading = document.createElement('h1');
    siteHeading.classList.add('siteHeading');
    const siteHeadingText = "Arthur's Restaurant";
    siteHeading.append(siteHeadingText);

    const restaurantMotto = document.createElement('h1');
    restaurantMotto.classList.add('restaurantMotto');
    const restaurantMottoText = "Motto: Choose Serve Eat";
    restaurantMotto.append(restaurantMottoText);

    const restaurantReasonDiv = document.createElement('div');
    restaurantReasonDiv.classList.add('restaurantReasonDiv');
    const reasonTitle = document.createElement('h1');
    const reasonTitleText = "WHY CHOOSE US";
    reasonTitle.append(reasonTitleText);
    const restaurantReason = document.createElement('p');
    restaurantReason.classList.add('restaurantReason');
    const restaurantReasonText = "At Arthur's restaurant, we value our customers' tastes and preferences and we always deliver beyond their expectations and keep them coming back.";
    restaurantReason.append(restaurantReasonText);
    restaurantReasonDiv.appendChild(reasonTitle);
    restaurantReasonDiv.appendChild(restaurantReason);

    const footerYear = document.getElementById('footerYear');

    const currentYear = new Date().getFullYear();
    footerYear.innerHTML = currentYear;

    homePage.appendChild(siteHeading);
    homePage.appendChild(restaurantMotto);
    homePage.appendChild(restaurantReasonDiv);

    return homePage;
};