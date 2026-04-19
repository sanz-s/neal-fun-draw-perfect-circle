let el = document.querySelector("#__layout > div > div > main > section > div");
let dotBound = document.querySelector("#__layout > div > div > main > header > button").getBoundingClientRect();
let r = 400;
let gap = 10;
let diff = 179;
let cx = dotBound.x+(dotBound.width/2);
let cy = dotBound.y+(dotBound.height/2);
function createEvent(type,x,y){
  let e = new MouseEvent(type, {
    bubbles: true,
    cancelable: true,
    clientX: x,
    clientY: y
  });
  el.dispatchEvent(e);
};
function getPoint(deg) {
  const rad = (deg % 360) * (Math.PI / 180);
  return {
    x: +(cx + r * Math.cos(rad)),
    y: +(cy + r * Math.sin(rad))
  }
}

let d = 0;
createEvent('mousedown',getPoint(d).x,getPoint(d).y);

let interval = setInterval(function(){
  d+=diff;
  createEvent("mousemove",getPoint(d).x,getPoint(d).y);
  if (d == 360) {
    clearInterval(interval);
    createEvent('mouseup',getPoint(d).x,getPoint(d).y);
  }
},gap);
