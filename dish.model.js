



import mongoose from "mongoose";

const DishSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String, // e.g., "Appetizer", "Main Course", "Dessert", "Drink"
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
  ingredients: {
    type: [String],
    default: [],
  },
  price: {
    type: Number,
    required: true,
  },
  discount: {
    type: Number, // Percentage: 0 to 100
    default: 0,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  imageUrl: {
    type: String,
    default: "", // URL or path to image
  },
  rating: {
    type: Number,
    default: 0,
  },
  tags: {
    type: [String], // e.g., ["spicy", "vegan", "gluten-free"]
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

const DishModel = mongoose.model("dishes", DishSchema);
export default DishModel;
