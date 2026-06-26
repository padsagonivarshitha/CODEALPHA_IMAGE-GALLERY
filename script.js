// LIGHTBOX
const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");

images.forEach(img=>{
    img.addEventListener("click",()=>{
        lightbox.style.display="flex";
        lightboxImg.src=img.src;
    });
});

closeBtn.addEventListener("click",()=>{
    lightbox.style.display="none";
});

lightbox.addEventListener("click",(e)=>{
    if(e.target===lightbox){
        lightbox.style.display="none";
    }
});

// FILTER FUNCTION
function filter(category){
    images.forEach(img=>{
        if(category==="all" || img.dataset.category===category){
            img.style.display="block";
        }else{
            img.style.display="none";
        }
    });
}

// SEARCH FUNCTION
document.getElementById("search").addEventListener("input",function(){
    let value=this.value.toLowerCase();

    images.forEach(img=>{
        let cat=img.dataset.category.toLowerCase();
        if(cat.includes(value)){
            img.style.display="block";
        }else{
            img.style.display="none";
        }
    });
});
