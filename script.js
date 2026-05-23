let display_text = document.getElementById("display");


let operators = document.getElementsByClassName("operator");

let numbers = document.getElementsByClassName("number");

let delete_btn = document.getElementById("delete");
let clear_btn = document.getElementById("clear");
let equal_btn = document.getElementById("equals")


let user_input = "";

// making inner text of display_text as empty string:
display_text.value = "";

// adding event listner to clear_btn:

clear_btn.addEventListener("click",clear_btn_clicked);

function clear_btn_clicked(){
    display_text.value = "";
    user_input = "";
}

// adding event listner to delete button:

delete_btn.addEventListener("click",delete_btn_function);

function delete_btn_function(){
    display_text.value = display_text.value.slice(0, -1);
    user_input = user_input.slice(0,-1);
}

// adding event listner to operators:

for(let i=0;i<operators.length;i++){
    operators[i].addEventListener("click",operator_clicked)
}

function operator_clicked(){
    display_text.value += this.innerText;
    user_input += this.innerText;

}

// making display work:

for(let i=0;i<numbers.length;i++){
    numbers[i].addEventListener("click",number_clicked);
}

function number_clicked(){
    display_text.value += this.innerText;
    user_input += this.innerText;

}

// adding event listner to equal button:

equal_btn.addEventListener("click",equal_btn_function);

function equal_btn_function(){
    if(user_input === ""){
        display_text.value = "Error";
        return;
    }
    let result = eval(user_input);
    display_text.value = result;
    user_input = result.toString();
}


// do this again without eval