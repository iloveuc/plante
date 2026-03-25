let plant = document.getElementById("plant").object3D;
let obstacle_sphere = document.getElementById("obstacle-sphere").object3D;
let carre1 = document.getElementById("map-carre-1").object3D;
let carre2 = document.getElementById("map-carre-2").object3D;
let carre_size = 3;
function InitMap(x, y) {
  map = [];
  for (let i = 0; i < x; i++) {
    for (let j = 0; j < y; j++) {
      //init info to carre 
      let carre_info = [];
      carre_info[0] = i;
      carre_info[1] = j;
      carre_info[2] = 1;
      //init carre to scene
      let carre_prefab = carre1.clone();
      carre_prefab.position.set(carre_info[0] * carre_size, 0.1, carre_info[1] * carre_size);
      carre_prefab.scale.set(carre_size, carre_size, 1);
      scene.add(carre_prefab);
    }
  }
}

function planter(x, y) {
  let plant_prefab = plant.clone();
  plant_prefab.position.set(x * carre_size, 0, y * carre_size);
  plant_prefab.scale.set(1, 1, 1);
  scene.add(plant_prefab);
}

function obstacle(x, y) {
  let obstacle_prefab = obstacle_sphere.clone();
  obstacle_prefab.position.set(x * carre_size, 0, y * carre_size);
  obstacle_prefab.scale.set(1, 1, 1);
  scene.add(obstacle_prefab);
}

