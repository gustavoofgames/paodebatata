const add = document.getElementById("add");
document.getElementById("boton").onclick = function() {
    add.style.display = "block"; };
    
document.getElementById("fecharadd").onclick = function() {
   add.style.display = "none"; };

   window.onclick = function(event) {
    if (event.target == add) {
        add.style.display = "none";};
};