const grid = document.getElementById("questionGrid");

const status = [
    "correct",
    "wrong",
    "pending",
    "correct",
    "pending",
    "wrong",
    "correct",
    "pending",
    "correct",
    "wrong",
    "pending",
    "correct",
    "pending",
    "pending",
    "wrong",
    "correct",
    "correct",
    "pending",
    "wrong",
    "pending"
];

status.forEach((item, index) => {

    const box = document.createElement("div");

    box.classList.add("qbox", item);

    if(item==="correct")
        box.innerHTML="✓";

    else if(item==="wrong")
        box.innerHTML="✗";

    else
        box.innerHTML="−";

    box.title="Question "+(index+1);

    grid.appendChild(box);

});