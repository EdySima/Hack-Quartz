var popup = document.getElementById("popup");
var cards = document.getElementsByClassName("modal-content");
function ShowContent(index){
    cards = document.getElementsByClassName("modal-content");
    popup = document.getElementById("popup");
    for(var k = 0; k < cards.length; k++){
        cards[k].style.display = "none";
    }
    console.log(cards);
    popup.style.display = "block";
    contentModal = document.getElementById("function_" + index);
    contentModal.style.display = "block";
}
var functions_btn = document.getElementsByClassName("btn_functions");
for(var i = 0; i < functions_btn.length; i++){
    functions_btn[i].addEventListener('click',ShowContent.bind(null,i));
}
window.onclick = function(event) {
    popup = document.getElementById("popup");
    if (event.target === popup) {
        popup.style.display = "none";
    }
}