require("dotenv").config();

const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI);

async function main() {
    await client.connect();
    console.log("MongoDB Connected");

    const db = client.db("college");
    const students = db.collection("students");


    await students.insertOne({
        rollNo: 101,
        name: "Tarun",
        department: "CSE"
    });
    console.log("Student inserted");


    console.log(await students.findOne({ rollNo: 101 }));


    await students.updateOne(
        { rollNo: 101 },
        { $set: { department: "ISE" } }
    );
    console.log("Student updated");


    console.log(await students.findOne({ rollNo: 101 }));


    await students.deleteOne({ rollNo: 101 });
    console.log("Student deleted");

    await client.close();
}

main();