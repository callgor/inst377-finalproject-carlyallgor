# inst377-finalproject-carlyallgor

## Project Title: 
Plan My Meal

## Description: 
This project utilizes the open API TheMealDB to promote healthy eating and give students a way to plan their meals for the week. The purpose of this application is to allow users to browse through different images of meals and become inspired to make their own. The home page features an image carousel that shows popular images from the API database. The About page explains the main purpose of this app in more detail. The Meal Plan page is the main page where users are able to browse meals by category and select certain meals for each day of the week using a calendar. This section uses Supabase to store each of the meals for the week. 

## Target Browsers

Plan My Meal is designed for the latest versions of modern desktop browsers:  
-Google Chrome 
-Microsoft 
-Apple Safari 

## Developer Manual 
Installation and dependencies: 

To install this app, first clone the repo provided in Github. Then install npm and create an .env file with SUPABASE_URL and SUPABASE_KEY, since this information is not shared publicly. Create a table in Supabase titled meal_plan with columns id, plan_day, and plan_meal.

How to run on a server: 

You can first start this application by typing npm start in the terminal. Then open on the local host - http://localhost:3000. You can also access this application utilizing the deployment on Vercel since its connected to the GitHub repo. The variabes are added in vercel.json and route to the index.js file. 

Tests: 

The package.json does not require any specified tests. To manually check that everything is working properly, ensure the image carousel loads on the home page, the category dropdown on the meal plan page changes the meal list, and adding a meal updates the calendar. Another test to complete would be to ensure the data on the calendar is updated into the Supabase table as well as the user updates meals in the calendar. 

API Endpoints: 

The first API endpoint is a GET method with "/". This allows the home page to work and load. 

The second API endpoint is a GET request using "/api/meals" which gets meals in a specific category from TheMealDB API.

The third API endpoint is a GET request using "/api/plans" that gets all the saved meal plan rows from Supabase. 

The fourth API endpoint is a POST method using "/api/plans" that saves the meal the user requests for that specific calendar day in the application and in Supabase. 

Known Bugs/Future Roadmap: 

Some known bugs are that every user who visits this site share the same meal plan since there are not user accounts. The home page also only shows meals from a current category selected which right now is the default of Seafood. 

The roadmap for this application is to include user logins so each person has their own meal plan for the week. Another addition to this application would be to include ingredients for each meal from TheMealDB API or even instructions on how to cook the meal. 
