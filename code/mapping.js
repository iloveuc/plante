function get_distributeur(){
  return document.getElementByClassName("distributeur")[0];
}

function get_robot(){
  return document.getElementByClassName("robot")[0];
}

function get_obstacles(){
  return document.getElementsByClassName("obstacle");
}

function get(x){
  if(x.replace(/ /g,'').equals("distributeur")){return get_distributeur();}
  if(x.replace(/ /g,'').equals("robot")){return get_robot();}
  else{return get_obstacles();}
}

function get_position(a){
  let st = a.getAttribute("position");
  let trimsst = st.replace(/ /g,'')
  let ar = Object.assign([], st);
  let x = parseFloat(ar[0]);
  let y = parseFloat(ar[1]);
  let z = parseFloat(ar[2]);
  let arr = new Array();
  arr.push(x);
  arr.push(y);
  arr.push(z);
  return arr;
}

function get_distributeur_position(){
  let d = get_distributeur();
  return get_position(d); 
}

function get_robot_position(){
  let r = get_robot();
  return get_position(r); 
}

function get_obtacles_position(){
  let obs = get_obstacles();
  let result = new Array();
  obs.forEach((x)=>{
    let r = get_position(x);
    result.push(r);
  });
  return result; 
}

function get_p(x){
  if(x.replace(/ /g,'').equals("distributeur")){return get_distributeur_position();}
  if(x.replace(/ /g,'').equals("robot")){return get_robot_position();}
  else{return get_obtacles_position();}
}

function update_position_by_index(nval,index){
  let xprime=Array.from(nval);
  let st ;
  xprime.ForEach((item) => {
     st += item.toString();
     st += ' ';
  })
  st = st.trim();
  document.getElementByClassName("robot")[index].position = st;
}

function update_rotation_by_index(rota,control){
  if(control == true){
    let xprime=Array.from(rota);
    let st ;
    xprime.ForEach((item) => {
       st += item.toString();
       st += ' ';
    })
    st = st.trim();
    document.getElementByClassName("robot")[index].rotation = st;
  }
}

function update_by_index(nval,rota,index,control){
  update_rotation_by_index(rota,control);
  update_position_by_index(nval,index);
}

function work(){
  var where = 0;
  var finish = false;
  var x_last = 0;
  var y_last = 0;
  var swift = false;
  var chemin = ["0 0 0", "1 1 1", "1 1 2", "2 1 2","2 2 2"];
  let upd=function UpdatePosition(chemin, where) {
    if (where == chemin.length - 1) {
      chemin = chemin.reverse();
    }
    let tourne = false;
    let rota = Array.from([0, 0, 0]);
    if (swift == true && chemin[where][0] != x_last) {
      tourne = true;
      if (x_last < chemin[where][0]) {
        rota[0] = 1;
        }
        else {
          rota[0] = -1;
        }
        x_last = chemin[where][0];
    }
    else if (swift == false && chemin[where][1] != y_last) {
      tourne = true;
      if (y_last < chemin[where][1]) {
        rota[1] = 1;
      }
      else {
        rota[1] = -1;
      }
    }
    let evt = setInterval(UpdatePosition(chemin, where), 1000);
    update_position_by_index(chemin, where, tourne, rota);
    if (where >= 2 * (chemin.length - 1)) {
      finish = true;
    }
    if (finish == true) {
      clearInterval(evt);
    }
    where = where + 1;
  }
  
}
//document.onwheel = work;
