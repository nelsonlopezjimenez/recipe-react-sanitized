# Recipe App backend by William M- CIS QTR 3 final project


** This was written well before the assignment was handed out.  ALL code is written by me, with the exception of the recipeLoad route/function, which was modified from the provided code.  Some minor deviations from the code provided to the class. **

I wasn't really ready to turn this in.. there are some extraneous/ working files scattered.

Code was written for, and all dependencies are resolved from, the verdaccio store on the laptops.

There are some in-progress front-end files, though I think the functionality is currently broken.  I plan to have a working frontend and to refactor some code in the backend during the break.  (assuming we have our laptops!)

MongoDB:
  db: recipes  (not recipe2025)
schema for recipe:
  instructions and ingredients fields both have an 's' at the end... (because they will almost always have multiple instructions and multiple ingredients)
images:
  images are handled entirely differently from the code you provided.  Image field is not required to be filled in my database.

Routes:
router.route('/recipeLoad').get(recipeCtrl.populateRecipe)
  added this route and associated code from the sample code to populate the database. 

router.route('/api/getRecipes').get(recipeCtrl.getRecipeList);
  this route provides a list of all recipe titles and _id only...

router.route('/api/recipe').get(recipeCtrl.listRecipe).post(recipeCtrl.addRecipe);
  routes to get all recipes (entire recipe) or post a new recipe

router.route('/api/recipe/:Id').get(recipeCtrl.getOne).delete(recipeCtrl.deleteOne).put(recipeCtrl.editOne);
  routes to get and edit or delete a single recipe

router.route('/api/images/:Id').get(recipeCtrl.images).post(recipeCtrl.images);
  routes to handle images.


All routes were tested on 6/3/2025 and appear to be functioning as intended.

populateRecipe()
`  curl --location --request GET 'localhost:3001/recipeLoad'`

getRecipes: (recipe title/id only)
`  curl --location --request GET 'localhost:3001/api/getRecipes'`

All recipes (full recipe)
`  curl --location --request GET 'localhost:3001/api/recipe'`

Get one recipe:
`  curl --location --request GET 'localhost:3001/api/recipe/68099215ec58ae2348522070'`

edit recipe:
`  curl --location --request PUT 'localhost:3001/api/recipe/68099215ec58ae2348522070' --header 'Content-Type: application/x-www-form-urlencoded' --data-urlencode 'instructions=Blah, blah, blah'`

delete recipe:
`  curl --location --request DELETE 'localhost:3001/api/recipe/68099215ec58ae2348522070'`

