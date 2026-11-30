const mongoose = require("mongoose");

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/college");
    console.log("MongoDB Connected!");

    // Schema
    const studentSchema = new mongoose.Schema({
        rollNo: Number,
        name: String,
        department: String
    });

    // Model
    const Student = mongoose.model("Student", studentSchema);

    // Remove existing student records with rollNo 102
    await Student.deleteMany({ rollNo: 102 });

    // Create
    await Student.create({
        rollNo: 102,
        name: "Rahul",
        department: "CSE"
    });
    console.log("Student inserted!");

    // Read
    console.log(await Student.find());

    // Update
    await Student.updateOne(
        { rollNo: 102 },
        { $set: { department: "ISE" } }
    );
    console.log("Student updated!");

    console.log(await Student.findOne({ rollNo: 102 }));

    // Delete
    await Student.deleteOne({ rollNo: 102 });
    console.log("Student deleted!");

    await mongoose.disconnect();
}

main();