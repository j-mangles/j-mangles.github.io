/* A schematic reach of the Nile. Distances across the floodplain follow the
   river's bends. Each site's waterline ends at the edge of its last wet plot. */
(() => {
  "use strict";
  const canvas = document.querySelector("#map canvas");
  const ctx = canvas.getContext("2d");
  const width = 820, height = 520;
  ctx.scale(canvas.width / width, canvas.height / height);
  const style = getComputedStyle(document.documentElement);
  const colour = key => style.getPropertyValue("--" + key).trim();
  const ink = colour("ink"), paper = colour("room-ink"), water = colour("river");
  const river = y => 397 - 79 * Math.cos((y - 88) * Math.PI / 180);
  const bank = (side,y) => river(y) + side * (43 + 5 * Math.cos(y / 28));
  const locations = {
    A: {side:1, row:40, house:80},
    B: {side:-1, row:208, house:237},
    C: {side:1, row:375, house:52}
  };
  const plotWidth = 34, plotHeight = 65;
  const path = (points, fill, stroke, weight = 1) => {
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
    if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = weight; ctx.stroke(); }
  };
  function curve(start, end, xAt) {
    const points = [];
    for (let y = start; y < end; y += 3) points.push([xAt(y), y]);
    points.push([xAt(end), end]);
    return points;
  }
  function band(start, end, left, right, fill, stroke, weight) {
    path([...curve(start,end,left), ...curve(start,end,right).reverse(), [left(start),start]], fill, stroke, weight);
  }

  // Use a repeatable layout so a flood comparison changes only the water.
  let seed;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  function terrain() {
    ctx.fillStyle = colour("land");
    ctx.fillRect(0,0,width,height);
    for (const side of [-1,1]) {
      const rim = y => bank(side,y) + side * (180 + 13*Math.cos(y/27) + 8*Math.sin(y/12));
      for (let i=0; i<7; i++) {
        const edge = y => rim(y) + side * (i*21 + 12*Math.sin(y/21+i) + 5*Math.cos(y/8+i));
        path(curve(0,height,edge),null,"#ad784b66",1);
      }
      band(0,height,rim,y=>bank(side,y), "#b5b369", "#837942", 2);
      for (let i=0;i<180;i++) {
        const y = random()*height;
        const x = rim(y) + side*(10+random()*240);
        const size = random()*18+8;
        path([[x-size,y+5],[x,y-size*.38],[x+size*.9,y+2],[x+1,y]],"#b77e45a3");
        path([[x-size,y+5],[x,y-size*.38],[x+1,y]],"#f1dba5");
      }
      for (let i=0;i<1200;i++) {
        const y = random()*height, x = random()*width;
        ctx.fillStyle = random()>.5 ? "#604a2633" : "#fff4bf4d";
        ctx.fillRect(x,y,random()*4+1,1.4);
      }
      for (let i=0;i<110;i++) {
        const y = random()*height;
        const distance = 18+random()*125;
        const x = t => bank(side,t)+side*distance;
        band(y,y+random()*32+4,x,t=>x(t)+side*random()*2+side*18,
          i%2 ? "#78894438" : "#e6ce7c55");
      }
    }
  }

  function stream() {
    band(0,height,y=>bank(-1,y),y=>bank(1,y),water,"#f3daa1",4);
    for (const side of [-1,1]) {
      for (const offset of [1,5,10,18]) {
        path(curve(0,height,y=>bank(side,y)-side*(offset+Math.sin(y/11))),null,
          offset===1?"#ecf1cf":"#76bec3",offset===5?2:1);
      }
    }
    for (let i=0;i<130;i++) {
      const y = random()*height, d = random()*61-30;
      path(curve(y,y+4+random()*28,t=>river(t)+d),null,"#c6edda75",1.2);
    }
    ctx.save();
    ctx.translate(river(216),216);
    ctx.rotate(1.09);
    ctx.fillStyle = "#fff8dc";
    ctx.font = 'italic 600 23px Georgia, serif';
    ctx.textAlign = "center";
    ctx.fillText("Nile",0,6);
    ctx.restore();
  }

  function palm(x,y,size) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(size,size);
    path([[-1,0],[3,-16],[4,-17],[2,0]],"#614021");
    ctx.translate(3,-16);
    for (let i=0;i<8;i++) {
      ctx.rotate(Math.PI/4);
      path([[0,0],[3,-4],[10,-6],[14,-4],[7,-3],[1,1]], i%2?"#324c26":"#68752e");
    }
    ctx.restore();
  }
  function village(x,y) {
    for (const [dx,dy] of [[-5,-13],[11,-9],[-21,-4],[-3,0],[8,10],[-13,10]]) {
      const a=x+dx, b=y+dy;
      ctx.fillStyle="#855536";
      ctx.fillRect(a,b,14,10);
      path([[a,b],[a+5,b-5],[a+18,b-5],[a+14,b]],"#ffedbc","#7c542c");
      path([[a+14,b],[a+18,b-5],[a+18,b+5],[a+14,b+10]],"#643c24");
      ctx.fillStyle="#f1c480";
      ctx.fillRect(a,b,13,9);
      ctx.fillStyle="#4e3526";
      ctx.fillRect(a+4,b+3,4,6);
    }
  }
  function boat(x,y) {
    path([[x-20,y],[x-10,y+7],[x+11,y+7],[x+20,y]],"#783919",ink,1.5);
    path([[x,y],[x,y-29]], null,ink,2);
    path([[x-13,y-25],[x+11,y-29],[x+14,y-6],[x-11,y-3]],"#fff6d4","#6d502d",1);
    path([[x-13,y-19],[x+12,y-23]],null,colour("mark"),2);
  }

  function drawSite(id, report, selected) {
    const {side,row,house} = locations[id];
    const point = (y,d) => bank(side,y)+side*d;
    const villageY = row+103, villageX = point(villageY,house);
    const marker = document.querySelector('[data-site="' + id + '"]');
    marker.style.left = (villageX+side*76)/width*100+"%";
    marker.style.top = "min(" + (villageY-3)/height*100 + "%, 100% - 34px)";

    const limit = 12 + plotWidth*report.fields;
    const nearHome = report.wet ? house+48 : Math.min(house-31,limit);
    function edge(y) {
      if (y < row) return limit * (y-row+25)/25;
      if (y < row+plotHeight) return limit;
      if (y < villageY) return limit + (nearHome-limit)*(y-row-plotHeight)/(villageY-row-plotHeight);
      return nearHome * Math.min(1, (villageY+28-y)/10);
    }

    band(row-25,villageY+28,y=>point(y,-1),y=>point(y,edge(y)),"#479faac9");
    path(curve(row-25,villageY+28,y=>point(y,edge(y))),null,"#e1f3cc",2);
    for (let i=0;i<4;i++) {
      const d = 12+i*plotWidth, wet = i<report.fields;
      const x = y => point(y,d);
      const end = y => point(y,d+plotWidth);
      band(row,row+plotHeight,x,end,wet ? water : colour("farm"),ink,1.6);
      if (wet) {
        for (let y=row+7;y<row+plotHeight;y+=9) {
          path([[x(y)+5*side,y],[x(y)+14*side,y-2],[x(y)+21*side,y+1],[end(y)-5*side,y-1]],null,"#bce3d9",2);
        }
      } else {
        for (let j=5;j<plotWidth;j+=6) {
          path(curve(row+4,row+plotHeight-4,y=>point(y,d+j)),null,"#b5c16f",2.5);
        }
      }
    }
    if (selected) {
      band(row-2,row+plotHeight+2,y=>point(y,10),y=>point(y,limitOfFields+2),null,colour("mark"),4);
    }
    village(villageX,villageY);
    if (report.wet) {
      ctx.fillStyle = "#479faa80";
      ctx.fillRect(villageX-23,villageY-5,54,26);
      for (const y of [villageY-6,villageY+6,villageY+18]) {
        path([[villageX-24,y],[villageX-9,y-2],[villageX,y+1],[villageX+15,y-2],[villageX+23,y]],null,"#dff4e6",2);
      }
    }
    const route = [[villageX,villageY+18],[point(villageY+25,house*.52),villageY+25],[point(villageY+18,0),villageY+18]];
    path(route,null,"#ffedbe",5);
    ctx.setLineDash([7,4]);
    path(route,null,ink,2.5);
    ctx.setLineDash([]);
    boat(point(villageY+18,-29),villageY+18);
    palm(point(row+6,171),row+7,.85);
    palm(point(row+22,185),row+23,1);
    palm(villageX+side*31,villageY+15,1);
  }

  const limitOfFields = 12 + 4*plotWidth;
  window.drawNileMap = (reports, selected) => {
    seed=48;
    terrain();
    stream();
    for (const side of [-1,1]) {
      for (let i=0;i<70;i++) {
        const y=random()*height;
        if (Object.values(locations).some(loc=>loc.side===side && y>=loc.row-9 && y<loc.row+153)) continue;
        palm(bank(side,y)+side*(13+random()*132),y,.45+random()*.46);
      }
    }
    for (const id of Object.keys(locations)) drawSite(id,reports[id],selected);
    ctx.fillStyle=ink;
    ctx.textAlign="center";
    ctx.font="bold 23px Georgia, serif";
    ctx.fillText("N",54,40);
    path([[54,49],[40,92],[54,82],[68,92]],ink,ink,1.5);
    path([[54,49],[54,82],[68,92]],paper,ink,1.5);
  };
})();
