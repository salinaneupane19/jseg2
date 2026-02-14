let btn=document.querySelector("#btn");
let click=0;
btn.addEventListener("click", ()=> {
    // alert("button is clicked");
    let result=document.querySelector("#clickresult");
    click++;
    result.innerText=click;

});