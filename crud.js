const { connectDB, mongoose } = require('./db');
const { Users } = require('./Models/Users');
const { Task } = require('./Models/Task');

async function main(){
    await connectDB();

    //CREATE
    const john = await Users.create({name: "John", email: "john@plp.com" });
    console.log("Created:", john);

    //READ
    const users = await Users.find().select("name email");
    console.log("All users:", Users);

    //UPDATE
    await Users.updateOne({email: "john@plp.com"}, {role: "admin"});
    console.log("Updated John's role to admin");

    //DELETE
    await Users.deleteOne({email: "john@plp.com" });
    console.log("Bye John");

    //AGGREGATION
    const byStatus = await Task.aggregate([
        {$group: {_id: "$status", total: {$sum: 1} } }
    ]);
    console.log("Tasks by status:", byStatus);

    await mongoose.disconnect();



}

main();