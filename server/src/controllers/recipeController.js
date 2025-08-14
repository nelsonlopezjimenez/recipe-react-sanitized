//!! William McLaughlin - 348949 - CIS 3rdQtr recipe backend

import fs from 'fs';
import { Recipe } from '../../models/recipeModel.js';
import { writeFile } from 'node:fs/promises';
import recipeArr from './defaultRecipes.js';

// Routes of API end points

const queryToRegex = query => {
  query = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(query, 'i');
};

const listRecipe = async (req, res) => {
  let options = {},
    search = {},
    query = req.query;
  if (query?.skip) {
    options.skip = query.skip;
    delete query.skip;
  }
  if (req.query?.limit) {
    options.limit = req.query.limit;
    delete query.limit;
  }
  for (let key of Object.keys(query)) {
    search[key] = queryToRegex(query[key]);
  }
  options.sort = { title: 'ascending' };
  try {
    const itemsArr = await Recipe.find(search, null, options);
    await res.json(itemsArr);
  } catch (error) {
    console.log('listRecipe()', error.message);
  }
};

const addRecipe = async (req, res) => {
  try {
    let item = new Recipe(req.body);
    await item.save();
    return res.status(200).json(item);
  } catch (error) {
    console.log('addRecipe()', error.message);
  }
};

const getOne = async (req, res) => {
  try {
    let item = req.recipe;
    if (!item) return res.status(400).json({ error: 'recipe not found' });
    await res.json(item);
  } catch (error) {
    console.log('getOne()', error.message);
  }
};

const deleteOne = async (req, res) => {
  try {
    let item = await Recipe.findByIdAndDelete(req.params.Id);
    if (item.image) {
      fs.unlink(`images/${item.image}`, err => {
        if (err) {
          console.log(`deleteOne(): ${err.message}`);
        } else {
          console.log('image deleted');
        }
      });
    }
    res.json(item);
  } catch (error) {
    console.log('deleteOne()', error.message);
  }
};

const editOne = async (req, res) => {
  console.log('editOne()');
  try {
    console.log(`old item: `, req.recipe);
    let item = await Recipe.findByIdAndUpdate(req.params.Id, req.body, { new: true });
    await res.json(item);
  } catch (error) {
    console.log('editOne()', error.message);
  }
};

const getRecipeById = async (req, res, next, Id) => {
  try {
    const recipe = await Recipe.findById(Id);
    req.recipe = recipe;
    next();
  } catch (err) {}
};

const getRecipeList = async (req, res) => {
  const search = req.query;
  for (let key of Object.keys(search)) {
    search[key] = queryToRegex(search[key]);
  }

  const options = { sort: { title: 'ascending' } };

  try {
    const itemsArr = await Recipe.find(search, '_id title', options);
    await res.json(itemsArr);
  } catch (error) {
    console.log('getRecipeList()', error).message;
  }
};

const images = async (req, res, next) => {
  const recipe = req.recipe;
  switch (req.method) {
    case 'GET':
      res.sendFile('images/' + recipe.image, { root: process.cwd() }, err => {
        if (err) {
          next(err);
        } else {
        }
      });

      //
      break;
    case 'POST':
      if (req.body) {
        const fileName = `${req.params.Id}.${req.get('content-type')?.split('/')[1]}`;
        try {
          const promise = writeFile(`images/${fileName}`, req.body);
          await promise;
          res.status(200).json({ message: 'image received' });
          console.log(await Recipe.findOneAndUpdate({ _id: req.params.Id }, { image: fileName }));
        } catch (err) {
          res.status(500).json({ status: 'POST error' });
        }
      }
      break;
    case 'DELETE':
      if (recipe.image) {
        try {
          fs.unlink(`images/${recipe.image}`, err => {
            if (err) {
              console.log(`images/delete: ${err.message}`);
            } else {
              console.log('image deleted');
            }
          });
          recipe.image='';
          let updated = await Recipe.findByIdAndUpdate(recipe._id, recipe);
          res.status(200).json({ msg: 'image deleted'});
        } catch {
          res.status(500).json({err: 'error deleting image.'});
        }
      }
      break;
    default:
      res.status(500).json({ err: 'Error processing image request.' });
  }
};

const populateRecipe = async (req, res) => {
  if (await Recipe.countDocuments()) {
    res.json({ error: 'Recipes already exist in database.' });
  } else {
    recipeArr.forEach(async recipe => await Recipe.create(new Recipe(recipe)));

    res.json(recipeArr);
  }
};

export default { listRecipe, addRecipe, getOne, deleteOne, editOne, getRecipeList, images, populateRecipe, getRecipeById };
