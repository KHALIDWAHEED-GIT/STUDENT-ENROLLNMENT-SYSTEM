

function generateCard() {

    var name = document.getElementById("name").value;
    var father = document.getElementById("father").value;
    var cnic = document.getElementById("cnic").value;
    var course = document.getElementById("course").value;
    var imageInput = document.getElementById("image");
    var image = imageInput.files[0];

    
    if (name === "" || father === "" || cnic === "" || course === "" || !image) {
        alert("Please submit all requirements!");
        return;
    }

  
    var card = document.createElement("div");
    card.style.width = "350px";
    card.style.border = "2px solid black";
    card.style.borderRadius = "15px";
    card.style.padding = "15px";
    card.style.marginTop = "20px";
    card.style.textAlign = "center";

   
    var heading = document.createElement("h2");
    heading.innerText = "APTECH STUDENT CARD";
    heading.style.color = "green";

    
    var img = document.createElement("img");
    img.src = URL.createObjectURL(image);
    img.width = 120;
    img.height = 120;
    img.style.borderRadius = "10px";

    
    var p1 = document.createElement("p");
    p1.innerText = "Name: " + name;

    var p2 = document.createElement("p");
    p2.innerText = "Father Name: " + father;

    var p3 = document.createElement("p");
    p3.innerText = "CNIC: " + cnic;

    var p4 = document.createElement("p");
    p4.innerText = "Course: " + course;

    
    card.appendChild(heading);
    card.appendChild(img);
    card.appendChild(p1);
    card.appendChild(p2);
    card.appendChild(p3);
    card.appendChild(p4);

   
    var container = document.getElementById("cardContainer");
    container.innerHTML = "";

    
    container.appendChild(card);
}