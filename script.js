const div = document.createElement("div");

div.style.width = "300px";
div.style.backgroundColor = "lightgreen";
div.style.padding = "20px";

div.setAttribute("id","myDiv");

const ul = document.createElement("ul");
div.appendChild(ul);

const li1 = document.createElement("li");
li1.textContent= "Apple";

const li2 = document.createElement("li");
li2.textContent= "Banana";

const li3 = document.createElement("li");
li3.textContent= "Orange";

ul.appendChild(li1);
ul.appendChild(li2);
ul.appendChild(li3);

ul.removeChild(li2);

div.style.backgroundColor = "blue";

div.setAttribute("data-status", "updated");

document.body.appendChild(div);