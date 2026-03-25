//add event button
document.getElementById("btn-reset").addEventListener("click", function() {
  let x = document.getElementById("taille-x").value;
  let y = document.getElementById("taille-y").value;
  InitMap(parseInt(x), parseInt(y));
});