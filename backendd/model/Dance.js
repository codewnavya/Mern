import mongoose from "mongoose";

//1. creating a schema
//2. creating a model based off that schema

const danceSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true
    },
    content: {
        type: String,
        require: true
    },
},
    { timestamps: true }
);

const danceModel = mongoose.model("danceModel", danceSchema);

export default danceModel;

