/*نمسك النافبار*/
const nav= document.querySelector("nav");
/*نعمل زرار جديد*/
const button =document.createElement("button");
button.classList.add("menu-toggle")
/*نضيف جوه 3 خطوط (span)*/
for(let i = 0; i<3; i++){
const span = document.createElement("span")
button.appendChild(span)
}
/*نضيف الزرار جوه النافبار*/
nav.appendChild(button)


/*نحصل على قائمة الروابط*/
const navLinks = document.querySelector("nav ul");

/*نضيف حدث النقر على الزر*/
button.addEventListener("click", () => {
    /*نبدل فئة "active" على قائمة الروابط*/
    navLinks.classList.toggle("active");
});



