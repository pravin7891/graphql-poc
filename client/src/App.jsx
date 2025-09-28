import "./App.css";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_TODOS = gql`
  query GetAllTodos {
    getTodos {
      id
      title
      completed
      user {
        name
        email
      }
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_TODOS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : {error.message}</p>;
  return (
    <>
      <h1>Vite + React</h1>
      <div className="card">
        {data.getTodos.map((td) => (
          <div
            style={{
              marginTop: "1rem",
              justifyItems: "flex-start",
              border: "1px gray solid",
              borderRadius: "5px",
              padding: "10px",
            }}
          >
            <div>
              <strong>Title: </strong>
              {td.title}
            </div>
            <div>
              <strong>Status: </strong>
              {td.completed ? "Completed" : "Todo"}
            </div>
            <div>
              <strong>Created By: </strong>
              {td.user.name}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
