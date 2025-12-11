let h5=document.querySelector("h5");
let add=document.querySelector("#f");


let count=0;

add.addEventListener("click",function(){
    if(count === 0){
        h5.innerHTML="Friends";
        h5.style.color="green";
        add.innerHTML="Remove Friend";
        add.style.backgroundColor="#dadada"
        add.style.color="#111";
        count=1;
    }else{
        h5.innerHTML="Stranger";
        h5.style.color="red";
        add.innerHTML="Add Friend";
        add.style.backgroundColor="rgb(46,46,197)";
        add.style.color="#fff";
        count=0;
    }
});