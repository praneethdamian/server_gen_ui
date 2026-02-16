const API_BASE_URL = "/api";

export async function saveScreen(screenId: string, name: string, components: any[]) {
  const response = await fetch(`${API_BASE_URL}/screens/${screenId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      metadata: { name },
      components,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to save screen");
  }

  return response.json();
}

export async function loadScreen(screenId: string) {
  const response = await fetch(`${API_BASE_URL}/screens/${screenId}`);

  if (!response.ok) {
    throw new Error("Failed to load screen");
  }

  return response.json();
}

export async function createScreen(screenId: string, name: string, components: any[]) {
  const response = await fetch(`${API_BASE_URL}/screens`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      screenId,
      name,
      components,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to create screen");
  }

  return response.json();
}

export async function deleteScreen(screenId: string) {
  const response = await fetch(`${API_BASE_URL}/screens/${screenId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete screen");
  }

  return response.json();
}

export async function getAllScreens() {
  const response = await fetch(`${API_BASE_URL}/screens`);

  if (!response.ok) {
    throw new Error("Failed to fetch screens");
  }

  return response.json();
}
