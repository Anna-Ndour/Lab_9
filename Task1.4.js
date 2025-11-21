function loadUsers() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Alice", "Bob", "Charlie"]);
        }, 2000);
    });
}

function loadPosts() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(["Post 1", "Post 2", "Post 3"]);
        }, 1000);
    });
}

function loadComments() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(42);
        }, 1500);
    });
}

Promise.all([loadUsers(), loadPosts(), loadComments()])
    .then(([users, posts, comments]) => {
        console.log("Users:", users.join(", "));
        console.log("Posts:", posts);
        console.log("Comments:", comments);
    });