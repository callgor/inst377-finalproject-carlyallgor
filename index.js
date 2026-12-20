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
 
//fetch meal categories
app.get('/api/meals', async (req, res) => {
  console.log('Attempting to get meals from MealDB');

  const category = req.query.category || 'Seafood';

  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );

  if (!response.ok) {
    console.log(`Error: ${response.status}`);
    res.statusCode = 500;
    res.json({ message: 'An error occurred when attempting to load meals' });
  } else {
    const data = await response.json();
    console.log(`Received Data: ${JSON.stringify(data)}`);

    const meals = data.meals.map((meal) => {
      return {
        id: meal.idMeal,
        name: meal.strMeal,
        image: `${meal.strMealThumb}/medium`,
      };
    });

    res.json(meals);
  }
});

//get data from supabase 
app.get('/api/plans', async (req, res) => {
  console.log('Attempting to get meal plans');

  const {data, error} = await supabase.from('meal_plan').select();

  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'Error retrieving data',
    });
  } else {
    console.log(`Received Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

//insert data to supbase meal plan
app.post('/api/plans', async (req, res) => {
  console.log('Attempting to add meal plan');
  console.log(`Request: ${JSON.stringify(req.body)}`);

  const day = req.body.day; 
  const meal = req.body.meal;

  await supabase.from('meal_plan').delete().eq('plan_day', day);

  const {data, error} = await supabase 
    .from('meal_plan')
    .insert([
      {
        plan_day: day, 
        plan_meal: meal,
      },
    ])
    .select();
  
  if (error) {
    console.log(`Error: ${JSON.stringify(error)}`);
    res.statusCode = 500;
    res.json({
      message: 'An error occurred when attemptong to save your data',

    });
  } else {
    console.log(`Saved Data: ${JSON.stringify(data)}`);
    res.json(data);
  }
});

app.listen(port, () => {
  console.log(`App is available on port: ${port}`);
});