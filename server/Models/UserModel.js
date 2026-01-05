import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    creationDate: {
        type: Date,
        default: () => { return new Date().toISOString() }
    }, isAdmin:{
        type: Boolean,
        default: false
    }
})

export const UserModel = mongoose.model('user', userSchema)