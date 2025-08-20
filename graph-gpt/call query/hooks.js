// useQuery

// Purpose → Fetch data from the server when the component renders.

// const { data, loading, error } = useQuery(MY_QUERY, {
//   variables: { id: 1 },
//   pollInterval: 5000, // optional: auto-refresh every 5s
// });




// useLazyQuery

// Purpose → Fetch data only when you decide, not on component mount.

// const [getUser, { data, loading }] = useLazyQuery(GET_USER);

// <button onClick={() => getUser({ variables: { id: 1 } })}>
//   Fetch User
// </button>


// useMutation

// Purpose → Send write operations (add, update, delete).

// const [addTodo, { data, loading, error }] = useMutation(ADD_TODO);

// <button
//   onClick={() => addTodo({ variables: { title: "New Task" } })}
// >
//   Add Todo
// </button>


// useSubscription

// Purpose → Listen to real-time data updates from the server via WebSockets.

// const { data, loading } = useSubscription(MESSAGE_ADDED);

// if (!loading) console.log("New message:", data.messageAdded);