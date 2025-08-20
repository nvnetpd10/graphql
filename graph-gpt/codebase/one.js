// // Your GraphQL Query from frontend:

// query GetTodosWithUser {
//   getTodos {
//     id
//     title
//     completed
//     user {
//       id
//       name
//     }
//   }
// }


// Your Server Resolvers:
// Query: {
//   getTodos: () => TODOS,  // returns a list of todos
// },
// Todo: {
//   user: (todo) => USERS.find((e) => e.id === todo.id), // gets called for each todo
// }


// When getTodos is resolved, GraphQL now has a list of todos:

// [
//   { "id": 1, "title": "Do homework", "completed": false },
//   { "id": 2, "title": "Go shopping", "completed": true }
// ]