const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export const loginUser = async (email, password) => {

  const response = await fetch(
    `${API_URL}/api/auth/login`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        email,
        password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Login failed"
    );
  }

  localStorage.setItem(
    "user",
    JSON.stringify(data.user)
  );

  return data;
};

export const registerUser = async (name, email, password) => {
  
  const response = await fetch(
    `${API_URL}/api/auth/register`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        name,
        email,
        password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Registration failed"
    );
  }

  return data;
};

export const getCats = async () => {
  
  const response = await fetch(`${API_URL}/api/cats`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Error fetching cats"
    );
  }

  return data.cats;
};