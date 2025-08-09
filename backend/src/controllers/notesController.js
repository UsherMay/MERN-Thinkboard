import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
    try {
        // send the notes
        const notes = await Note.find().sort({"createdAt":-1});
        res.status(200).json(notes);
    }   catch(err) {
        console.log("Error in getAllNotes: ",err);
        res.status(500).json({message:"Internal server Error"});
    }
}

export async function getNoteById(req, res) {
    try {
        // send the notes
        const note = await Note.findById(req.params.id);
        if (!note) {
            res.status(404).json({message:"Note Not Found"});
        }
        res.status(200).json(note);
    }   catch(err) {
        console.log("Error in getAllNotes: ",err);
        res.status(500).json({message:"Internal server Error"});
    }
}

export async function createNote(req, res){
    // create the notes
    // res.status(201).json({message:"your node has been created successfully"});
    try {
        const {title, content} = new Note(req.body);
        const newNote = new Note({title, content});

        const savednote = await newNote.save();
        res.status(201).json(savednote);
    }
    catch(err) {
        console.log("Error in createNote: ",err);
        res.status(500).json({message:"Internal server Error"});
    }
}

export async function updateNote(req, res){
    // update the notes
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title,content},{new:true});
        if (!updatedNote) {
            res.status(404).json({message:"Note Not Found"});
        }
        res.status(200).json(updatedNote);

    }
    catch(err) {
        console.log("Error in updateNote: ",err);
        res.status(500).json({message:"Internal server Error"});
    }
}

export async function deleteNote(req, res){
    // delete the notes
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNote) {
            res.status(404).json({message:"Note Not Found"});
        }
        res.status(200).json(deletedNote);

    }
    catch(err) {
        console.log("Error in deleteNote: ",err);
        res.status(500).json({message:"Internal server Error"});
    }

}