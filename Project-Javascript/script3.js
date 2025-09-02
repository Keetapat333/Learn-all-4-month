function fetchAndDisplayUsers() {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(Response => {
        if (!Response.ok) {
            throw new Error("Network response was not ok" + Response.statusText)
        }
        return Response.json();
    })
    .then(data => {
        console.log(data);
        const usersContainer = document.getElementById("users-container")
        usersContainer.innerHTML = ""; //Clear any existing content

        data.forEach(user => {
            const userDiv = document.createElement("div");
                userDiv.innerHTML = `
                <h2>${user.name}</h2>
                <p><strong>Email :</strong> ${user.email}</p>
                <p><strong>Phone :</strong> ${user.email}</p>
                <p><strong>Website :</strong> ${user.email}</p>
                `;

                usersContainer.appendChild(userDiv);
        })
    })
    .catch(error => {
        console.error("There was a problem with the fetch operation", error);
    }); 
}


fetchAndDisplayUsers();
