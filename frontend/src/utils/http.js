export async function request(endpoint, data) {
  const options = { credentials: "same-origin", cache: "no-store" };
  if (data) {
    const { token } = await request("auth/csrf");
    Object.assign(options, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-CSRFToken": token },
      body: JSON.stringify(data),
    });
  }
  const res = await fetch("/api/" + endpoint + "/", options);
  if (res.status === 204) return null;
  if (!res.headers.get("content-type")?.includes("application/json"))
    throw Error("Cannot reach Medcore. Please try again.");
  const body = await res.json();

  if (!res.ok)
    throw Object.assign(
      Error(body.detail || Object.values(body).flat().join(" ")),
      { status: res.status },
    );
  return body;
}
