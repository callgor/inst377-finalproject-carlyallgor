async function loadMeals(){
    try{
        const response = await fetch('/api/meals')
        const meals = (await response.json()).slice(0,10);

        const wrapper = document.getElementById('mealslides');

        meals.forEach((meal) => {
            const slide = document.createElement('div');
            slide.className = 'swiper-slide';
            slide.innerHTML = `<img src="${meal.image}" alt="${meal.name}"> <p>${meal.name}</p>`;
            wrapper.appendChild(slide);
        });

        new Swiper ('#mealSwiper', {
            loop: true,
            pagination: { el: '.swiper-pagination', clickable: true },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
        });
    }
        catch (error) {
            console.log('error loading meals ', error);
        }
}

if (document.getElementById('mealslides')) {
    loadMeals();
}
