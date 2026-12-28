import express from 'express';
import { buildSchema } from 'graphql';
import { createHandler } from 'graphql-http/lib/use/express';

const app = express();
const PORT = 4000;

// Define GraphQL Schema
const schema = buildSchema(`
    type Query {
        hello: String
        student: String
    }
`);

// Resolver Functions
const root = {
    hello: () => "Hello World!",
    student: () => "Welcome to GraphQL API"
};

// GraphQL Endpoint
app.all('/graphql', createHandler({
    schema: schema,
    rootValue: root
}));

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});