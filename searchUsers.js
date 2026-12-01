const users = [
    { id: 1, name: "Rahul", age: 25, role: "admin" },
    { id: 2, name: "Amit", age: 17, role: "user" },
    { id: 3, name: "Ravi", age: 35, role: "user" },
    { id: 4, name: "Sam", age: 22, role: "user" },
    { id: 5, name: "John", age: 28, role: "admin" }
];

const userwithId = users.find(user => user.id === 3)
console.log("User with ID = 3: ", userwithId);

const userWithAdmin = users.find(user => user.role === "admin");
console.log("First admin: ", userWithAdmin)

const findName = users.findIndex(user => user.name == "Sam");
console.log("Index of Sam: ", findName);

function findUser(name) {
    const user = users.find(user => user.name === name);
    if(!user){
        return "User Not found"
    }
    return user
}
console.log(findUser("Amit"));

const deleteUser = (id) => {
    const userIndex = users.findIndex(user => user.id === id);
    if(userIndex == -1) {
        return "Invalid User ID"
    }
    users.splice(userIndex, 1);

    return "User Deleted!"
}
console.log(deleteUser(1))