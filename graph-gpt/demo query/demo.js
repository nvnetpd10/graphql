// Fake GraphQL endpoint (doesn't actually exist)
const GRAPHQL_URL = "https://example.com/graphql";

// The GraphQL query
const query = `
  query GetUsers {
    users {
      id
      name
      email
    }
  }
`;

// Function to fake the call
async function fetchFakeUsers() {
  try {
    const response = await fetch(GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer faketoken123" // Optional
      },
      body: JSON.stringify({ query })
    });

    // Normally you'd parse real data
    const result = await response.json();
    console.log("GraphQL Response:", result);

  } catch (error) {
    console.error("Error fetching fake users:", error);
  }
}

// Call the fake query
fetchFakeUsers();
