
const level = () => {
   let progress=[95,50,60,85,95];
   let bar=document.querySelectorAll(".progress_bar");
   

   for(let i=0;i< bar.length;i++){
     let pro=0;
   let fill=setInterval(()=>{
    
    if(pro>=progress[i]){
        clearInterval(fill);
    }
    else{
        pro++;
        bar[i].style.width=pro+"%";
        bar[i].textContent=pro+"%";
    }
   },50);
   }
   
}
