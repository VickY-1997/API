import mongoose from "mongoose";

const kfcStoreSchema = new mongoose.Schema({
    item_id : Number,
    item_name : String,
    item_image : String,
    item_type : String,
    description : String,
    item_price : Number,
    mealTypes : [
        {
            mealTypes_id : Number,
            mealTypes_name : String
        }
    ]
}, {
    timestamps : true
})

export const kfcStoreModel = mongoose.model("kfcStore", kfcStoreSchema)