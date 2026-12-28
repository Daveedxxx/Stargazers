fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    const status = document.querySelector("#status");

    if (!Array.isArray(events)) {
      throw new Error("Expected repository data to be an array");
    }

    events.forEach((event) => {
      const item = document.createElement("li");
      item.textContent = `${event.name} — starred ${event.starred}`;
      list.appendChild(item);
    });

    status.textContent = events.length
      ? `Loaded ${events.length} starred repositories.`
      : "No starred repositories found.";
  })
  .catch((error) => {
    console.error("Failed to load starred repositories:", error);
    document.querySelector("#status").textContent =
      "Unable to load starred repositories. Please try again later.";
  });
