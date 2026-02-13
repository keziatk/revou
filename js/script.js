// WELCOME NAME
let userName = prompt("Masukkan nama kamu:");
if(userName){
    document.getElementById("welcomeText").innerText =
        "Hi " + userName + ", Welcome To Website";
}

// FORM VALIDATION + OUTPUT
document.getElementById("messageForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let birth = document.getElementById("birth").value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let message = document.getElementById("message").value;

    if(!gender){
        alert("Pilih jenis kelamin!");
        return;
    }

    let now = new Date();

    document.getElementById("resultBox").innerHTML = `
        <p><b>Current time:</b> ${now}</p>
        <p><b>Nama:</b> ${name}</p>
        <p><b>Tanggal Lahir:</b> ${birth}</p>
        <p><b>Jenis Kelamin:</b> ${gender.value}</p>
        <p><b>Pesan:</b> ${message}</p>
    `;
});
