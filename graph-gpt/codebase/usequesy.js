// useQuery is a React hook provided by Apollo Client.

// It’s used inside your React components to run a GraphQL query and automatically manage:

// Sending the request

// Tracking loading state (loading)

// Handling errors (error)

// Storing the response data (data)



import { gql, useQuery } from "@apollo/client";

const GET_TODOS = gql`
  query {
    getTodos {
      id
      title
      completed
    }
  }
`;

function TodosComponent() {
  const { data, loading, error } = useQuery(GET_TODOS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error occurred: {error.message}</p>;

  return (
    <ul>
      {data.getTodos.map((todo) => (
        <li key={todo.id}>
          {todo.title} - {todo.completed ? "✅" : "❌"}
        </li>
      ))}
    </ul>
  );
}


// Useful Features of useQuery

const GET_USER = gql`
  query($id: ID!) {
    getUser(id: $id) {
      id
      name
    }
  }
`;

const { data } = useQuery(GET_USER, {
  variables: { id: "1" },
});
