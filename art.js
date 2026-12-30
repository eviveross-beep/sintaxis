function paint(c){
const k=c.dataset.art,g=c.getContext('2d'),w=c.width,h=c.height;
let seed=935+Number(k||0)||392,r=()=>((seed=seed*16807%2147483647)/2147483647);
function b(x,y,a,d,f){g.fillStyle=f;g.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(d))}
function rect(x,y,a,d,f,t=1){b(x+t,y,a-2*t,d,f);b(x,y+t,a,d-2*t,f)}
function dot(x,y,f='#fff'){b(x,y-2,1,5,f);b(x-1,y,3,1,f)}
function sprite(arr,p,x,y,s=1){arr.split('/').forEach((row,j)=>[...row].forEach((v,i)=>{if(p[v])b(x+i*s,y+j*s,s,s,p[v])}))}
const ink='#242040',p={x:ink,o:'#fff6d8',l:'#eed2aa',d:'#b58b91',s:'#856883',w:'#fff',a:'#4f3673',y:'#ffcc49',e:'#ed822e',v:'#8152e8',m:'#c49cff',n:'#5d419c',g:'#6fdb70',f:'#328956',t:'#a7ffcf',c:'#60cbff',u:'#3a7cde',z:'#153859',h:'#fa7892',r:'#c54166'}
if(k==='hero'){
let offset=w-460;
g.translate(offset,0)
let grad=g.createLinearGradient(0,0,0,111);['#9184f5','#bcabfb','#ffcbdc','#ffdbaf'].forEach((a,i)=>grad.addColorStop(i/3,a))
b(-offset,0,w,h,grad);
for(let i=0;i<78;i++){let x=r()*460,y=r()*74;if(r()<.22)dot(x,y);else b(x,y,1,1,'#f4e6ff')}
for(let y=-25;y<=25;y++){let a=Math.round(Math.sqrt(625-y*y));b(294-a,56+y,2*a,1,'#ffedbc')}
function cloud(x,y,s){
for(let j=0;j<9;j++){let a=(r()*6+2)*s;rect(x+j*s*4,y-a,12*s,a+2,'#ffe2ed',2);b(x+j*s*4+2,y-a,6*s,1,'#fff5f5')}
b(x-6,y,48*s,2,'#fff3ea');b(x+12,y+4,35*s,1,'#ffdbea')}
cloud(211,37,.95);cloud(317,26,.6);cloud(416,45,1.25);cloud(264,63,.6);cloud(187,57,1)
function mountain(base,amp,f,light,phase){let noise=0;for(let x=0;x<461;x++){noise=.84*noise+r()*2-1;let z=phase+x/13,y=Math.floor(base+amp*(Math.sin(z)+.42*Math.cos(z*1.95)+.16*Math.sin(z*4))+noise);b(x,y,1,130-y,f);if(light&&Math.cos(z)>.2)b(x,y,1,Math.floor((1+Math.cos(z*2))*2+r()*3),light)}}
mountain(76,12,'#be8bd9','#f9b2d3',2);mountain(86,11,'#8971c8','#a788ec',5);mountain(95,9,'#6350af','#866bce',3)
function tree(x,y,a,f){b(x,y-a,1,a,f);for(let i=1;i<=a*.84;i++){let t=Math.floor(i*.23*(1-(i%5)*.09));b(x-t,y-a+i,1+t*2,1,f)}}
for(let i=0;i<120;i++)tree(r()*460,106+r()*6,r()*17+5,'#51479b')
for(let i=0;i<62;i++)tree(r()*460,117,r()*25+7,'#383374')
for(let i=0;i<17;i++)tree(430+r()*36,114,r()*49+22,'#2f2963')
b(173,104,288,26,'#2b214c');b(182,106,280,20,'#9a607a');b(175,106,286,2,'#ffb88c');b(176,108,285,8,'#d68480')
for(let i=0;i<92;i++)b(186+r()*270,108+r()*16,r()*16+1,1,r()>.5?'#f6a07f':'#754967')
b(289,110,139,5,'#593561');b(315,113,81,6,'#513356')
function box(x,y,a,d,f,t=2){rect(x,y,a,d,ink,t);rect(x+2,y+2,a-4,d-4,f,Math.max(t-1,1))}
box(319,91,64,19,p.s);box(324,83,51,20,p.d)
box(306,26,87,70,p.s,4);rect(309,28,80,60,p.l,3);b(380,34,11,54,p.d);b(383,33,6,2,p.o)
for(let i=0;i<4;i++)b(386,47+i*4,4,2,ink)
box(305,26,78,70,p.l,4);rect(308,28,71,62,p.o,2);b(309,28,68,2,p.w);b(307,32,2,56,p.w)
rect(311,32,65,49,p.d,3);rect(313,34,62,46,p.s,3);rect(315,36,58,43,ink,3);rect(317,38,54,39,'#143344',4);rect(319,40,51,35,'#235061',3)
for(let i=42;i<74;i+=3)b(320,i,49,1,'#1a4151')
b(320,42,2,9,'#53838a');b(322,40,10,2,'#53838a')
for(let i=0;i<5;i++){b(331+2*i,47+2*i,4,3,p.t);b(331+2*i,63-2*i,4,3,p.t)}
b(345,63,12,3,p.t);b(316,85,6,3,ink);b(317,85,4,2,p.g);b(350,84,21,4,p.d);b(352,85,18,2,ink)
box(310,96,80,15,p.d);b(312,98,64,9,p.l);b(313,98,63,2,p.o);b(344,101,25,3,ink);b(317,102,10,2,p.s)
for(let i=0;i<10;i++){let x=301-Math.floor(i*.8);b(x,109+i,77+i,1,ink);if(i>0&&i<8)b(x+3,109+i,71+i,1,p.o)}
for(let j=0;j<3;j++)for(let i=0;i<14;i++)b(304+i*5-j*2,111+j*2,j==2&&i==4?31:4,1,p.s)
b(313,115,31,1,p.l);box(382,111,15,8,p.l);b(387,111,2,3,p.s)
box(421,94,11,13,p.l);rect(422,98,6,5,ink)
box(402,91,23,21,p.h);b(404,94,19,3,p.r);b(406,93,15,2,ink);b(404,98,3,10,'#ffbfaa');b(421,97,2,12,p.r)
sprite('x..x/xxxx/.xx.',p,411,99,2)
for(let i=0;i<3;i++)for(let j=0;j<12;j++)b(406+6*i+2*Math.sin(j*.5+i),76+j,2,1,'#fff6eb')
sprite('...........xx......./.....xxx..xggx...xx./....xgggx.xgfxx.xgx./.xx.xftggxxffxxggx../xggx.xfgfgxfxggfx.../xgggx.xfffxxfffx.xxx/.xffgxxfffxffxxgxggx/..xxffxxfxfxfxggggx./....xxxxffxfxffxxx../....xxxxxxxxxxxx..../....xoooooooooox..../....xllllllllddx..../....xxxxxxxxxxxx..../.....xolllllldx...../.....xolllllddx...../......xllllddx....../......xxxxxxxx......',p,259,77,2)
let fade=g.createLinearGradient(-offset,0,305,0);fade.addColorStop(0,'#ede9ff');fade.addColorStop(.49,'#ece6ff');fade.addColorStop(.72,'#eae3ffda');fade.addColorStop(1,'#eae3ff00');b(-offset,0,w,h,fade)
return}
if(k==='avatar'){b(0,0,w,h,'#ded5ff');sprite('.....xxxxx..../...xxaaaaxx.../..xaaavvaaax../.xaavvvvvaax../.xaxxxxxxxax../.xxoooooooxx../.xxoxoooxoxx../.xxoxoooxoxx../.xxoohhhooxx../.xaxlooolxax../.xvxxlllxxvx../.xvvmxxxmvvx../.xvvvvmvvvvx../.xxxxxxxxxxx..',p,1,2);return}
let idx=+k;
let design=[
'...........xxxxx../..........xgggggx./.........xgtgggfx./.........xggggfx../..xxxxx..xgfffx.../.xggtggx.xfxxx..../..xgggggxfx......./...xxffggxx......./.....xxxxfx......./........xfx......./........xfx......./....xxxxxxxxxxx.../...xeeeeeeeeeeex../...xeyyyyyyyyex../...xxxxxxxxxxxx../....xeyyyyyyex..../....xeyyyyyeex..../.....xeeeeerx...../......xxxxxx......',
'.......xxxxx......./.....xxmmmvvxx...../...xxmwwmmvvvvxx.../.xxmmwmmvvvvvvnnxx./xmmmmmvvvvvvvnnnnnx/xvxmmvvvvvvnnnnnxnx/xvmxxvvvvnnnnnxxnnx/xvmmmxxnnnnnxxvvnnx/xvmmmmmxxnxxvvvvnnx/xvmmmmmvmxvvvvvvnnx/xvmmmvvvmxvvnnvvnnx/xvmmvvvvmxvvnnvvnnx/xvvmmvvvmxvvvvnnnnx/.xxvvvvvmxvvnnnnxx./...xxvvvmxvnnnxx.../.....xxvvxnnxx...../.......xxxxx.......',
'.....xxxxxxxxx...../...xxcccccccccxx.../..xccttccgggggcux../.xctggggccfffgguux./.xcggggggcuufffuux./xctgggggccccuuffuux/xcggfgfcccccucuuuux/xccfgfccccggggucuux/xcccfggccgggggguuux/xcuccucccgfggggfuux/xcccccuccuffgffuuux/xucccccuccufffuuuux/.xuuccccccufffuuxx./.xuuuuucccuufuuuux./..xuuuuuuuuuuuuux../...xxuuuuuuuuuxx.../.....xxxxxxxxx.....',
'.....xxx..xxx...../...xxoooxxoooxx.../..xooooooooolllx../..xoolooooooollx../.xoolxlooooohoolx./.xolxxxoooloorolx./.xoolxloooogoollx./xoloooooxxollllllx/xolllxxx..xxxllldx/xllxx........xxldx/.xx............xx.',
'.....xxxxxxxx.../....xyyyyyyyex../...xyyyyyyyex.../..xyyyyyyyex..../.xyyyyyyyex...../xyyyyyyyyyyyxxx./xeeeeeyyyyyyyex./.xxxxxyyyyyyex../.....xyyyyex..../....xyyyex....../...xyyex......../..xyex........../..xx............',
'.......xxx......./........x......../...xxxxxxxxxxx.../..xooooooooooox../..xoxxxxxxxxxox../xxxozzzzzzzzzoxxx/xlxozttzzzttzoxlx/xlxozttzzzttzoxlx/xxxozzzzzzzzzoxxx/..xoxxxxxxxxxox../..xollgggggllox../...xxxxxxxxxxx.../....xddlllddx..../...xxxxxxxxxxx...'
][idx%6]
let rows=design.split('/'),X=Math.floor((w-rows[0].length)/2),Y=Math.floor((h-rows.length)/2)-1
for(let i=0;i<9;i++){let x=w/2+(i%2?-1:1)*(14+Math.floor(r()*Math.min(w/2-16,30))),y=4+r()*(h-8);if(i%3===1)dot(x,y,'#ffffff');else if(i%2)dot(x,y,'#4b398849');else b(x,y,1,1,'#49397561')}
rect(w/2-10,Y+rows.length+1,20,2,'#3c286f21');sprite(design,p,X,Y)
}
