(function(){
  var roots=document.querySelectorAll('.tsw');
  var dataEl=document.getElementById('tsw-data');
  if(!roots.length||!dataEl) return;
  var DATA=JSON.parse(dataEl.textContent);
  var byDate={}; DATA.forEach(function(x){byDate[x.d]=x;});
  var PAL=['#cc5500','#ff8c00','#ffb347','#ffd699'];
  var START='2026-05-06', END='2026-12-27';
  function parse(s){var p=s.split('-');return new Date(Date.UTC(+p[0],+p[1]-1,+p[2]));}
  function iso(dt){return dt.toISOString().slice(0,10);}
  function addDays(dt,n){return new Date(dt.getTime()+n*86400000);}
  var start=parse(START), end=parse(END);
  var gridStart=addDays(start,-start.getUTCDay());
  var cells=[], weeks=0;
  for(var dt=gridStart; dt<=end; dt=addDays(dt,1)){
    var idx=Math.round((dt-gridStart)/86400000);
    var col=Math.floor(idx/7), row=idx%7;
    weeks=Math.max(weeks,col+1);
    var inRange=dt>=start;
    cells.push({date:iso(dt),col:col,row:row,inRange:inRange,day:inRange?(byDate[iso(dt)]||null):null,dt:dt});
  }
  function fmtTok(n){
    if(n>=1e9) return (n/1e9).toFixed(2)+'B';
    if(n>=1e6) return (n/1e6).toFixed(1)+'M';
    if(n>=1e3) return (n/1e3).toFixed(1)+'K';
    return String(n);
  }
  function fmtCost(c){return '$'+(c>=1000?(c/1000).toFixed(2)+'K':c.toFixed(2));}
  var maxTok=Math.max.apply(null,DATA.map(function(x){return x.t;}));
  function shade(hex,f){
    var n=parseInt(hex.slice(1),16), r=(n>>16)&255,g=(n>>8)&255,b=n&255;
    if(f<1){r*=f;g*=f;b*=f;} else {r+=(255-r)*(f-1);g+=(255-g)*(f-1);b+=(255-b)*(f-1);}
    return 'rgb('+Math.round(r)+','+Math.round(g)+','+Math.round(b)+')';
  }
  function cssVar(el,name){return getComputedStyle(el).getPropertyValue(name).trim();}
  function isDark(){return document.documentElement.dataset.theme==='dark';}

  roots.forEach(function(root){
    var zh=root.getAttribute('data-lang')==='zh';
    var canvas=root.querySelector('canvas');
    var ctx=canvas.getContext('2d');
    var tip=root.querySelector('.tsw-tip');
    var stage=root.querySelector('.tsw-stage');
    var mode='3d';
    var hits=[];
    var hover=null;
    var W=0,H=0,dpr=1;

    var L=zh?{
      months:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'],
      wd:['周日','周一','周二','周三','周四','周五','周六'],
      total:'总计',uncached:'非缓存',cost:'预估 API 费用',models:'主要模型',clients:'客户端',nodata:'当日无用量记录'
    }:{
      months:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
      wd:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],
      total:'Total',uncached:'Uncached',cost:'Est. API cost',models:'Top models',clients:'Clients',nodata:'No usage recorded'
    };
    function fmtDate(c){
      var d=c.dt;
      if(zh) return d.getUTCFullYear()+'年'+(d.getUTCMonth()+1)+'月'+d.getUTCDate()+'日 '+L.wd[d.getUTCDay()];
      return L.wd[d.getUTCDay()]+', '+L.months[d.getUTCMonth()]+' '+d.getUTCDate()+', '+d.getUTCFullYear();
    }

    function sizeCanvas(h){
      W=stage.clientWidth; H=h;
      dpr=Math.max(1,window.devicePixelRatio||1);
      canvas.width=Math.round(W*dpr); canvas.height=Math.round(H*dpr);
      canvas.style.height=H+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }

    function poly(points,fill,stroke){
      ctx.beginPath(); ctx.moveTo(points[0][0],points[0][1]);
      for(var i=1;i<points.length;i++) ctx.lineTo(points[i][0],points[i][1]);
      ctx.closePath();
      if(fill){ctx.fillStyle=fill;ctx.fill();}
      if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.25;ctx.stroke();}
    }

    function draw3d(){
      W=stage.clientWidth;
      var narrow=W<560;
      var padX=narrow?4:10;
      var availW=W-padX*2;
      var tw=availW*2/(weeks+7);
      tw=Math.min(tw,36);
      var th=tw/2;
      var maxH=tw*(narrow?3.0:3.5);
      var slab=Math.max(2,tw*0.14);
      var topPad=maxH+slab+(narrow?6:10);
      var footH=(weeks+5)*th/2+th+slab;
      sizeCanvas(Math.ceil(topPad+footH+(narrow?6:12)));
      ctx.clearRect(0,0,W,H);
      hits=[];
      var gridW=(weeks+7)*tw/2;
      var leftEdge=padX+(availW-gridW)/2;
      var ox=leftEdge+3.5*tw;
      var oy=topPad;
      var empty=cssVar(root,'--tsw-empty')||'#E6E1D8';
      var ink=cssVar(root,'--tsw-ink')||'#1f1e1b';
      var dark=isDark();
      var order=cells.slice().sort(function(a,b){return (a.col+a.row)-(b.col+b.row) || a.row-b.row;});
      order.forEach(function(c){
        var x=ox+(c.col-c.row)*tw/2, y=oy+(c.col+c.row)*th/2;
        var active=!!c.day;
        if(!c.inRange){
          var eT=[x,y], eR=[x+tw/2,y+th/2], eB=[x,y+th], eL=[x-tw/2,y+th/2];
          poly([eT,eR,eB,eL], shade(empty, dark?0.7:0.975));
          return;
        }
        var hgt=active? slab+maxH*Math.pow(c.day.t/maxTok,0.9) : slab*0.75;
        var base=active? PAL[Math.max(0,Math.min(3,(c.day.i||1)-1))] : empty;
        var topY=y-hgt;
        var T=[x,topY], R=[x+tw/2,topY+th/2], B=[x,topY+th], Lf=[x-tw/2,topY+th/2];
        var gB=[x,y+th], gR=[x+tw/2,y+th/2], gL=[x-tw/2,y+th/2];
        var leftCol=active? shade(base,0.68) : shade(empty,dark?0.78:0.92);
        var rightCol=active? shade(base,0.84) : shade(empty,dark?0.88:0.96);
        var isHover=hover===c;
        poly([Lf,B,gB,gL],leftCol);
        poly([B,R,gR,gB],rightCol);
        var topFill=isHover? (active? shade(base,1.14) : shade(empty,dark?1.35:0.94)) : base;
        poly([T,R,B,Lf],topFill,isHover?ink:null);
        hits.push({cell:c,polys:[[T,R,B,Lf],[Lf,B,gB,gL],[B,R,gR,gB]]});
      });
    }

    function draw2d(){
      W=stage.clientWidth;
      var narrow=W<560;
      var left=narrow?30:36, top=22, right=2, bottom=4;
      var gap=narrow?2:3;
      var cs=(W-left-right-gap*(weeks-1))/weeks;
      cs=Math.min(cs,15);
      sizeCanvas(Math.ceil(top+7*cs+6*gap+bottom));
      ctx.clearRect(0,0,W,H);
      hits=[];
      var empty=cssVar(root,'--tsw-empty')||'#E6E1D8';
      var muted=cssVar(root,'--tsw-muted')||'#6f6a60';
      var ink=cssVar(root,'--tsw-ink')||'#1f1e1b';
      var gridW=weeks*cs+(weeks-1)*gap;
      var ox=left+Math.max(0,(W-left-right-gridW)/2);
      ctx.font=(narrow?'10px':'11px')+' ui-sans-serif,-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillStyle=muted; ctx.textBaseline='middle'; ctx.textAlign='right';
      [1,3,5].forEach(function(r){
        ctx.fillText(L.wd[r], left-8, top+r*(cs+gap)+cs/2);
      });
      ctx.textAlign='left';
      var lastMonth=-1, lastLabelX=-1e9;
      for(var w=0; w<weeks; w++){
        var first=null;
        for(var k=0;k<cells.length;k++){ if(cells[k].col===w && cells[k].inRange){first=cells[k];break;} }
        if(!first) continue;
        var m=first.dt.getUTCMonth();
        if(m!==lastMonth){
          var lx=ox+w*(cs+gap);
          if(lx-lastLabelX>28 && lx+24<W){ ctx.fillText(L.months[m], lx, top/2-1); lastLabelX=lx; }
          lastMonth=m;
        }
      }
      cells.forEach(function(c){
        if(!c.inRange) return;
        var x=ox+c.col*(cs+gap), y=top+c.row*(cs+gap);
        var fill=c.day? PAL[Math.max(0,Math.min(3,(c.day.i||1)-1))] : empty;
        var r=Math.min(2.5,cs*0.2);
        ctx.beginPath();
        if(ctx.roundRect) ctx.roundRect(x,y,cs,cs,r); else ctx.rect(x,y,cs,cs);
        ctx.fillStyle=fill; ctx.fill();
        if(hover===c){ctx.strokeStyle=ink;ctx.lineWidth=1.5;ctx.stroke();}
        hits.push({cell:c,rect:[x-gap/2,y-gap/2,cs+gap,cs+gap]});
      });
    }

    function draw(){ if(!stage.clientWidth) return; if(mode==='3d') draw3d(); else draw2d(); }

    function inPoly(px,py,p){
      var inside=false;
      for(var i=0,j=p.length-1;i<p.length;j=i++){
        var xi=p[i][0],yi=p[i][1],xj=p[j][0],yj=p[j][1];
        if(((yi>py)!==(yj>py)) && (px<(xj-xi)*(py-yi)/(yj-yi)+xi)) inside=!inside;
      }
      return inside;
    }
    function pick(px,py){
      if(mode==='2d'){
        for(var i=0;i<hits.length;i++){var r=hits[i].rect; if(px>=r[0]&&px<=r[0]+r[2]&&py>=r[1]&&py<=r[1]+r[3]) return hits[i].cell;}
        return null;
      }
      for(var k=hits.length-1;k>=0;k--){
        var ps=hits[k].polys;
        for(var q=0;q<ps.length;q++){ if(inPoly(px,py,ps[q])) return hits[k].cell; }
      }
      return null;
    }

    function esc(s){return String(s).replace(/[&<>"]/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[ch];});}
    function showTip(c,px,py){
      var h='<div class="d">'+esc(fmtDate(c))+'</div>';
      if(c.day){
        var d=c.day;
        h+='<div class="r"><span>'+L.total+'</span><span>'+fmtTok(d.t)+'</span></div>';
        h+='<div class="r"><span>'+L.uncached+'</span><span>'+fmtTok(d.u)+'</span></div>';
        h+='<div class="r"><span>'+L.cost+'</span><span>'+fmtCost(d.c)+'</span></div>';
        if(d.m&&d.m.length){
          h+='<div class="h">'+L.models+'</div><ul>';
          d.m.forEach(function(m){h+='<li><span>'+esc(m[0])+'</span><span>'+fmtTok(m[1])+'</span></li>';});
          h+='</ul>';
        }
        if(d.cl&&d.cl.length){ h+='<div class="h">'+L.clients+'</div><div style="font-size:11.5px">'+esc(d.cl.join(' · '))+'</div>'; }
      } else {
        h+='<div class="r"><span>'+L.nodata+'</span></div>';
      }
      tip.innerHTML=h;
      tip.classList.add('on');
      var tw=tip.offsetWidth, th=tip.offsetHeight;
      var x=px+14, y=py-th-12;
      if(x+tw>stage.clientWidth-4) x=px-tw-14;
      if(x<4) x=4;
      if(y<0) y=py+16;
      var card=root.querySelector('.tsw-card').getBoundingClientRect();
      var st=stage.getBoundingClientRect();
      var maxBottom=card.bottom-st.top-8;
      if(y+th>maxBottom){ var up=py-th-12; y = up>=card.top-st.top+8 ? up : Math.max(card.top-st.top+8, maxBottom-th); }
      tip.style.left=x+'px'; tip.style.top=y+'px';
    }
    function hideTip(){tip.classList.remove('on');}
    function locate(e){
      var b=canvas.getBoundingClientRect();
      return [(e.clientX-b.left)*(W/b.width),(e.clientY-b.top)*(H/b.height)];
    }

    canvas.addEventListener('pointermove',function(e){
      var p=locate(e);
      var c=pick(p[0],p[1]);
      if(c!==hover){hover=c;draw();}
      if(c) showTip(c,p[0],p[1]); else hideTip();
    });
    canvas.addEventListener('pointerleave',function(){ if(hover){hover=null;draw();} hideTip(); });
    canvas.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse') return;
      var p=locate(e);
      var c=pick(p[0],p[1]); hover=c; draw(); if(c) showTip(c,p[0],p[1]); else hideTip();
    });

    root.querySelectorAll('.tsw-toggle button').forEach(function(btn){
      btn.addEventListener('click',function(){
        mode=btn.getAttribute('data-mode');
        root.querySelectorAll('.tsw-toggle button').forEach(function(b){b.setAttribute('aria-pressed', b===btn?'true':'false');});
        hover=null; hideTip(); draw();
      });
    });

    var raf=0;
    function schedule(){ if(raf) return; raf=requestAnimationFrame(function(){raf=0;draw();}); }
    if(window.ResizeObserver) new ResizeObserver(schedule).observe(stage); else window.addEventListener('resize',schedule);
    new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class']});
    if(document.body) new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['class']});
    if(window.matchMedia){ var mq=window.matchMedia('(prefers-color-scheme: dark)'); if(mq.addEventListener) mq.addEventListener('change',schedule); }
    if(document.fonts&&document.fonts.ready) document.fonts.ready.then(schedule);
    draw();
    root.setAttribute('data-ready','1');
    root.__tsw={pick:pick, cells:cells, mode:function(){return mode;}, hits:function(){return hits;}};
  });
})();
