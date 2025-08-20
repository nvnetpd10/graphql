// What is a Mutation in GraphQL?

// A mutation is used to create, update, or delete data on the server.

// It’s the “write” operation in GraphQL.

// Unlike queries (which can be cached), mutations usually change state.mutation CREATE_USER($input: CreateUserInput!) {
//   createUser(input: $input) {
//     id
//     name
//     email
//   }
// }


// Calling Mutation in Frontend (React Apollo)
import { gql, useMutation } from "@apollo/client";

const CREATE_USER = gql`
  mutation CREATE_USER($input: CreateUserInput!) {
    createUser(input: $input) {
      id
      name
      email
    }
  }
`;

function AddUser() {
  const [createUser, { data, loading, error }] = useMutation(CREATE_USER);

  const handleAdd = () => {
    createUser({
      variables: {
        input: { name: "Navneet", email: "navneet@example.com", password: "pass123" }
      }
    });
  };

  return (
    <div>
      <button onClick={handleAdd}>Add User</button>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && <p>User Created: {data.createUser.name}</p>}
    </div>
  );
}