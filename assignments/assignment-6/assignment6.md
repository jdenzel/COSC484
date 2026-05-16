-  If you're familiar with JS, the mongo syntax is similar to JS where you can call functions and pass parameters.

-  There is no need to create table or databases or collections. If it doesnt exist yet and you try to add data into it, mongo will recreate the database.

- There is no need to define columns or schema. Mongo uses documents that live inside collections and collections live inside databases

### generates unique id

## Commands:
insert one data:
- db.users.insertOne({name: "John})

insert many data:
-db.users.insertMany([{name: "jill"}, {name: "Mike}])

finding users:
fb.users.find()

finding users by alphabetical order:
- db.users.find().sort({ name: 1}) // -1 for reverse order

finding users by age order:
- db.users.find().sort({ age: 1}) 

skipping entries:
- db.users.find().skip(1) // skips first entry


passing objects to finding entries with name kyle
- db.users.find({ name: "Kyle"}) // finds users with name kyle


2. 
db.createCollection("customers")

3. 
const inputCustomers = [
  { name: "Nate", address: "123 Main Street" },
  { name: "James", address: "1834 South Charles" },
  { name: "Tupac", address: "222 Thugs Mansion Drive" },
  { name: "Fred", address: "5 Cavan Green Circle" },
  { name: "Cassie", address: "56 Riverside Avenue" }
]

4.
db.customers.insertMany(inputCustomers)

5. 
db.customers.find().sort({ name: 1})


6. 
db.customers.updateOne({ name: "Cassie", address: "56 Riverside Avenue"}, { $set: { address: "1244 William Street"}})

7. 
db.customers.drop()