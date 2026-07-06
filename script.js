let newBtn=document.querySelector("#mode")
let currMode="light" //initial state

newBtn.addEventListener("click",()=>{
    if (currMode==="light"){
        currMode="dark";
        document.querySelector("body").style.backgroundColor="peru"
    }else{
        currMode="dark";
        document.querySelector("body").style.backgroundColor="white"
    }
    console.log(currMode)
})