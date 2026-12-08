const coach = {

name: "Simon",
academy: "Dime Academy",
specialty: "Player Development",
experience: "Basketball Skills Trainer"

};

document.getElementById("coachInfo").innerHTML =
`
<h4>${coach.name}</h4>
<p>Specialty: ${coach.specialty}</p>
<p>Academy: ${coach.academy}</p>
`;

document.getElementById("contactForm")
.addEventListener("submit", function(e){

let name =
document.getElementById("name").value;

if(name.length < 2){

alert("Enter a valid name");
e.preventDefault();

}

});

let player =
sessionStorage.getItem("playerName");

if(player){

document.getElementById("welcome")
.innerHTML =
"Welcome back " + player;

}

sessionStorage.setItem(
"playerName",
document.getElementById("name").value
);

