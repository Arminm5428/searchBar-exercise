const input = document.getElementById("searchInput");

input.addEventListener("keyup", (e) => {
    let userInput = e.target.value.toLowerCase();
    let names = document.querySelectorAll(".name");

    for (let i = 0; i < names.length; i++) {
        // if (names[i].innerText.toLowerCase() === userInput) {
        //     names[i].style.color = "yellow";
        // } else {
        //     names[i].style.color = "white";
        // }
        if (userInput === '') {
            names[i].style.display = "block";
        } else if (names[i].textContent.toLowerCase().includes(userInput)) {
            names[i].style.display = "block";
        } else {
            names[i].style.display = "none";
        }
    }
    
    // console.log(names[0].textContent.toLowerCase());
})

// console.log(names.length)