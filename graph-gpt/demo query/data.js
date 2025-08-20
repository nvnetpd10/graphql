async function fetchFakeUsersLocally() {
  const fakeData = {
    data: {
      users: [
        { id: "1", name: "Alice", email: "alice@example.com" },
        { id: "2", name: "Bob", email: "bob@example.com" }
      ]
    }
  };
  console.log("Mocked GraphQL Data:", fakeData);
}

fetchFakeUsersLocally();
