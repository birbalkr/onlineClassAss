import mongoose from "mongoose";
export const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        require: true
    }
});
const Note = mongoose.model("Note", noteSchema);
export default Note;
//# sourceMappingURL=notes.model.js.map