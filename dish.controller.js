import DishModel from "../models/DishModel.js";

class DishController {
  // Get all dishes
  static async getAllDishes() {
    try {
      return await DishModel.find({});
    } catch (error) {
      throw new Error("Failed to fetch dishes");
    }
  }

  // Get dishes by category
  static async getDishesByCategory(category) {
    try {
      return await DishModel.find({ category });
    } catch (error) {
      throw new Error("Failed to fetch dishes by category");
    }
  }

  // Get dishes by tag (e.g., spicy, vegan)
  static async getDishesByTag(tag) {
    try {
      return await DishModel.find({ tags: tag });
    } catch (error) {
      throw new Error("Failed to fetch dishes by tag");
    }
  }

  // Search dish by name (partial match)
  static async searchDishesByName(nameQuery) {
    try {
      return await DishModel.find({
        name: { $regex: nameQuery, $options: "i" },
      });
    } catch (error) {
      throw new Error("Failed to search dishes by name");
    }
  }

  // Get only available dishes
  static async getAvailableDishes() {
    try {
      return await DishModel.find({ isAvailable: true });
    } catch (error) {
      throw new Error("Failed to fetch available dishes");
    }
  }

  // Get discounted dishes (greater than 0%)
  static async getDiscountedDishes() {
    try {
      return await DishModel.find({ discount: { $gt: 0 } });
    } catch (error) {
      throw new Error("Failed to fetch discounted dishes");
    }
  }

  // Get dishes sorted by rating
  static async getTopRatedDishes(limit = 10) {
    try {
      return await DishModel.find({})
        .sort({ rating: -1 })
        .limit(limit);
    } catch (error) {
      throw new Error("Failed to fetch top rated dishes");
    }
  }
}

export default DishController;
