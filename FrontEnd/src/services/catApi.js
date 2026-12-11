import { API_URL } from "./apiConfig";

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

export const getCatId = async (id) => {
    
    const response = await fetch(
        `${API_URL}/api/cats/${id}`
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Error fetching cat"
        );
    }

    return data.cat;
};

export const createCat = async (catData) => {

    const response = await fetch(
        `${API_URL}/api/cats`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify(catData),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Error creating cat"
        );
    }

    return data;
};

export const updateCat = async (id, catData) => {

    const response = await fetch(
        `${API_URL}/api/cats/${id}`,
        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify(catData),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Error updating cat"
        );
    }

    return data;
};

export const deleteCat = async (id) => {
    
    const response = await fetch(
        `${API_URL}/api/cats/${id}`,
        {
            method: "DELETE",
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Error deleting cat"
        );
    }

    return data;
};