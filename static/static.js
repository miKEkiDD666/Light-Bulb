let modal = document.getElementById("myModal")
let openmodal = document.getElementById("openModal")
let closemodal = document.getElementById("closeModal")
openmodal.addEventListener("click",function()
{
    modal.style.display="block"
})

closemodal.addEventListener("click",function()
{
   modal.style.display="none"
})

