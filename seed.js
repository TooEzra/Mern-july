const { connectDB, mongoose } = require('./db');
const { Users } = require('./Models/Users');
const { Task } = require('./Models/Task');

async function main(){
    await connectDB();

    await Users.deleteMany({});
    await Task.deleteMany({});

    await Users.insertMany([
        {name: "Alice", email: "alice@example.com", role: "admin"},
        {name: "Bob", email: "bobby@example.com "}
    ]);

    await Task.insertMany([
        {title: "write proposals", status: "todo", owner: "Alice"},
        {title: "Design schema", status: "in-progress", owner: "Dedan"},
    ]);
    
    console.log("Data populated");
    await mongoose.disconnect();
}

main();