//!! William McLaughlin - 348949 - CIS 3rdQtr recipe backend
import express from 'express';
import recipeCtrl from '../controllers/recipeController.js';
import morgan from 'morgan';

const router = express.Router();

router.use( morgan('dev'));

router.route('/api/recipe').get(recipeCtrl.listRecipe).post(recipeCtrl.addRecipe);
router.route('/api/getRecipes').get(recipeCtrl.getRecipeList); // Recipe titles and _id only.
router.param('Id', recipeCtrl.getRecipeById);
router.route('/api/recipe/:Id').get(recipeCtrl.getOne).delete(recipeCtrl.deleteOne).put(recipeCtrl.editOne);
router.route('/api/images/:Id').get(recipeCtrl.images).post(recipeCtrl.images).delete(recipeCtrl.images);
router.route('/recipeLoad').get(recipeCtrl.populateRecipe);

router.use(
  morgan('combined', {
    skip: function (req, res) {
      return res.statusCode < 400;
    },
  })
);

export default router;
