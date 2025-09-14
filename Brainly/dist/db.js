import mongoose, { model, Schema } from "mongoose";
mongoose.connect("mongodb+srv://sm1716:OB6M0p7Yr3Goy9fD@cluster0.fci0ktm.mongodb.net/brainly");
const UserSchema = new Schema({
    username: { type: String, unique: true },
    password: String
});
export const UserModel = model("User", UserSchema);
const ContentSchema = new Schema({
    title: String,
    link: String,
    tag: [{ type: mongoose.Types.ObjectId, ref: 'Tag' }],
    userId: [{ type: mongoose.Types.ObjectId, ref: 'User', required: true }]
});
const linkSchema = new Schema({
    hash: String,
    userId: [{ type: mongoose.Types.ObjectId, ref: 'User', required: true, unique: true }],
});
export const LinkModel = model("Links", linkSchema);
export const ContentModel = model("Content", ContentSchema);
//# sourceMappingURL=db.js.map