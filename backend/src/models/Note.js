import mongoose from 'mongoose';

// create a schema
// create model base eon schema

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    //a possibility
    // createdAt: {
    //     type: Date,
    //     required: true,
    // }

}, { timestamps: true }); //mongo db will give us created at + updated at field

const Note = mongoose.model('Note', noteSchema);

export default Note;