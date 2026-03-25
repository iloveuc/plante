//define global variable
let scene = document.querySelector('a-scene').object3D;
let map = [[0, 0, 3], [0, 1, 1], [1, 1, 1], [1, 0, 3]];
let posRobot = [2, 1, 0];

//create json 
function writeJson(map2, posRob) {
  let obj = {
    taille: [],
    map: [],
    pos: []
  };
  let column = map2.length;
  let row = map2[0].length;

  obj.taille.push(column);
  obj.taille.push(row);

  for (let i = 0; i < column; i++) {
    for (let j = 0; j < row; j++) {

      obj.map.push(map2[i][j]);
    }
  }

  obj.pos.push(posRobot[0]);
	obj.pos.push(posRobot[1]);
	obj.pos.push(posRobot[2]);

  let json = JSON.stringify(obj);
  let fs = require('fs');
  fs.writeFile('myjsonfile.json', json, 'utf8', callback);
	//console.log(json);
}

writeJson(map, posRobot);