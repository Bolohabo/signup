document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const user = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
    };

    console.log("User Signed Up:", user);

    alert("Sign Up Successful!");
});
