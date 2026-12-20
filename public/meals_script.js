async function loadMealOptions() {
    const category = document.getElementById('category').value;

    await fetch(`/api/meals?category=${category}`)
        .then((result) => result.json())
        .then((resultJson) => {
            console.log(`Result JSON`, resultJson);
            const select = document.getElementById('mealSelect');
            select.innerHTML = '';

            resultJson.forEach((meal) => {
                const option = document.createElement('option');
                option.setAttribute('value', meal['name']);
                option.innerHTML = meal['name'];
                select.appendChild(option);
            });
        });
}

async function createPlan() {
    await fetch(`/api/plans`, {
        method: 'POST',
        body: JSON.stringify({
            day: `${document.getElementById('day').value}`,
            meal: `${document.getElementById('mealSelect').value}`,
        }),
        headers: {
            'content-type': 'application/json',
        },
    }).then((result) => result.json());

    await loadPlanData();
}

async function loadPlanData() {
    await fetch('/api/plans')
        .then((result) => result.json())
        .then((resultJson) => {
            console.log(`Result JSON`, resultJson);

            const days =[
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
                'Saturday',
                'Sunday',
            ];

            days.forEach((day) => {
                document.getElementById(`cell-${day}`).innerHTML= '';
            });

            // Add Data to the table
            resultJson.forEach((plan) => {
                const cell = document.getElementById(`cell-${plan['plan_day']}`);
                const mealItem = document.createElement('p');
                mealItem.innerHTML = plan['plan_meal'];
                cell.appendChild(mealItem);
    
            });
        });
}

window.onload = async function() {
    await loadMealOptions();
    await loadPlanData();
}