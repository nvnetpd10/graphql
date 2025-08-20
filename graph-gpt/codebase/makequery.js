import { gql } from "@apollo/client";

export const GET_TODOS_WITH_USER = gql`
  query GetTodosWithUser {
    getTodos {
      id
      title
      completed
      user {
        id
        name
      }
    }
  }
`;


// another file 
import { useQuery } from "@apollo/client";
import { GET_TODOS_WITH_USER } from "./queries";

function TodosList() {
  const { data, loading, error } = useQuery(GET_TODOS_WITH_USER);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <table>
      <tbody>
        {data.getTodos.map((todo) => (
          <tr key={todo.id}>
            <td>{todo.title}</td>
            <td>{todo.completed ? "✅" : "❌"}</td>
            <td>{todo?.user?.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TodosList;
