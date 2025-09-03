import mongoose, { Schema } from "mongoose";

const dummySchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    salary:{
        type: Number,
        required: true
    },
    city:{
        type: String,
        required: true
    },
    isManager:{
        type: Boolean,
        required: true
    },
    
})

export default mongoose.model("ddata",dummySchema)