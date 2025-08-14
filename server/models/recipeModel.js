//!! William M- CIS 3rdQtr recipe backend

import mongoose from 'mongoose';

mongoose.set('debug', true);
mongoose.connect('mongodb://localhost/recipes', {}).then(() => console.log(`connected to mongo port 27017`));

// Defining the model
const Schema = mongoose.Schema;
const recipe = new Schema({
  title: String,
  instructions: String,
  ingredients: Array,
  img: String,
  image: String
});

export const Recipe = mongoose.model('Recipe', recipe);
