export function getAllNotes(req, res) {
    // send the notes
    res.status(200).send("you just fetch the notes");
}

export function createNote(req, res){
    // create the notes
    res.status(201).json({message:"your node has been created successfully"});
}

export function updateNote(req, res){
    // update the notes
    res.status(200).json({message:"your node has been updated successfully"});
}

export function deleteNote(req, res){
    // delete the notes
    res.status(200).json({message:"your node has been deleted successfully"});
}