const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const { isValidStateAbbreviation } = require('usa-state-validator');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
  res.sendFile('public/home.html', { root: __dirname });
});

app.get('/api/meals', async (req, res) => {
  console.log('Attempting to get random meals from MealDB');
  
  const response = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood');

  if (!response.ok) {
    console.log(`Error: ${response.status}`);
    res.statusCode = 500; 
    res.json({ message: 'An error occurred when attempting to load meals' });
  } else {
    const data = await response.json();
    console.log(`Received Data: ${JSON.stringify(data)}`);

    const meals = data.meals.slice(0,10).map((meal) => {
      return{
        id: meal.idMeal, 
        name: meal.strMeal, 
        image: `${meal.strMealThumb}/medium`,
      };
    });

    res.json(meals);
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});