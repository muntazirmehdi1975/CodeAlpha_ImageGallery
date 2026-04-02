const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

let currentIndex = 0;

function openLightbox(index){
  currentIndex = index;
  lightbox.style.display = "flex";
  lightboxImg.src = images[index].src;
}

function closeLightbox(){
  lightbox.style.display = "none";
}

function changeImage(direction){
  currentIndex += direction;

  if(currentIndex < 0)
    currentIndex = images.length - 1;

  if(currentIndex >= images.length)
    currentIndex = 0;

  lightboxImg.src = images[currentIndex].src;
}

/* FILTER */
function filterImages(category){

  const items = document.querySelectorAll(".image");
  const buttons = document.querySelectorAll(".filters button");

  buttons.forEach(btn=>btn.classList.remove("active"));
  event.target.classList.add("active");

  items.forEach(item=>{
    if(category==="all" || item.classList.contains(category))
      item.style.display="block";
    else
      item.style.display="none";
  });
}document.addEventListener("keydown",(e)=>{

  if(lightbox.style.display === "flex"){

    if(e.key === "ArrowRight")
      changeImage(1);

    if(e.key === "ArrowLeft")
      changeImage(-1);

    if(e.key === "Escape")
      closeLightbox();
  }

});