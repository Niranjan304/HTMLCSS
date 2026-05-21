function showData() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;

    document.getElementById("output").innerHTML =
        "Thank you " + name + " | Email: " + email;

    return false;
}