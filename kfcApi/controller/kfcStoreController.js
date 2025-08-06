import {kfcStoreModel} from '../models/kfcStore.js'

export const kfcStore = async (req,res) => {
    try {
        const {item_id, item_name, item_image, item_type, description, item_price, mealTypes_id, mealTypes_name} = req.body
        if(!item_id || !item_name ||  !item_image || !item_type || !description || !item_price || !mealTypes_id ||!mealTypes_name ){
            return res.status(400).json({success:false, message :"All fields are required"})
        }

        const newItem = new kfcStoreModel({
            item_id,
            item_name,
            item_image,
            item_type,
            description,
            item_price,
            mealTypes : [
                {
                    mealTypes_id,
                    mealTypes_name
                }
            ]
        })
        await newItem.save()
        res.status(201).json({success: true, data : newItem})
    } catch (error) {
        console.log(`Error in kfcStore controller`, error)
        res.status(400).json({success : false, message : "Internal server error"})
    }
} 

export const getAllKfcStore = async (req,res) => {
    try {
        const getAll = await kfcStoreModel.find({})
        res.status(200).json({success :true, data : getAll})
    } catch (error) {
       console.log(`Error in getAll kfc store`) 
    }
} 