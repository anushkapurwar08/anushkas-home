// Makes the painted stream flow. The water is cut out of the painting itself and slides along the current,
// two copies fading in and out of each other, while rocks, bridge and banks stay still.
function river(painting){
  const X=215, Y=415, W=930, H=526, SPAN=60; // the part of the painting with water in it
  const stretches=[ // how far the water travels in one breath, then its outline in the painting
    [-14,10,[408,421,433,420,427,430,471,439,430,459,446,469,397,489,354,505,343,514,258,514,245,504,332,499,307,474,397,465,389,450,426,444,408,432]],
    [0,26,[258,514,345,512,343,538,245,537]],
    [-10,20,[245,537,343,540,392,546,463,560,381,585,326,598,310,666,280,661,231,645,225,617,236,612,225,593,296,582,283,555,250,546]],
    [32,14,[480,693,535,681,592,708,690,736,792,743,910,771,970,783,937,806,847,816,720,838,675,843,645,821,540,811,570,796,480,765]],
    [3,36,[672,843,720,836,847,812,937,805,937,843,870,856,790,871,685,876]],
    [24,15,[685,876,790,871,870,856,937,843,1040,851,1035,876,1115,883,1120,911,1130,941,652,941,650,916,615,897]]];
  const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
  const out=make(W,H), gl=out.getContext('webgl',{premultipliedAlpha:true,preserveDrawingBuffer:true}); if(!gl)return null;
  const still=make(W,H), sg=still.getContext('2d',{willReadFrequently:true}); sg.drawImage(painting,-X,-Y);
  const trace=(g,pts)=>{g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i]-X,pts[i+1]-Y);g.closePath()};
  // where is it water? inside an outline, and blue, grey or foam rather than rock, wood or ink
  const shape=make(W,H), hg=shape.getContext('2d',{willReadFrequently:true}); hg.fillStyle='#fff'; for(const [,,p] of stretches){trace(hg,p);hg.fill()}
  const px=sg.getImageData(0,0,W,H).data, sh=hg.getImageData(0,0,W,H), m=sh.data, wet=new Float32Array(W*H);
  for(let i=0;i<W*H;i++){const r=px[i*4],g=px[i*4+1],b=px[i*4+2]; wet[i]=m[i*4+3]>127&&b-r>-10&&(r+g+b)>270?1:0}
  const soft=(a,n)=>{const t=new Float32Array(a.length); for(let y=n;y<H-n;y++)for(let x=n;x<W-n;x++){let s=0;for(let j=-n;j<=n;j++)for(let k=-n;k<=n;k++)s+=a[(y+j)*W+x+k];t[y*W+x]=s/((2*n+1)**2)} for(let y=H-n;y<H;y++)for(let x=0;x<W;x++)t[y*W+x]=t[(H-n-1)*W+x]; return t};
  const mask=soft(wet,2); for(let i=0;i<W*H;i++){m[i*4]=m[i*4+1]=m[i*4+2]=255*Math.max(0,Math.min(1,(mask[i]-.45)*2.2)); m[i*4+3]=255} hg.putImageData(sh,0,0);
  // the current, kept small so it blends from one stretch into the next
  const flow=make(W>>4,H>>4), fg=flow.getContext('2d'); fg.fillStyle='rgb(128,128,0)'; fg.fillRect(0,0,99,99); fg.scale(1/16,1/16);
  for(const [vx,vy,p] of stretches){fg.fillStyle=fg.strokeStyle=`rgb(${128+vx/SPAN*127|0},${128+vy/SPAN*127|0},0)`; trace(fg,p); fg.lineWidth=vy>24?8:44; fg.stroke(); fg.fill()}
  const sh1=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s}, prog=gl.createProgram();
  gl.attachShader(prog,sh1(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}'));
  gl.attachShader(prog,sh1(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D pic,wet,cur;uniform float t;
    const vec2 S=vec2(${W}.,${H}.);
    float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){float w=texture2D(wet,u).r; if(w<.01){gl_FragColor=vec4(0);return;}
      vec3 base=texture2D(pic,u).rgb; vec2 v=(texture2D(cur,u).rg-.502)*2.*${SPAN}./S;
      vec2 q=u+vec2(sin(u.y*70.+t*1.7),cos(u.x*60.+t*1.3))*.0011;
      float c=t/2.8+n(u*S/90.)*.6, a=fract(c), b=fract(c+.5);
      vec2 qa=q-v*(a-.5), qb=q-v*(b-.5);
      vec3 A=mix(base,texture2D(pic,qa).rgb,texture2D(wet,qa).r), B=mix(base,texture2D(pic,qb).rgb,texture2D(wet,qb).r);
      vec3 col=mix(A,B,abs(1.-2.*a));
      vec2 d=normalize(v*S+.001), e=u*S-v*S*t/2.8; float g=n(vec2(dot(e,d)/19.,dot(e,vec2(-d.y,d.x))/4.5));
      col+=smoothstep(.72,.95,g)*.09; gl_FragColor=vec4(min(col,1.)*w,w);}`));
  gl.linkProgram(prog); if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return null; gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW); const at=gl.getAttribLocation(prog,'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
  [['pic',still],['wet',shape],['cur',flow]].forEach(([name,c],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
    for(const k of ['MIN_FILTER','MAG_FILTER'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.LINEAR); for(const k of ['WRAP_S','WRAP_T'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl.CLAMP_TO_EDGE); gl.uniform1i(gl.getUniformLocation(prog,name),i)});
  const time=gl.getUniformLocation(prog,'t'); let last=-1;
  return g=>{const now=performance.now()/1000; if(now-last>.03){last=now;gl.uniform1f(time,now%5600);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)} g.drawImage(out,X,Y)};
}
