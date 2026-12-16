//alert("hello from js");

var users =[
    { 
        "name": "John Doe",
        "gender" : "male",
        "image" : "john.png"
    },
    {
        "name": "Jane Doe",
        "gender" : "female",
        "image" : "jane.png"
    }
];
var curID = 0;

function toggleUser() {
    curID = 1- curID;

    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender"); 
    var userImage = document.getElementById("user-image");

    userName.innerHTML = users[curID].name;
    userGender.innerHTML = users[curID].gender;
    userImage.src = users[curID].image;
}    
 function randomUser() {
    fetch("https://randomuser.me/api/")
        .then(function(res) {
            return res.json();
        })
        .then(function(data) {
            var user = data.results[0];
            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");
            var userImage = document.getElementById("user-image");

            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;
            userImage.src = data.results[0].picture.large;
        })
        .catch(function(error) {
            console.log("Error occurred:" + error);
        });
}