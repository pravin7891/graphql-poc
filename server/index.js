const cors = require("cors");
const express = require("express");
const { ApolloServer } = require("@apollo/server");

const { expressMiddleware } = require("@as-integrations/express5");
const bodyParser = require("body-parser");
const { USERS, TODOS } = require("./data");

async function initServer() {
  const app = express();

  app.use(cors());
  app.use(bodyParser.json());

  const server = new ApolloServer({
    typeDefs: `
        type Todo {
            id: ID!
            userId: String!
            title: String!
            completed: Boolean
            user: User
        }
        type Address {
            city: String
            zipcode: String
            street: String
            suite: String
        }
        type User {
            id: ID!
            name: String!
            username: String!
            email: String!
            phone: String!
            address: Address
        }
        
        type Query {
            getTodos: [Todo]
            getAllUsers: [User]
            getUserById(id: ID!): User
        }
    `,
    resolvers: {
      Todo: {
        user: (todo) => USERS.find((usr) => usr.id === todo.userId),
      },
      Query: {
        getTodos: () => TODOS,
        getAllUsers: () => USERS,
        getUserById: (id) => USERS.find((usr) => usr.id === id),
      },
    },
  });
  await server.start();
  app.use("/graphql", expressMiddleware(server));
  app.listen(8000, () => console.log(`Server started on PORT 8000`));
}

initServer();
