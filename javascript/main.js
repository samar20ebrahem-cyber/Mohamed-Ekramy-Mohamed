const menuBtn = document.getElementById("menuBtn")
const navBar = document.getElementById("navBar")
const icon = menuBtn.querySelector("i")

menuBtn.addEventListener("click",()=>{
    navBar.classList.toggle("active")
    if(navBar.classList.contains("active")){
        icon.classList.remove("fa-bars")
        icon.classList.add("fa-xmark")
    }else{
        icon.classList.remove("fa-xmark")
        icon.classList.add("fa-bars")
    }
})