import { gql, useQuery } from "@apollo/client";

// 1. Define the query
const GET_TODOS = gql`
  query {
    getTodos {
      id
      title
    }
  }
`;

function App() {
  // 2. Call the query
  const { data, loading, error } = useQuery(GET_TODOS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <ul>
      {data.getTodos.map((todo) => (
        <li key={todo.id}>{todo.title}</li>
      ))}
    </ul>
  );
}

export default App;
