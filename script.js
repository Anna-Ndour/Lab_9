/* -----------------------------------------
   Task 2.1 — Load Single Post
------------------------------------------ */

document.getElementById("loadPostBtn").addEventListener("click", async function () {
    const container = document.getElementById("postContainer");

    container.innerHTML = `<p class="loading">Loading...</p>`;

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

        if (!response.ok) throw new Error("Failed to load post");

        const post = await response.json();

        container.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        `;
    } catch (error) {
        container.innerHTML = `<p class="error">${error.message}</p>`;
    }
});


/* -----------------------------------------
   Task 2.2 — Load Multiple Users
------------------------------------------ */

document.getElementById("loadUsersBtn").addEventListener("click", async function () {
    const container = document.getElementById("usersContainer");

    container.innerHTML = `<p class="loading">Loading users...</p>`;

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users?_limit=5");

        if (!response.ok) throw new Error("Failed to load users");

        const users = await response.json();

        container.innerHTML = ""; // Clear loading message

        users.forEach(user => {
            const card = document.createElement("div");
            card.className = "user-card";

            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        container.innerHTML = `<p class="error">${error.message}</p>`;
    }
});


/* -----------------------------------------
   Task 2.3 — Search for Specific Post
------------------------------------------ */

document.getElementById("searchPostBtn").addEventListener("click", async function () {
    const id = Number(document.getElementById("postIdInput").value);
    const result = document.getElementById("searchResult");

    if (!id || id < 1 || id > 100) {
        result.innerHTML = `<p class="error">Please enter a valid ID (1–100)</p>`;
        return;
    }

    result.innerHTML = `<p class="loading">Searching...</p>`;

    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

        if (!response.ok) throw new Error("Post not found");

        const post = await response.json();

        result.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        `;
    } catch (error) {
        result.innerHTML = `<p class="error">${error.message}</p>`;
    }
});



