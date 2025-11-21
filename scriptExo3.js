// Global variable to store content div
let contentDiv = document.getElementById("content");

// Main load function
document.getElementById("loadBtn").addEventListener("click", async function () {
    let userId = document.getElementById("userSelect").value;

    // Validate selection
    if (!userId) {
        contentDiv.innerHTML = `<p class="error">Please select a user!</p>`;
        return;
    }

    // Clear previous content + loading state
    contentDiv.innerHTML = `<p class="loading">Loading profile...</p>`;

    try {
        // --- Task 3.1: Fetch User Profile ---
        const user = await fetchUser(userId);

        // Show user profile
        contentDiv.innerHTML = ""; // Clear loading text
        displayUserProfile(user);

        // --- Task 3.2: Fetch User's Posts ---
        contentDiv.innerHTML += `<p class="loading">Loading posts...</p>`;
        const posts = await fetchUserPosts(userId);

        // Display posts
        displayPosts(posts);

    } catch (error) {
        // --- Task 3.3: Error handling ---
        contentDiv.innerHTML = `<p class="error">Error: ${error.message}</p>`;
    }
});


// =====================================
//  Task 3.1 — Fetch User Profile
// =====================================

async function fetchUser(userId) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

    if (!response.ok) {
        throw new Error("User not found");
    }

    return await response.json();
}


// =====================================
//  Task 3.2 — Fetch User Posts
// =====================================

async function fetchUserPosts(userId) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);

    if (!response.ok) {
        throw new Error("Failed to load posts");
    }

    return await response.json();
}


// =====================================
//  Task 3.1 — Display User Profile
// =====================================

function displayUserProfile(user) {
    let html = `
        <div class="profile">
            <h2>${user.name}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Website:</strong> ${user.website}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        </div>
    `;

    contentDiv.innerHTML = html;
}


// =====================================
//  Task 3.2 — Display Posts
// =====================================

function displayPosts(posts) {
    // Remove "Loading posts..." message
    contentDiv.querySelector(".loading")?.remove();

    let html = `<h3>${posts.length} Posts</h3>`;

    posts.forEach(post => {
        html += `
            <div class="post">
                <h4>${post.title}</h4>
                <p>${post.body}</p>
                <small><strong>ID:</strong> ${post.id}</small>
            </div>
        `;
    });

    contentDiv.innerHTML += html;
}
