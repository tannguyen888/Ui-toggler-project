
function start() {
activeHandler()

}
const panel = document.querySelector(".tab-pane");
var $ = document.querySelector.bind(document);
var $$ = document.querySelectorAll.bind(document);

const line = document.querySelector(".line");



function activeHandler() {
    
 const tabs = $$(".tab-item");
  const panes = $$(".tab-pane");
     tabs.forEach((tab, index) =>  {
       tab.onclick = function() {   
       const tabActive = $$(".tab-item.active");
      
       const panActive = $$(".pan");
       const line = $(".line");
       if(tabActive && panActive) {
    $(".tab-item.active").classList.remove("active");
    $(".tab-pane.active").classList.remove("active");
     }
    
         line.style.left = tab.offsetLeft + "px";
       line.style.width = tab.offsetWidth + "px";
        tab.classList.add("active");
       panes[index].classList.add("active");

   
         
       }; 
      
    
     })
      
}
start();

//lưu ý props tab gốc sẽ có chứa classlist còn khi gọi lại 
