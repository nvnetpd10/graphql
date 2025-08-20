const express = require("express");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const bodyParser = require("body-parser");
const cors = require("cors");

// Fake data
const USERS = [
  { id: "1", name: "Alice" },
  { id: "2", name: "Bob" },
];

const TODOS = [
  { id: "1", title: "Learn GraphQL", completed: true, userId: "1" },
  { id: "2", title: "Build Fullstack App", completed: false, userId: "2" },
];

// Schema
const typeDefs = `
  type User {
    id: ID!
    name: String!
  }

  type Todo {
    id: ID!
    title: String!
    completed: Boolean
    user: User
  }

  type Query {
    getTodos: [Todo]
    getUsers: [User]
  }
`;

// Resolvers
const resolvers = {
  Todo: {
    user: (todo) => USERS.find((u) => u.id === todo.userId),
  },
  Query: {
    getTodos: () => TODOS,
    getUsers: () => USERS,
  },
};

// Start server
async function startServer() {
  const app = express();
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  app.use(cors(), bodyParser.json(), expressMiddleware(server));

  app.listen(8000, () => {
    console.log("🚀 GraphQL Server running at http://localhost:8000/graphql");
  });
}

startServer();
