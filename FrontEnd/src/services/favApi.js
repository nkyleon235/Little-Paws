import { API_URL } from "./apiConfig";

export const getFav = async (userId) => {

  console.log("ID recibido en getFav:", userId)
  
  const response = await fetch(
    `${API_URL}/api/favorites/${userId}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Cound not retrieve favorites"
    );
  }

  return data;
};

export const addFav = async (userId, catId) => {
  
  const response = await fetch(
    `${API_URL}/api/favorites`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        userId,
        catId,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Could not add favorite"
    );
  }

  return data;
};

export const removeFav = async (userId, catId) => {

  const response = await fetch(
    `${API_URL}/api/favorites/${catId}`,
    {
      method: "DELETE",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        userId,
      }),
    }
  );

  const data = await response.json();

  if(!response.ok) {
    throw new Error(
      data.message || "Could not remove favorite"
    );
  }

  return data;
};