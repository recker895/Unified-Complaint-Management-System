const BASE_URL = "http://127.0.0.1:8000";

export const submitComplaint = async (text) => {
  const res = await fetch(`${BASE_URL}/complaint`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  return res.json();
};

export const getComplaints = async () => {
  const res = await fetch(`${BASE_URL}/complaints`); // ❗ NO trailing slash
  return res.json();
};