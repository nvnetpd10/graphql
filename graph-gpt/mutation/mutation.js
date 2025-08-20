const { ApolloServer, gql } = require("apollo-server");

// 🗄 Fake in-memory DB
let users = [
  { id: "1", name: "Navneet", email: "navneet@example.com" },
  { id: "2", name: "John", email: "john@example.com" }
];

// 📜 Type Definitions
const typeDefs = gql`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }

  input CreateUserInput {
    name: String!
    email: String!
  }

  input UpdateUserInput {
    id: ID!
    name: String
    email: String
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
    updateUser(input: UpdateUserInput!): User!
    deleteUser(id: ID!): String!
  }
`;

// ⚙️ Resolvers
const resolvers = {
  Query: {
    users: () => users,
    user: (_, { id }) => users.find(u => u.id === id)
  },
  Mutation: {
    createUser: (_, { input }) => {
      const newUser = { id: String(users.length + 1), ...input };
      users.push(newUser);
      return newUser;
    },
    updateUser: (_, { input }) => {
      const index = users.findIndex(u => u.id === input.id);
      if (index === -1) throw new Error("User not found");
      users[index] = { ...users[index], ...input };
      return users[index];
    },
    deleteUser: (_, { id }) => {
      users = users.filter(u => u.id !== id);
      return `User with ID ${id} deleted successfully`;
    }
  }
};

// 🚀 Start Server
const server = new ApolloServer({ typeDefs, resolvers });

server.listen().then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
