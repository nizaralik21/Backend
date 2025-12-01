import mongoose from "mongoose";

const CardList = new mongoose.Schema({
 category:{type:String},
  title: { type: String},
  heading: { type: String },
  image: { type: [String]},
  discountPercent: { type: String },
  price: { type: String },
  oldPrice: { type: String },
  rating: { type: String },
  ratingCount: { type: String }
},{timestamps:true  
});

export default mongoose.model("CardList", CardList);
