var lg=Object.defineProperty;var cg=(s,t,e)=>t in s?lg(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Rt=(s,t,e)=>cg(s,typeof t!="symbol"?t+"":t,e);function Rn(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Rf(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var Si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},oa={duration:.5,overwrite:!1,delay:0},kh,Ze,Re,zi=1e8,_e=1/zi,Lh=Math.PI*2,hg=Lh/4,ug=0,Cf=Math.sqrt,dg=Math.cos,fg=Math.sin,He=function(t){return typeof t=="string"},Fe=function(t){return typeof t=="function"},Pn=function(t){return typeof t=="number"},Fo=function(t){return typeof t>"u"},un=function(t){return typeof t=="object"},yi=function(t){return t!==!1},Vh=function(){return typeof window<"u"},To=function(t){return Fe(t)||He(t)},Pf=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},si=Array.isArray,pg=/random\([^)]+\)/g,mg=/,\s*/g,yf=/(?:-?\.?\d|\.)+/gi,Gh=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Es=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Th=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Hh=/[+-]=-?[.\d]+/,gg=/[^,'"\[\]\s]+/gi,_g=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Pe,cn,Dh,Wh,Ci={},Co={},If,Lf=function(t){return(Co=Ks(t,Ci))&&ri},Oo=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},la=function(t,e){return!e&&console.warn(t)},Df=function(t,e){return t&&(Ci[t]=e)&&Co&&(Co[t]=e)||Ci},ca=function(){return 0},xg={suppressEvents:!0,isStart:!0,kill:!1},Ao={suppressEvents:!0,kill:!1},vg={suppressEvents:!0},Xh={},Jn=[],Nh={},Nf,xi={},Ah={},Sf=30,Eo=[],qh="",Yh=function(t){var e=t[0],i,n;if(un(e)||Fe(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=Eo.length;n--&&!Eo[n].targetTest(e););i=Eo[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new Kh(t[n],i)))||t.splice(n,1);return t},Kn=function(t){return t._gsap||Yh(ki(t))[0]._gsap},$h=function(t,e,i){return(i=t[e])&&Fe(i)?t[e]():Fo(i)&&t.getAttribute&&t.getAttribute(e)||i},ui=function(t,e){return(t=t.split(",")).forEach(e)||t},Oe=function(t){return Math.round(t*1e5)/1e5||0},Ce=function(t){return Math.round(t*1e7)/1e7||0},Rs=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},yg=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},Po=function(){var t=Jn.length,e=Jn.slice(0),i,n;for(Nh={},Jn.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Zh=function(t){return!!(t._initted||t._startAt||t.add)},Uf=function(t,e,i,n){Jn.length&&!Ze&&Po(),t.render(e,i,n||!!(Ze&&e<0&&Zh(t))),Jn.length&&!Ze&&Po()},Ff=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(gg).length<2?e:He(t)?t.trim():t},Of=function(t){return t},Pi=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},Sg=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},Ks=function(t,e){for(var i in e)t[i]=e[i];return t},Mf=function s(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=un(e[i])?s(t[i]||(t[i]={}),e[i]):e[i]);return t},Io=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},sa=function(t){var e=t.parent||Pe,i=t.keyframes?Sg(si(t.keyframes)):Pi;if(yi(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},Mg=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},Bf=function(t,e,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var a=t[n],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=a,e.parent=e._dp=t,e},Bo=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=e._prev,a=e._next;r?r._next=a:t[i]===e&&(t[i]=a),a?a._prev=r:t[n]===e&&(t[n]=r),e._next=e._prev=e.parent=null},Qn=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ws=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},bg=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},Uh=function(t,e,i,n){return t._startAt&&(Ze?t._startAt.revert(Ao):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},wg=function s(t){return!t||t._ts&&s(t.parent)},bf=function(t){return t._repeat?Qs(t._tTime,t=t.duration()+t._rDelay)*t:0},Qs=function(t,e){var i=Math.floor(t=Ce(t/e));return t&&i===t?i-1:i},Lo=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},zo=function(t){return t._end=Ce(t._start+(t._tDur/Math.abs(t._ts||t._rts||_e)||0))},ko=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=Ce(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),zo(t),i._dirty||ws(i,t)),t},zf=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=Lo(t.rawTime(),e),(!e._dur||fa(0,e.totalDuration(),i)-e._tTime>_e)&&e.render(i,!0)),ws(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-_e}},hn=function(t,e,i,n){return e.parent&&Qn(e),e._start=Ce((Pn(i)?i:!i&&Do(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==Pe?Bi(t,i,e):t._time)+e._delay),e._end=Ce(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Bf(t,e,"_first","_last",t._sort?"_start":0),Do(e)||(t._recent=e),n||zf(t,e),t._ts<0&&ko(t,t._tTime),t},kf=function(t,e){return(Ci.ScrollTrigger||Oo("scrollTrigger",e))&&Ci.ScrollTrigger.create(e,t)},Vf=function(t,e,i,n,r){if(tu(t,e,r),!t._initted)return 1;if(!i&&t._pt&&!Ze&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Nf!==vi.frame)return Jn.push(t),t._lazy=[r,n],1},Tg=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Do=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Ag=function(t,e,i,n){var r=t.ratio,a=e<0||!e&&(!t._start&&Tg(t)&&!(!t._initted&&Do(t))||(t._ts<0||t._dp._ts<0)&&!Do(t))?0:1,o=t._rDelay,l=0,c,h,u;if(o&&t._repeat&&(l=fa(0,t._tDur,e),h=Qs(l,o),t._yoyo&&h&1&&(a=1-a),h!==Qs(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||Ze||n||t._zTime===_e||!e&&t._zTime){if(!t._initted&&Vf(t,e,n,i,l))return;for(u=t._zTime,t._zTime=e||(i?_e:0),i||(i=e&&!u),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&Uh(t,e,i,!0),t._onUpdate&&!i&&Ri(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&Ri(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&Qn(t,1),!i&&!Ze&&(Ri(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},Eg=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},js=function(t,e,i,n){var r=t._repeat,a=Ce(e)||0,o=t._tTime/t._tDur;return o&&!n&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Ce(a*(r+1)+t._rDelay*r):a,o>0&&!n&&ko(t,t._tTime=t._tDur*o),t.parent&&zo(t),i||ws(t.parent,t),t},wf=function(t){return t instanceof ni?ws(t):js(t,t._dur)},Rg={_start:0,endTime:ca,totalDuration:ca},Bi=function s(t,e,i){var n=t.labels,r=t._recent||Rg,a=t.duration()>=zi?r.endTime(!1):t._dur,o,l,c;return He(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:i).totalDuration()/100:1)):o<0?(e in n||(n[e]=a),n[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&i&&(l=l/100*(si(i)?i[0]:i).totalDuration()),o>1?s(t,e.substr(0,o-1),i)+l:a+l)):e==null?a:+e},ra=function(t,e,i){var n=Pn(e[1]),r=(n?2:1)+(t<2?0:1),a=e[r],o,l;if(n&&(a.duration=e[1]),a.parent=i,t){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=yi(l.vars.inherit)&&l.parent;a.immediateRender=yi(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new Be(e[0],a,e[r+1])},jn=function(t,e){return t||t===0?e(t):e},fa=function(t,e,i){return i<t?t:i>e?e:i},Je=function(t,e){return!He(t)||!(e=_g.exec(t))?"":e[1]},Cg=function(t,e,i){return jn(i,function(n){return fa(t,e,n)})},Fh=[].slice,Gf=function(t,e){return t&&un(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&un(t[0]))&&!t.nodeType&&t!==cn},Pg=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var r;return He(n)&&!e||Gf(n,1)?(r=i).push.apply(r,ki(n)):i.push(n)})||i},ki=function(t,e,i){return Re&&!e&&Re.selector?Re.selector(t):He(t)&&!i&&(Dh||!tr())?Fh.call((e||Wh).querySelectorAll(t),0):si(t)?Pg(t,i):Gf(t)?Fh.call(t,0):t?[t]:[]},Oh=function(t){return t=ki(t)[0]||la("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return ki(e,i.querySelectorAll?i:i===t?la("Invalid scope")||Wh.createElement("div"):t)}},Hf=function(t){return t.sort(function(){return .5-Math.random()})},Wf=function(t){if(Fe(t))return t;var e=un(t)?t:{each:t},i=Ts(e.ease),n=e.from||0,r=parseFloat(e.base)||0,a={},o=n>0&&n<1,l=isNaN(n)||o,c=e.axis,h=n,u=n;return He(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!o&&l&&(h=n[0],u=n[1]),function(d,f,p){var g=(p||e).length,m=a[g],_,y,S,v,w,b,x,M,C;if(!m){if(C=e.grid==="auto"?0:(e.grid||[1,zi])[1],!C){for(x=-zi;x<(x=p[C++].getBoundingClientRect().left)&&C<g;);C<g&&C--}for(m=a[g]=[],_=l?Math.min(C,g)*h-.5:n%C,y=C===zi?0:l?g*u/C-.5:n/C|0,x=0,M=zi,b=0;b<g;b++)S=b%C-_,v=y-(b/C|0),m[b]=w=c?Math.abs(c==="y"?v:S):Cf(S*S+v*v),w>x&&(x=w),w<M&&(M=w);n==="random"&&Hf(m),m.max=x-M,m.min=M,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(C>g?g-1:c?c==="y"?g/C:C:Math.max(C,g/C))||0)*(n==="edges"?-1:1),m.b=g<0?r-g:r,m.u=Je(e.amount||e.each)||0,i=i&&g<0?Hg(i):i}return g=(m[d]-m.min)/m.max||0,Ce(m.b+(i?i(g):g)*m.v)+m.u}},Bh=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=Ce(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(Pn(i)?0:Je(i))}},Xf=function(t,e){var i=si(t),n,r;return!i&&un(t)&&(n=i=t.radius||zi,t.values?(t=ki(t.values),(r=!Pn(t[0]))&&(n*=n)):t=Bh(t.increment)),jn(e,i?Fe(t)?function(a){return r=t(a),Math.abs(r-a)<=n?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=zi,h=0,u=t.length,d,f;u--;)r?(d=t[u].x-o,f=t[u].y-l,d=d*d+f*f):d=Math.abs(t[u]-o),d<c&&(c=d,h=u);return h=!n||c<=n?t[h]:a,r||h===a||Pn(a)?h:h+Je(a)}:Bh(t))},qf=function(t,e,i,n){return jn(si(t)?!e:i===!0?!!(i=0):!n,function(){return si(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},Ig=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(r,a){return a(r)},n)}},Lg=function(t,e){return function(i){return t(parseFloat(i))+(e||Je(i))}},Dg=function(t,e,i){return $f(t,e,0,1,i)},Yf=function(t,e,i){return jn(i,function(n){return t[~~e(n)]})},Ng=function s(t,e,i){var n=e-t;return si(t)?Yf(t,s(0,t.length),e):jn(i,function(r){return(n+(r-t)%n)%n+t})},Ug=function s(t,e,i){var n=e-t,r=n*2;return si(t)?Yf(t,s(0,t.length-1),e):jn(i,function(a){return a=(r+(a-t)%r)%r||0,t+(a>n?r-a:a)})},er=function(t){return t.replace(pg,function(e){var i=e.indexOf("[")+1,n=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(mg);return qf(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},$f=function(t,e,i,n,r){var a=e-t,o=n-i;return jn(r,function(l){return i+((l-t)/a*o||0)})},Fg=function s(t,e,i,n){var r=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!r){var a=He(t),o={},l,c,h,u,d;if(i===!0&&(n=1)&&(i=null),a)t={p:t},e={p:e};else if(si(t)&&!si(e)){for(h=[],u=t.length,d=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(p){p*=u;var g=Math.min(d,~~p);return h[g](p-g)},i=e}else n||(t=Ks(si(t)?[]:{},t));if(!h){for(l in e)Qh.call(o,t,l,"get",e[l]);r=function(p){return nu(p,o)||(a?t.p:t)}}}return jn(i,r)},Tf=function(t,e,i){var n=t.labels,r=zi,a,o,l;for(a in n)o=n[a]-e,o<0==!!i&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Ri=function(t,e,i){var n=t.vars,r=n[e],a=Re,o=t._ctx,l,c,h;if(r)return l=n[e+"Params"],c=n.callbackScope||t,i&&Jn.length&&Po(),o&&(Re=o),h=l?r.apply(c,l):r.call(c),Re=a,h},ia=function(t){return Qn(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ze),t.progress()<1&&Ri(t,"onInterrupt"),t},Js,Zf=[],Jf=function(t){if(t)if(t=!t.name&&t.default||t,Vh()||t.headless){var e=t.name,i=Fe(t),n=e&&!i&&t.init?function(){this._props=[]}:t,r={init:ca,render:nu,add:Qh,kill:jg,modifier:Qg,rawVars:0},a={targetTest:0,get:0,getSetter:Vo,aliases:{},register:0};if(tr(),t!==n){if(xi[e])return;Pi(n,Pi(Io(t,r),a)),Ks(n.prototype,Ks(r,Io(t,a))),xi[n.prop=e]=n,t.targetTest&&(Eo.push(n),Xh[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Df(e,n),t.register&&t.register(ri,n,di)}else Zf.push(t)},ye=255,na={aqua:[0,ye,ye],lime:[0,ye,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ye],navy:[0,0,128],white:[ye,ye,ye],olive:[128,128,0],yellow:[ye,ye,0],orange:[ye,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ye,0,0],pink:[ye,192,203],cyan:[0,ye,ye],transparent:[ye,ye,ye,0]},Eh=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*ye+.5|0},Kf=function(t,e,i){var n=t?Pn(t)?[t>>16,t>>8&ye,t&ye]:0:na.black,r,a,o,l,c,h,u,d,f,p;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),na[t])n=na[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&ye,n&ye,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&ye,t&ye]}else if(t.substr(0,3)==="hsl"){if(n=p=t.match(yf),!e)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,n.length>3&&(n[3]*=1),n[0]=Eh(l+1/3,r,a),n[1]=Eh(l,r,a),n[2]=Eh(l-1/3,r,a);else if(~t.indexOf("="))return n=t.match(Gh),i&&n.length<4&&(n[3]=1),n}else n=t.match(yf)||na.transparent;n=n.map(Number)}return e&&!p&&(r=n[0]/ye,a=n[1]/ye,o=n[2]/ye,u=Math.max(r,a,o),d=Math.min(r,a,o),h=(u+d)/2,u===d?l=c=0:(f=u-d,c=h>.5?f/(2-u-d):f/(u+d),l=u===r?(a-o)/f+(a<o?6:0):u===a?(o-r)/f+2:(r-a)/f+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},Qf=function(t){var e=[],i=[],n=-1;return t.split(Cn).forEach(function(r){var a=r.match(Es)||[];e.push.apply(e,a),i.push(n+=a.length+1)}),e.c=i,e},Af=function(t,e,i){var n="",r=(t+n).match(Cn),a=e?"hsla(":"rgba(",o=0,l,c,h,u;if(!r)return t;if(r=r.map(function(d){return(d=Kf(d,e,1))&&a+(e?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(h=Qf(t),l=i.c,l.join(n)!==h.c.join(n)))for(c=t.replace(Cn,"1").split(Es),u=c.length-1;o<u;o++)n+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=t.split(Cn),u=c.length-1;o<u;o++)n+=c[o]+r[o];return n+c[u]},Cn=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in na)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),Og=/hsl[a]?\(/,Jh=function(t){var e=t.join(" "),i;if(Cn.lastIndex=0,Cn.test(e))return i=Og.test(e),t[1]=Af(t[1],i),t[0]=Af(t[0],i,Qf(t[1])),!0},ha,vi=(function(){var s=Date.now,t=500,e=33,i=s(),n=i,r=1e3/240,a=r,o=[],l,c,h,u,d,f,p=function g(m){var _=s()-n,y=m===!0,S,v,w,b;if((_>t||_<0)&&(i+=_-e),n+=_,w=n-i,S=w-a,(S>0||y)&&(b=++u.frame,d=w-u.time*1e3,u.time=w=w/1e3,a+=S+(S>=r?0:r-S),v=1),y||(l=c(g)),v)for(f=0;f<o.length;f++)o[f](w,d,b,m)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return d/(1e3/(m||60))},wake:function(){If&&(!Dh&&Vh()&&(cn=Dh=window,Wh=cn.document||{},Ci.gsap=ri,(cn.gsapVersions||(cn.gsapVersions=[])).push(ri.version),Lf(Co||cn.GreenSockGlobals||!cn.gsap&&cn||{}),Zf.forEach(Jf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(m){return setTimeout(m,a-u.time*1e3+1|0)},ha=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),ha=0,c=ca},lagSmoothing:function(m,_){t=m||1/0,e=Math.min(_||33,t)},fps:function(m){r=1e3/(m||240),a=u.time*1e3+r},add:function(m,_,y){var S=_?function(v,w,b,x){m(v,w,b,x),u.remove(S)}:m;return u.remove(m),o[y?"unshift":"push"](S),tr(),S},remove:function(m,_){~(_=o.indexOf(m))&&o.splice(_,1)&&f>=_&&f--},_listeners:o},u})(),tr=function(){return!ha&&vi.wake()},he={},Bg=/^[\d.\-M][\d.\-,\s]/,zg=/["']/g,kg=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],r=1,a=i.length,o,l,c;r<a;r++)l=i[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[n]=isNaN(c)?c.replace(zg,"").trim():+c,n=l.substr(o+1).trim();return e},Vg=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},Gg=function(t){var e=(t+"").split("("),i=he[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[kg(e[1])]:Vg(t).split(",").map(Ff)):he._CE&&Bg.test(t)?he._CE("",t):i},Hg=function(t){return function(e){return 1-t(1-e)}},Ts=function(t,e){return t&&(Fe(t)?t:he[t]||Gg(t))||e},Cs=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:i,easeInOut:n},a;return ui(t,function(o){he[o]=Ci[o]=r,he[a=o.toLowerCase()]=i;for(var l in r)he[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=he[o+"."+l]=r[l]}),r},jf=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},Rh=function s(t,e,i){var n=e>=1?e:1,r=(i||(t?.3:.45))/(e<1?e:1),a=r/Lh*(Math.asin(1/n)||0),o=function(h){return h===1?1:n*Math.pow(2,-10*h)*fg((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:jf(o);return r=Lh/r,l.config=function(c,h){return s(t,c,h)},l},Ch=function s(t,e){e===void 0&&(e=1.70158);var i=function(a){return a?--a*a*((e+1)*a+e)+1:0},n=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:jf(i);return n.config=function(r){return s(t,r)},n};ui("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Cs(s+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});he.Linear.easeNone=he.none=he.Linear.easeIn;Cs("Elastic",Rh("in"),Rh("out"),Rh());(function(s,t){var e=1/t,i=2*e,n=2.5*e,r=function(o){return o<e?s*o*o:o<i?s*Math.pow(o-1.5/t,2)+.75:o<n?s*(o-=2.25/t)*o+.9375:s*Math.pow(o-2.625/t,2)+.984375};Cs("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);Cs("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Cs("Circ",function(s){return-(Cf(1-s*s)-1)});Cs("Sine",function(s){return s===1?1:-dg(s*hg)+1});Cs("Back",Ch("in"),Ch("out"),Ch());he.SteppedEase=he.steps=Ci.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),r=e?1:0,a=1-_e;return function(o){return((n*fa(0,a,o)|0)+r)*i}}};oa.ease=he["quad.out"];ui("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return qh+=s+","+s+"Params,"});var Kh=function(t,e){this.id=ug++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:$h,this.set=e?e.getSetter:Vo},ua=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,js(this,+e.duration,1,1),this.data=e.data,Re&&(this._ctx=Re,Re.data.push(this)),ha||vi.wake()}var t=s.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,js(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(tr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(ko(this,i),!r._dp||r.parent||zf(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&hn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===_e||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Uf(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+bf(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+bf(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?Qs(this._tTime,r)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-_e?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Lo(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-_e?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(fa(-Math.abs(this._delay),o,r),n!==!1),zo(this),bg(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{tr(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==_e,a;if(r)for(this._tTime-=_e,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=n+_e){r=!1;break}a=a._next}this.totalTime(n,r)}return this},t.startTime=function(i){if(arguments.length){this._start=Ce(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&hn(n,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(yi(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Lo(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=vg);var n=Ze;return Ze=i,Zh(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Ze=n,this},t.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,wf(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,wf(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(Bi(this,i),yi(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,yi(n)),this._dur||(this._zTime=-_e),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-_e:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-_e,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-_e)},t.eventCallback=function(i,n,r){var a=this.vars;return arguments.length>1?(n?(a[i]=n,r&&(a[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete a[i],this):a[i]},t.then=function(i){var n=this,r=n._prom;return new Promise(function(a){var o=Fe(i)?i:Of,l=function(){var h=n.then;n.then=null,r&&r(),Fe(o)&&(o=o(n))&&(o.then||o===n)&&(n.then=h),a(o),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},t.kill=function(){ia(this)},s})();Pi(ua.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-_e,_prom:0,_ps:!1,_rts:1});var ni=(function(s){Rf(t,s);function t(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=yi(i.sortChildren),Pe&&hn(i.parent||Pe,Rn(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&kf(Rn(r),i.scrollTrigger),r}var e=t.prototype;return e.to=function(n,r,a){return ra(0,arguments,this),this},e.from=function(n,r,a){return ra(1,arguments,this),this},e.fromTo=function(n,r,a,o){return ra(2,arguments,this),this},e.set=function(n,r,a){return r.duration=0,r.parent=this,sa(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Be(n,r,Bi(this,a),1),this},e.call=function(n,r,a){return hn(this,Be.delayedCall(0,n,r),a)},e.staggerTo=function(n,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Be(n,a,Bi(this,l)),this},e.staggerFrom=function(n,r,a,o,l,c,h){return a.runBackwards=1,sa(a).immediateRender=yi(a.immediateRender),this.staggerTo(n,r,a,o,l,c,h)},e.staggerFromTo=function(n,r,a,o,l,c,h,u){return o.startAt=a,sa(o).immediateRender=yi(o.immediateRender),this.staggerTo(n,r,o,l,c,h,u)},e.render=function(n,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:Ce(n),u=this._zTime<0!=n<0&&(this._initted||!c),d,f,p,g,m,_,y,S,v,w,b,x;if(this!==Pe&&h>l&&n>=0&&(h=l),h!==this._tTime||a||u){if(o!==this._time&&c&&(h+=this._time-o,n+=this._time-o),d=h,v=this._start,S=this._ts,_=!S,u&&(c||(o=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(b=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,r,a);if(d=Ce(h%m),h===l?(g=this._repeat,d=c):(w=Ce(h/m),g=~~w,g&&g===w&&(d=c,g--),d>c&&(d=c)),w=Qs(this._tTime,m),!o&&this._tTime&&w!==g&&this._tTime-w*m-this._dur<=0&&(w=g),b&&g&1&&(d=c-d,x=1),g!==w&&!this._lock){var M=b&&w&1,C=M===(b&&g&1);if(g<w&&(M=!M),o=M?0:h%c?c:h,this._lock=1,this.render(o||(x?0:Ce(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Ri(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,w=g),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Eg(this,Ce(o),Ce(d)),y&&(h-=d-(d=y._start))),this._tTime=h,this._time=d,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,o=0),!o&&h&&c&&!r&&!w&&(Ri(this,"onStart"),this._tTime!==h))return this;if(d>=o&&n>=0)for(f=this._first;f;){if(p=f._next,(f._act||d>=f._start)&&f._ts&&y!==f){if(f.parent!==this)return this.render(n,r,a);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,r,a),d!==this._time||!this._ts&&!_){y=0,p&&(h+=this._zTime=-_e);break}}f=p}else{f=this._last;for(var R=n<0?n:d;f;){if(p=f._prev,(f._act||R<=f._end)&&f._ts&&y!==f){if(f.parent!==this)return this.render(n,r,a);if(f.render(f._ts>0?(R-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(R-f._start)*f._ts,r,a||Ze&&Zh(f)),d!==this._time||!this._ts&&!_){y=0,p&&(h+=this._zTime=R?-_e:_e);break}}f=p}}if(y&&!r&&(this.pause(),y.render(d>=o?0:-_e)._zTime=d>=o?1:-1,this._ts))return this._start=v,zo(this),this.render(n,r,a);this._onUpdate&&!r&&Ri(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(v===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Qn(this,1),!r&&!(n<0&&!o)&&(h||o||!l)&&(Ri(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,r){var a=this;if(Pn(r)||(r=Bi(this,r,n)),!(n instanceof ua)){if(si(n))return n.forEach(function(o){return a.add(o,r)}),this;if(He(n))return this.addLabel(n,r);if(Fe(n))n=Be.delayedCall(0,n);else return this}return this!==n?hn(this,n,r):this},e.getChildren=function(n,r,a,o){n===void 0&&(n=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-zi);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Be?r&&l.push(c):(a&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(n){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===n)return r[a]},e.remove=function(n){return He(n)?this.removeLabel(n):Fe(n)?this.killTweensOf(n):(n.parent===this&&Bo(this,n),n===this._recent&&(this._recent=this._last),ws(this))},e.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ce(vi.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},e.addLabel=function(n,r){return this.labels[n]=Bi(this,r),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,r,a){var o=Be.delayedCall(0,r||ca,a);return o.data="isPause",this._hasPause=1,hn(this,o,Bi(this,n))},e.removePause=function(n){var r=this._first;for(n=Bi(this,n);r;)r._start===n&&r.data==="isPause"&&Qn(r),r=r._next},e.killTweensOf=function(n,r,a){for(var o=this.getTweensOf(n,a),l=o.length;l--;)Zn!==o[l]&&o[l].kill(n,r);return this},e.getTweensOf=function(n,r){for(var a=[],o=ki(n),l=this._first,c=Pn(r),h;l;)l instanceof Be?yg(l._targets,o)&&(c?(!Zn||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(n,r){r=r||{};var a=this,o=Bi(a,n),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,d=l.immediateRender,f,p=Be.to(a,Pi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||_e,onStart:function(){if(a.pause(),!f){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&js(p,m,0,1).render(p._time,!0,!0),f=1}h&&h.apply(p,u||[])}},r));return d?p.render(0):p},e.tweenFromTo=function(n,r,a){return this.tweenTo(r,Pi({startAt:{time:Bi(this,n)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),Tf(this,Bi(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),Tf(this,Bi(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+_e)},e.shiftChildren=function(n,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,c;for(n=Ce(n);o;)o._start>=a&&(o._start+=n,o._end+=n),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=n);return ws(this)},e.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),ws(this)},e.totalDuration=function(n){var r=0,a=this,o=a._last,l=zi,c,h,u;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-n:n));if(a._dirty){for(u=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,hn(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!u&&!a._dp||u&&u.smoothChildTiming)&&(a._start+=Ce(h/a._ts),a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;js(a,a===Pe&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(n){if(Pe._ts&&(Uf(Pe,Lo(n,Pe)),Nf=vi.frame),vi.frame>=Sf){Sf+=Si.autoSleep||120;var r=Pe._first;if((!r||!r._ts)&&Si.autoSleep&&vi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||vi.sleep()}}},t})(ua);Pi(ni.prototype,{_lock:0,_hasPause:0,_forcing:0});var Wg=function(t,e,i,n,r,a,o){var l=new di(this._pt,t,e,0,1,iu,null,r),c=0,h=0,u,d,f,p,g,m,_,y;for(l.b=i,l.e=n,i+="",n+="",(_=~n.indexOf("random("))&&(n=er(n)),a&&(y=[i,n],a(y,t,e),i=y[0],n=y[1]),d=i.match(Th)||[];u=Th.exec(n);)p=u[0],g=n.substring(c,u.index),f?f=(f+1)%5:g.substr(-5)==="rgba("&&(f=1),p!==d[h++]&&(m=parseFloat(d[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:p.charAt(1)==="="?Rs(m,p)-m:parseFloat(p)-m,m:f&&f<4?Math.round:0},c=Th.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=o,(Hh.test(n)||_)&&(l.e=0),this._pt=l,l},Qh=function(t,e,i,n,r,a,o,l,c,h){Fe(n)&&(n=n(r||0,t,a));var u=t[e],d=i!=="get"?i:Fe(u)?c?t[e.indexOf("set")||!Fe(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,f=Fe(u)?c?Zg:ep:eu,p;if(He(n)&&(~n.indexOf("random(")&&(n=er(n)),n.charAt(1)==="="&&(p=Rs(d,n)+(Je(d)||0),(p||p===0)&&(n=p))),!h||d!==n||zh)return!isNaN(d*n)&&n!==""?(p=new di(this._pt,t,e,+d||0,n-(d||0),typeof u=="boolean"?Kg:ip,0,f),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!u&&!(e in t)&&Oo(e,n),Wg.call(this,t,e,d,n,f,l||Si.stringFilter,c))},Xg=function(t,e,i,n,r){if(Fe(t)&&(t=aa(t,r,e,i,n)),!un(t)||t.style&&t.nodeType||si(t)||Pf(t))return He(t)?aa(t,r,e,i,n):t;var a={},o;for(o in t)a[o]=aa(t[o],r,e,i,n);return a},jh=function(t,e,i,n,r,a){var o,l,c,h;if(xi[t]&&(o=new xi[t]).init(r,o.rawVars?e[t]:Xg(e[t],n,r,a,i),i,n,a)!==!1&&(i._pt=l=new di(i._pt,r,t,0,1,o.render,o,0,o.priority),i!==Js))for(c=i._ptLookup[i._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Zn,zh,tu=function s(t,e,i){var n=t.vars,r=n.ease,a=n.startAt,o=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,d=n.keyframes,f=n.autoRevert,p=t._dur,g=t._startAt,m=t._targets,_=t.parent,y=_&&_.data==="nested"?_.vars.targets:m,S=t._overwrite==="auto"&&!kh,v=t.timeline,w=n.easeReverse||u,b,x,M,C,R,D,O,P,F,k,W,z,$;if(v&&(!d||!r)&&(r="none"),t._ease=Ts(r,oa.ease),t._rEase=w&&(Ts(w)||t._ease),t._from=!v&&!!n.runBackwards,t._from&&(t.ratio=1),!v||d&&!n.stagger){if(P=m[0]?Kn(m[0]).harness:0,z=P&&n[P.prop],b=Io(n,Xh),g&&(g._zTime<0&&g.progress(1),e<0&&h&&o&&!f?g.render(-1,!0):g.revert(h&&p?Ao:xg),g._lazy=0),a){if(Qn(t._startAt=Be.set(m,Pi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&yi(l),startAt:null,delay:0,onUpdate:c&&function(){return Ri(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ze||!o&&!f)&&t._startAt.revert(Ao),o&&p&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(h&&p&&!g){if(e&&(o=!1),M=Pi({overwrite:!1,data:"isFromStart",lazy:o&&!g&&yi(l),immediateRender:o,stagger:0,parent:_},b),z&&(M[P.prop]=z),Qn(t._startAt=Be.set(m,M)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ze?t._startAt.revert(Ao):t._startAt.render(-1,!0)),t._zTime=e,!o)s(t._startAt,_e,_e);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&yi(l)||l&&!p,x=0;x<m.length;x++){if(R=m[x],O=R._gsap||Yh(m)[x]._gsap,t._ptLookup[x]=k={},Nh[O.id]&&Jn.length&&Po(),W=y===m?x:y.indexOf(R),P&&(F=new P).init(R,z||b,t,W,y)!==!1&&(t._pt=C=new di(t._pt,R,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(X){k[X]=C}),F.priority&&(D=1)),!P||z)for(M in b)xi[M]&&(F=jh(M,b,t,W,R,y))?F.priority&&(D=1):k[M]=C=Qh.call(t,R,M,"get",b[M],W,y,0,n.stringFilter);t._op&&t._op[x]&&t.kill(R,t._op[x]),S&&t._pt&&(Zn=t,Pe.killTweensOf(R,k,t.globalTime(e)),$=!t.parent,Zn=0),t._pt&&l&&(Nh[O.id]=1)}D&&su(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!$,d&&e<=0&&v.render(zi,!0,!0)},qg=function(t,e,i,n,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,d,f;if(!c)for(c=t._ptCache[e]=[],d=t._ptLookup,f=t._targets.length;f--;){if(h=d[f][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return zh=1,t.vars[e]="+=0",tu(t,o),zh=0,l?la(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(f=c.length;f--;)u=c[f],h=u._pt||u,h.s=(n||n===0)&&!r?n:h.s+(n||0)+a*h.c,h.c=i-h.s,u.e&&(u.e=Oe(i)+Je(u.e)),u.b&&(u.b=h.s+Je(u.b))},Yg=function(t,e){var i=t[0]?Kn(t[0]).harness:0,n=i&&i.aliases,r,a,o,l;if(!n)return e;r=Ks({},e);for(a in n)if(a in r)for(l=n[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},$g=function(t,e,i,n){var r=e.ease||n||"power1.inOut",a,o;if(si(e))o=i[t]||(i[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},aa=function(t,e,i,n,r){return Fe(t)?t.call(e,i,n,r):He(t)&&~t.indexOf("random(")?er(t):t},No=qh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",tp={};ui(No+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return tp[s]=1});No=No.split(",");var Be=(function(s){Rf(t,s);function t(i,n,r,a){var o;typeof n=="number"&&(r.duration=n,n=r,r=null),o=s.call(this,a?n:sa(n))||this;var l=o.vars,c=l.duration,h=l.delay,u=l.immediateRender,d=l.stagger,f=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=n.parent||Pe,y=(si(i)||Pf(i)?Pn(i[0]):"length"in n)?[i]:ki(i),S,v,w,b,x,M,C,R;if(o._targets=y.length?Yh(y):la("GSAP target "+i+" not found. https://gsap.com",!Si.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,p||d||To(c)||To(h)){n=o.vars;var D=n.easeReverse||n.yoyoEase;if(S=o.timeline=new ni({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:y}),S.kill(),S.parent=S._dp=Rn(o),S._start=0,d||To(c)||To(h)){if(b=y.length,C=d&&Wf(d),un(d))for(x in d)~No.indexOf(x)&&(R||(R={}),R[x]=d[x]);for(v=0;v<b;v++)w=Io(n,tp),w.stagger=0,D&&(w.easeReverse=D),R&&Ks(w,R),M=y[v],w.duration=+aa(c,Rn(o),v,M,y),w.delay=(+aa(h,Rn(o),v,M,y)||0)-o._delay,!d&&b===1&&w.delay&&(o._delay=h=w.delay,o._start+=h,w.delay=0),S.to(M,w,C?C(v,M,y):0),S._ease=he.none;S.duration()?c=h=0:o.timeline=0}else if(p){sa(Pi(S.vars.defaults,{ease:"none"})),S._ease=Ts(p.ease||n.ease||"none");var O=0,P,F,k;if(si(p))p.forEach(function(W){return S.to(y,W,">")}),S.duration();else{w={};for(x in p)x==="ease"||x==="easeEach"||$g(x,p[x],w,p.easeEach);for(x in w)for(P=w[x].sort(function(W,z){return W.t-z.t}),O=0,v=0;v<P.length;v++)F=P[v],k={ease:F.e,duration:(F.t-(v?P[v-1].t:0))/100*c},k[x]=F.v,S.to(y,k,O),O+=k.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||o.duration(c=S.duration())}else o.timeline=0;return f===!0&&!kh&&(Zn=Rn(o),Pe.killTweensOf(y),Zn=0),hn(_,Rn(o),r),n.reversed&&o.reverse(),n.paused&&o.paused(!0),(u||!c&&!p&&o._start===Ce(_._time)&&yi(u)&&wg(Rn(o))&&_.data!=="nested")&&(o._tTime=-_e,o.render(Math.max(0,-h)||0)),m&&kf(Rn(o),m),o}var e=t.prototype;return e.render=function(n,r,a){var o=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-_e&&!h?l:n<_e?0:n,d,f,p,g,m,_,y,S;if(!c)Ag(this,n,r,a);else if(u!==this._tTime||!n||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(d=u,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+n,r,a);if(d=Ce(u%g),u===l?(p=this._repeat,d=c):(m=Ce(u/g),p=~~m,p&&p===m?(d=c,p--):d>c&&(d=c)),_=this._yoyo&&p&1,_&&(d=c-d),m=Qs(this._tTime,g),d===o&&!a&&this._initted&&p===m)return this._tTime=u,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&d!==g&&this._initted&&(this._lock=a=1,this.render(Ce(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(Vf(this,h?n:d,a,r,u))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(n,r,a)}if(this._rEase){var v=d<o;if(v!==this._inv){var w=v?o:c-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=w?(v?-1:1)/w:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(d/c);if(this._from&&(this.ratio=y=1-y),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&u&&!r&&!m&&(Ri(this,"onStart"),this._tTime!==u))return this;for(f=this._pt;f;)f.r(y,f.d),f=f._next;S&&S.render(n<0?n:S._dur*S._ease(d/this._dur),r,a)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&Uh(this,n,r,a),Ri(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Ri(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&Uh(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Qn(this,1),!r&&!(h&&!o)&&(u||o||_)&&(Ri(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},e.resetTo=function(n,r,a,o,l){ha||vi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||tu(this,c),h=this._ease(c/this._dur),qg(this,n,r,a,o,h,c,l)?this.resetTo(n,r,a,o,1):(ko(this,0),this.parent||Bf(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?ia(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ze),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,Zn&&Zn.vars.overwrite!==!0)._first||ia(this),this.parent&&a!==this.timeline.totalDuration()&&js(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=n?ki(n):o,c=this._ptLookup,h=this._pt,u,d,f,p,g,m,_;if((!r||r==="all")&&Mg(o,l))return r==="all"&&(this._pt=0),ia(this);for(u=this._op=this._op||[],r!=="all"&&(He(r)&&(g={},ui(r,function(y){return g[y]=1}),r=g),r=Yg(o,r)),_=o.length;_--;)if(~l.indexOf(o[_])){d=c[_],r==="all"?(u[_]=r,p=d,f={}):(f=u[_]=u[_]||{},p=r);for(g in p)m=d&&d[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Bo(this,m,"_pt"),delete d[g]),f!=="all"&&(f[g]=1)}return this._initted&&!this._pt&&h&&ia(this),this},t.to=function(n,r){return new t(n,r,arguments[2])},t.from=function(n,r){return ra(1,arguments)},t.delayedCall=function(n,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(n,r,a){return ra(2,arguments)},t.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(n,r)},t.killTweensOf=function(n,r,a){return Pe.killTweensOf(n,r,a)},t})(ua);Pi(Be.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ui("staggerTo,staggerFrom,staggerFromTo",function(s){Be[s]=function(){var t=new ni,e=Fh.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var eu=function(t,e,i){return t[e]=i},ep=function(t,e,i){return t[e](i)},Zg=function(t,e,i,n){return t[e](n.fp,i)},Jg=function(t,e,i){return t.setAttribute(e,i)},Vo=function(t,e){return Fe(t[e])?ep:Fo(t[e])&&t.setAttribute?Jg:eu},ip=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Kg=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},iu=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},nu=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},Qg=function(t,e,i,n){for(var r=this._pt,a;r;)a=r._next,r.p===n&&r.modifier(t,e,i),r=a},jg=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?Bo(this,e,"_pt"):e.dep||(i=1),e=n;return!i},t_=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},su=function(t){for(var e=t._pt,i,n,r,a;e;){for(i=e._next,n=r;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:a)?e._prev._next=e:r=e,(e._next=n)?n._prev=e:a=e,e=i}t._pt=r},di=(function(){function s(e,i,n,r,a,o,l,c,h){this.t=i,this.s=r,this.c=a,this.p=n,this.r=o||ip,this.d=l||this,this.set=c||eu,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=t_,this.m=i,this.mt=r,this.tween=n},s})();ui(qh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Xh[s]=1});Ci.TweenMax=Ci.TweenLite=Be;Ci.TimelineLite=Ci.TimelineMax=ni;Pe=new ni({sortChildren:!1,defaults:oa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Si.stringFilter=Jh;var As=[],Ro={},e_=[],Ef=0,i_=0,Ph=function(t){return(Ro[t]||e_).map(function(e){return e()})},da=function(){var t=Date.now(),e=[];t-Ef>2&&(Ph("matchMediaInit"),As.forEach(function(i){var n=i.queries,r=i.conditions,a,o,l,c;for(o in n)a=cn.matchMedia(n[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(i.revert(),l&&e.push(i))}),Ph("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Ef=t,Ph("matchMedia"))},np=(function(){function s(e,i){this.selector=i&&Oh(i),this.data=[],this._r=[],this.isReverted=!1,this.id=i_++,e&&this.add(e)}var t=s.prototype;return t.add=function(i,n,r){Fe(i)&&(r=n,n=i,i=Fe);var a=this,o=function(){var c=Re,h=a.selector,u;return c&&c!==a&&c.data.push(a),r&&(a.selector=Oh(r)),Re=a,u=n.apply(a,arguments),Fe(u)&&a._r.push(u),Re=c,a.selector=h,a.isReverted=!1,u};return a.last=o,i===Fe?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},t.ignore=function(i){var n=Re;Re=null,i(this),Re=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof Be&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var r=this;if(i?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof ni?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Be)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),n){for(var a=As.length;a--;)As[a].id===this.id&&As.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(da):o.removeEventListener("change",da)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},s})(),n_=(function(){function s(e){this.contexts=[],this.scope=e,Re&&Re.data.push(this)}var t=s.prototype;return t.add=function(i,n,r){un(i)||(i={matches:i});var a=new np(0,r||this.scope),o=a.conditions={},l,c,h;Re&&!a.selector&&(a.selector=Re.selector),this.contexts.push(a),n=a.add("onMatch",n),a.queries=i;for(c in i)c==="all"?h=1:(l=cn.matchMedia(i[c]),l&&(As.indexOf(a)<0&&As.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(da):l.addEventListener("change",da),(a._mqs||(a._mqs=[])).push(l)));return h&&n(a,function(u){return a.add(null,u)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),Uo={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return Jf(n)})},timeline:function(t){return new ni(t)},getTweensOf:function(t,e){return Pe.getTweensOf(t,e)},getProperty:function(t,e,i,n){He(t)&&(t=ki(t)[0]);var r=Kn(t||{}).get,a=i?Of:Ff;return i==="native"&&(i=""),t&&(e?a((xi[e]&&xi[e].get||r)(t,e,i,n)):function(o,l,c){return a((xi[o]&&xi[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,i){if(t=ki(t),t.length>1){var n=t.map(function(h){return ri.quickSetter(h,e,i)}),r=n.length;return function(h){for(var u=r;u--;)n[u](h)}}t=t[0]||{};var a=xi[e],o=Kn(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var u=new a;Js._pt=0,u.init(t,i?h+i:h,Js,0,[t]),u.render(1,u),Js._pt&&nu(1,Js)}:o.set(t,l);return a?c:function(h){return c(t,l,i?h+i:h,o,1)}},quickTo:function(t,e,i){var n,r=ri.to(t,Pi((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return Pe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Ts(t.ease,oa.ease)),Mf(oa,t||{})},config:function(t){return Mf(Si,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,r=t.defaults,a=t.extendTimeline;(n||"").split(",").forEach(function(o){return o&&!xi[o]&&!Ci[o]&&la(e+" effect requires "+o+" plugin.")}),Ah[e]=function(o,l,c){return i(ki(o),Pi(l||{},r),c)},a&&(ni.prototype[e]=function(o,l,c){return this.add(Ah[e](o,un(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){he[t]=Ts(e)},parseEase:function(t,e){return arguments.length?Ts(t,e):he},getById:function(t){return Pe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new ni(t),n,r;for(i.smoothChildTiming=yi(t.smoothChildTiming),Pe.remove(i),i._dp=0,i._time=i._tTime=Pe._time,n=Pe._first;n;)r=n._next,(e||!(!n._dur&&n instanceof Be&&n.vars.onComplete===n._targets[0]))&&hn(i,n,n._start-n._delay),n=r;return hn(Pe,i,0),i},context:function(t,e){return t?new np(t,e):Re},matchMedia:function(t){return new n_(t)},matchMediaRefresh:function(){return As.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||da()},addEventListener:function(t,e){var i=Ro[t]||(Ro[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=Ro[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:Ng,wrapYoyo:Ug,distribute:Wf,random:qf,snap:Xf,normalize:Dg,getUnit:Je,clamp:Cg,splitColor:Kf,toArray:ki,selector:Oh,mapRange:$f,pipe:Ig,unitize:Lg,interpolate:Fg,shuffle:Hf},install:Lf,effects:Ah,ticker:vi,updateRoot:ni.updateRoot,plugins:xi,globalTimeline:Pe,core:{PropTween:di,globals:Df,Tween:Be,Timeline:ni,Animation:ua,getCache:Kn,_removeLinkedListItem:Bo,reverting:function(){return Ze},context:function(t){return t&&Re&&(Re.data.push(t),t._ctx=Re),Re},suppressOverwrites:function(t){return kh=t}}};ui("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Uo[s]=Be[s]});vi.add(ni.updateRoot);Js=Uo.to({},{duration:0});var s_=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},r_=function(t,e){var i=t._targets,n,r,a;for(n in e)for(r=i.length;r--;)a=t._ptLookup[r][n],a&&(a=a.d)&&(a._pt&&(a=s_(a,n)),a&&a.modifier&&a.modifier(e[n],t,i[r],n))},Ih=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,r,a){a._onInit=function(o){var l,c;if(He(r)&&(l={},ui(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}r_(o,r)}}}},ri=Uo.registerPlugin({name:"attr",init:function(t,e,i,n,r){var a,o,l;this.tween=i;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],n,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var i=e._pt;i;)Ze?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},Ih("roundProps",Bh),Ih("modifiers"),Ih("snap",Xf))||Uo;Be.version=ni.version=ri.version="3.15.1";If=1;Vh()&&tr();var a_=he.Power0,o_=he.Power1,l_=he.Power2,c_=he.Power3,h_=he.Power4,u_=he.Linear,d_=he.Quad,f_=he.Cubic,p_=he.Quart,m_=he.Quint,g_=he.Strong,__=he.Elastic,x_=he.Back,v_=he.SteppedEase,y_=he.Bounce,S_=he.Sine,M_=he.Expo,b_=he.Circ;var sp,ts,nr,hu,Ds,w_,rp,uu,T_=function(){return typeof window<"u"},Ln={},Ls=180/Math.PI,sr=Math.PI/180,ir=Math.atan2,ap=1e8,du=/([A-Z])/g,A_=/(left|right|width|margin|padding|x)/i,E_=/[\s,\(]\S/,dn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},au=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},R_=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},C_=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},P_=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},I_=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},pp=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},mp=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},L_=function(t,e,i){return t.style[e]=i},D_=function(t,e,i){return t.style.setProperty(e,i)},N_=function(t,e,i){return t._gsap[e]=i},U_=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},F_=function(t,e,i,n,r){var a=t._gsap;a.scaleX=a.scaleY=i,a.renderTransform(r,a)},O_=function(t,e,i,n,r){var a=t._gsap;a[e]=i,a.renderTransform(r,a)},Ie="transform",Mi=Ie+"Origin",B_=function s(t,e){var i=this,n=this.target,r=n.style,a=n._gsap;if(t in Ln&&r){if(this.tfm=this.tfm||{},t!=="transform")t=dn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return i.tfm[o]=In(n,o)}):this.tfm[t]=a.x?a[t]:In(n,t),t===Mi&&(this.tfm.zOrigin=a.zOrigin);else return dn.transform.split(",").forEach(function(o){return s.call(i,o,e)});if(this.props.indexOf(Ie)>=0)return;a.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(Mi,e,"")),t=Ie}(r||e)&&this.props.push(t,e,r[t])},gp=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},z_=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(du,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)n[a]=this.tfm[a];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=uu(),(!r||!r.isStart)&&!i[Ie]&&(gp(i),n.zOrigin&&i[Mi]&&(i[Mi]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},_p=function(t,e){var i={target:t,props:[],revert:z_,save:B_};return t._gsap||ri.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},xp,ou=function(t,e){var i=ts.createElementNS?ts.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ts.createElement(t);return i&&i.style?i:ts.createElement(t)},Ii=function s(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(du,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&s(t,rr(e)||e,1)||""},op="O,Moz,ms,Ms,Webkit".split(","),rr=function(t,e,i){var n=e||Ds,r=n.style,a=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(op[a]+t in r););return a<0?null:(a===3?"ms":a>=0?op[a]:"")+t},lu=function(){T_()&&window.document&&(sp=window,ts=sp.document,nr=ts.documentElement,Ds=ou("div")||{style:{}},w_=ou("div"),Ie=rr(Ie),Mi=Ie+"Origin",Ds.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",xp=!!rr("perspective"),uu=ri.core.reverting,hu=1)},lp=function(t){var e=t.ownerSVGElement,i=ou("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),r;n.style.display="block",i.appendChild(n),nr.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),nr.removeChild(i),r},cp=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},vp=function(t){var e,i;try{e=t.getBBox()}catch{e=lp(t),i=1}return e&&(e.width||e.height)||i||(e=lp(t)),e&&!e.width&&!e.x&&!e.y?{x:+cp(t,["x","cx","x1"])||0,y:+cp(t,["y","cy","y1"])||0,width:0,height:0}:e},yp=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&vp(t))},is=function(t,e){if(e){var i=t.style,n;e in Ln&&e!==Mi&&(e=Ie),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(du,"-$1").toLowerCase())):i.removeAttribute(e)}},es=function(t,e,i,n,r,a){var o=new di(t._pt,e,i,0,1,a?mp:pp);return t._pt=o,o.b=n,o.e=r,t._props.push(i),o},hp={deg:1,rad:1,turn:1},k_={grid:1,flex:1},ns=function s(t,e,i,n){var r=parseFloat(i)||0,a=(i+"").trim().substr((r+"").length)||"px",o=Ds.style,l=A_.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,d=n==="px",f=n==="%",p,g,m,_;if(n===a||!r||hp[n]||hp[a])return r;if(a!=="px"&&!d&&(r=s(t,e,i,"px")),_=t.getCTM&&yp(t),(f||a==="%")&&(Ln[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[h],Oe(f?r/p*u:r/100*p);if(o[l?"width":"height"]=u+(d?a:n),g=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===ts||!g.appendChild)&&(g=ts.body),m=g._gsap,m&&f&&m.width&&l&&m.time===vi.time&&!m.uncache)return Oe(r/m.width*u);if(f&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=u+n,p=t[h],y?t.style[e]=y:is(t,e)}else(f||a==="%")&&!k_[Ii(g,"display")]&&(o.position=Ii(t,"position")),g===t&&(o.position="static"),g.appendChild(Ds),p=Ds[h],g.removeChild(Ds),o.position="absolute";return l&&f&&(m=Kn(g),m.time=vi.time,m.width=g[h]),Oe(d?p*r/u:p&&r?u/p*r:0)},In=function(t,e,i,n){var r;return hu||lu(),e in dn&&e!=="transform"&&(e=dn[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ln[e]&&e!=="transform"?(r=ga(t,n),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Ho(Ii(t,Mi))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=Go[e]&&Go[e](t,e,i)||Ii(t,e)||$h(t,e)||(e==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?ns(t,e,r,i)+i:r},V_=function(t,e,i,n){if(!i||i==="none"){var r=rr(e,t,1),a=r&&Ii(t,r,1);a&&a!==i?(e=r,i=a):e==="borderColor"&&(i=Ii(t,"borderTopColor"))}var o=new di(this._pt,t.style,e,0,1,iu),l=0,c=0,h,u,d,f,p,g,m,_,y,S,v,w;if(o.b=i,o.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=Ii(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=t.style[e],t.style[e]=n,n=Ii(t,e)||n,g?t.style[e]=g:is(t,e)),h=[i,n],Jh(h),i=h[0],n=h[1],d=i.match(Es)||[],w=n.match(Es)||[],w.length){for(;u=Es.exec(n);)m=u[0],y=n.substring(l,u.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(g=d[c++]||"")&&(f=parseFloat(g)||0,v=g.substr((f+"").length),m.charAt(1)==="="&&(m=Rs(f,m)+v),_=parseFloat(m),S=m.substr((_+"").length),l=Es.lastIndex-S.length,S||(S=S||Si.units[e]||v,l===n.length&&(n+=S,o.e+=S)),v!==S&&(f=ns(t,e,g,S)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:f,c:_-f,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<n.length?n.substring(l,n.length):""}else o.r=e==="display"&&n==="none"?mp:pp;return Hh.test(n)&&(o.e=0),this._pt=o,o},up={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},G_=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=up[i]||i,e[1]=up[n]||n,e.join(" ")},H_=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,r=e.u,a=i._gsap,o,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],Ln[o]&&(l=1,o=o==="transformOrigin"?Mi:Ie),is(i,o);l&&(is(i,Ie),a&&(a.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",ga(i,1),a.uncache=1,gp(n)))}},Go={clearProps:function(t,e,i,n,r){if(r.data!=="isFromStart"){var a=t._pt=new di(t._pt,e,i,0,0,H_);return a.u=n,a.pr=-10,a.tween=r,t._props.push(i),1}}},ma=[1,0,0,1,0,0],Sp={},Mp=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},dp=function(t){var e=Ii(t,Ie);return Mp(e)?ma:e.substr(7).match(Gh).map(Oe)},fu=function(t,e){var i=t._gsap||Kn(t),n=t.style,r=dp(t),a,o,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ma:r):(r===ma&&!t.offsetParent&&t!==nr&&!i.svg&&(l=n.display,n.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,nr.appendChild(t)),r=dp(t),l?n.display=l:is(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):nr.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},cu=function(t,e,i,n,r,a){var o=t._gsap,l=r||fu(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=l[0],p=l[1],g=l[2],m=l[3],_=l[4],y=l[5],S=e.split(" "),v=parseFloat(S[0])||0,w=parseFloat(S[1])||0,b,x,M,C;i?l!==ma&&(x=f*m-p*g)&&(M=v*(m/x)+w*(-g/x)+(g*y-m*_)/x,C=v*(-p/x)+w*(f/x)-(f*y-p*_)/x,v=M,w=C):(b=vp(t),v=b.x+(~S[0].indexOf("%")?v/100*b.width:v),w=b.y+(~(S[1]||S[0]).indexOf("%")?w/100*b.height:w)),n||n!==!1&&o.smooth?(_=v-c,y=w-h,o.xOffset=u+(_*f+y*g)-_,o.yOffset=d+(_*p+y*m)-y):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=w,o.smooth=!!n,o.origin=e,o.originIsAbsolute=!!i,t.style[Mi]="0px 0px",a&&(es(a,o,"xOrigin",c,v),es(a,o,"yOrigin",h,w),es(a,o,"xOffset",u,o.xOffset),es(a,o,"yOffset",d,o.yOffset)),t.setAttribute("data-svg-origin",v+" "+w)},ga=function(t,e){var i=t._gsap||new Kh(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,r=i.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Ii(t,Mi)||"0",h,u,d,f,p,g,m,_,y,S,v,w,b,x,M,C,R,D,O,P,F,k,W,z,$,X,Y,st,mt,Z,B,nt;return h=u=d=g=m=_=y=S=v=0,f=p=1,i.svg=!!(t.getCTM&&yp(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Ie]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ie]!=="none"?l[Ie]:"")),n.scale=n.rotate=n.translate="none"),x=fu(t,i.svg),i.svg&&(i.uncache?($=t.getBBox(),c=i.xOrigin-$.x+"px "+(i.yOrigin-$.y)+"px",z=""):z=!e&&t.getAttribute("data-svg-origin"),cu(t,z||c,!!z||i.originIsAbsolute,i.smooth!==!1,x)),w=i.xOrigin||0,b=i.yOrigin||0,x!==ma&&(D=x[0],O=x[1],P=x[2],F=x[3],h=k=x[4],u=W=x[5],x.length===6?(f=Math.sqrt(D*D+O*O),p=Math.sqrt(F*F+P*P),g=D||O?ir(O,D)*Ls:0,y=P||F?ir(P,F)*Ls+g:0,y&&(p*=Math.abs(Math.cos(y*sr))),i.svg&&(h-=w-(w*D+b*P),u-=b-(w*O+b*F))):(nt=x[6],Z=x[7],Y=x[8],st=x[9],mt=x[10],B=x[11],h=x[12],u=x[13],d=x[14],M=ir(nt,mt),m=M*Ls,M&&(C=Math.cos(-M),R=Math.sin(-M),z=k*C+Y*R,$=W*C+st*R,X=nt*C+mt*R,Y=k*-R+Y*C,st=W*-R+st*C,mt=nt*-R+mt*C,B=Z*-R+B*C,k=z,W=$,nt=X),M=ir(-P,mt),_=M*Ls,M&&(C=Math.cos(-M),R=Math.sin(-M),z=D*C-Y*R,$=O*C-st*R,X=P*C-mt*R,B=F*R+B*C,D=z,O=$,P=X),M=ir(O,D),g=M*Ls,M&&(C=Math.cos(M),R=Math.sin(M),z=D*C+O*R,$=k*C+W*R,O=O*C-D*R,W=W*C-k*R,D=z,k=$),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),f=Oe(Math.sqrt(D*D+O*O+P*P)),p=Oe(Math.sqrt(W*W+nt*nt)),M=ir(k,W),y=Math.abs(M)>2e-4?M*Ls:0,v=B?1/(B<0?-B:B):0),i.svg&&(z=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!Mp(Ii(t,Ie)),z&&t.setAttribute("transform",z))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(f*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||i.uncache,i.x=h-((i.xPercent=h&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+a,i.y=u-((i.yPercent=u&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+a,i.z=d+a,i.scaleX=Oe(f),i.scaleY=Oe(p),i.rotation=Oe(g)+o,i.rotationX=Oe(m)+o,i.rotationY=Oe(_)+o,i.skewX=y+o,i.skewY=S+o,i.transformPerspective=v+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(n[Mi]=Ho(c)),i.xOffset=i.yOffset=0,i.force3D=Si.force3D,i.renderTransform=i.svg?X_:xp?bp:W_,i.uncache=0,i},Ho=function(t){return(t=t.split(" "))[0]+" "+t[1]},ru=function(t,e,i){var n=Je(e);return Oe(parseFloat(e)+parseFloat(ns(t,"x",i+"px",n)))+n},W_=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,bp(t,e)},Ps="0deg",pa="0px",Is=") ",bp=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,d=i.skewX,f=i.skewY,p=i.scaleX,g=i.scaleY,m=i.transformPerspective,_=i.force3D,y=i.target,S=i.zOrigin,v="",w=_==="auto"&&t&&t!==1||_===!0;if(S&&(u!==Ps||h!==Ps)){var b=parseFloat(h)*sr,x=Math.sin(b),M=Math.cos(b),C;b=parseFloat(u)*sr,C=Math.cos(b),a=ru(y,a,x*C*-S),o=ru(y,o,-Math.sin(b)*-S),l=ru(y,l,M*C*-S+S)}m!==pa&&(v+="perspective("+m+Is),(n||r)&&(v+="translate("+n+"%, "+r+"%) "),(w||a!==pa||o!==pa||l!==pa)&&(v+=l!==pa||w?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+Is),c!==Ps&&(v+="rotate("+c+Is),h!==Ps&&(v+="rotateY("+h+Is),u!==Ps&&(v+="rotateX("+u+Is),(d!==Ps||f!==Ps)&&(v+="skew("+d+", "+f+Is),(p!==1||g!==1)&&(v+="scale("+p+", "+g+Is),y.style[Ie]=v||"translate(0, 0)"},X_=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,d=i.scaleY,f=i.target,p=i.xOrigin,g=i.yOrigin,m=i.xOffset,_=i.yOffset,y=i.forceCSS,S=parseFloat(a),v=parseFloat(o),w,b,x,M,C;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=sr,c*=sr,w=Math.cos(l)*u,b=Math.sin(l)*u,x=Math.sin(l-c)*-d,M=Math.cos(l-c)*d,c&&(h*=sr,C=Math.tan(c-h),C=Math.sqrt(1+C*C),x*=C,M*=C,h&&(C=Math.tan(h),C=Math.sqrt(1+C*C),w*=C,b*=C)),w=Oe(w),b=Oe(b),x=Oe(x),M=Oe(M)):(w=u,M=d,b=x=0),(S&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(S=ns(f,"x",a,"px"),v=ns(f,"y",o,"px")),(p||g||m||_)&&(S=Oe(S+p-(p*w+g*x)+m),v=Oe(v+g-(p*b+g*M)+_)),(n||r)&&(C=f.getBBox(),S=Oe(S+n/100*C.width),v=Oe(v+r/100*C.height)),C="matrix("+w+","+b+","+x+","+M+","+S+","+v+")",f.setAttribute("transform",C),y&&(f.style[Ie]=C)},q_=function(t,e,i,n,r){var a=360,o=He(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Ls:1),c=l-n,h=n+c+"deg",u,d;return o&&(u=r.split("_")[1],u==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),u==="cw"&&c<0?c=(c+a*ap)%a-~~(c/a)*a:u==="ccw"&&c>0&&(c=(c-a*ap)%a-~~(c/a)*a)),t._pt=d=new di(t._pt,e,i,n,c,R_),d.e=h,d.u="deg",t._props.push(i),d},fp=function(t,e){for(var i in e)t[i]=e[i];return t},Y_=function(t,e,i){var n=fp({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,h,u,d,f,p;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[Ie]=e,o=ga(i,1),is(i,Ie),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Ie],a[Ie]=e,o=ga(i,1),a[Ie]=c);for(l in Ln)c=n[l],h=o[l],c!==h&&r.indexOf(l)<0&&(f=Je(c),p=Je(h),u=f!==p?ns(i,l,c,p):parseFloat(c),d=parseFloat(h),t._pt=new di(t._pt,o,l,u,d-u,au),t._pt.u=p||0,t._props.push(l));fp(o,n)};ui("padding,margin,Width,Radius",function(s,t){var e="Top",i="Right",n="Bottom",r="Left",a=(t<3?[e,i,n,r]:[e+r,e+i,n+i,n+r]).map(function(o){return t<2?s+o:"border"+o+s});Go[t>1?"border"+s:s]=function(o,l,c,h,u){var d,f;if(arguments.length<4)return d=a.map(function(p){return In(o,p,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(h+"").split(" "),f={},a.forEach(function(p,g){return f[p]=d[g]=d[g]||d[(g-1)/2|0]}),o.init(l,f,u)}});var pu={name:"css",register:lu,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,r){var a=this._props,o=t.style,l=i.vars.startAt,c,h,u,d,f,p,g,m,_,y,S,v,w,b,x,M,C;hu||lu(),this.styles=this.styles||_p(t),M=this.styles.props,this.tween=i;for(g in e)if(g!=="autoRound"&&(h=e[g],!(xi[g]&&jh(g,e,i,n,t,r)))){if(f=typeof h,p=Go[g],f==="function"&&(h=h.call(i,n,t,r),f=typeof h),f==="string"&&~h.indexOf("random(")&&(h=er(h)),p)p(this,t,g,h,i)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",Cn.lastIndex=0,Cn.test(c)||(m=Je(c),_=Je(h),_?m!==_&&(c=ns(t,g,c,_)+_):m&&(h+=m)),this.add(o,"setProperty",c,h,n,r,0,0,g),a.push(g),M.push(g,0,o[g]);else if(f!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,t,r):l[g],He(c)&&~c.indexOf("random(")&&(c=er(c)),Je(c+"")||c==="auto"||(c+=Si.units[g]||Je(In(t,g))||""),(c+"").charAt(1)==="="&&(c=In(t,g))):c=In(t,g),d=parseFloat(c),y=f==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),u=parseFloat(h),g in dn&&(g==="autoAlpha"&&(d===1&&In(t,"visibility")==="hidden"&&u&&(d=0),M.push("visibility",0,o.visibility),es(this,o,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),g!=="scale"&&g!=="transform"&&(g=dn[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in Ln,S){if(this.styles.save(g),C=h,f==="string"&&h.substring(0,6)==="var(--"){if(h=Ii(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var R=t.style.perspective;t.style.perspective=h,h=Ii(t,"perspective"),R?t.style.perspective=R:is(t,"perspective")}u=parseFloat(h)}if(v||(w=t._gsap,w.renderTransform&&!e.parseTransform||ga(t,e.parseTransform),b=e.smoothOrigin!==!1&&w.smooth,v=this._pt=new di(this._pt,o,Ie,0,1,w.renderTransform,w,0,-1),v.dep=1),g==="scale")this._pt=new di(this._pt,w,"scaleY",w.scaleY,(y?Rs(w.scaleY,y+u):u)-w.scaleY||0,au),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(Mi,0,o[Mi]),h=G_(h),w.svg?cu(t,h,0,b,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==w.zOrigin&&es(this,w,"zOrigin",w.zOrigin,_),es(this,o,g,Ho(c),Ho(h)));continue}else if(g==="svgOrigin"){cu(t,h,1,b,0,this);continue}else if(g in Sp){q_(this,w,g,d,y?Rs(d,y+h):h);continue}else if(g==="smoothOrigin"){es(this,w,"smooth",w.smooth,h);continue}else if(g==="force3D"){w[g]=h;continue}else if(g==="transform"){Y_(this,h,t);continue}}else g in o||(g=rr(g)||g);if(S||(u||u===0)&&(d||d===0)&&!E_.test(h)&&g in o)m=(c+"").substr((d+"").length),u||(u=0),_=Je(h)||(g in Si.units?Si.units[g]:m),m!==_&&(d=ns(t,g,c,_)),this._pt=new di(this._pt,S?w:o,g,d,(y?Rs(d,y+u):u)-d,!S&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?I_:au),this._pt.u=_||0,S&&C!==h?(this._pt.b=c,this._pt.e=C,this._pt.r=P_):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=C_);else if(g in o)V_.call(this,t,g,c,y?y+h:h);else if(g in t)this.add(t,g,c||t[g],y?y+h:h,n,r);else if(g!=="parseTransform"){Oo(g,h);continue}S||(g in o?M.push(g,0,o[g]):typeof t[g]=="function"?M.push(g,2,t[g]()):M.push(g,1,c||t[g])),a.push(g)}}x&&su(this)},render:function(t,e){if(e.tween._time||!uu())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:In,aliases:dn,getSetter:function(t,e,i){var n=dn[e];return n&&n.indexOf(",")<0&&(e=n),e in Ln&&e!==Mi&&(t._gsap.x||In(t,"x"))?i&&rp===i?e==="scale"?U_:N_:(rp=i||{})&&(e==="scale"?F_:O_):t.style&&!Fo(t.style[e])?L_:~e.indexOf("-")?D_:Vo(t,e)},core:{_removeProperty:is,_getMatrix:fu}};ri.utils.checkPrefix=rr;ri.core.getStyleSaver=_p;(function(s,t,e,i){var n=ui(s+","+t+","+e,function(r){Ln[r]=1});ui(t,function(r){Si.units[r]="deg",Sp[r]=1}),dn[n[13]]=s+","+t,ui(i,function(r){var a=r.split(":");dn[a[1]]=n[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ui("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Si.units[s]="px"});ri.registerPlugin(pu);var We=ri.registerPlugin(pu)||ri,Ib=We.core.Tween;var wp="1.3.32";function Cp(s,t,e){return Math.max(s,Math.min(t,e))}function $_(s,t,e){return(1-e)*s+e*t}function Z_(s,t,e,i){return $_(s,t,1-Math.exp(-e*i))}function Tp(s,t){return(s%t+t)%t}var J_=.05,K_=class{constructor(){Rt(this,"isRunning",!1);Rt(this,"value",0);Rt(this,"from",0);Rt(this,"to",0);Rt(this,"currentTime",0);Rt(this,"lerp");Rt(this,"duration");Rt(this,"easing");Rt(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=Cp(0,this.currentTime/this.duration,1);t=e>=1;let i=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=Z_(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<J_&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:i,easing:n,onStart:r,onUpdate:a}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function Q_(s,t){let e;return function(...i){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,i)},t)}}var j_=class{constructor(s,t,{autoResize:e=!0,debounce:i=250}={}){Rt(this,"wrapper");Rt(this,"content");Rt(this,"width",0);Rt(this,"height",0);Rt(this,"scrollHeight",0);Rt(this,"scrollWidth",0);Rt(this,"debouncedResize");Rt(this,"wrapperResizeObserver");Rt(this,"contentResizeObserver");Rt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Rt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Rt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=Q_(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Pp=class{constructor(){Rt(this,"events",{})}emit(s,...t){let e=this.events[s]||[];for(let i=0,n=e.length;i<n;i++)e[i]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},Ap=40,tx=.875,ex=new Set(["button","checkbox","image","reset","submit"]);function ix(s,t){return s instanceof HTMLElement?s.matches("button, summary")||s instanceof HTMLInputElement&&ex.has(s.type)?t===" ":s.isContentEditable||s.matches("input, textarea, select, video, audio, embed, object")||s.localName.includes("-")&&!s.shadowRoot:!1}function nx({key:s,shiftKey:t},e,i,n){if(t&&s!==" ")return;let r=e*tx;if(s==="ArrowUp")return{deltaX:0,deltaY:-40};if(s==="ArrowDown")return{deltaX:0,deltaY:Ap};if(s==="ArrowLeft")return{deltaX:-40,deltaY:0};if(s==="ArrowRight")return{deltaX:Ap,deltaY:0};if(s==="PageUp")return{deltaX:0,deltaY:-r};if(s==="PageDown")return{deltaX:0,deltaY:r};if(s===" ")return{deltaX:0,deltaY:t?-r:r};if(s==="Home")return{deltaX:0,deltaY:-i};if(s==="End")return{deltaX:0,deltaY:n-i}}var sx=100/6,ss={passive:!1};function Ep(s,t){return s===1?sx:s===2?t:1}var rx=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){Rt(this,"element");Rt(this,"options");Rt(this,"touchStart",{x:0,y:0});Rt(this,"lastDelta",{x:0,y:0});Rt(this,"window",{width:0,height:0});Rt(this,"emitter",new Pp);Rt(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Rt(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,i=-(t-this.touchStart.x)*this.options.touchMultiplier,n=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:s})});Rt(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Rt(this,"onWheel",s=>{let{deltaMode:t}=s,{deltaX:e,deltaY:i}=s,n=Ep(t,this.window.width),r=Ep(t,this.window.height);e*=n,i*=r,e*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:i,event:s})});Rt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ss),this.element.addEventListener("touchstart",this.onTouchStart,ss),this.element.addEventListener("touchmove",this.onTouchMove,ss),this.element.addEventListener("touchend",this.onTouchEnd,ss)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ss),this.element.removeEventListener("touchstart",this.onTouchStart,ss),this.element.removeEventListener("touchmove",this.onTouchMove,ss),this.element.removeEventListener("touchend",this.onTouchEnd,ss)}},Rp=s=>Math.min(1,1.001-2**(-10*s)),_a=new WeakMap,Ip=class Lp{constructor({wrapper:t=window,content:e=document.documentElement,eventsTarget:i=t,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:g=1,autoResize:m=!0,prevent:_,virtualScroll:y,overscroll:S=!0,autoRaf:v=!1,anchors:w=!1,autoToggle:b=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:C=M,stopInertiaOnNavigate:R=!1,respectReducedMotion:D=!0,smoothKeyboard:O=!1}={}){Rt(this,"_isScrolling",!1);Rt(this,"_isStopped",!1);Rt(this,"_isLocked",!1);Rt(this,"_isManuallyLocked",!1);Rt(this,"_preventNextNativeScrollEvent",!1);Rt(this,"_resetVelocityTimeout",null);Rt(this,"_rafId",null);Rt(this,"_isDraggingSelection",!1);Rt(this,"_pressedNode",null);Rt(this,"nestedInstances",new Set);Rt(this,"_nestedSweepFrame",0);Rt(this,"_adopter",null);Rt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Rt(this,"isTouching");Rt(this,"isIos");Rt(this,"time",0);Rt(this,"userData",{});Rt(this,"lastVelocity",0);Rt(this,"velocity",0);Rt(this,"direction",0);Rt(this,"options");Rt(this,"targetScroll");Rt(this,"animatedScroll");Rt(this,"animate",new K_);Rt(this,"emitter",new Pp);Rt(this,"dimensions");Rt(this,"virtualScroll");Rt(this,"onScrollEnd",t=>{t instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&t.stopPropagation()});Rt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Rt(this,"onTransitionEnd",t=>{t.propertyName?.includes("overflow")&&t.target===this.rootElement&&this.checkOverflow()});Rt(this,"onClick",t=>{let e=t.composedPath().flatMap(n=>{if(!(n instanceof HTMLAnchorElement&&n.href))return[];try{return[new URL(n.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let n=e.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(n){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=n,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&e.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});Rt(this,"onPointerDown",t=>{t.button===1&&this.internalReset()});Rt(this,"onPress",t=>{t.target instanceof Node&&(this._pressedNode=new WeakRef(t.target))});Rt(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Rt(this,"onKeyDown",t=>{if(t.defaultPrevented||t.isComposing||t.ctrlKey||t.altKey||t.metaKey)return;let e=t.composedPath();if(ix(e[0],t.key))return;let i=this._pressedNode?.deref();if(e[0]===document.body&&i?.isConnected){e=[];for(let r=i;r;r=r.parentNode??r.host??null)e.push(r)}if(!e.includes(this.rootElement)||this.prefersReducedMotion)return;let n=nx(t,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Tp(this.targetScroll,this.limit):this.targetScroll,this.limit);n&&this.onVirtualScroll({...n,event:t},e)});Rt(this,"onVirtualScroll",(t,e=t.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(t)===!1)return;let{deltaX:i,deltaY:n,event:r}=t;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:n,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),l=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&n===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&i===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let d=Math.abs(i)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&d!==(this.isHorizontal?"horizontal":"vertical"))return;let f=e.slice(0,e.indexOf(this.rootElement)),p=this.options.prevent,g=b=>typeof p=="function"&&p?.(b)||b.hasAttribute?.("data-lenis-prevent")||d==="vertical"&&b.hasAttribute?.("data-lenis-prevent-vertical")||d==="horizontal"&&b.hasAttribute?.("data-lenis-prevent-horizontal")||a&&b.hasAttribute?.("data-lenis-prevent-touch")||o&&b.hasAttribute?.("data-lenis-prevent-wheel")||l&&b.hasAttribute?.("data-lenis-prevent-keyboard"),m=f.find(b=>b instanceof HTMLElement&&(g(b)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(b,{deltaX:i,deltaY:n})));if(m){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(m)).some(b=>b instanceof HTMLElement&&g(b))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,t);return}if(h)return;let _=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,y=!_&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!y){r.cancelable&&r.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let S=n;this.options.gestureOrientation==="both"?S=Math.abs(n)>Math.abs(i)?n:i:this.options.gestureOrientation==="horizontal"&&(S=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?S:n)>0||this.animatedScroll===this.limit&&(this._adopter?S:n)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let v=a&&this.options.syncTouch,w=a&&r.type==="touchend";w&&(S=Math.sign(S)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+S,{programmatic:!1,...v?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Rt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Rt(this,"raf",t=>{let e=this.time||t;if(this.time=t,this.animate.advance((t-e)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=e,i.raf(t);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=wp,window.lenis||(window.lenis={}),window.lenis.version=wp,d==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!t||t===document.documentElement)&&(t=window),typeof l=="number"&&typeof c!="function"?c=Rp:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:t,content:e,eventsTarget:i,smoothWheel:n,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:p,wheelMultiplier:g,autoResize:m,prevent:_,virtualScroll:y,overscroll:S,autoRaf:v,anchors:w,autoToggle:b,allowNestedScroll:x,naiveDimensions:C,stopInertiaOnNavigate:R,respectReducedMotion:D,smoothKeyboard:O},this.dimensions=new j_(t,e,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new rx(i,{touchMultiplier:p,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),_a.set(this.rootElement,this)}static get(t){return _a.get(t)}destroy(){for(let t of this.nestedInstances)t.destroy();this.nestedInstances.clear(),_a.get(this.rootElement)===this&&_a.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}get overflow(){let t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}isTouchOnSelectionHandle(t){let e=window.getSelection();if(!e||e.isCollapsed||e.rangeCount===0)return!1;let i=t.targetTouches[0]??t.changedTouches[0];if(!i)return!1;let n=e.getRangeAt(0).getClientRects();if(n.length===0)return!1;let r=n[0],a=n[n.length-1],o=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=o,c=Math.hypot(i.clientX-a.right,i.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let t of this.nestedInstances)if(t.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(t=>{this.time=t-1e3/60,this.raf(t)}))}scrollTo(t,{offset:e=0,immediate:i=!1,lock:n=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(r?i=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=t,p=e;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let g=null;if(typeof f=="string"?(g=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),g||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(g=f),g){if(this.options.wrapper!==window){let w=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?w.left:w.top}let m=g.getBoundingClientRect(),_=getComputedStyle(g),y=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),S=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);f=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(v)?0:v)}}if(typeof f=="number"){if(f+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let g=f-this.animatedScroll;g>this.limit/2?f-=this.limit:g<-this.limit/2&&(f+=this.limit)}}else f=Cp(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=d??{},i){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof o=="number"&&typeof l!="function"?l=Rp:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:l,lerp:a,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(g,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=g-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=g,this.setScroll(this.scroll),r&&(this.targetScroll=g),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let t of this.nestedInstances)t.rootElement.isConnected||(this.nestedInstances.delete(t),t.destroy())}isNestedAdoptable(t){return!(_a.has(t)||t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement||t.isContentEditable)}adoptNestedScroller(t,e){let i=getComputedStyle(t),n=["auto","overlay","scroll"].includes(i.overflowX)&&t.scrollWidth>t.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&t.scrollHeight>t.clientHeight,a=n&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Lp({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),e.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(e)}hasNestedScroll(t,{deltaX:e,deltaY:i}){let n=Date.now();t._lenis||(t._lenis={});let r=t._lenis,a,o,l,c,h,u,d,f,p,g;if(n-(r.time??0)>2e3){r.time=Date.now();let x=window.getComputedStyle(t);if(r.computedStyle=x,a=["auto","overlay","scroll"].includes(x.overflowX),o=["auto","overlay","scroll"].includes(x.overflowY),h=["auto"].includes(x.overscrollBehaviorX),u=["auto"].includes(x.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;d=t.scrollWidth,f=t.scrollHeight,p=t.clientWidth,g=t.clientHeight,l=d>p,c=f>g,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=d,r.scrollHeight=f,r.clientWidth=p,r.clientHeight=g,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,d=r.scrollWidth,f=r.scrollHeight,p=r.clientWidth,g=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let m=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical",_,y,S,v,w,b;if(m==="horizontal")_=Math.round(t.scrollLeft),y=d-p,S=e,v=a,w=l,b=h;else if(m==="vertical")_=Math.round(t.scrollTop),y=f-g,S=i,v=o,w=c,b=u;else return!1;return!b&&(_>=y||_<=0)?!0:(S>0?_<y:_>0)&&v&&w}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?Tp(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),this.isScrolling==="smooth"&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(t=>{this.rootElement.classList.add(t)})}cleanUpClassName(){for(let t of Array.from(this.rootElement.classList))(t==="lenis"||t.startsWith("lenis-"))&&this.rootElement.classList.remove(t)}};var Dp=[["Address","2 rue de Viarmes, Paris 1"],["Metro","Louvre-Rivoli, line 1, 4 min walk"],["Train","Ch\xE2telet-Les Halles, RER A, B and D, 5 min walk"],["Taxi","Gare du Nord, 10 to 20 min"]],rs=[{id:"bourse-morning",venue:"Bourse de Commerce",part:"Morning",hours:"10:30 am to 2 pm",hero:"rotunda",pills:["Paris 1, Louvre and Les Halles","Thursday 3 June 2027"],intro:"Guests enter by the golden door and cross the main halls before the museum opens to the public. The plenary and lunch follow on the lower level.",facts:[["284","seats in the auditorium"],["220 m\xB2","in the Foyer"],["5 min","walk from Ch\xE2telet-Les Halles"]],day:[["10:30 am","Plenary","Auditorium",90],["12 pm","Lunch","Foyer",120],["2 pm","Close","",0]],note:"Lunch until 2 pm is to confirm with the venue.",model:"bdc",route:"morning",steps:[["Golden door","The main entrance, on rue de Viarmes."],["Main hall","Mosaic floor, carved arches and clock doors."],["Rotunda","Tadao Ando's concrete cylinder under the glass dome."],["Auditorium","Plenary from 10:30 am, on the lower level."],["Foyer","Lunch from 12 pm."]],film:[["b_front","Golden door","Guests use the main entrance of the museum."],["b_hall","Main hall","At this hour, the museum is still closed to the public.",1],["b_rotunda","Rotunda","The painted panorama circles the dome above the concrete.",1],["b_foyer","The Foyer","Raw concrete, cast-iron columns and a polished floor."]],acts:[{tag:"10:30 am",title:"Plenary",text:"A hemicycle of 284 seats around a low stage.",from:"aud_real",to:"aud_event",zone:[378,14,1727,1046]},{tag:"12 pm",title:"Lunch",text:"The Line turns green along the curved wall of the Foyer.",to:"bfoyer_event"}],access:Dp},{id:"bourse-evening",venue:"Bourse de Commerce",part:"Afternoon and evening",hours:"4:30 pm to 9:30 pm",hero:"auditorium",pills:["Paris 1, Louvre and Les Halles","Thursday 3 June 2027"],intro:"Guests arrive by a side door on rue de Viarmes and go straight down to the event. Dinner is served in the Foyer, or upstairs at La Halle aux Grains.",facts:[["284","seats in the auditorium"],["220 m\xB2","in the Foyer"],["5 min","walk from Ch\xE2telet-Les Halles"]],day:[["4:30 pm","Welcome","Foyer",30],["5 pm","Plenary","Auditorium",90],["6:45 pm","Dinner","Foyer or La Halle aux Grains",165],["9:30 pm","Close","",0]],note:"The afternoon slot is to confirm with the venue.",model:"bdc",route:"evening",steps:[["Rue de Viarmes","Guests arrive along the colonnade."],["Side entrance","A black metal door, away from the museum queue."],["White staircase","Four flights down to the lower level."],["Auditorium","Plenary from 5 pm."],["Foyer","Cocktail dinner from 6:45 pm."],["La Halle aux Grains","Or dinner on the third floor, facing Saint-Eustache."]],film:[["b_street","Rue de Viarmes","The entrance is on the quiet side of the building."],["b_door","Side entrance","The black metal door is for guests only."],["b_stairs","White staircase","It leads straight to the lower level."],["b_foyer","The Foyer","Raw concrete, cast-iron columns and a polished floor."],["b_hbar","La Halle aux Grains","The restaurant of the Bras family, on the third floor."],["b_hroom","Dining rooms","Woven metal curtains separate the tables."],["b_hview","The view","Saint-Eustache and the gardens of Les Halles."]],acts:[{tag:"5 pm",title:"Plenary",text:"A hemicycle of 284 seats around a low stage.",from:"aud_real",to:"aud_event",zone:[378,14,1727,1046]},{tag:"6:45 pm, in the Foyer",title:"Cocktail dinner",text:"The Line turns green along the curved wall, next to the auditorium.",to:"bfoyer_event"},{tag:"6:45 pm, at La Halle aux Grains",title:"Seated dinner",text:"Guests go up to the third floor for dinner above the rooftops.",to:"hag_event"}],access:Dp},{id:"radio-evening",venue:"Maison de la Radio",part:"Afternoon and evening",hours:"4:30 pm to 9:30 pm",hero:"radio",pills:["Paris 16, on the Seine","Studio 105 and two foyers"],intro:"Studio 105 was built for the stage. Two foyers with tall windows can host the cocktail, and we recommend the Foyer Manessier.",facts:[["237","seats in Studio 105"],["400 m\xB2","in the Foyer Manessier, recommended"],["315 m\xB2","in the Foyer Bazaine"]],day:[["4:30 pm","Welcome","Foyer Manessier",30],["5 pm","Plenary","Studio 105",90],["6:45 pm","Cocktail dinner","Foyer Manessier or Foyer Bazaine",165],["9:30 pm","Close","",0]],model:"radio",route:"main",steps:[["Main entrance","Avenue du Pr\xE9sident-Kennedy, facing the Seine."],["The Agora","A glass-roofed atrium at the heart of the building."],["Foyer Manessier","Recommended for the welcome and the cocktail dinner."],["Studio 105","Plenary from 5 pm."],["Foyer Bazaine","The second cocktail space, at the studio doors."]],film:[["r_nave","Main hall","A planted wall faces the colour of the studios."],["r_agora","The Agora","Guests cross the atrium under its glass roof."],["r_ring","The gallery","The corridor follows the curve of the building."],["r_gate","To the foyers","The Foyer Manessier opens at the end."],["r_foyer","Foyer Manessier","The recommended space, between a tapestry and tall windows."],["r_stairs","Foyer Bazaine","Daylight on one side and the Bazaine mosaic at the end."],["r_door","Studio 105 doors","They open straight from the foyer."],["r_105","Studio 105","The view from the stage."]],panos:[["s105","Studio 105","From the last row"],["s105stage","Studio 105","From the stage"],["foyerC2","Foyer Manessier","Recommended for the cocktail"]],acts:[{tag:"5 pm",title:"Plenary",text:"237 seats facing a wide wooden stage.",from:"s105_empty",to:"s105_event"},{tag:"6:45 pm, recommended",title:"Foyer Manessier",text:"Cocktail dinner for up to 300 guests. The Line stands along the inner wall, facing the windows.",from:"man_real",to:"man_event",zone:[238,0,1910,1080]},{tag:"6:45 pm, second option",title:"Foyer Bazaine",text:"Cocktail dinner for up to 200 guests, in front of the Bazaine mosaic.",from:"baz_real",to:"baz_event",zone:[20,36,1536,1080]}],access:[["Address","116 avenue du Pr\xE9sident-Kennedy, Paris 16"],["Train","Avenue du Pr\xE9sident Kennedy, RER C, 2 min walk"],["Metro","Ranelagh, line 9, 10 min walk"],["Taxi","Gare du Nord, 15 to 25 min"],["By car","A second entrance opens on the forecourt, above the car park"]]}],ar={r_105:44,b_stairs:96,r_agora:30,r_ring:60,r_stairs:56,b_foyer:44,b_front:36,r_nave:27,b_street:30,r_gate:15,r_door:30,b_door:24,r_foyer:48,b_hbar:24,b_hroom:28,b_hview:56,b_hall:44,b_rotunda:44},Np={r_agora:40,r_nave:7};var va=new Map,or=[],mu=0,ax=8,gu=new Set,xa=(s,t)=>`${s}/${String(t+(Np[s]||0)).padStart(3,"0")}`;function Up(){for(;mu<ax&&or.length;){let s=or.shift();va.has(s)||gu.has(s)||(mu++,gu.add(s),fetch(`seq/${s}.webp`).then(t=>{if(!t.ok)throw 0;return t.blob()}).then(t=>va.set(s,t)).catch(()=>{}).finally(()=>{mu--,gu.delete(s),Up()}))}}function Xo(s,t,e){let i=[];for(let a of t)for(let[o]of s)for(let l=0;l<ar[o];l+=a)i.push(xa(o,l));let n=new Set,r=i.filter(a=>!va.has(a)&&!n.has(a)&&n.add(a));if(e){let a=or.filter(o=>!n.has(o));or.length=0,or.push(...r,...a)}else or.push(...r);Up()}var Wo=class{constructor(t,e,i){this.amb=i&&i.getContext("2d",{alpha:!1}),this.cv=t,this.cx=t.getContext("2d",{alpha:!1}),this.film=e,this.bm=new Map,this.want=new Set;let n=e.reduce((a,[o])=>a+Math.max(44,ar[o]),0),r=0;this.ch=e.map(([a])=>{let o=Math.max(44,ar[a])/n,l={c:a,n:ar[a],a:r,b:r+o};return r+=o,l}),this.p=0,this.t=0,this.last=""}get length(){return this.film.reduce((t,[e])=>t+Math.max(44,ar[e]),0)}size(){let t=Math.min(devicePixelRatio||1,1.75),e=this.cv.clientWidth,i=this.cv.clientHeight;(this.cv.width!==Math.round(e*t)||this.cv.height!==Math.round(i*t))&&(this.cv.width=Math.round(e*t),this.cv.height=Math.round(i*t),this.last="")}chapter(t){for(let e=0;e<this.ch.length;e++)if(t<this.ch[e].b||e===this.ch.length-1)return e}decode(t){this.bm.has(t)||this.want.has(t)||!va.has(t)||(this.want.add(t),createImageBitmap(va.get(t)).then(e=>{this.want.delete(t),this.bm.set(t,e),this.last=""}).catch(()=>this.want.delete(t)))}near(t,e){for(let i=0;i<t.n;i++)for(let n of[e-i,e+i])if(n>=0&&n<t.n&&this.bm.has(xa(t.c,n)))return this.bm.get(xa(t.c,n));return null}draw(t,e,i){if(!t)return;let n=this.cv.width,r=this.cv.height,a=Math.max(n/t.width,r/t.height)*i,o=t.width*a,l=t.height*a,c=t.height>t.width?.44:.5;this.cx.globalAlpha=e,this.cx.drawImage(t,(n-o)/2,(r-l)*c,o,l),this.cx.globalAlpha=1}tick(t){this.t=t;let e=this.t-this.p;this.p+=Math.abs(e)>.25?e:e*.16,Math.abs(e)<5e-5&&(this.p=this.t),this.size();let i=this.chapter(this.p),n=this.ch[i],r=(this.p-n.a)/(n.b-n.a),a=Math.min(n.n-1,Math.max(0,Math.round(r*(n.n-1)))),o=this.ch[i+1],l=.12,c=o&&r>1-l?(r-1+l)/l:0,h=new Set,u=(p,g)=>{if(p&&g>=0&&g<p.n){let m=xa(p.c,g);h.add(m),this.decode(m)}};for(let p=0;p<=9;p++)u(n,a+p),u(n,a-p);if(r>.6)for(let p=0;p<6;p++)u(o,p);if(r<.3){let p=this.ch[i-1];for(let g=1;g<5;g++)u(p,p?p.n-g:0)}if(!this.near(n,a))for(let p=0;p<n.n;p+=8)u(n,p);if(this.bm.size>40)for(let[p,g]of this.bm)!h.has(p)&&!this.ch.some(m=>p===xa(m.c,0))&&(g.close(),this.bm.delete(p));let d=`${i}:${a}:${c.toFixed(3)}:${this.cv.width}`;if(d===this.last)return i;let f=this.near(n,a);return f&&(this.draw(f,1,1+c*.07),c>0&&this.draw(this.near(o,0),c*c*(3-2*c),1.05-c*.05),this.amb&&this.amb.drawImage(this.cv,0,0,32,32),this.last=d),i}free(){for(let t of this.bm.values())t.close();this.bm.clear(),this.last=""}};var Mm=0,ed=1,bm=2;var Hs=1,wm=2,Hr=3,gs=0,mi=1,Xi=2,Ws=0,Wr=1,id=2,nd=3,sd=4,Tm=5;var Xs=100,Am=101,Em=102,Rm=103,Cm=104,Pm=200,Im=201,Lm=202,Dm=203,rd=204,ad=205,Nm=206,Um=207,Fm=208,Om=209,Bm=210,zm=211,km=212,Vm=213,Gm=214,Cl=0,Pl=1,Il=2,wr=3,Ll=4,Dl=5,Nl=6,Ul=7,od=0,Hm=1,Wm=2,bn=0,ld=1,cd=2,hd=3,oo=4,ud=5,dd=6,fd=7;var pd=300,Hn=301,_s=302,lo=303,co=304,Fl=1e3,mn=1001,Ol=1002,De=1003,pc=1004;var md=1005;var Qe=1006,Xm=1007;var qs=1008;var bi=1009,gd=1010,_d=1011,Xr=1012,mc=1013,sn=1014,gi=1015,rn=1016,gc=1017,_c=1018,Ys=1020,xd=35902,vd=35899,yd=1021,Sd=1022,an=1023,xn=1026,wn=1027,xc=1028,vc=1029,xs=1030,yc=1031;var Sc=1033,ho=33776,uo=33777,fo=33778,po=33779,Mc=35840,bc=35841,wc=35842,Tc=35843,Ac=36196,Ec=37492,Rc=37496,Cc=37488,Pc=37489,mo=37490,Ic=37491,Lc=37808,Dc=37809,Nc=37810,Uc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,kc=37816,Vc=37817,Gc=37818,Hc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,$c=36495,Zc=36283,Jc=36284,go=36285,Kc=36286;var Pa=2300,Bl=2301,Tl=2302,Xu=2303,qu=2400,Yu=2401,$u=2402;var qm=3200;var Qc=0,Ym=1,Wn="",fi="srgb",Ia="srgb-linear",La="linear",pe="srgb";var Al=7680;var $m=519,Zm=512,Jm=513,Km=514,Md=515,Qm=516,jm=517,bd=518,wd=519,t0=35044;var Td="300 es",Gi=2e3,Tr=2001;function ox(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var lx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lx.Float16Array=Float16Array);function cx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function e0(){let s=Ar("canvas");return s.style.display="block",s}var Fp={},Er=null;function Ad(...s){let t="THREE."+s.shift();Er?Er("log",t,...s):console.log(t,...s)}function i0(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Gt(...s){s=i0(s);let t="THREE."+s.shift();if(Er)Er("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ht(...s){s=i0(s);let t="THREE."+s.shift();if(Er)Er("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function gn(...s){let t=s.join(" ");t in Fp||(Fp[t]=!0,Gt(...s))}function n0(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var s0={[Cl]:Cl,[Il]:Nl,[Ll]:Ll,[wr]:Dl,[Pl]:Pl,[Nl]:Il,[Ul]:Ul,[Dl]:wr},vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var El=Math.PI/180,zl=180/Math.PI;function qr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function hx(s,t){return(s%t+t)%t}function _u(s,t,e){return(1-e)*s+e*t}function jc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ed(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ux(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ed(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function dx(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ed(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Dd=class Dd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dd.prototype.isVector2=!0;var pt=Dd,yn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],g=r[a+3];if(u!==g||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*g;m<0&&(d=-d,f=-f,p=-p,g=-g,m=-m);let _=1-o;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);_=Math.sin(_*y)/S,o=Math.sin(o*y)/S,l=l*_+d*o,c=c*_+f*o,h=h*_+p*o,u=u*_+g*o}else{l=l*_+d*o,c=c*_+f*o,h=h*_+p*o,u=u*_+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nd=class Nd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Op.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Op.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nd.prototype.isVector3=!0;var L=Nd,xu=new L,Op=new yn,Ud=class Ud{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],g=n[0],m=n[3],_=n[6],y=n[1],S=n[4],v=n[7],w=n[2],b=n[5],x=n[8];return r[0]=a*g+o*y+l*w,r[3]=a*m+o*S+l*b,r[6]=a*_+o*v+l*x,r[1]=c*g+h*y+u*w,r[4]=c*m+h*S+u*b,r[7]=c*_+h*v+u*x,r[2]=d*g+f*y+p*w,r[5]=d*m+f*S+p*b,r[8]=d*_+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(n*c-h*i)*g,t[2]=(o*i-n*a)*g,t[3]=d*g,t[4]=(h*e-n*l)*g,t[5]=(n*r-o*e)*g,t[6]=f*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vu.makeScale(t,e)),this}rotate(t){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ud.prototype.isMatrix3=!0;var $t=Ud,vu=new $t,Bp=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fx(){let s={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(n.r=Bn(n.r),n.g=Bn(n.g),n.b=Bn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(n.r=br(n.r),n.g=br(n.g),n.b=br(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wn?La:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ia]:{primaries:t,whitePoint:i,transfer:La,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),s}var ce=fx();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function br(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var lr,kl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=Ar("canvas")),lr.width=t.width,lr.height=t.height;let n=lr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=lr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bn(e[i]/255)*255):e[i]=Bn(e[i]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},px=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=qr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(yu(n[a].image)):r.push(yu(n[a]))}else r=yu(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function yu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}var mx=0,Su=new L,pi=class s extends vn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=mn,n=mn,r=Qe,a=qs,o=an,l=bi,c=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=qr(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fl:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case Ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fl:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case Ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=pd;pi.DEFAULT_ANISOTROPY=1;var Fd=class Fd{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(f+1)/2,w=(_+1)/2,b=(h+d)/4,x=(u+g)/4,M=(p+m)/4;return S>v&&S>w?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=b/i,r=x/i):v>w?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=b/n,r=M/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=x/r,n=M/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Fd.prototype.isVector4=!0;var Se=Fd,Vl=class extends vn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new pi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Vl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Da=class extends pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=De,this.minFilter=De,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Gl=class extends pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=De,this.minFilter=De,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fc=class fc{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,g,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,g,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=n,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-g*c,e[9]=-o*l,e[2]=g-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d+g*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=g+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,g=c*u;e[0]=d-g*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=g-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-g*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gx,t,_x)}lookAt(t,e,i){let n=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),as.crossVectors(i,Li),as.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),as.crossVectors(i,Li)),as.normalize(),qo.crossVectors(Li,as),n[0]=as.x,n[4]=qo.x,n[8]=Li.x,n[1]=as.y,n[5]=qo.y,n[9]=Li.y,n[2]=as.z,n[6]=qo.z,n[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],g=i[6],m=i[10],_=i[14],y=i[3],S=i[7],v=i[11],w=i[15],b=n[0],x=n[4],M=n[8],C=n[12],R=n[1],D=n[5],O=n[9],P=n[13],F=n[2],k=n[6],W=n[10],z=n[14],$=n[3],X=n[7],Y=n[11],st=n[15];return r[0]=a*b+o*R+l*F+c*$,r[4]=a*x+o*D+l*k+c*X,r[8]=a*M+o*O+l*W+c*Y,r[12]=a*C+o*P+l*z+c*st,r[1]=h*b+u*R+d*F+f*$,r[5]=h*x+u*D+d*k+f*X,r[9]=h*M+u*O+d*W+f*Y,r[13]=h*C+u*P+d*z+f*st,r[2]=p*b+g*R+m*F+_*$,r[6]=p*x+g*D+m*k+_*X,r[10]=p*M+g*O+m*W+_*Y,r[14]=p*C+g*P+m*z+_*st,r[3]=y*b+S*R+v*F+w*$,r[7]=y*x+S*D+v*k+w*X,r[11]=y*M+S*O+v*W+w*Y,r[15]=y*C+S*P+v*z+w*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],m=t[11],_=t[15],y=l*f-c*d,S=o*f-c*u,v=o*d-l*u,w=a*f-c*h,b=a*d-l*h,x=a*u-o*h;return e*(g*y-m*S+_*v)-i*(p*y-m*w+_*b)+n*(p*S-g*w+_*x)-r*(p*v-g*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],m=t[14],_=t[15],y=e*o-i*a,S=e*l-n*a,v=e*c-r*a,w=i*l-n*o,b=i*c-r*o,x=n*c-r*l,M=h*g-u*p,C=h*m-d*p,R=h*_-f*p,D=u*m-d*g,O=u*_-f*g,P=d*_-f*m,F=y*P-S*O+v*D+w*R-b*C+x*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return t[0]=(o*P-l*O+c*D)*k,t[1]=(n*O-i*P-r*D)*k,t[2]=(g*x-m*b+_*w)*k,t[3]=(d*b-u*x-f*w)*k,t[4]=(l*R-a*P-c*C)*k,t[5]=(e*P-n*R+r*C)*k,t[6]=(m*v-p*x-_*S)*k,t[7]=(h*x-d*v+f*S)*k,t[8]=(a*O-o*R+c*M)*k,t[9]=(i*R-e*O-r*M)*k,t[10]=(p*b-g*v+_*y)*k,t[11]=(u*v-h*b-f*y)*k,t[12]=(o*C-a*D-l*M)*k,t[13]=(e*D-i*C+n*M)*k,t[14]=(g*S-p*w-m*y)*k,t[15]=(h*w-u*S+d*y)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,g=a*h,m=a*u,_=o*u,y=l*c,S=l*h,v=l*u,w=i.x,b=i.y,x=i.z;return n[0]=(1-(g+_))*w,n[1]=(f+v)*w,n[2]=(p-S)*w,n[3]=0,n[4]=(f-v)*b,n[5]=(1-(d+_))*b,n[6]=(m+y)*b,n[7]=0,n[8]=(p+S)*x,n[9]=(m-y)*x,n[10]=(1-(d+g))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=cr.set(n[0],n[1],n[2]).length(),o=cr.set(n[4],n[5],n[6]).length(),l=cr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ki.copy(this);let c=1/a,h=1/o,u=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=u,Ki.elements[9]*=u,Ki.elements[10]*=u,e.setFromRotationMatrix(Ki),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Gi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Gi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Tr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Gi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Gi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===Tr)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};fc.prototype.isMatrix4=!0;var me=fc,cr=new L,Ki=new me,gx=new L(0,0,0),_x=new L(1,1,1),as=new L,qo=new L,Li=new L,kp=new me,Vp=new yn,zn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xx=0,Gp=new L,hr=new yn,Dn=new me,Yo=new L,ya=new L,vx=new L,yx=new yn,Hp=new L(1,0,0),Wp=new L(0,1,0),Xp=new L(0,0,1),qp={type:"added"},Sx={type:"removed"},ur={type:"childadded",child:null},Mu={type:"childremoved",child:null},bu=!0,wu=!0,$e=class s extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new zn,i=new yn,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new me},normalMatrix:{value:new $t}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=bu,this.matrixWorldAutoUpdate=wu,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Wp,t)}rotateZ(t){return this.rotateOnAxis(Xp,t)}translateOnAxis(t,e){return Gp.copy(t).applyQuaternion(this.quaternion),this.position.add(Gp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Wp,t)}translateZ(t){return this.translateOnAxis(Xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yo.copy(t):Yo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ya,Yo,this.up):Dn.lookAt(Yo,ya,this.up),this.quaternion.setFromRotationMatrix(Dn),n&&(Dn.extractRotation(n.matrixWorld),hr.setFromRotationMatrix(Dn),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qp),ur.child=t,this.dispatchEvent(ur),ur.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sx),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qp),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,yx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu=t}};$e.DEFAULT_UP=new L(0,1,0);var _n=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Tu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=hx(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Tu(a,r,t+1/3),this.g=Tu(a,r,t),this.b=Tu(a,r,t-1/3)}return ce.colorSpaceToWorking(this,n),this}setStyle(t,e=fi){function i(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fi){let i=r0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return ce.workingToColorSpace(oi.copy(this),t),Math.round(ae(oi.r*255,0,255))*65536+Math.round(ae(oi.g*255,0,255))*256+Math.round(ae(oi.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(oi.copy(this),e);let i=oi.r,n=oi.g,r=oi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=fi){ce.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,n=oi.b;return t!==fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(Ns),Qi.s===0&&(Qi.h=Ns.h),Ns.s===0&&(Ns.h=Qi.h);let i=_u(Qi.h,Ns.h,e),n=_u(Qi.s,Ns.s,e),r=_u(Qi.l,Ns.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new ne;ne.NAMES=r0;var Ua=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new L,Nn=new L,Au=new L,Un=new L,dr=new L,fr=new L,Yp=new L,Eu=new L,Ru=new L,Cu=new L,Pu=new Se,Iu=new Se,Lu=new Se,Pr=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ji.subVectors(n,e),Nn.subVectors(i,e),Au.subVectors(t,e);let a=ji.dot(ji),o=ji.dot(Nn),l=ji.dot(Au),c=Nn.dot(Nn),h=Nn.dot(Au),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Pu.setScalar(0),Iu.setScalar(0),Lu.setScalar(0),Pu.fromBufferAttribute(t,e),Iu.fromBufferAttribute(t,i),Lu.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Pu,r.x),a.addScaledVector(Iu,r.y),a.addScaledVector(Lu,r.z),a}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),Nn.subVectors(t,e),ji.cross(Nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),ji.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;dr.subVectors(n,i),fr.subVectors(r,i),Eu.subVectors(t,i);let l=dr.dot(Eu),c=fr.dot(Eu);if(l<=0&&c<=0)return e.copy(i);Ru.subVectors(t,n);let h=dr.dot(Ru),u=fr.dot(Ru);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(dr,a);Cu.subVectors(t,r);let f=dr.dot(Cu),p=fr.dot(Cu);if(p>=0&&f<=p)return e.copy(r);let g=f*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(fr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Yp.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Yp,o);let _=1/(m+g+d);return a=g*_,o=d*_,e.copy(i).addScaledVector(dr,a).addScaledVector(fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$o.copy(i.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sa),Zo.subVectors(this.max,Sa),pr.subVectors(t.a,Sa),mr.subVectors(t.b,Sa),gr.subVectors(t.c,Sa),!Du(bx,pr,mr,gr,Zo)))return!1;os.subVectors(mr,pr),ls.subVectors(gr,mr),Us.subVectors(pr,gr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Us.z,Us.y,os.z,0,-os.x,ls.z,0,-ls.x,Us.z,0,-Us.x,-os.y,os.x,0,-ls.y,ls.x,0,-Us.y,Us.x,0];return Du(e,pr,mr,gr,Zo)?(Jo.crossVectors(os,ls),e=[Jo.x,Jo.y,Jo.z],Du(e,pr,mr,gr,Zo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fn=[new L,new L,new L,new L,new L,new L,new L,new L],tn=new L,$o=new Sn,pr=new L,mr=new L,gr=new L,os=new L,ls=new L,Us=new L,Sa=new L,Zo=new L,Jo=new L,Fs=new L,bx=[1,0,0,0,1,0,0,0,1];function Du(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Fs.fromArray(s,r);let o=n.x*Math.abs(Fs.x)+n.y*Math.abs(Fs.y)+n.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=i.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ke=new L,Ko=new pt,wx=0,Ni=class extends vn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=t0,this.updateRanges=[],this.gpuType=gi,this.version=0,this._normalizationScale=t!==void 0?Ed(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ux(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dx(t,this.array)}};var Ir=class extends Ni{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lr=class extends Ni{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends Ni{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tx=new Sn,Ma=new L,Nu=new L,kn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tx.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ma,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Nu)),this.expandByPoint(Ma.copy(t.center).sub(Nu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ax=0,Vi=new me,Uu=new $e,_r=new L,Di=new Sn,ba=new Sn,fn=new L,Qo=new L,jo=new L,je=class s extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ox(t)?Lr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,i){return Vi.makeTranslation(t,e,i),this.applyMatrix4(Vi),this}scale(t,e,i){return Vi.makeScale(t,e,i),this.applyMatrix4(Vi),this}lookAt(t){return Uu.lookAt(t),Uu.updateMatrix(),this.applyMatrix4(Uu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(Qo.addVectors(this.boundingBox.min,Di.min),jo.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(Qo),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Qo.addVectors(Di.min,ba.min),jo.addVectors(Di.max,ba.max),Di.expandByPoint(Qo),Di.expandByPoint(jo)):(Di.expandByPoint(ba.min),Di.expandByPoint(ba.max))}Di.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(t,c),fn.add(_r)),n=Math.max(n,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ni(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new L,l[C]=new L;let h=new L,u=new L,d=new L,f=new pt,p=new pt,g=new pt,m=new L,_=new L;function y(C,R,D){c[C]=c[R]=c[D]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),g.sub(f);let O=1/(p.x*g.y-g.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(O),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(O),o[C].add(m),o[R].add(m),o[D].add(m),l[C].add(_),l[R].add(_),l[D].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,R=S.length;C<R;++C){let D=S[C],O=D.start,P=D.count;for(let F=O,k=Math.min(t.count,O+P);F<k;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new L,w=new L,b=new L,x=new L;function M(C){b.fromBufferAttribute(n,C),x.copy(b);let R=o[C];v.copy(R),v.sub(b.multiplyScalar(b.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),w.crossVectors(x,R);let O=w.dot(l[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,O)}for(let C=0,R=i.count;C<R;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ni(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?f=l[g]*o.data.stride+o.offset:f=l[g]*h;for(let _=0;_<h;_++)d[p++]=c[f++]}return new Ni(d,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fu=new L,Ex=new L,Rx=new $t,en=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Fu.subVectors(i,e).cross(Ex.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Fu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rx.getNormalMatrix(t),n=this.coplanarPoint(Fu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cx=0,Vn=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=Wr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rd,this.blendDst=ad,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Al,this.stencilZFail=Al,this.stencilZPass=Al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new en().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var On=new L,Ou=new L,tl=new L,el=new L,Fa=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ou.copy(t).add(e).multiplyScalar(.5),tl.copy(e).sub(t).normalize(),el.copy(this.origin).sub(Ou);let r=t.distanceTo(e)*.5,a=-this.direction.dot(tl),o=el.dot(this.direction),l=-el.dot(tl),c=el.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ou).addScaledVector(tl,d),f}intersectSphere(t,e){if(t.radius<0)return null;On.subVectors(t.center,this.origin);let i=On.dot(this.direction),n=On.dot(On)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,g=e.y-a.y,m=e.z-a.z,_=i.x-a.x,y=i.y-a.y,S=i.z-a.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h),x,M,C,R,D,O,P,F,k,W,z,$;if(v>=w&&v>=b?(C=l,O=u,k=p,$=_,l>=0?(x=c,M=h,R=d,D=f,P=g,F=m,W=y,z=S):(x=h,M=c,R=f,D=d,P=m,F=g,W=S,z=y)):w>=b?(C=c,O=d,k=g,$=y,c>=0?(x=h,M=l,R=f,D=u,P=m,F=p,W=S,z=_):(x=l,M=h,R=u,D=f,P=p,F=m,W=_,z=S)):(C=h,O=f,k=m,$=S,h>=0?(x=l,M=c,R=u,D=d,P=p,F=g,W=_,z=y):(x=c,M=l,R=d,D=u,P=g,F=p,W=y,z=_)),C===0)return null;let X=x/C,Y=M/C,st=1/C,mt=R-X*O,Z=D-Y*O,B=P-X*k,nt=F-Y*k,_t=W-X*$,Mt=z-Y*$,ht=_t*nt-Mt*B,Lt=mt*Mt-Z*_t,se=B*Z-nt*mt;if(n){if(ht<0||Lt<0||se<0)return null}else if((ht<0||Lt<0||se<0)&&(ht>0||Lt>0||se>0))return null;let Ct=ht+Lt+se;if(Ct===0)return null;let Zt=st*(ht*O+Lt*k+se*$);return(Ct>0?Zt<0:Zt>0)?null:this.at(Zt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$p=new me,Os=new Fa,il=new kn,Zp=new L,nl=new L,sl=new L,rl=new L,Jp=new L,Kp=new L,Qp=new L,al=new pt,ol=new pt,ll=new pt,Bu=new Se,cl=new Se,jp=new L,hl=new L,ti=class extends $e{constructor(t=new je,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){cl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Bu.fromBufferAttribute(a[c],e),o?cl.addScaledVector(Bu,u):cl.addScaledVector(Bu.sub(i),u))}i.add(cl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),il.copy(i.boundingSphere),il.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(il.containsPoint(Os.origin)===!1&&(Os.intersectSphere(il,Zp)===null||Os.origin.distanceToSquared(Zp)>(t.far-t.near)**2))&&($p.copy(r).invert(),Os.copy(t.ray).applyMatrix4($p),!(i.boundingBox!==null&&Os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,w=S;v<w;v+=3){let b=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);n=ul(this,_,t,i,c,h,u,b,x,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let y=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);n=ul(this,a,t,i,c,h,u,y,S,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=d.length;p<g;p++){let m=d[p],_=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,w=S;v<w;v+=3){let b=v,x=v+1,M=v+2;n=ul(this,_,t,i,c,h,u,b,x,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=p,_=g;m<_;m+=3){let y=m,S=m+1,v=m+2;n=ul(this,a,t,i,c,h,u,y,S,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Px(s,t,e,i,n,r,a,o){let l;if(t.side===mi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===gs,o),l===null)return null;hl.copy(o),hl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(hl);return c<e.near||c>e.far?null:{distance:c,point:hl.clone(),object:s}}function ul(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,nl),s.getVertexAttribute("position",l,sl),s.getVertexAttribute("position",c,rl);let h=Px(s,t,e,i,nl,sl,rl,jp);if(h){let u=new L;Pr.getBarycoord(jp,nl,sl,rl,u),n&&(s.getVertexAttribute("uv",o,al),s.getVertexAttribute("uv",l,ol),s.getVertexAttribute("uv",c,ll),h.uv=new pt().addScaledVector(al,u.x).addScaledVector(ol,u.y).addScaledVector(ll,u.z)),r&&(s.getVertexAttribute("uv1",o,al),s.getVertexAttribute("uv1",l,ol),s.getVertexAttribute("uv1",c,ll),h.uv1=new pt().addScaledVector(al,u.x).addScaledVector(ol,u.y).addScaledVector(ll,u.z)),a&&(s.getVertexAttribute("normal",o,Jp),s.getVertexAttribute("normal",l,Kp),s.getVertexAttribute("normal",c,Qp),h.normal=new L().addScaledVector(Jp,u.x).addScaledVector(Kp,u.y).addScaledVector(Qp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Pr.getNormal(nl,sl,rl,d.normal),h.face=d,h.barycoord=u}return h}var Oa=class extends pi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=De,h=De,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dr=class extends Ni{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new me,tm=new me,dl=[],em=new Sn,Ix=new me,wa=new ti,Ta=new kn,Nr=class extends ti{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Ix)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),em.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(em)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xr),Ta.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(Ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),t.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,xr),tm.multiplyMatrices(i,xr),wa.matrixWorld=tm,wa.raycast(t,dl);for(let a=0,o=dl.length;a<o;a++){let l=dl[a];l.instanceId=r,l.object=this,e.push(l)}dl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(n*this.count),n,this.count,xc,gi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new kn,Lx=new pt(.5,.5),fl=new L,hs=class{constructor(t=new en,e=new en,i=new en,n=new en,r=new en,a=new en){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],m=r[10],_=r[11],y=r[12],S=r[13],v=r[14],w=r[15];if(n[0].setComponents(c-a,f-h,_-p,w-y).normalize(),n[1].setComponents(c+a,f+h,_+p,w+y).normalize(),n[2].setComponents(c+o,f+u,_+g,w+S).normalize(),n[3].setComponents(c-o,f-u,_-g,w-S).normalize(),i)n[4].setComponents(l,d,m,v).normalize(),n[5].setComponents(c-l,f-d,_-m,w-v).normalize();else if(n[4].setComponents(c-l,f-d,_-m,w-v).normalize(),e===Gi)n[5].setComponents(c+l,f+d,_+m,w+v).normalize();else if(e===Tr)n[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=Lx.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(fl.x=n.normal.x>0?t.max.x:t.min.x,fl.y=n.normal.y>0?t.max.y:t.min.y,fl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},im=new me,Hl=class s{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];im.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new hs),i[n].setFromProjectionMatrix(im,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new hs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Vs=class extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wl=new L,Xl=new L,nm=new me,Aa=new Fa,pl=new kn,zu=new L,sm=new L,ql=class extends $e{constructor(t=new je,e=new Vs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Wl.fromBufferAttribute(e,n-1),Xl.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Wl.distanceTo(Xl);t.setAttribute("lineDistance",new xe(i,1))}else Gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(n),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;nm.copy(n).invert(),Aa.copy(t.ray).applyMatrix4(nm);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,m=p-1;g<m;g+=c){let _=h.getX(g),y=h.getX(g+1),S=ml(this,t,Aa,l,_,y,g);S&&e.push(S)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(f),_=ml(this,t,Aa,l,g,m,p-1);_&&e.push(_)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=f,m=p-1;g<m;g+=c){let _=ml(this,t,Aa,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=ml(this,t,Aa,l,p-1,f,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ml(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Wl.fromBufferAttribute(o,n),Xl.fromBufferAttribute(o,r),e.distanceSqToSegment(Wl,Xl,zu,sm)>i)return;zu.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(zu);if(!(c<t.near||c>t.far))return{distance:c,point:sm.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var rm=new L,am=new L,Ur=class extends ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)rm.fromBufferAttribute(e,n),am.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+rm.distanceTo(am);t.setAttribute("lineDistance",new xe(i,1))}else Gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ba=class extends pi{constructor(t=[],e=Hn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Gn=class extends pi{constructor(t,e,i=sn,n,r,a,o=De,l=De,c,h=xn,u=1){if(h!==xn&&h!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},za=class extends Gn{constructor(t,e=sn,i=Hn,n,r,a=De,o=De,l,c=xn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ka=class extends pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class s extends je{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(u,2));function p(g,m,_,y,S,v,w,b,x,M,C){let R=v/x,D=w/M,O=v/2,P=w/2,F=b/2,k=x+1,W=M+1,z=0,$=0,X=new L;for(let Y=0;Y<W;Y++){let st=Y*D-P;for(let mt=0;mt<k;mt++){let Z=mt*R-O;X[g]=Z*y,X[m]=st*S,X[_]=F,c.push(X.x,X.y,X.z),X[g]=0,X[m]=0,X[_]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(mt/x),u.push(1-Y/M),z+=1}}for(let Y=0;Y<M;Y++)for(let st=0;st<x;st++){let mt=d+st+k*Y,Z=d+st+k*(Y+1),B=d+(st+1)+k*(Y+1),nt=d+(st+1)+k*Y;l.push(mt,Z,nt),l.push(Z,B,nt),$+=6}o.addGroup(f,$,C),f+=$,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Va=class s extends je{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],m=i/2,_=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function y(){let v=new L,w=new L,b=0,x=(e-t)/i;for(let M=0;M<=r;M++){let C=[],R=M/r,D=R*(e-t)+t;for(let O=0;O<=n;O++){let P=O/n,F=P*l+o,k=Math.sin(F),W=Math.cos(F);w.x=D*k,w.y=-R*i+m,w.z=D*W,u.push(w.x,w.y,w.z),v.set(k,x,W).normalize(),d.push(v.x,v.y,v.z),f.push(P,1-R),C.push(p++)}g.push(C)}for(let M=0;M<n;M++)for(let C=0;C<r;C++){let R=g[C][M],D=g[C+1][M],O=g[C+1][M+1],P=g[C][M+1];(t>0||C!==0)&&(h.push(R,D,P),b+=3),(e>0||C!==r-1)&&(h.push(D,O,P),b+=3)}c.addGroup(_,b,0),_+=b}function S(v){let w=p,b=new pt,x=new L,M=0,C=v===!0?t:e,R=v===!0?1:-1;for(let O=1;O<=n;O++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=n;O++){let F=O/n*l+o,k=Math.cos(F),W=Math.sin(F);x.x=C*W,x.y=m*R,x.z=C*k,u.push(x.x,x.y,x.z),d.push(0,R,0),b.x=k*.5+.5,b.y=W*.5*R+.5,f.push(b.x,b.y),p++}for(let O=0;O<n;O++){let P=w+O,F=D+O;v===!0?h.push(F,F+1,P):h.push(F+1,F,P),M+=3}c.addGroup(_,M,v===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var gl=new L,_l=new L,ku=new L,xl=new Pr,Ga=class extends je{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(El*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:g,b:m,c:_}=xl;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),_.fromBufferAttribute(o,c[2]),xl.getNormal(ku),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(_.x*n)},${Math.round(_.y*n)},${Math.round(_.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let S=(y+1)%3,v=u[y],w=u[S],b=xl[h[y]],x=xl[h[S]],M=`${v}_${w}`,C=`${w}_${v}`,R=d.get(C);R?(ku.dot(R.normal)<=r&&(f.push(b.x,b.y,b.z),f.push(x.x,x.y,x.z)),d.set(C,null)):d.has(M)||d.set(M,{index0:c[y],index1:c[S],normal:ku.clone()})}}for(let p of d.values())if(p){let{index0:g,index1:m}=p;gl.fromBufferAttribute(o,g),_l.fromBufferAttribute(o,m),f.push(gl.x,gl.y,gl.z),f.push(_l.x,_l.y,_l.z)}this.setAttribute("position",new xe(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new pt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,n=[],r=[],a=[],o=new L,l=new me;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ae(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends Fi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yl=class extends Fr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rd(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var om=new L,lm=new L,Vu=new Rd,Gu=new Rd,Hu=new Rd,Or=class extends Fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new L){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(lm.subVectors(n[0],n[1]).add(n[0]),c=lm);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(om.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=om),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Vu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,g,m),Gu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,g,m),Hu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Vu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Vu.calc(l),Gu.calc(l),Hu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new L().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cm(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Dx(s,t){let e=1-s;return e*e*t}function Nx(s,t){return 2*(1-s)*s*t}function Ux(s,t){return s*s*t}function Ra(s,t,e,i){return Dx(s,t)+Nx(s,e)+Ux(s,i)}function Fx(s,t){let e=1-s;return e*e*e*t}function Ox(s,t){let e=1-s;return 3*e*e*s*t}function Bx(s,t){return 3*(1-s)*s*s*t}function zx(s,t){return s*s*s*t}function Ca(s,t,e,i,n){return Fx(s,t)+Ox(s,e)+Bx(s,i)+zx(s,n)}var Ha=class extends Fi{constructor(t=new pt,e=new pt,i=new pt,n=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new pt){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ca(t,n.x,r.x,a.x,o.x),Ca(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends Fi{constructor(t=new L,e=new L,i=new L,n=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ca(t,n.x,r.x,a.x,o.x),Ca(t,n.y,r.y,a.y,o.y),Ca(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends Fi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends Fi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Fi{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ra(t,n.x,r.x,a.x),Ra(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends Fi{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Ra(t,n.x,r.x,a.x),Ra(t,n.y,r.y,a.y),Ra(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(cm(o,l.x,c.x,h.x,u.x),cm(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new pt().fromArray(n))}return this}},Jl=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Or,CubicBezierCurve:Ha,CubicBezierCurve3:$l,EllipseCurve:Fr,LineCurve:Wa,LineCurve3:Zl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),Kl=class extends Fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Jl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},us=class extends Kl{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Wa(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Xa(this.currentPoint.clone(),new pt(t,e),new pt(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Ha(this.currentPoint.clone(),new pt(t,e),new pt(i,n),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ya(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Fr(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wi=class extends us{constructor(t){super(t),this.uuid=qr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new us().fromJSON(n))}return this}};function kx(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=a0(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Xx(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return $a(r,a,e,o,l,c,0),a}function a0(s,t,e,i,n){let r;if(n===i1(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=hm(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=hm(a/i|0,s[a],s[a+1],r);return r&&Br(r,r.next)&&(Ja(r),r=r.next),r}function Gs(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Br(e,e.next)||Le(e.prev,e,e.next)===0)){if(Ja(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $a(s,t,e,i,n,r,a){if(!s)return;!a&&r&&Jx(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Gx(s,i,n,r):Vx(s)){t.push(l.i,s.i,c.i),Ja(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Hx(Gs(s),t),$a(s,t,e,i,n,r,2)):a===2&&Wx(s,t,e,i,n,r):$a(Gs(s),t,e,i,n,r,1);break}}}function Vx(s){let t=s.prev,e=s,i=s.next;if(Le(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ea(n,o,r,l,a,c,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Gx(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Le(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),g=Math.max(o,l,c),m=Math.max(h,u,d),_=Zu(f,p,t,e,i),y=Zu(g,m,t,e,i),S=s.prevZ,v=s.nextZ;for(;S&&S.z>=_&&v&&v.z<=y;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==n&&S!==a&&Ea(o,h,l,u,c,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=g&&v.y>=p&&v.y<=m&&v!==n&&v!==a&&Ea(o,h,l,u,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=_;){if(S.x>=f&&S.x<=g&&S.y>=p&&S.y<=m&&S!==n&&S!==a&&Ea(o,h,l,u,c,d,S.x,S.y)&&Le(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=g&&v.y>=p&&v.y<=m&&v!==n&&v!==a&&Ea(o,h,l,u,c,d,v.x,v.y)&&Le(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hx(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Br(i,n)&&l0(i,e,e.next,n)&&Za(i,n)&&Za(n,i)&&(t.push(i.i,e.i,n.i),Ja(e),Ja(e.next),e=s=n),e=e.next}while(e!==s);return Gs(e)}function Wx(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jx(a,o)){let l=c0(a,o);a=Gs(a,a.next),l=Gs(l,l.next),$a(a,t,e,i,n,r,0),$a(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Xx(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=a0(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(Qx(c))}n.sort(qx);for(let r=0;r<n.length;r++)e=Yx(n[r],e);return e}function qx(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Yx(s,t){let e=$x(s,t);if(!e)return t;let i=c0(e,s);return Gs(i,i.next),Gs(e,e.next)}function $x(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Br(s,e))return e;do{if(Br(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&o0(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Za(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Zx(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Zx(s,t){return Le(s.prev,s,t.prev)<0&&Le(t.next,s,s.next)<0}function Jx(s,t,e,i){let n=s;do n.z===0&&(n.z=Zu(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Kx(n)}function Kx(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Zu(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Qx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function o0(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Ea(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&o0(s,t,e,i,n,r,a,o)}function jx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!t1(s,t)&&(Za(s,t)&&Za(t,s)&&e1(s,t)&&(Le(s.prev,s,t.prev)||Le(s,t.prev,t))||Br(s,t)&&Le(s.prev,s,s.next)>0&&Le(t.prev,t,t.next)>0)}function Le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Br(s,t){return s.x===t.x&&s.y===t.y}function l0(s,t,e,i){let n=yl(Le(s,t,e)),r=yl(Le(s,t,i)),a=yl(Le(e,i,s)),o=yl(Le(e,i,t));return!!(n!==r&&a!==o||n===0&&vl(s,e,t)||r===0&&vl(s,i,t)||a===0&&vl(e,s,i)||o===0&&vl(e,t,i))}function vl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function yl(s){return s>0?1:s<0?-1:0}function t1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&l0(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Za(s,t){return Le(s.prev,s,s.next)<0?Le(s,t,s.next)>=0&&Le(s,s.prev,t)>=0:Le(s,t,s.prev)<0||Le(s,s.next,t)<0}function e1(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function c0(s,t){let e=Ju(s.i,s.x,s.y),i=Ju(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function hm(s,t,e,i){let n=Ju(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ja(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ju(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function i1(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Ku=class{static triangulate(t,e,i=2){return kx(t,e,i)}},zs=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];um(t),dm(i,t);let a=t.length;e.forEach(um);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,dm(i,e[l]);let o=Ku.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function um(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function dm(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var zr=class s extends je{constructor(t=new Wi([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new xe(n,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:n1,S,v=!1,w,b,x,M;if(_){S=_.getSpacedPoints(h),v=!0,d=!1;let tt=_.isCatmullRomCurve3?_.closed:!1;w=_.computeFrenetFrames(h,tt),b=new L,x=new L,M=new L}d||(m=0,f=0,p=0,g=0);let C=o.extractPoints(c),R=C.shape,D=C.holes;!zs.isClockWise(R)&&(R=R.reverse());for(let tt=0,dt=D.length;tt<dt;tt++){let ct=D[tt];zs.isClockWise(ct)&&(D[tt]=ct.reverse())}function P(tt){let ct=10000000000000001e-36,Pt=tt[0];for(let lt=1;lt<=tt.length;lt++){let Yt=lt%tt.length,Ft=tt[Yt],Kt=Ft.x-Pt.x,ie=Ft.y-Pt.y,ue=Kt*Kt+ie*ie,N=Math.max(Math.abs(Ft.x),Math.abs(Ft.y),Math.abs(Pt.x),Math.abs(Pt.y)),Jt=ct*N*N;if(ue<=Jt){tt.splice(Yt,1),lt--;continue}Pt=Ft}}P(R),D.forEach(P);let F=D.length,k=R;for(let tt=0;tt<F;tt++){let dt=D[tt];R=R.concat(dt)}function W(tt,dt,ct){return dt||Ht("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(dt,ct)}let z=R.length;function $(tt,dt,ct){let Pt,lt,Yt,Ft=tt.x-dt.x,Kt=tt.y-dt.y,ie=ct.x-tt.x,ue=ct.y-tt.y,N=Ft*Ft+Kt*Kt,Jt=Ft*ue-Kt*ie;if(Math.abs(Jt)>Number.EPSILON){let j=Math.sqrt(N),Et=Math.sqrt(ie*ie+ue*ue),it=dt.x-Kt/j,Xt=dt.y+Ft/j,It=ct.x-ue/Et,zt=ct.y+ie/Et,E=((It-it)*ue-(zt-Xt)*ie)/(Ft*ue-Kt*ie);Pt=it+Ft*E-tt.x,lt=Xt+Kt*E-tt.y;let T=Pt*Pt+lt*lt;if(T<=2)return new pt(Pt,lt);Yt=Math.sqrt(T/2)}else{let j=!1;Ft>Number.EPSILON?ie>Number.EPSILON&&(j=!0):Ft<-Number.EPSILON?ie<-Number.EPSILON&&(j=!0):Math.sign(Kt)===Math.sign(ue)&&(j=!0),j?(Pt=-Kt,lt=Ft,Yt=Math.sqrt(N)):(Pt=Ft,lt=Kt,Yt=Math.sqrt(N/2))}return new pt(Pt/Yt,lt/Yt)}let X=[];for(let tt=0,dt=k.length,ct=dt-1,Pt=tt+1;tt<dt;tt++,ct++,Pt++)ct===dt&&(ct=0),Pt===dt&&(Pt=0),X[tt]=$(k[tt],k[ct],k[Pt]);let Y=[],st,mt=X.concat();for(let tt=0,dt=F;tt<dt;tt++){let ct=D[tt];st=[];for(let Pt=0,lt=ct.length,Yt=lt-1,Ft=Pt+1;Pt<lt;Pt++,Yt++,Ft++)Yt===lt&&(Yt=0),Ft===lt&&(Ft=0),st[Pt]=$(ct[Pt],ct[Yt],ct[Ft]);Y.push(st),mt=mt.concat(st)}let Z;if(m===0)Z=zs.triangulateShape(k,D);else{let tt=[],dt=[];for(let ct=0;ct<m;ct++){let Pt=ct/m,lt=f*Math.cos(Pt*Math.PI/2),Yt=p*Math.sin(Pt*Math.PI/2)+g;for(let Ft=0,Kt=k.length;Ft<Kt;Ft++){let ie=W(k[Ft],X[Ft],Yt);Lt(ie.x,ie.y,-lt),Pt===0&&tt.push(ie)}for(let Ft=0,Kt=F;Ft<Kt;Ft++){let ie=D[Ft];st=Y[Ft];let ue=[];for(let N=0,Jt=ie.length;N<Jt;N++){let j=W(ie[N],st[N],Yt);Lt(j.x,j.y,-lt),Pt===0&&ue.push(j)}Pt===0&&dt.push(ue)}}Z=zs.triangulateShape(tt,dt)}let B=Z.length,nt=p+g;for(let tt=0;tt<z;tt++){let dt=d?W(R[tt],mt[tt],nt):R[tt];v?(x.copy(w.normals[0]).multiplyScalar(dt.x),b.copy(w.binormals[0]).multiplyScalar(dt.y),M.copy(S[0]).add(x).add(b),Lt(M.x,M.y,M.z)):Lt(dt.x,dt.y,0)}for(let tt=1;tt<=h;tt++)for(let dt=0;dt<z;dt++){let ct=d?W(R[dt],mt[dt],nt):R[dt];v?(x.copy(w.normals[tt]).multiplyScalar(ct.x),b.copy(w.binormals[tt]).multiplyScalar(ct.y),M.copy(S[tt]).add(x).add(b),Lt(M.x,M.y,M.z)):Lt(ct.x,ct.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let dt=tt/m,ct=f*Math.cos(dt*Math.PI/2),Pt=p*Math.sin(dt*Math.PI/2)+g;for(let lt=0,Yt=k.length;lt<Yt;lt++){let Ft=W(k[lt],X[lt],Pt);Lt(Ft.x,Ft.y,u+ct)}for(let lt=0,Yt=D.length;lt<Yt;lt++){let Ft=D[lt];st=Y[lt];for(let Kt=0,ie=Ft.length;Kt<ie;Kt++){let ue=W(Ft[Kt],st[Kt],Pt);v?Lt(ue.x,ue.y+S[h-1].y,S[h-1].x+ct):Lt(ue.x,ue.y,u+ct)}}}_t(),Mt();function _t(){let tt=n.length/3;if(d){let dt=0,ct=z*dt;for(let Pt=0;Pt<B;Pt++){let lt=Z[Pt];se(lt[2]+ct,lt[1]+ct,lt[0]+ct)}dt=h+m*2,ct=z*dt;for(let Pt=0;Pt<B;Pt++){let lt=Z[Pt];se(lt[0]+ct,lt[1]+ct,lt[2]+ct)}}else{for(let dt=0;dt<B;dt++){let ct=Z[dt];se(ct[2],ct[1],ct[0])}for(let dt=0;dt<B;dt++){let ct=Z[dt];se(ct[0]+z*h,ct[1]+z*h,ct[2]+z*h)}}i.addGroup(tt,n.length/3-tt,0)}function Mt(){let tt=n.length/3,dt=0;ht(k,dt),dt+=k.length;for(let ct=0,Pt=D.length;ct<Pt;ct++){let lt=D[ct];ht(lt,dt),dt+=lt.length}i.addGroup(tt,n.length/3-tt,1)}function ht(tt,dt){let ct=tt.length;for(;--ct>=0;){let Pt=ct,lt=ct-1;lt<0&&(lt=tt.length-1);for(let Yt=0,Ft=h+m*2;Yt<Ft;Yt++){let Kt=z*Yt,ie=z*(Yt+1),ue=dt+Pt+Kt,N=dt+lt+Kt,Jt=dt+lt+ie,j=dt+Pt+ie;Ct(ue,N,Jt,j)}}}function Lt(tt,dt,ct){l.push(tt),l.push(dt),l.push(ct)}function se(tt,dt,ct){Zt(tt),Zt(dt),Zt(ct);let Pt=n.length/3,lt=y.generateTopUV(i,n,Pt-3,Pt-2,Pt-1);jt(lt[0]),jt(lt[1]),jt(lt[2])}function Ct(tt,dt,ct,Pt){Zt(tt),Zt(dt),Zt(Pt),Zt(dt),Zt(ct),Zt(Pt);let lt=n.length/3,Yt=y.generateSideWallUV(i,n,lt-6,lt-3,lt-2,lt-1);jt(Yt[0]),jt(Yt[1]),jt(Yt[3]),jt(Yt[1]),jt(Yt[2]),jt(Yt[3])}function Zt(tt){n.push(l[tt*3+0]),n.push(l[tt*3+1]),n.push(l[tt*3+2])}function jt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return s1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Jl[n.type]().fromJSON(n)),new s(i,t.options)}},n1={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],g=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-u),new pt(d,1-p),new pt(g,1-_)]:[new pt(o,1-l),new pt(h,1-u),new pt(f,1-p),new pt(m,1-_)]}};function s1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ka=class s extends je{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let y=_*d-a;for(let S=0;S<c;S++){let v=S*u-r;p.push(v,-y,0),g.push(0,0,1),m.push(S/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let S=y+c*_,v=y+c*(_+1),w=y+1+c*(_+1),b=y+1+c*_;f.push(S,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class s extends je{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],g=[],m=[];for(let _=0;_<=i;_++){let y=[],S=_/i,v=a+S*o,w=t*Math.cos(v),b=Math.sqrt(t*t-w*w),x=0;_===0&&a===0?x=.5/e:_===i&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let C=M/e,R=n+C*r;u.x=-b*Math.cos(R),u.y=w,u.z=b*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(C+x,1-S),y.push(c++)}h.push(y)}for(let _=0;_<i;_++)for(let y=0;y<e;y++){let S=h[_][y+1],v=h[_][y],w=h[_+1][y],b=h[_+1][y+1];(_!==0||a>0)&&f.push(S,v,b),(_!==i-1||l<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new xe(p,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qa=class s extends je{constructor(t=new qa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new pt,h=new L,u=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2));function g(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),y(),_()}function m(S){h=t.getPointAt(S/e,h);let v=a.normals[S],w=a.binormals[S];for(let b=0;b<=n;b++){let x=b/n*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);l.x=C*v.x+M*w.x,l.y=C*v.y+M*w.y,l.z=C*v.z+M*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function _(){for(let S=1;S<=e;S++)for(let v=1;v<=n;v++){let w=(n+1)*(S-1)+(v-1),b=(n+1)*S+(v-1),x=(n+1)*S+v,M=(n+1)*(S-1)+v;p.push(w,b,M),p.push(b,x,M)}}function y(){for(let S=0;S<=e;S++)for(let v=0;v<=n;v++)c.x=S/e,c.y=v/n,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Jl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ja=class extends je{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,n=new L,r=new L;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,g=Math.min(o.count,d+f);p<g;p+=3)for(let m=0;m<3;m++){let _=o.getX(p+m),y=o.getX(p+(m+1)%3);n.fromBufferAttribute(a,_),r.fromBufferAttribute(a,y),fm(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),fm(n,r,i)===!0&&(e.push(n.x,n.y,n.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new xe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function fm(s,t,e){let i=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,n=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(i)===!0||e.has(n)===!0?!1:(e.add(i),e.add(n),!0)}function $s(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(pm(n))n.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(pm(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function li(s){let t={};for(let e=0;e<s.length;e++){let i=$s(s[e]);for(let n in i)t[n]=i[n]}return t}function pm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function r1(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Cd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var h0={clone:$s,merge:li},a1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a1,this.fragmentShader=o1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=r1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(n.value);break;case"v2":this.uniforms[i].value=new pt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Se().fromArray(n.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(n.value);break;case"m4":this.uniforms[i].value=new me().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ql=class extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},to=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jl=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tc=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Sl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var fs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends fs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qu,endingEnd:qu}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yu:r=t,o=2*e-i;break;case $u:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yu:a=t,l=2*i-e;break;case $u:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),g=p*p,m=g*p,_=-d*m+2*d*g-d*p,y=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*g+.5*p,v=f*m-f*g;for(let w=0;w!==o;++w)r[w]=_*a[h+w]+y*a[c+w]+S*a[l+w]+v*a[u+w];return r}},ic=class extends fs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},nc=class extends fs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},sc=class extends fs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],_=f*d+p*2,y=u[_],S=u[_+1],v=t*d+p*2,w=h[v],b=h[v+1],x=c1(i,e,y,w,n);r[p]=u0(x,g,S,b,m)}return r}};function u0(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function l1(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function c1(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=u0(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=l1(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Oi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Sl(t.settings)&&(i.settings={inTangents:vr(t.settings.inTangents,Array),outTangents:vr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case Bl:e=this.InterpolantFactoryMethodLinear;break;case Tl:e=this.InterpolantFactoryMethodSmooth;break;case Xu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Gt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Bl;case this.InterpolantFactoryMethodSmooth:return Tl;case this.InterpolantFactoryMethodBezier:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Sl(this.settings)&&(mm(this.settings.inTangents,t),mm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Sl(this.settings)&&(gm(this.settings.inTangents,t),gm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&cx(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Tl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let g=e[u+p];if(g!==e[d+p]||g!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Sl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mm(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function gm(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Bl;var ps=class extends Oi{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Pa;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};rc.prototype.ValueTypeName="color";var ac=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};ac.prototype.ValueTypeName="number";var oc=class extends fs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},eo=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new oc(this.times,this.values,this.getValueSize(),t)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Oi{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Pa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var lc=class extends Oi{constructor(t,e,i,n){super(t,e,i,n)}};lc.prototype.ValueTypeName="vector";var Rl={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(_m(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!_m(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function _m(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var cc=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new cc,kr=class{constructor(t){this.manager=t!==void 0?t:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=new WeakMap,hc=class extends kr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Rl.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=yr.get(a);u===void 0&&(u=[],yr.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Ar("img");function l(){h(),e&&e(this);let u=yr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}yr.delete(this),r.manager.itemEnd(t)}function c(u){h(),n&&n(u),Rl.remove(`image:${t}`);let d=yr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}yr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Rl.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var io=class extends kr{constructor(t){super(t)}load(t,e,i,n){let r=new pi,a=new hc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},no=class extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},so=class extends no{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Wu=new me,xm=new L,vm=new L,uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xm.setFromMatrixPosition(t.matrixWorld),e.position.copy(xm),vm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Wu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Wu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ml=new L,bl=new yn,pn=new L,ro=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ml,bl,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ml,bl,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,pn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},cs=new L,ym=new pt,Sm=new pt,Ke=class extends ro{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,ym,Sm),e.subVectors(Sm,ym)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(El*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ao=class extends ro{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qu=class extends uc{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends no{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Qu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Sr=-90,Mr=1,Gr=class extends $e{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ke(Sr,Mr,t,e);n.layers=this.layers,this.add(n);let r=new Ke(Sr,Mr,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Sr,Mr,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Sr,Mr,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Sr,Mr,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Sr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dc=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Pd="\\[\\]\\.:\\/",h1=new RegExp("["+Pd+"]","g"),Id="[^"+Pd+"]",u1="[^"+Pd.replace("\\.","")+"]",d1=/((?:WC+[\/:])*)/.source.replace("WC",Id),f1=/(WCOD+)?/.source.replace("WCOD",u1),p1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),m1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),g1=new RegExp("^"+d1+f1+p1+m1+"$"),_1=["material","materials","bones","map"],wl=["__proto__","constructor","prototype"],ju=class{constructor(t,e,i){let n=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(h1,"")}static parseTrackName(t){let e=g1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);_1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wl.includes(i)||wl.includes(e.objectIndex)||wl.includes(n)||wl.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=ju;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gb=new Float32Array(1);var Od=class Od{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Od.prototype.isMatrix2=!0;var td=Od;function Ld(s,t,e,i){let n=x1(i);switch(e){case yd:return s*t;case xc:return s*t/n.components*n.byteLength;case vc:return s*t/n.components*n.byteLength;case xs:return s*t*2/n.components*n.byteLength;case yc:return s*t*2/n.components*n.byteLength;case Sd:return s*t*3/n.components*n.byteLength;case an:return s*t*4/n.components*n.byteLength;case Sc:return s*t*4/n.components*n.byteLength;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bc:case Tc:return Math.max(s,16)*Math.max(t,8)/4;case Mc:case wc:return Math.max(s,8)*Math.max(t,8)/2;case Ac:case Ec:case Cc:case Pc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Rc:case mo:case Ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case qc:case Yc:case $c:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zc:case Jc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case go:case Kc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x1(s){switch(s){case bi:case gd:return{byteLength:1,components:1};case Xr:case _d:case rn:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case sn:case mc:case gi:return{byteLength:4,components:1};case xd:case vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function N0(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function A1(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let g=d[f],m=d[p];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var E1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,N1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,F1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,k1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,V1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,J1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,K1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iv="gl_FragColor = linearToOutputTexel( gl_FragColor );",nv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,av=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_v=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,vv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,wv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Tv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ev=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ov=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ey=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,uy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,my=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Sy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Dy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ny=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Uy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ky=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$y=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ky=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tS=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,eS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iS=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nS=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sS=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rS=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ee={alphahash_fragment:E1,alphahash_pars_fragment:R1,alphamap_fragment:C1,alphamap_pars_fragment:P1,alphatest_fragment:I1,alphatest_pars_fragment:L1,aomap_fragment:D1,aomap_pars_fragment:N1,batching_pars_vertex:U1,batching_vertex:F1,begin_vertex:O1,beginnormal_vertex:B1,bsdfs:z1,iridescence_fragment:k1,bumpmap_pars_fragment:V1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:H1,clipping_planes_pars_vertex:W1,clipping_planes_vertex:X1,color_fragment:q1,color_pars_fragment:Y1,color_pars_vertex:$1,color_vertex:Z1,common:J1,defaultnormal_vertex:K1,displacementmap_pars_vertex:Q1,displacementmap_vertex:j1,emissivemap_fragment:tv,emissivemap_pars_fragment:ev,colorspace_fragment:iv,colorspace_pars_fragment:nv,envmap_fragment:sv,envmap_common_pars_fragment:rv,envmap_pars_fragment:av,envmap_pars_vertex:ov,envmap_physical_pars_fragment:xv,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:hv,fog_fragment:uv,fog_pars_fragment:dv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:_v,lights_toon_fragment:vv,lights_toon_pars_fragment:yv,lights_phong_fragment:Sv,lights_phong_pars_fragment:Mv,lights_physical_fragment:bv,lights_physical_pars_fragment:wv,lights_fragment_begin:Tv,lights_fragment_maps:Av,lights_fragment_end:Ev,lightprobes_pars_fragment:Rv,logdepthbuf_fragment:Cv,logdepthbuf_pars_fragment:Pv,logdepthbuf_pars_vertex:Iv,logdepthbuf_vertex:Lv,map_fragment:Dv,map_pars_fragment:Nv,map_particle_fragment:Uv,map_particle_pars_fragment:Fv,metalnessmap_fragment:Ov,metalnessmap_pars_fragment:Bv,morphinstance_vertex:zv,morphcolor_vertex:kv,morphnormal_vertex:Vv,morphtarget_pars_vertex:Gv,morphtarget_vertex:Hv,normal_fragment_begin:Wv,normal_fragment_maps:Xv,normal_pars_fragment:qv,normal_pars_vertex:Yv,normal_vertex:$v,normalmap_pars_fragment:Zv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Qv,iridescence_pars_fragment:jv,opaque_fragment:ty,packing:ey,premultiplied_alpha_fragment:iy,project_vertex:ny,dithering_fragment:sy,dithering_pars_fragment:ry,roughnessmap_fragment:ay,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:cy,shadowmap_vertex:hy,shadowmask_pars_fragment:uy,skinbase_vertex:dy,skinning_pars_vertex:fy,skinning_vertex:py,skinnormal_vertex:my,specularmap_fragment:gy,specularmap_pars_fragment:_y,tonemapping_fragment:xy,tonemapping_pars_fragment:vy,transmission_fragment:yy,transmission_pars_fragment:Sy,uv_pars_fragment:My,uv_pars_vertex:by,uv_vertex:wy,worldpos_vertex:Ty,background_vert:Ay,background_frag:Ey,backgroundCube_vert:Ry,backgroundCube_frag:Cy,cube_vert:Py,cube_frag:Iy,depth_vert:Ly,depth_frag:Dy,distance_vert:Ny,distance_frag:Uy,equirect_vert:Fy,equirect_frag:Oy,linedashed_vert:By,linedashed_frag:zy,meshbasic_vert:ky,meshbasic_frag:Vy,meshlambert_vert:Gy,meshlambert_frag:Hy,meshmatcap_vert:Wy,meshmatcap_frag:Xy,meshnormal_vert:qy,meshnormal_frag:Yy,meshphong_vert:$y,meshphong_frag:Zy,meshphysical_vert:Jy,meshphysical_frag:Ky,meshtoon_vert:Qy,meshtoon_frag:jy,points_vert:tS,points_frag:eS,shadow_vert:iS,shadow_frag:nS,sprite_vert:sS,sprite_frag:rS},vo=class extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ba(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new nn(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mi,blending:Ws});r.uniforms.tEquirect.value=e;let a=new ti(n,r),o=e.minFilter;return e.minFilter===qs&&(e.minFilter=Qe),new Gr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},ih=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new ti(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Hn||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nh(s,t,e){return new vo(s,{minFilter:qs,generateMipmaps:t,type:rn,colorSpace:Ia,depthBuffer:e})}function Zr(s,t,e){return new Mn({name:s,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:mi,blending:Ws,depthTest:!1,depthWrite:!1})}function f0(s){return Zr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function p0(s){return Zr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var aS=256,m0=256,oS=512,kd=class{constructor(t){this._cubeMapGenerator=new ih(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(jc(6/r),16),aS),o=Math.min(2*a,m0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=nh(a,!1,!1),i.texture.minFilter=Qe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lS());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Hn||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jc(n),m0),oS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lS(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},An={basic:{uniforms:li([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:li([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:li([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:li([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:li([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new ne(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:li([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:li([Tt.points,Tt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:li([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:li([Tt.common,Tt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:li([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:li([Tt.sprite,Tt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:li([Tt.common,Tt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:li([Tt.lights,Tt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};An.physical={uniforms:li([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var th={r:0,b:0,g:0},cS=new me,U0=new $t;U0.set(-1,0,0,0,1,0,0,0,1);function hS(s,t,e,i,n,r){let a=new ne(0),o=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function g(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Hn||x===_s||x===lo||x===co)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=t.get(b)}return b}function m(w){let b=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let M=w.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==M){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new kd(s)),x.renderTarget=p.fromTexture(b,M,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function _(w){let b=!1,x=g(w);x===null?S(a,o):x&&x.isColor&&(S(x,1),b=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(w,b){let x=g(b);x&&x.isCubeTexture?(c===void 0&&(c=new ti(new nn(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:$s(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cS.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(U0),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==pe,(h!==x||u!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ti(new Ka(2,2),new Mn({name:"BackgroundMaterial",uniforms:$s(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(th,Cd(s)),e.buffers.color.setClear(th.r,th.g,th.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(w,b=1){a.set(w),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:_,addToRenderList:y,dispose:v}}function uS(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(D,O,P,F,k){let W=!1,z=u(D,F,P,O);r!==z&&(r=z,c(r.object)),W=f(D,F,P,k),W&&p(D,F,P,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(D,O,P,F),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,O,P,F){let k=F.wireframe===!0,W=i[O.id];W===void 0&&(W={},i[O.id]=W);let z=D.isInstancedMesh===!0?D.id:0,$=W[z];$===void 0&&($={},W[z]=$);let X=$[P.id];X===void 0&&(X={},$[P.id]=X);let Y=X[k];return Y===void 0&&(Y=d(l()),X[k]=Y),Y}function d(D){let O=[],P=[],F=[];for(let k=0;k<e;k++)O[k]=0,P[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:F,object:D,attributes:{},index:null}}function f(D,O,P,F){let k=r.attributes,W=O.attributes,z=0,$=P.getAttributes();for(let X in $)if($[X].location>=0){let st=k[X],mt=W[X];if(mt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(mt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(mt=D.instanceColor)),st===void 0||st.attribute!==mt||mt&&st.data!==mt.data)return!0;z++}return r.attributesNum!==z||r.index!==F}function p(D,O,P,F){let k={},W=O.attributes,z=0,$=P.getAttributes();for(let X in $)if($[X].location>=0){let st=W[X];st===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let mt={};mt.attribute=st,st&&st.data&&(mt.data=st.data),k[X]=mt,z++}r.attributes=k,r.attributesNum=z,r.index=F}function g(){let D=r.newAttributes;for(let O=0,P=D.length;O<P;O++)D[O]=0}function m(D){_(D,0)}function _(D,O){let P=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;P[D]=1,F[D]===0&&(s.enableVertexAttribArray(D),F[D]=1),k[D]!==O&&(s.vertexAttribDivisor(D,O),k[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let P=0,F=O.length;P<F;P++)O[P]!==D[P]&&(s.disableVertexAttribArray(P),O[P]=0)}function S(D,O,P,F,k,W,z){z===!0?s.vertexAttribIPointer(D,O,P,k,W):s.vertexAttribPointer(D,O,P,F,k,W)}function v(D,O,P,F){g();let k=F.attributes,W=P.getAttributes(),z=O.defaultAttributeValues;for(let $ in W){let X=W[$];if(X.location>=0){let Y=k[$];if(Y===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){let st=Y.normalized,mt=Y.itemSize,Z=t.get(Y);if(Z===void 0)continue;let B=Z.buffer,nt=Z.type,_t=Z.bytesPerElement,Mt=nt===s.INT||nt===s.UNSIGNED_INT||Y.gpuType===mc;if(Y.isInterleavedBufferAttribute){let ht=Y.data,Lt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,se=Y.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Ct=0;Ct<X.locationSize;Ct++)_(X.location+Ct,ht.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ct=0;Ct<X.locationSize;Ct++)m(X.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,B);for(let Ct=0;Ct<X.locationSize;Ct++)S(X.location+Ct,mt/X.locationSize,nt,st,Lt*_t,(se+mt/X.locationSize*Ct)*_t,Mt)}else{if(Y.isInstancedBufferAttribute){for(let ht=0;ht<X.locationSize;ht++)_(X.location+ht,Y.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ht=0;ht<X.locationSize;ht++)m(X.location+ht);s.bindBuffer(s.ARRAY_BUFFER,B);for(let ht=0;ht<X.locationSize;ht++)S(X.location+ht,mt/X.locationSize,nt,st,mt*_t,mt/X.locationSize*ht*_t,Mt)}}else if(z!==void 0){let st=z[$];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(X.location,st);break;case 3:s.vertexAttrib3fv(X.location,st);break;case 4:s.vertexAttrib4fv(X.location,st);break;default:s.vertexAttrib1fv(X.location,st)}}}}y()}function w(){C();for(let D in i){let O=i[D];for(let P in O){let F=O[P];for(let k in F){let W=F[k];for(let z in W)h(W[z].object),delete W[z];delete F[k]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let P in O){let F=O[P];for(let k in F){let W=F[k];for(let z in W)h(W[z].object),delete W[z];delete F[k]}}delete i[D.id]}function x(D){for(let O in i){let P=i[O];for(let F in P){let k=P[F];if(k[D.id]===void 0)continue;let W=k[D.id];for(let z in W)h(W[z].object),delete W[z];delete k[D.id]}}}function M(D){for(let O in i){let P=i[O],F=D.isInstancedMesh===!0?D.id:0,k=P[F];if(k!==void 0){for(let W in k){let z=k[W];for(let $ in z)h(z[$].object),delete z[$];delete k[W]}delete P[F],Object.keys(P).length===0&&delete i[O]}}}function C(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function dS(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fS(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==an&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bi&&x!==gi&&!M&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Gt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:w,samples:b}}function pS(s){let t=this,e=null,i=0,n=!1,r=!1,a=new en,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,_=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,S=y*4,v=_.clippingState||null;l.value=v,v=h(p,d,S,f);for(let w=0;w!==S;++w)v[w]=e[w];_.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=f+g*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,v=f;S!==g;++S,v+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var g0=256,mS=3,gS=20,F0=256,O0=16,_S=3,xS=new L,vS=new ne,sh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ih(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=xS}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(vS));let m=new Gr(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(g0,jc(t))}_fromTexture(t,e){t.mapping===Hn||t.mapping===_s?this._setSize(t.image.length===0?g0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nh(t,!1,!1),i=Math.log2(t)-mS;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yS(),this._integrationMaterial=SS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/O0);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-_S)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(F0*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=MS());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function yS(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${F0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function SS(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function MS(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gS}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bS(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===lo||f===co)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new vo(p.height);return g.fromEquirectangularTexture(s,d),t.set(d,g),d.addEventListener("dispose",c),o(g.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===lo||f===co,g=f===Hn||f===_s;if(p||g){let m=e.get(d),_=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new sh(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new sh(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===lo?d.mapping=Hn:f===co&&(d.mapping=_s),d}function l(d){let f=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function wS(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&gn("WebGLRenderer: "+i+" extension not supported."),n}}}function TS(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return n[g.id]!==void 0||(g.addEventListener("dispose",o),n[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],s.ARRAY_BUFFER)}function u(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.count:m.count-1,S=m.count>=65535?Lr:Ir,v=new S(Math.ceil(y/3)*6,1),w=v.array;if(g!==null){let x=g.array;_=g.version;for(let M=0,C=0;M<y;M+=3){let R=x[M+0],D=x[M+1],O=x[M+2];w[C++]=R,w[C++]=D,w[C++]=D,w[C++]=O,w[C++]=O,w[C++]=R}}else{_=m.version;for(let x=0,M=0;x<y;x+=3){let C=x+0,R=x+1,D=x+2;w[M++]=C,w[M++]=R,w[M++]=R,w[M++]=D,w[M++]=D,w[M++]=C}}v.version=_;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function d(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let g=n[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function AS(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];e.update(g,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ES(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ht("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function RS(s,t,e){let i=new WeakMap,n=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let v=o.attributes.position.count*S,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*u),x=new Da(b,v,w,u);x.type=gi,x.needsUpdate=!0;let M=S*4;for(let R=0;R<u;R++){let D=m[R],O=_[R],P=y[R],F=v*w*4*R;for(let k=0;k<D.count;k++){let W=k*M;f===!0&&(n.fromBufferAttribute(D,k),b[F+W+0]=n.x,b[F+W+1]=n.y,b[F+W+2]=n.z,b[F+W+3]=0),p===!0&&(n.fromBufferAttribute(O,k),b[F+W+4]=n.x,b[F+W+5]=n.y,b[F+W+6]=n.z,b[F+W+7]=0),g===!0&&(n.fromBufferAttribute(P,k),b[F+W+8]=n.x,b[F+W+9]=n.y,b[F+W+10]=n.z,b[F+W+11]=P.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new pt(v,w)},i.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function CS(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var PS={[ld]:"LINEAR_TONE_MAPPING",[cd]:"REINHARD_TONE_MAPPING",[hd]:"CINEON_TONE_MAPPING",[oo]:"ACES_FILMIC_TONE_MAPPING",[dd]:"AGX_TONE_MAPPING",[fd]:"NEUTRAL_TONE_MAPPING",[ud]:"CUSTOM_TONE_MAPPING"};function IS(s,t,e,i,n,r){let a=new Ui(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new je;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let u=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ti(h,u),f=new ao(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,S=[],v=!1,w=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let M=0;M<S.length;M++){let C=S[M];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){S=b,v=S.length>0&&S[0].isRenderPass===!0;let x=a.width,M=a.height;S.length>0&&o===null&&(o=new Ui(x,M,{type:rn,depthBuffer:!1,stencilBuffer:!1}),l=new Ui(x,M,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&S.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Gn(x,M),r===!0&&(c.format=wn,c.type=Ys)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<S.length;R++){let D=S[R];D.setSize&&D.setSize(x,M),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===bn&&S.length===0)return!1;if(y=x,x!==null){let M=x.width,C=x.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return v===!1&&b.setRenderTarget(a),_=b.toneMapping,b.toneMapping=bn,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=_,m=!0;let x=performance.now(),M=(x-w)/1e3;w=x;let C=a,R=o;for(let D=0;D<S.length;D++){let O=S[D];O.enabled!==!1&&(O.render(b,R,C,M),O.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(p!==b.outputColorSpace||g!==b.toneMapping){p=b.outputColorSpace,g=b.toneMapping,u.defines={},ce.getTransfer(p)===pe&&(u.defines.SRGB_TRANSFER="");let D=PS[g];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var B0=new pi,z0=new Gn(1,1),k0=new za(1),V0=new Da,G0=new Gl,H0=new Ba,_0=[],x0=[],v0=new Float32Array(16),y0=new Float32Array(9),S0=new Float32Array(4);function Jr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=_0[n];if(r===void 0&&(r=new Float32Array(n),_0[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function rh(s,t){let e=x0[t];e===void 0&&(e=new Int32Array(t),x0[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function LS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function DS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function NS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function US(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function FS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;S0.set(i),s.uniformMatrix2fv(this.addr,!1,S0),qe(e,i)}}function OS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;y0.set(i),s.uniformMatrix3fv(this.addr,!1,y0),qe(e,i)}}function BS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,i))return;v0.set(i),s.uniformMatrix4fv(this.addr,!1,v0),qe(e,i)}}function zS(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function kS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function VS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function GS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function HS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function WS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function XS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function qS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function ah(s){return s.version===0&&(s.compareFunction=wd,s.needsUpdate=!0),s}function YS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ah(z0):r=B0,e.setTexture2D(t||r,n)}function $S(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||G0,n)}function ZS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ah(k0):r=H0,e.setTextureCube(t||r,n)}function JS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||V0,n)}function KS(s){switch(s){case 5126:return LS;case 35664:return DS;case 35665:return NS;case 35666:return US;case 35674:return FS;case 35675:return OS;case 35676:return BS;case 5124:case 35670:return zS;case 35667:case 35671:return kS;case 35668:case 35672:return VS;case 35669:case 35673:return GS;case 5125:return HS;case 36294:return WS;case 36295:return XS;case 36296:return qS;case 35678:case 36198:case 36298:case 36306:case 35682:return YS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return JS}}function QS(s,t){s.uniform1fv(this.addr,t)}function jS(s,t){let e=Jr(t,this.size,2);s.uniform2fv(this.addr,e)}function tM(s,t){let e=Jr(t,this.size,3);s.uniform3fv(this.addr,e)}function eM(s,t){let e=Jr(t,this.size,4);s.uniform4fv(this.addr,e)}function iM(s,t){let e=Jr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function nM(s,t){let e=Jr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function sM(s,t){let e=Jr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function rM(s,t){s.uniform1iv(this.addr,t)}function aM(s,t){s.uniform2iv(this.addr,t)}function oM(s,t){s.uniform3iv(this.addr,t)}function lM(s,t){s.uniform4iv(this.addr,t)}function cM(s,t){s.uniform1uiv(this.addr,t)}function hM(s,t){s.uniform2uiv(this.addr,t)}function uM(s,t){s.uniform3uiv(this.addr,t)}function dM(s,t){s.uniform4uiv(this.addr,t)}function fM(s,t,e){let i=this.cache,n=t.length,r=rh(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ah(z0):a=B0;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function pM(s,t,e){let i=this.cache,n=t.length,r=rh(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||G0,r[a])}function mM(s,t,e){let i=this.cache,n=t.length,r=rh(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ah(k0):a=H0;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function gM(s,t,e){let i=this.cache,n=t.length,r=rh(e,n);Xe(i,r)||(s.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||V0,r[a])}function _M(s){switch(s){case 5126:return QS;case 35664:return jS;case 35665:return tM;case 35666:return eM;case 35674:return iM;case 35675:return nM;case 35676:return sM;case 5124:case 35670:return rM;case 35667:case 35671:return aM;case 35668:case 35672:return oM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return fM;case 35679:case 36299:case 36307:return pM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}var Vd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=KS(e.type)}},Gd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_M(e.type)}},Hd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function M0(s,t){s.seq.push(t),s.map[t.id]=t}function xM(s,t,e){let i=s.name,n=i.length;for(Bd.lastIndex=0;;){let r=Bd.exec(i),a=Bd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){M0(e,c===void 0?new Vd(o,s,t):new Gd(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Hd(o),M0(e,u)),e=u}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xM(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function b0(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var vM=37297,yM=0;function SM(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var w0=new $t;function MM(s){ce._getMatrix(w0,ce.workingColorSpace,s);let t=`mat3( ${w0.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case La:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function T0(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+SM(s.getShaderSource(t),o)}else return r}function bM(s,t){let e=MM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wM={[ld]:"Linear",[cd]:"Reinhard",[hd]:"Cineon",[oo]:"ACESFilmic",[dd]:"AgX",[fd]:"Neutral",[ud]:"Custom"};function TM(s,t){let e=wM[t];return e===void 0?(Gt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new L;function AM(){ce.getLuminanceCoefficients(eh);let s=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function RM(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function CM(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function xo(s){return s!==""}function A0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function E0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var PM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wd(s){return s.replace(PM,IM)}function IM(s,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wd(e)}var LM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(s){return s.replace(LM,DM)}function DM(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function C0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var NM={[Hs]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function UM(s){return NM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FM={[_s]:"ENVMAP_MODE_REFRACTION"};function OM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":FM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BM={[od]:"ENVMAP_BLENDING_MULTIPLY",[Hm]:"ENVMAP_BLENDING_MIX",[Wm]:"ENVMAP_BLENDING_ADD"};function zM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":BM[s.combine]||"ENVMAP_BLENDING_NONE"}function kM(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=UM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=OM(e),u=zM(e),d=EM(e),f=RM(r),p=n.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(xo).join(`
`),m.length>0&&(m+=`
`)):(g=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),m=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?ee.tonemapping_pars_fragment:"",e.toneMapping!==bn?TM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,bM("linearToOutputTexel",e.outputColorSpace),AM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),a=Wd(a),a=A0(a,e),a=E0(a,e),o=Wd(o),o=A0(o,e),o=E0(o,e),a=R0(a),o=R0(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+a,S=_+m+o,v=b0(n,n.VERTEX_SHADER,y),w=b0(n,n.FRAGMENT_SHADER,S);n.attachShader(p,v),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function b(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",O=n.getShaderInfoLog(v)||"",P=n.getShaderInfoLog(w)||"",F=D.trim(),k=O.trim(),W=P.trim(),z=!0,$=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,v,w);else{let X=T0(n,v,"vertex"),Y=T0(n,w,"fragment");Ht("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+X+`
`+Y)}else F!==""?Gt("WebGLProgram: Program Info Log:",F):(k===""||W==="")&&($=!1);$&&(R.diagnostics={runnable:z,programLog:F,vertexShader:{log:k,prefix:g},fragmentShader:{log:W,prefix:m}})}n.deleteShader(v),n.deleteShader(w),x=new Yr(n,p),M=CM(n,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,vM)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=w,this}var VM=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qd(t),e.set(t,i)),i}},qd=class{constructor(t){this.id=VM++,this.code=t,this.usedTimes=0}};function GM(s){return s===xs||s===mo||s===go}function HM(s,t,e,i,n,r){let a=new Na,o=new Xd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,C,R,D,O){let P=R.fog,F=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||k,W),$=d[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Gt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,st=Y!==void 0?Y.length:0,mt=0;F.morphAttributes.position!==void 0&&(mt=1),F.morphAttributes.normal!==void 0&&(mt=2),F.morphAttributes.color!==void 0&&(mt=3);let Z,B,nt,_t;if($){let wt=An[$];Z=wt.vertexShader,B=wt.fragmentShader}else{Z=x.vertexShader,B=x.fragmentShader;let wt=o.getVertexShaderStage(x),te=o.getFragmentShaderStage(x);o.update(x,wt,te),nt=wt.id,_t=te.id}let Mt=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Lt=D.isInstancedMesh===!0,se=D.isBatchedMesh===!0,Ct=!!x.map,Zt=!!x.matcap,jt=!!z,tt=jt&&z.isPMREMTexture===!0,dt=!!x.aoMap,ct=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,Yt=!!x.displacementMap,Ft=!!x.emissiveMap,Kt=!!x.metalnessMap,ie=!!x.roughnessMap,ue=x.anisotropy>0,N=x.clearcoat>0,Jt=x.diffuseRoughness>0,j=x.dispersion>0,Et=x.retroreflectivity>0,it=x.iridescence>0,Xt=x.sheen>0,It=x.transmission>0,zt=ue&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,T=N&&!!x.clearcoatNormalMap,V=N&&!!x.clearcoatRoughnessMap,rt=Jt&&!!x.diffuseRoughnessMap,et=it&&!!x.iridescenceMap,ft=it&&!!x.iridescenceThicknessMap,xt=Xt&&!!x.sheenColorMap,K=Xt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,gt=!!x.specularColorMap,Dt=!!x.specularIntensityMap,I=It&&!!x.transmissionMap,J=It&&!!x.thicknessMap,at=!!x.gradientMap,ut=!!x.alphaMap,St=x.alphaTest>0,bt=!!x.alphaHash,Wt=!!x.extensions,ot=bn;x.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ot=s.toneMapping);let Qt=tt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Bt={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:B,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:_t,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:se,batchingColor:se&&D._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&D.instanceColor!==null,instancingMorph:Lt&&D.morphTexture!==null,outputColorSpace:Mt===null?s.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Zt,envMap:jt,envMapMode:jt&&z.mapping,envMapPMREM:tt,envMapMaxLod:tt?Qt.length-1:null,envMapSize:tt?Qt[0].width:null,aoMap:dt,lightMap:ct,bumpMap:Pt,normalMap:lt,displacementMap:Yt,emissiveMap:Ft,normalMapObjectSpace:lt&&x.normalMapType===Ym,normalMapTangentSpace:lt&&x.normalMapType===Qc,packedNormalMap:lt&&x.normalMapType===Qc&&GM(x.normalMap.format),metalnessMap:Kt,roughnessMap:ie,anisotropy:ue,anisotropyMap:zt,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Jt,diffuseRoughnessMap:rt,dispersion:j,retroreflection:Et,iridescence:it,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:Xt,sheenColorMap:xt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:gt,specularIntensityMap:Dt,transmission:It,transmissionMap:I,thicknessMap:J,gradientMap:at,opaque:x.transparent===!1&&x.blending===Wr&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:St,alphaHash:bt,combine:x.combine,mapUv:Ct&&f(x.map.channel),aoMapUv:dt&&f(x.aoMap.channel),lightMapUv:ct&&f(x.lightMap.channel),bumpMapUv:Pt&&f(x.bumpMap.channel),normalMapUv:lt&&f(x.normalMap.channel),displacementMapUv:Yt&&f(x.displacementMap.channel),emissiveMapUv:Ft&&f(x.emissiveMap.channel),metalnessMapUv:Kt&&f(x.metalnessMap.channel),roughnessMapUv:ie&&f(x.roughnessMap.channel),anisotropyMapUv:zt&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:Dt&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:ut&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(lt||ue),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Ct||ut),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===pe,decodeVideoTextureEmissive:Ft&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xi,flipSided:x.side===mi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(M,x),_(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=d[x.type],C;if(M){let R=An[M];C=h0.clone(R.uniforms)}else C=x.uniforms;return C}function S(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new kM(s,M,x,n),c.push(C),h.set(M,C)),C}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:b}}function WM(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function XM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function P0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function I0(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,g,m,_){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:_},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=g,y.renderOrder=d.renderOrder,y.z=m,y.group=_),t++,y}function l(d,f,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let S=o(d,f,p,g,m,_);p.transmission>0?i.push(S):p.transparent===!0?n.push(S):e.push(S)}function c(d,f,p,g,m,_){let y=o(d,f,p,g,m,_);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||XM),i.length>1&&i.sort(f||P0),n.length>1&&n.sort(f||P0)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function qM(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new I0,s.set(i,[a])):n>=r.length?(a=new I0,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function YM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ne};break;case"SpotLight":e={position:new L,direction:new L,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function $M(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ZM=0;function JM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function KM(s){let t=new YM,e=$M(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new L,r=new me,a=new me;function o(c){let h=0,u=0,d=0,f=0,p=0,g=0,m=0,_=0,y=0,S=0,v=0,w=0,b=0,x=0,M=0,C=0;c.sort(JM);for(let D=0,O=c.length;D<O;D++){let P=c[D],F=P.color,k=P.intensity,W=P.distance,z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===xs?z=P.shadow.map.texture:z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*k,u+=F.g*k,d+=F.b*k;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Y=e.get(P);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=z;let st=X.getViewportCount();for(let mt=0;mt<st;mt++)i.sunShadowMatrix[g+mt]=X.getMatrix(mt),i.sunShadowCascade[g+mt]=X._cascadeData[mt];g+=st,p++}i.sun[f]=$,f++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Y=e.get(P);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=$,m++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(F).multiplyScalar(k),$.distance=W,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,i.spot[y]=$;let X=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,X.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[y]=X.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=z,x++}y++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(F).multiplyScalar(k),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=$,S++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let X=P.shadow,Y=e.get(P);Y.shadowIntensity=X.intensity,Y.shadowBias=X.bias,Y.shadowNormalBias=X.normalBias,Y.shadowRadius=X.radius,Y.shadowMapSize=X.mapSize,Y.shadowCameraNear=X.camera.near,Y.shadowCameraFar=X.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=z,i.pointShadowMatrix[_]=P.shadow.matrix,b++}i.point[_]=$,_++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(k),$.groundColor.copy(P.groundColor).multiplyScalar(k),i.hemi[v]=$,v++}}S>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==_||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==v||R.numSunShadows!==p||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=_,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=m,R.pointLength=_,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=v,R.numSunShadows=p,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=M,i.version=ZM++)}function l(c,h){let u=0,d=0,f=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(_),u++}else if(v.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(_),d++}else if(v.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(_),w.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let w=i.rectArea[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(_),a.identity(),r.copy(v.matrixWorld),r.premultiply(_),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(_),f++}else if(v.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:i}}function L0(s){let t=new KM(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function QM(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new L0(s),t.set(n,[o])):r>=a.length?(o=new L0(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,eb=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],ib=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],D0=new me,_o=new L,zd=new L;function nb(s,t,e){let i=new hs,n=new pt,r=new pt,a=new Se,o=new jl,l=new tc,c={},h=e.maxTextureSize,u={[gs]:mi,[mi]:gs,[Xi]:Xi},d=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:jM,fragmentShader:tb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new je;p.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ti(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let _=this.type;this.render=function(b,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===wm&&(Gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Ws),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=_!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=b.length;F<k;F++){let W=b[F],z=W.shadow;if(z===void 0){Gt("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let $=z.getFrameExtents();n.multiply($),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/$.x),n.x=r.x*$.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/$.y),n.y=r.y*$.y,z.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||P===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hr){if(W.isPointLight){Gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ui(n.x,n.y,{format:xs,type:rn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Gn(n.x,n.y,gi),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=xn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De}else W.isPointLight?(z.map=new vo(n.x),z.map.depthTexture=new za(n.x,sn)):(z.map=new Ui(n.x,n.y),z.map.depthTexture=new Gn(n.x,n.y,sn)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=xn,this.type===Hs?(z.map.depthTexture.compareFunction=X?bd:Md,z.map.depthTexture.minFilter=Qe,z.map.depthTexture.magFilter=Qe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=De,z.map.depthTexture.magFilter=De);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,M);let st=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let mt=0;mt<Y;mt++){let Z=z.getCamera(mt);if(W.isPointLight){let B=z.camera,nt=z.matrix,_t=W.distance||B.far;_t!==B.far&&(B.far=_t,B.updateProjectionMatrix()),_o.setFromMatrixPosition(W.matrixWorld),B.position.copy(_o),zd.copy(B.position),zd.add(eb[mt]),B.up.copy(ib[mt]),B.lookAt(zd),B.updateMatrixWorld(),nt.makeTranslation(-_o.x,-_o.y,-_o.z),D0.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),z._frustum.setFromProjectionMatrix(D0,B.coordinateSystem,B.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,mt),s.clear();else{mt===0&&(s.setRenderTarget(z.map),s.clear());let B=z.getViewport(mt);a.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),O.viewport(a)}i=z.getFrustum(mt),v(x,M,Z,W,st,this.type)}z.isPointLightShadow!==!0&&this.type===Hr&&y(z,M),z.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(C,R,D)};function y(b,x){let M=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ui(n.x,n.y,{format:xs,type:rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,M,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,M,f,g,null)}function S(b,x,M,C){let R=null,D=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,P=x.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let k=F[P];k===void 0&&(k=R.clone(),F[P]=k,x.addEventListener("dispose",w)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,C===Hr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=s.properties.get(R);O.light=M}return R}function v(b,x,M,C,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Hr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let F=t.update(b),k=b.material;if(Array.isArray(k)){let W=F.groups;for(let z=0,$=W.length;z<$;z++){let X=W[z],Y=k[X.materialIndex];if(Y&&Y.visible){let st=S(b,Y,C,D);b.onBeforeShadow(s,b,x,M,F,st,X),s.renderBufferDirect(M,null,F,st,b,X),b.onAfterShadow(s,b,x,M,F,st,X)}}}else if(k.visible){let W=S(b,k,C,D);b.onBeforeShadow(s,b,x,M,F,W,null),s.renderBufferDirect(M,null,F,W,b,null),b.onAfterShadow(s,b,x,M,F,W,null)}}let P=b.children;for(let F=0,k=P.length;F<k;F++)v(P[F],x,M,C,R,D)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let C=c[M],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function sb(s,t){function e(){let I=!1,J=new Se,at=null,ut=new Se(0,0,0,0);return{setMask:function(St){at!==St&&!I&&(s.colorMask(St,St,St,St),at=St)},setLocked:function(St){I=St},setClear:function(St,bt,Wt,ot,Qt){Qt===!0&&(St*=ot,bt*=ot,Wt*=ot),J.set(St,bt,Wt,ot),ut.equals(J)===!1&&(s.clearColor(St,bt,Wt,ot),ut.copy(J))},reset:function(){I=!1,at=null,ut.set(-1,0,0,0)}}}function i(){let I=!1,J=!1,at=null,ut=null,St=null;return{setReversed:function(bt){if(J!==bt){let Wt=t.get("EXT_clip_control");bt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),J=bt;let ot=St;St=null,this.setClear(ot)}},getReversed:function(){return J},setTest:function(bt){bt?ht(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(bt){at!==bt&&!I&&(s.depthMask(bt),at=bt)},setFunc:function(bt){if(J&&(bt=s0[bt]),ut!==bt){switch(bt){case Cl:s.depthFunc(s.NEVER);break;case Pl:s.depthFunc(s.ALWAYS);break;case Il:s.depthFunc(s.LESS);break;case wr:s.depthFunc(s.LEQUAL);break;case Ll:s.depthFunc(s.EQUAL);break;case Dl:s.depthFunc(s.GEQUAL);break;case Nl:s.depthFunc(s.GREATER);break;case Ul:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=bt}},setLocked:function(bt){I=bt},setClear:function(bt){St!==bt&&(St=bt,J&&(bt=1-bt),s.clearDepth(bt))},reset:function(){I=!1,at=null,ut=null,St=null,J=!1}}}function n(){let I=!1,J=null,at=null,ut=null,St=null,bt=null,Wt=null,ot=null,Qt=null;return{setTest:function(Bt){I||(Bt?ht(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(Bt){J!==Bt&&!I&&(s.stencilMask(Bt),J=Bt)},setFunc:function(Bt,wt,te){(at!==Bt||ut!==wt||St!==te)&&(s.stencilFunc(Bt,wt,te),at=Bt,ut=wt,St=te)},setOp:function(Bt,wt,te){(bt!==Bt||Wt!==wt||ot!==te)&&(s.stencilOp(Bt,wt,te),bt=Bt,Wt=wt,ot=te)},setLocked:function(Bt){I=Bt},setClear:function(Bt){Qt!==Bt&&(s.clearStencil(Bt),Qt=Bt)},reset:function(){I=!1,J=null,at=null,ut=null,St=null,bt=null,Wt=null,ot=null,Qt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],g=null,m=!1,_=null,y=null,S=null,v=null,w=null,b=null,x=null,M=new ne(0,0,0),C=0,R=!1,D=null,O=null,P=null,F=null,k=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=$>=2);let Y=null,st={},mt=s.getParameter(s.SCISSOR_BOX),Z=s.getParameter(s.VIEWPORT),B=new Se().fromArray(mt),nt=new Se().fromArray(Z);function _t(I,J,at,ut){let St=new Uint8Array(4),bt=s.createTexture();s.bindTexture(I,bt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<at;Wt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(J,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(J+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return bt}let Mt={};Mt[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(wr),lt(!1),Yt(ed),ht(s.CULL_FACE),ct(Ws);function ht(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Lt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function se(I,J){return I===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===J&&d[s.READ_FRAMEBUFFER]===J?!1:(s.bindFramebuffer(s.FRAMEBUFFER,J),d[s.DRAW_FRAMEBUFFER]=J,d[s.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(s.bindFramebuffer(I,J),d[I]=J,!0)}function Ct(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),d[I]||null}function Zt(I,J){let at=p,ut=!1;if(I){at=f.get(J),at===void 0&&(at=[],f.set(J,at));let St=I.textures;if(at.length!==St.length||at[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Wt=St.length;bt<Wt;bt++)at[bt]=s.COLOR_ATTACHMENT0+bt;at.length=St.length,ut=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,ut=!0);ut&&s.drawBuffers(at)}function jt(I){return g!==I?(s.useProgram(I),g=I,!0):!1}let tt={[Xs]:s.FUNC_ADD,[Am]:s.FUNC_SUBTRACT,[Em]:s.FUNC_REVERSE_SUBTRACT};tt[Rm]=s.MIN,tt[Cm]=s.MAX;let dt={[Pm]:s.ZERO,[Im]:s.ONE,[Lm]:s.SRC_COLOR,[rd]:s.SRC_ALPHA,[Bm]:s.SRC_ALPHA_SATURATE,[Fm]:s.DST_COLOR,[Nm]:s.DST_ALPHA,[Dm]:s.ONE_MINUS_SRC_COLOR,[ad]:s.ONE_MINUS_SRC_ALPHA,[Om]:s.ONE_MINUS_DST_COLOR,[Um]:s.ONE_MINUS_DST_ALPHA,[zm]:s.CONSTANT_COLOR,[km]:s.ONE_MINUS_CONSTANT_COLOR,[Vm]:s.CONSTANT_ALPHA,[Gm]:s.ONE_MINUS_CONSTANT_ALPHA};function ct(I,J,at,ut,St,bt,Wt,ot,Qt,Bt){if(I===Ws){m===!0&&(Lt(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),I!==Tm){if(I!==_||Bt!==R){if((y!==Xs||w!==Xs)&&(s.blendEquation(s.FUNC_ADD),y=Xs,w=Xs),Bt)switch(I){case Wr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case id:s.blendFunc(s.ONE,s.ONE);break;case nd:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ht("WebGLState: Invalid blending: ",I);break}else switch(I){case Wr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case id:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nd:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sd:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",I);break}S=null,v=null,b=null,x=null,M.set(0,0,0),C=0,_=I,R=Bt}return}St=St||J,bt=bt||at,Wt=Wt||ut,(J!==y||St!==w)&&(s.blendEquationSeparate(tt[J],tt[St]),y=J,w=St),(at!==S||ut!==v||bt!==b||Wt!==x)&&(s.blendFuncSeparate(dt[at],dt[ut],dt[bt],dt[Wt]),S=at,v=ut,b=bt,x=Wt),(ot.equals(M)===!1||Qt!==C)&&(s.blendColor(ot.r,ot.g,ot.b,Qt),M.copy(ot),C=Qt),_=I,R=!1}function Pt(I,J){I.side===Xi?Lt(s.CULL_FACE):ht(s.CULL_FACE);let at=I.side===mi;J&&(at=!at),lt(at),I.blending===Wr&&I.transparent===!1?ct(Ws):ct(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;o.setTest(ut),ut&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(I){D!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),D=I)}function Yt(I){I!==Mm?(ht(s.CULL_FACE),I!==O&&(I===ed?s.cullFace(s.BACK):I===bm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),O=I}function Ft(I){I!==P&&(z&&s.lineWidth(I),P=I)}function Kt(I,J,at){I?(ht(s.POLYGON_OFFSET_FILL),(F!==J||k!==at)&&(F=J,k=at,a.getReversed()&&(J=-J,at=-at),s.polygonOffset(J,at))):Lt(s.POLYGON_OFFSET_FILL)}function ie(I){I?ht(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function ue(I){I===void 0&&(I=s.TEXTURE0+W-1),Y!==I&&(s.activeTexture(I),Y=I)}function N(I,J,at){at===void 0&&(Y===null?at=s.TEXTURE0+W-1:at=Y);let ut=st[at];ut===void 0&&(ut={type:void 0,texture:void 0},st[at]=ut),(ut.type!==I||ut.texture!==J)&&(Y!==at&&(s.activeTexture(at),Y=at),s.bindTexture(I,J||Mt[I]),ut.type=I,ut.texture=J)}function Jt(){let I=st[Y];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function j(){try{s.compressedTexImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Et(){try{s.compressedTexImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function it(){try{s.texSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function Xt(){try{s.texSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function It(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function E(){try{s.texStorage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function T(){try{s.texStorage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function V(){try{s.texImage2D(...arguments)}catch(I){Ht("WebGLState:",I)}}function rt(){try{s.texImage3D(...arguments)}catch(I){Ht("WebGLState:",I)}}function et(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function ft(I,J){u[I]!==J&&(s.pixelStorei(I,J),u[I]=J)}function xt(I){B.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),B.copy(I))}function K(I){nt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),nt.copy(I))}function Q(I,J){let at=c.get(J);at===void 0&&(at=new WeakMap,c.set(J,at));let ut=at.get(I);ut===void 0&&(ut=s.getUniformBlockIndex(J,I.name),s.uniformBlockBinding(J,ut,ut),at.set(I,ut))}function gt(I,J,at){let St=c.get(J).get(I);l[St]!==at&&(s.bindBufferBase(s.UNIFORM_BUFFER,St,at),l[St]=at)}function Dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,st={},d={},l={},f=new WeakMap,p=[],g=null,m=!1,_=null,y=null,S=null,v=null,w=null,b=null,x=null,M=new ne(0,0,0),C=0,R=!1,D=null,O=null,P=null,F=null,k=null,B.set(0,0,s.canvas.width,s.canvas.height),nt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Lt,bindFramebuffer:se,getBoundFramebuffer:Ct,drawBuffers:Zt,useProgram:jt,setBlending:ct,setMaterial:Pt,setFlipSided:lt,setCullFace:Yt,setLineWidth:Ft,setPolygonOffset:Kt,setScissorTest:ie,activeTexture:ue,bindTexture:N,unbindTexture:Jt,compressedTexImage2D:j,compressedTexImage3D:Et,texImage2D:V,texImage3D:rt,pixelStorei:ft,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:gt,texStorage2D:E,texStorage3D:T,texSubImage2D:it,texSubImage3D:Xt,compressedTexSubImage2D:It,compressedTexSubImage3D:zt,scissor:xt,viewport:K,reset:Dt}}function rb(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,g=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(E,T){return m?new OffscreenCanvas(E,T):Ar("canvas")}function y(E,T,V){let rt=1,et=zt(E);if((et.width>V||et.height>V)&&(rt=V/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ft=Math.floor(rt*et.width),xt=Math.floor(rt*et.height);d===void 0&&(d=_(ft,xt));let K=T?_(ft,xt):d;return K.width=ft,K.height=xt,K.getContext("2d").drawImage(E,0,0,ft,xt),Gt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ft+"x"+xt+")."),K}else return"data"in E&&Gt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function S(E){return E.type===gi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function v(E){s.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,T,V,rt,et,ft=!1){if(E!==null){if(s[E]!==void 0)return s[E];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=T;if(T===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8),V===s.UNSIGNED_SHORT&&xt&&(K=xt.R16_EXT),V===s.SHORT&&xt&&(K=xt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),T===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8),V===s.UNSIGNED_SHORT&&xt&&(K=xt.RG16_EXT),V===s.SHORT&&xt&&(K=xt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGB8UI),V===s.UNSIGNED_SHORT&&(K=s.RGB16UI),V===s.UNSIGNED_INT&&(K=s.RGB32UI),V===s.BYTE&&(K=s.RGB8I),V===s.SHORT&&(K=s.RGB16I),V===s.INT&&(K=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),V===s.UNSIGNED_INT&&(K=s.RGBA32UI),V===s.BYTE&&(K=s.RGBA8I),V===s.SHORT&&(K=s.RGBA16I),V===s.INT&&(K=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_SHORT&&xt&&(K=xt.RGB16_EXT),V===s.SHORT&&xt&&(K=xt.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),T===s.RGBA){let Q=ft?La:ce.getTransfer(et);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=Q===pe?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&xt&&(K=xt.RGBA16_EXT),V===s.SHORT&&xt&&(K=xt.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(E,T){let V;return E?T===null||T===sn||T===Ys?V=s.DEPTH24_STENCIL8:T===gi?V=s.DEPTH32F_STENCIL8:T===Xr&&(V=s.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===sn||T===Ys?V=s.DEPTH_COMPONENT24:T===gi?V=s.DEPTH_COMPONENT32F:T===Xr&&(V=s.DEPTH_COMPONENT16),V}function M(E,T){return S(E)===!0||E.isFramebufferTexture&&E.minFilter!==De&&E.minFilter!==Qe?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function C(E){let T=new WeakRef(E);i.get(E).__ref=T,p.add(T),g.register(E,T,T)}function R(E){let T=i.get(E).__ref;T!==void 0&&(p.delete(T),g.unregister(T))}function D(E){P(E.target)}function O(E){F(E.target)}function P(E){E.removeEventListener("dispose",D),R(E),W(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function F(E){E.removeEventListener("dispose",O),R(E),$(E)}function k(){for(let E of p){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):P(T))}p.clear(),u.clear()}function W(E){let T=i.get(E);if(T.__webglInit===void 0)return;let V=E.source,rt=f.get(V);if(rt){let et=rt[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(E),Object.keys(rt).length===0&&f.delete(V)}i.remove(E)}function z(E){let T=i.get(E);s.deleteTexture(T.__webglTexture);let V=E.source,rt=f.get(V);delete rt[T.__cacheKey],a.memory.textures--}function $(E){let T=i.get(E);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&P(V),E.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(T.__webglFramebuffer[et]))for(let ft=0;ft<T.__webglFramebuffer[et].length;ft++)s.deleteFramebuffer(T.__webglFramebuffer[et][ft]);else s.deleteFramebuffer(T.__webglFramebuffer[et]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[et])}else{if(Array.isArray(T.__webglFramebuffer))for(let et=0;et<T.__webglFramebuffer.length;et++)s.deleteFramebuffer(T.__webglFramebuffer[et]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let et=0;et<T.__webglColorRenderbuffer.length;et++)T.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[et]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=E.textures;for(let et=0,ft=rt.length;et<ft;et++){let xt=i.get(rt[et]);xt.__webglTexture&&(s.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(rt[et])}i.remove(E)}let X=0;function Y(){X=0}function st(){return X}function mt(E){X=E}function Z(){let E=X;return E>=n.maxTextures&&Gt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,E}function B(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.mipmapsAutoUpdate),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function nt(E,T){let V=i.get(E);if(E.isVideoTexture&&Xt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let rt=E.image;if(rt===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(V,E,T);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function _t(E,T){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ct(V,E,T);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function Mt(E,T){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){ct(V,E,T);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function ht(E,T){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Pt(V,E,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}let Lt={[Fl]:s.REPEAT,[mn]:s.CLAMP_TO_EDGE,[Ol]:s.MIRRORED_REPEAT},se={[De]:s.NEAREST,[pc]:s.NEAREST_MIPMAP_NEAREST,[md]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[Xm]:s.LINEAR_MIPMAP_NEAREST,[qs]:s.LINEAR_MIPMAP_LINEAR},Ct={[Zm]:s.NEVER,[wd]:s.ALWAYS,[Jm]:s.LESS,[Md]:s.LEQUAL,[Km]:s.EQUAL,[bd]:s.GEQUAL,[Qm]:s.GREATER,[jm]:s.NOTEQUAL};function Zt(E,T){let V=T.magFilter,rt=T.minFilter;if(T.type===gi&&T.format!==xn&&T.format!==wn&&t.has("OES_texture_float_linear")===!1&&((V!==De||rt!==De&&rt!==pc)&&gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=De,rt=rt!==De&&rt!==Qe&&T.mipmaps.length>0?pc:De),s.texParameteri(E,s.TEXTURE_WRAP_S,Lt[T.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Lt[T.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Lt[T.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,se[V]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,se[rt]),T.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Ct[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===De||T.minFilter!==md&&T.minFilter!==qs||T.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function jt(E,T){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",D),C(T));let rt=T.source,et=f.get(rt);et===void 0&&(et={},f.set(rt,et));let ft=B(T);if(ft!==E.__cacheKey){et[ft]===void 0&&(et[ft]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[ft].usedTimes++;let xt=et[E.__cacheKey];xt!==void 0&&(et[E.__cacheKey].usedTimes--,xt.usedTimes===0&&z(T)),E.__cacheKey=ft,E.__webglTexture=et[ft].texture}return V}function tt(E,T,V){return Math.floor(Math.floor(E/V)/T)}function dt(E,T,V,rt){let ft=E.updateRanges;if(ft.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,rt,T.data);else{ft.sort((Dt,I)=>Dt.start-I.start);let xt=0;for(let Dt=1;Dt<ft.length;Dt++){let I=ft[xt],J=ft[Dt],at=I.start+I.count,ut=tt(J.start,T.width,4),St=tt(I.start,T.width,4);J.start<=at+1&&ut===St&&tt(J.start+J.count-1,T.width,4)===ut?I.count=Math.max(I.count,J.start+J.count-I.start):(++xt,ft[xt]=J)}ft.length=xt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),gt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,I=ft.length;Dt<I;Dt++){let J=ft[Dt],at=Math.floor(J.start/4),ut=Math.ceil(J.count/4),St=at%T.width,bt=Math.floor(at/T.width),Wt=ut,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,St),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(s.TEXTURE_2D,0,St,bt,Wt,ot,V,rt,T.data)}E.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt)}}function ct(E,T,V){let rt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=s.TEXTURE_3D);let et=jt(E,T),ft=T.source;e.bindTexture(rt,E.__webglTexture,s.TEXTURE0+V);let xt=i.get(ft);if(ft.version!==xt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ot=ce.getPrimaries(ce.workingColorSpace),Qt=T.colorSpace===Wn?null:ce.getPrimaries(T.colorSpace),Bt=T.colorSpace===Wn||ot===Qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,n.maxTextureSize);Q=It(T,Q);let gt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),I=b(T.internalFormat,gt,Dt,T.normalized,T.colorSpace,T.isVideoTexture);Zt(rt,T);let J,at=T.mipmaps,ut=T.isVideoTexture!==!0,St=xt.__version===void 0||et===!0,bt=ft.dataReady,Wt=M(T,Q);if(T.isDepthTexture)I=x(T.format===wn,T.type),St&&(ut?e.texStorage2D(s.TEXTURE_2D,1,I,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,I,Q.width,Q.height,0,gt,Dt,null));else if(T.isDataTexture)if(at.length>0){ut&&St&&e.texStorage2D(s.TEXTURE_2D,Wt,I,at[0].width,at[0].height);for(let ot=0,Qt=at.length;ot<Qt;ot++)J=at[ot],ut?bt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,Dt,J.data):e.texImage2D(s.TEXTURE_2D,ot,I,J.width,J.height,0,gt,Dt,J.data);T.generateMipmaps=!1}else ut?(St&&e.texStorage2D(s.TEXTURE_2D,Wt,I,Q.width,Q.height),bt&&dt(T,Q,gt,Dt)):e.texImage2D(s.TEXTURE_2D,0,I,Q.width,Q.height,0,gt,Dt,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ut&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,I,at[0].width,at[0].height,Q.depth);for(let ot=0,Qt=at.length;ot<Qt;ot++)if(J=at[ot],T.format!==an)if(gt!==null)if(ut){if(bt)if(T.layerUpdates.size>0){let Bt=Ld(J.width,J.height,T.format,T.type);for(let wt of T.layerUpdates){let te=J.data.subarray(wt*Bt/J.data.BYTES_PER_ELEMENT,(wt+1)*Bt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,wt,J.width,J.height,1,gt,te)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Q.depth,gt,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,I,J.width,J.height,Q.depth,0,J.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,J.width,J.height,Q.depth,gt,Dt,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,I,J.width,J.height,Q.depth,0,gt,Dt,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ut&&St&&e.texStorage2D(s.TEXTURE_2D,Wt,I,at[0].width,at[0].height);for(let ot=0,Qt=at.length;ot<Qt;ot++)J=at[ot],T.format!==an?gt!==null?ut?bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,J.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,I,J.width,J.height,0,J.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?bt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,J.width,J.height,gt,Dt,J.data):e.texImage2D(s.TEXTURE_2D,ot,I,J.width,J.height,0,gt,Dt,J.data)}else if(T.isDataArrayTexture)if(ut){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Wt,I,Q.width,Q.height,Q.depth),bt)if(T.layerUpdates.size>0){let ot=Ld(Q.width,Q.height,T.format,T.type);for(let Qt of T.layerUpdates){let Bt=Q.data.subarray(Qt*ot/Q.data.BYTES_PER_ELEMENT,(Qt+1)*ot/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qt,Q.width,Q.height,1,gt,Dt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,gt,Dt,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,gt,Dt,Q.data);else if(T.isData3DTexture)ut?(St&&e.texStorage3D(s.TEXTURE_3D,Wt,I,Q.width,Q.height,Q.depth),bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,gt,Dt,Q.data)):e.texImage3D(s.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,gt,Dt,Q.data);else if(T.isFramebufferTexture){if(St)if(ut)e.texStorage2D(s.TEXTURE_2D,Wt,I,Q.width,Q.height);else{let ot=Q.width,Qt=Q.height;for(let Bt=0;Bt<Wt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,I,ot,Qt,0,gt,Dt,null),ot>>=1,Qt>>=1}}else if(T.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ot=s.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ot){ot.appendChild(Q),u.add(T),ot.onpaint=te=>{let ze=te.changedElements;for(let Zi of u)ze.includes(Zi.image)&&(Zi.needsUpdate=!0)},ot.requestPaint();return}let Qt;try{Qt=ot.getElementImageDefaultSize(Q)}catch(te){if(te.name!=="InvalidStateError")throw te;ot.requestPaint();return}let Bt=Math.ceil(Qt.width),wt=Math.ceil(Qt.height);if(Bt===0||wt===0)return;(St||E.__width!==Bt||E.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Bt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=Bt,E.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Q,{width:Bt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(at.length>0){if(ut&&St){let ot=zt(at[0]);e.texStorage2D(s.TEXTURE_2D,Wt,I,ot.width,ot.height)}for(let ot=0,Qt=at.length;ot<Qt;ot++)J=at[ot],ut?bt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,gt,Dt,J):e.texImage2D(s.TEXTURE_2D,ot,I,gt,Dt,J);T.generateMipmaps=!1}else if(ut){if(St){let ot=zt(Q);e.texStorage2D(s.TEXTURE_2D,Wt,I,ot.width,ot.height)}bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Dt,Q)}else e.texImage2D(s.TEXTURE_2D,0,I,gt,Dt,Q);S(T)&&T.mipmapsAutoUpdate===!0&&v(rt),xt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Pt(E,T,V){if(T.image.length!==6)return;let rt=jt(E,T),et=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+V);let ft=i.get(et);if(et.version!==ft.__version||rt===!0){e.activeTexture(s.TEXTURE0+V);let xt=ce.getPrimaries(ce.workingColorSpace),K=T.colorSpace===Wn?null:ce.getPrimaries(T.colorSpace),Q=T.colorSpace===Wn||xt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let gt=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,I=[];for(let wt=0;wt<6;wt++)!gt&&!Dt?I[wt]=y(T.image[wt],!0,n.maxCubemapSize):I[wt]=Dt?T.image[wt].image:T.image[wt],I[wt]=It(T,I[wt]);let J=I[0],at=r.convert(T.format,T.colorSpace),ut=r.convert(T.type),St=b(T.internalFormat,at,ut,T.normalized,T.colorSpace),bt=T.isVideoTexture!==!0,Wt=ft.__version===void 0||rt===!0,ot=et.dataReady,Qt=M(T,J);Zt(s.TEXTURE_CUBE_MAP,T);let Bt;if(T.isDepthTexture){if(St=x(T.format===wn,T.type),Wt)if(bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,St,J.width,J.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,J.width,J.height,0,at,ut,null)}else if(gt){bt&&Wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,St,J.width,J.height);for(let wt=0;wt<6;wt++){Bt=I[wt].mipmaps;for(let te=0;te<Bt.length;te++){let ze=Bt[te];T.format!==an?at!==null?bt?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,ze.width,ze.height,at,ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,St,ze.width,ze.height,0,ze.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,ze.width,ze.height,at,ut,ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,St,ze.width,ze.height,0,at,ut,ze.data)}}}else{if(Bt=T.mipmaps,bt&&Wt){Bt.length>0&&Qt++;let wt=zt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,St,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Dt){bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,I[wt].width,I[wt].height,at,ut,I[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,I[wt].width,I[wt].height,0,at,ut,I[wt].data);for(let te=0;te<Bt.length;te++){let Zi=Bt[te].image[wt].image;bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,Zi.width,Zi.height,at,ut,Zi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,St,Zi.width,Zi.height,0,at,ut,Zi.data)}}else{bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,at,ut,I[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,St,at,ut,I[wt]);for(let te=0;te<Bt.length;te++){let ze=Bt[te];bt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,at,ut,ze.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,St,at,ut,ze.image[wt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),ft.__version=et.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function lt(E,T,V,rt,et,ft){let xt=r.convert(V.format,V.colorSpace),K=r.convert(V.type),Q=b(V.internalFormat,xt,K,V.normalized,V.colorSpace),gt=i.get(T),Dt=i.get(V);if(Dt.__renderTarget=T,!gt.__hasExternalTextures){let I=Math.max(1,T.width>>ft),J=Math.max(1,T.height>>ft);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ft,Q,I,J,T.depth,0,xt,K,null):e.texImage2D(et,ft,Q,I,J,0,xt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),it(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,et,Dt.__webglTexture,0,Et(T)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,et,Dt.__webglTexture,ft),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(E,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,E),T.depthBuffer){let rt=T.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,ft=x(T.stencilBuffer,et),xt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;it(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(T),ft,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(T),ft,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ft,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,E)}else{let rt=T.textures;for(let et=0;et<rt.length;et++){let ft=rt[et],xt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),Q=b(ft.internalFormat,xt,K,ft.normalized,ft.colorSpace);it(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et(T),Q,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et(T),Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(E,T,V){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(T.depthTexture);et.__renderTarget=T;let ft=rt?T.depthTexture.image[0]:T.depthTexture.image;(!et.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),rt?ht(T.depthTexture,0):nt(T.depthTexture,0);let xt=et.__webglTexture,K=Et(T),Q=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,gt=T.depthTexture.format===wn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===xn)it(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Q,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Q,xt,0);else if(T.depthTexture.format===wn)it(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,gt,Q,xt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,gt,Q,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kt(E){let T=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let rt=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=rt}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)Ft(T.__webglFramebuffer[rt],E,rt);else E.texture.mipmaps.length>0?Ft(T.__webglFramebuffer[0],E,0):Ft(T.__webglFramebuffer,E,0);else if(V){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=s.createRenderbuffer(),Yt(T.__webglDepthbuffer[rt],E,!1);else{let et=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ft)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Yt(T.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(E,T,V){let rt=i.get(E);T!==void 0&&lt(rt.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Kt(E)}function ue(E){let T=E.texture,V=i.get(E),rt=i.get(T);E.addEventListener("dispose",O),C(E);let et=E.textures,ft=E.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=T.version,a.memory.textures++),ft){V.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){V.__webglFramebuffer[K]=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[K][Q]=s.createFramebuffer()}else V.__webglFramebuffer[K]=s.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)V.__webglFramebuffer[K]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(xt)for(let K=0,Q=et.length;K<Q;K++){let gt=i.get(et[K]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&it(E)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let K=0;K<et.length;K++){let Q=et[K];V.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[K]);let gt=r.convert(Q.format,Q.colorSpace),Dt=r.convert(Q.type),I=b(Q.internalFormat,gt,Dt,Q.normalized,Q.colorSpace,E.isXRRenderTarget===!0),J=Et(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,I,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,V.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Yt(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ft){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Zt(s.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)lt(V.__webglFramebuffer[K][Q],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else lt(V.__webglFramebuffer[K],E,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(T)?v(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let K=0,Q=et.length;K<Q;K++){let gt=et[K],Dt=i.get(gt),I=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,Dt.__webglTexture),Zt(I,gt),lt(V.__webglFramebuffer,E,gt,s.COLOR_ATTACHMENT0+K,I,0),S(gt)&&v(I)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,rt.__webglTexture),Zt(K,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)lt(V.__webglFramebuffer[Q],E,T,s.COLOR_ATTACHMENT0,K,Q);else lt(V.__webglFramebuffer,E,T,s.COLOR_ATTACHMENT0,K,0);S(T)?v(K):T.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Kt(E)}function N(E){let T=E.textures;for(let V=0,rt=T.length;V<rt;V++){let et=T[V];if(S(et)&&et.mipmapsAutoUpdate===!0){let ft=w(E),xt=i.get(et).__webglTexture;e.bindTexture(ft,xt),v(ft),e.unbindTexture()}}}let Jt=[];function j(E){if(E.samples>0){if(it(E)===!1){let T=E.textures,V=E.width,rt=E.height,et=s.COLOR_BUFFER_BIT,ft=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(E),K=T.length>1;if(K)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Dt=i.get(T[gt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Dt,0)}s.blitFramebuffer(0,0,V,rt,0,0,V,rt,et,s.NEAREST),l===!0&&(Jt.length=0,Jt.push(s.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Jt.push(ft),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[gt]);let Dt=i.get(T[gt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+gt,s.TEXTURE_2D,Dt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let T=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Et(E){return Math.min(n.maxSamples,E.samples)}function it(E){let T=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Xt(E){let T=a.render.frame;h.get(E)!==T&&(h.set(E,T),E.update())}function It(E,T){let V=E.colorSpace,rt=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Ia&&V!==Wn&&(ce.getTransfer(V)===pe?(rt!==an||et!==bi)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",V)),T}function zt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=Y,this.getTextureUnits=st,this.setTextureUnits=mt,this.setTexture2D=nt,this.setTexture2DArray=_t,this.setTexture3D=Mt,this.setTextureCube=ht,this.rebindTextures=ie,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=it,this.dispose=k}function ab(s,t){function e(i,n=Wn){let r,a=ce.getTransfer(n);if(i===bi)return s.UNSIGNED_BYTE;if(i===gc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_c)return s.UNSIGNED_SHORT_5_5_5_1;if(i===xd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===vd)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===gd)return s.BYTE;if(i===_d)return s.SHORT;if(i===Xr)return s.UNSIGNED_SHORT;if(i===mc)return s.INT;if(i===sn)return s.UNSIGNED_INT;if(i===gi)return s.FLOAT;if(i===rn)return s.HALF_FLOAT;if(i===yd)return s.ALPHA;if(i===Sd)return s.RGB;if(i===an)return s.RGBA;if(i===xn)return s.DEPTH_COMPONENT;if(i===wn)return s.DEPTH_STENCIL;if(i===xc)return s.RED;if(i===vc)return s.RED_INTEGER;if(i===xs)return s.RG;if(i===yc)return s.RG_INTEGER;if(i===Sc)return s.RGBA_INTEGER;if(i===ho||i===uo||i===fo||i===po)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===bc||i===wc||i===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Ec||i===Rc||i===Cc||i===Pc||i===mo||i===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Ec)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cc)return r.COMPRESSED_R11_EAC;if(i===Pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===mo)return r.COMPRESSED_RG11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===kc||i===Vc||i===Gc||i===Hc||i===Wc||i===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xc)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qc||i===Yc||i===$c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===qc)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zc||i===Jc||i===go||i===Kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Mn({vertexShader:ob,fragmentShader:lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ti(new Ka(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$d=class extends vn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",m=new Yd,_={},y=e.getContextAttributes(),S=null,v=null,w=[],b=[],x=new pt,M=null,C=null,R=new Ke;R.viewport=new Se;let D=new Ke;D.viewport=new Se;let O=[R,D],P=new dc,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let nt=w[B];return nt===void 0&&(nt=new Cr,w[B]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(B){let nt=w[B];return nt===void 0&&(nt=new Cr,w[B]=nt),nt.getGripSpace()},this.getHand=function(B){let nt=w[B];return nt===void 0&&(nt=new Cr,w[B]=nt),nt.getHandSpace()};function W(B){let nt=b.indexOf(B.inputSource);if(nt===-1)return;let _t=w[nt];_t!==void 0&&(_t.update(B.inputSource,B.frame,c||a),_t.dispatchEvent({type:B.type,data:B.inputSource}))}function z(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",$);for(let B=0;B<w.length;B++){let nt=b[B];nt!==null&&(b[B]=null,w[B].disconnect(nt))}F=null,k=null,m.reset();for(let B in _)delete _[B];if(t.setRenderTarget(S),f=null,d=null,u=null,n=null,v=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),C!==null){let B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(B){if(n=B,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",z),n.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Mt=null,ht=null;y.depth&&(ht=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=y.stencil?wn:xn,Mt=y.stencil?Ys:sn);let Lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Lt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ui(d.textureWidth,d.textureHeight,{format:an,type:bi,depthTexture:new Gn(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,_t),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ui(f.framebufferWidth,f.framebufferHeight,{format:an,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Z.setContext(n),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(B){for(let nt=0;nt<B.removed.length;nt++){let _t=B.removed[nt],Mt=b.indexOf(_t);Mt>=0&&(b[Mt]=null,w[Mt].disconnect(_t))}for(let nt=0;nt<B.added.length;nt++){let _t=B.added[nt],Mt=b.indexOf(_t);if(Mt===-1){for(let Lt=0;Lt<w.length;Lt++)if(Lt>=b.length){b.push(_t),Mt=Lt;break}else if(b[Lt]===null){b[Lt]=_t,Mt=Lt;break}if(Mt===-1)break}let ht=w[Mt];ht&&ht.connect(_t)}}function X(B,nt){nt===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(nt.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(n===null)return;let nt=B.near,_t=B.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),P.near=D.near=R.near=nt,P.far=D.far=R.far=_t,(F!==P.near||k!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,k=P.far),P.layers.mask=B.layers.mask|6,R.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let Mt=B.parent,ht=P.cameras;X(P,Mt);for(let Lt=0;Lt<ht.length;Lt++)X(ht[Lt],Mt);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),Y(B,P,Mt)};function Y(B,nt,_t){_t===null?B.matrix.copy(nt.matrixWorld):(B.matrix.copy(_t.matrixWorld),B.matrix.invert(),B.matrix.multiply(nt.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(nt.projectionMatrix),B.projectionMatrixInverse.copy(nt.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=zl*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(B){return _[B]};let st=null;function mt(B,nt){if(h=nt.getViewerPose(c||a),p=nt,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Mt=!1;_t.length!==P.cameras.length&&(P.cameras.length=0,Mt=!0);for(let Ct=0;Ct<_t.length;Ct++){let Zt=_t[Ct],jt=null;if(f!==null)jt=f.getViewport(Zt);else{let dt=u.getViewSubImage(d,Zt);jt=dt.viewport,Ct===0&&(t.setRenderTargetTextures(v,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(v))}let tt=O[Ct];tt===void 0&&(tt=new Ke,tt.layers.enable(Ct),tt.viewport=new Se,O[Ct]=tt),tt.matrix.fromArray(Zt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Zt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(jt.x,jt.y,jt.width,jt.height),Ct===0&&(P.matrix.copy(tt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Mt===!0&&P.cameras.push(tt)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let Ct=u.getDepthInformation(_t[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,n.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let Ct=0;Ct<_t.length;Ct++){let Zt=_t[Ct].camera;if(Zt){let jt=_[Zt];jt||(jt=new ka,_[Zt]=jt);let tt=u.getCameraImage(Zt);jt.sourceTexture=tt}}}}for(let _t=0;_t<w.length;_t++){let Mt=b[_t],ht=w[_t];Mt!==null&&ht!==void 0&&ht.update(Mt,nt,c||a)}st&&st(B,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),p=null}let Z=new N0;Z.setAnimationLoop(mt),this.setAnimationLoop=function(B){st=B},this.dispose=function(){}}},cb=new me,W0=new $t;W0.set(-1,0,0,0,1,0,0,0,1);function hb(s,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,Cd(s)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function n(m,_,y,S,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),u(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),d(m,_),_.isMeshPhysicalMaterial&&f(m,_,v)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,y,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===mi&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===mi&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=t.get(_),S=y.envMap,v=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(W0),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=S*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function u(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function d(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function f(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===mi&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function ub(s,t,e,i){let n={},r={};function a(y,S){let v=S.program;i.uniformBlockBinding(y,v,n[y.id])}function o(y,S){let v=n[y.id];v===void 0&&(p(y),v=l(y),n[y.id]=v,y.addEventListener("dispose",m));let w=S.program;i.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let S=s.createBuffer(),v=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,v,w),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(y){let S=n[y.id],v=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let b=0,x=v.length;b<x;b++){let M=v[b];if(Array.isArray(M))for(let C=0,R=M.length;C<R;C++)h(M[C],b,C,w);else h(M,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,S,v,w){if(d(y,S,v,w)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let R=x[C],D=g(R,!0);u(R,y.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function u(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function d(y,S,v,w){let b=y.value,x=S+"_"+v;if(Array.isArray(b)){w[x]===void 0&&(w[x]=[]);let M=w[x],C=!1;for(let R=0;R<b.length;R++)f(b[R],M,R)===!0&&(C=!0);return C}return f(b,w,x)}function f(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let w=S[v];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let S=y.uniforms,v=0,w=16;for(let x=0,M=S.length;x<M;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let R=0,D=C.length;R<D;R++){let O=C[R],P=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(S[x])||Array.isArray(O.value),k=v;for(let z=0,$=P.length;z<$;z++){let X=P[z],Y=g(X,F),st=v%w,mt=st%Y.boundary,Z=st+mt;v+=mt,Z!==0&&w-Z<Y.storage&&(v+=w-Z),z===0&&(k=v),v+=Y.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((v-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let b=v%w;return b>0&&(v+=w-b),y.__size=v,y.__cache={},this}function g(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Gt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let S=y.target;S.removeEventListener("dispose",m),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function _(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:_}}var db=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function fb(){return Tn===null&&(Tn=new Oa(db,16,16,xs,rn),Tn.name="DFG_LUT",Tn.minFilter=Qe,Tn.magFilter=Qe,Tn.wrapS=mn,Tn.wrapT=mn,Tn.generateMipmaps=!1,Tn.needsUpdate=!0),Tn}var $r=class{constructor(t={}){let{canvas:e=e0(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=f,m=new Set([Sc,yc,vc]),_=new Set([bi,sn,Xr,Ys,gc,_c]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,x=[],M=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,P=null,F=null,k=null;this._outputColorSpace=fi;let W=0,z=0,$=null,X=-1,Y=null,st=new Se,mt=new Se,Z=null,B=new ne(0),nt=0,_t=e.width,Mt=e.height,ht=1,Lt=null,se=null,Ct=new Se(0,0,_t,Mt),Zt=new Se(0,0,_t,Mt),jt=!1,tt=new hs,dt=new Hl,ct=!1,Pt=!1,lt=new me,Yt=new L,Ft=new Se,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ue(){return $===null?ht:1}let N=i;function Jt(A,U){return e.getContext(A,U)}let j,Et,it,Xt,It,zt,E,T,V,rt,et,ft,xt,K,Q,gt,Dt,I,J,at,ut,St,bt;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),N===null){let U="webgl2";if(N=Jt(U,A),N===null)throw Jt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(A){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ht("WebGLRenderer: "+A.message),A}function Wt(){j=new wS(N),j.init(),ut=new ab(N,j),Et=new fS(N,j,t,ut),it=new sb(N,j),Et.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),P=N.createFramebuffer(),F=N.createFramebuffer(),k=N.createFramebuffer(),Xt=new ES(N),It=new WM,zt=new rb(N,j,it,It,Et,ut,Xt),E=new bS(R),T=new A1(N),St=new uS(N,T),V=new TS(N,T,Xt,St),rt=new CS(N,V,T,St,Xt),I=new RS(N,Et,zt),Q=new pS(It),et=new HM(R,E,j,Et,St,Q),ft=new hb(R,It),xt=new qM,K=new QM(j),Dt=new hS(R,E,it,rt,p,l),gt=new nb(R,rt,Et),bt=new ub(N,Xt,Et,it),J=new dS(N,j,Xt),at=new AS(N,j,Xt),Xt.programs=et.programs,R.capabilities=Et,R.extensions=j,R.properties=It,R.renderLists=xt,R.shadowMap=gt,R.state=it,R.info=Xt}g!==bi&&(C=new IS(g,e.width,e.height,o,n,r));let ot=new $d(R,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=j.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=j.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A===void 0||A===ht||(ht=A,this.setSize(_t,Mt,!1))},this.getSize=function(A){return A.set(_t,Mt)},this.setSize=function(A,U,q=!0){if(ot.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=A,Mt=U,e.width=Math.floor(A*ht),e.height=Math.floor(U*ht),q===!0&&(e.style.width=A+"px",e.style.height=U+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(_t*ht,Mt*ht).floor()},this.setDrawingBufferSize=function(A,U,q){_t=A,Mt=U,ht=q,e.width=Math.floor(A*q),e.height=Math.floor(U*q),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(g===bi){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(Ct)},this.setViewport=function(A,U,q,G){A.isVector4?Ct.set(A.x,A.y,A.z,A.w):Ct.set(A,U,q,G),it.viewport(st.copy(Ct).multiplyScalar(ue()).round())},this.getScissor=function(A){return A.copy(Zt)},this.setScissor=function(A,U,q,G){A.isVector4?Zt.set(A.x,A.y,A.z,A.w):Zt.set(A,U,q,G),it.scissor(mt.copy(Zt).multiplyScalar(ue()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(A){it.setScissorTest(jt=A)},this.setOpaqueSort=function(A){Lt=A},this.setTransparentSort=function(A){se=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,q=!0){let G=0;if(A){let H=!1;if($!==null){let vt=$.texture.format;H=m.has(vt)}if(H){let vt=$.texture.type,Nt=_.has(vt),yt=Dt.getClearColor(),At=Dt.getClearAlpha(),Vt=yt.r,qt=yt.g,le=yt.b;Nt?(y[0]=Vt,y[1]=qt,y[2]=le,y[3]=At,N.clearBufferuiv(N.COLOR,0,y)):(S[0]=Vt,S[1]=qt,S[2]=le,S[3]=At,N.clearBufferiv(N.COLOR,0,S))}else G|=N.COLOR_BUFFER_BIT}U&&(G|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&N.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),C!==null&&C.dispose(),Dt.dispose(),xt.dispose(),K.dispose(),zt.dispose(),It.dispose(),E.dispose(),rt.dispose(),V.dispose(),St.dispose(),bt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",hf),ot.removeEventListener("sessionend",uf),Ss.stop()};function Qt(A){A.preventDefault(),Ad("WebGLRenderer: Context Lost."),D=!0}function Bt(){Ad("WebGLRenderer: Context Restored."),D=!1;let A=Xt.autoReset,U=gt.enabled,q=gt.autoUpdate,G=gt.needsUpdate,H=gt.type;Wt(),Xt.autoReset=A,gt.enabled=U,gt.autoUpdate=q,gt.needsUpdate=G,gt.type=H}function wt(A){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function te(A){let U=A.target;U.removeEventListener("dispose",te),ze(U)}function ze(A){Zi(A),It.remove(A)}function Zi(A){let U=It.get(A).programs;U!==void 0&&(U.forEach(function(q){et.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,q,G,H,vt){U===null&&(U=Kt);let Nt=H.isMesh&&H.matrixWorld.determinantAffine()<0,yt=rg(A,U,q,G,H);it.setMaterial(G,Nt);let At=q.index,Vt=1;if(G.wireframe===!0){if(At=V.getWireframeAttribute(q),At===void 0)return;Vt=2}let qt=q.drawRange,le=q.attributes.position,Ot=qt.start*Vt,re=(qt.start+qt.count)*Vt;vt!==null&&(Ot=Math.max(Ot,vt.start*Vt),re=Math.min(re,(vt.start+vt.count)*Vt)),At!==null?(Ot=Math.max(Ot,0),re=Math.min(re,At.count)):le!=null&&(Ot=Math.max(Ot,0),re=Math.min(re,le.count));let Ue=re-Ot;if(Ue<0||Ue===1/0)return;St.setup(H,G,yt,q,At);let be,ve=J;if(At!==null&&(be=T.get(At),ve=at,ve.setIndex(be)),H.isMesh)G.wireframe===!0?(it.setLineWidth(G.wireframeLinewidth*ue()),ve.setMode(N.LINES)):ve.setMode(N.TRIANGLES);else if(H.isLine){let ei=G.linewidth;ei===void 0&&(ei=1),it.setLineWidth(ei*ue()),H.isLineSegments?ve.setMode(N.LINES):H.isLineLoop?ve.setMode(N.LINE_LOOP):ve.setMode(N.LINE_STRIP)}else H.isPoints?ve.setMode(N.POINTS):H.isSprite&&ve.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(j.get("WEBGL_multi_draw"))ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ei=H._multiDrawStarts,Ut=H._multiDrawCounts,hi=H._multiDrawCount,fe=At?T.get(At).bytesPerElement:1,Ms=It.get(G).currentProgram.getUniforms();for(let ii=0;ii<hi;ii++)Ms.setValue(N,"_gl_DrawID",ii),ve.render(ei[ii]/fe,Ut[ii])}else if(H.isInstancedMesh)ve.renderInstances(Ot,Ue,H.count);else if(q.isInstancedBufferGeometry){let ei=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ut=Math.min(q.instanceCount,ei);ve.renderInstances(Ot,Ue,Ut)}else ve.render(Ot,Ue)};function cf(A,U,q,G){O!==null&&A.isNodeMaterial&&O.setObject(G,A),ct===!0&&Q.setState(A,q,!1),A.transparent===!0&&A.side===Xi&&A.forceSinglePass===!1?(A.side=mi,A.needsUpdate=!0,ea(A,U,G),A.side=gs,A.needsUpdate=!0,ea(A,U,G),A.side=Xi):ea(A,U,G)}this.compile=function(A,U,q=null){q===null&&(q=A),O!==null&&O.renderStart(A,U,q),b=K.get(q),b.init(U),M.push(b),q.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),A!==q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Pt=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,Pt),ct===!0&&Q.setGlobalState(this.clippingPlanes,U),O!==null&&gt.render(b.state.shadowsArray,q,U);let G=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let vt=H.material;if(vt)if(Array.isArray(vt))for(let Nt=0;Nt<vt.length;Nt++){let yt=vt[Nt];cf(yt,q,U,H),G.add(yt)}else cf(vt,q,U,H),G.add(vt)}),b=M.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(A,U,q=null){let G=this.compile(A,U,q);return new Promise(H=>{function vt(){if(G.forEach(function(Nt){let At=It.get(Nt).currentProgram;(At===void 0||At.isReady())&&G.delete(Nt)}),G.size===0){H(A);return}setTimeout(vt,10)}j.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let bh=null;function ng(A){bh&&bh(A)}function hf(){Ss.stop()}function uf(){Ss.start()}let Ss=new N0;Ss.setAnimationLoop(ng),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(A){bh=A,ot.setAnimationLoop(A),A===null?Ss.stop():Ss.start()},ot.addEventListener("sessionstart",hf),ot.addEventListener("sessionend",uf),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(A,U);let q=ot.enabled===!0&&ot.isPresenting===!0,G=C!==null&&($===null||q)&&C.begin(R,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(U),U=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,U,$),b=K.get(A,M.length),b.init(U),b.state.textureUnits=zt.getTextureUnits(),M.push(b),lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?dt.setFromArrayCamera(U):tt.setFromProjectionMatrix(lt,Gi,U.reversedDepth),Pt=this.localClippingEnabled,ct=Q.init(this.clippingPlanes,Pt),w=xt.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&wh(Nt,U,-1/0,R.sortObjects)}wh(A,U,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Lt,se),ie=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ie&&Dt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),ct===!0&&Q.beginShadows();let H=b.state.shadowsArray;if(gt.render(H,A,U),ct===!0&&Q.endShadows(),(G&&C.hasRenderPass())===!1){let Nt=w.opaque,yt=w.transmissive;if(b.setupLights(),U.isArrayCamera){let At=U.cameras;if(yt.length>0)for(let Vt=0,qt=At.length;Vt<qt;Vt++){let le=At[Vt];ff(Nt,yt,A,le)}ie&&Dt.render(A);for(let Vt=0,qt=At.length;Vt<qt;Vt++){let le=At[Vt];df(w,A,le,le.viewport)}}else yt.length>0&&ff(Nt,yt,A,U),ie&&Dt.render(A),df(w,A,U)}$!==null&&z===0&&(zt.updateMultisampleRenderTarget($),zt.updateRenderTargetMipmap($)),G&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,U),St.resetDefaultState(),X=-1,Y=null,M.pop(),M.length>0?(b=M[M.length-1],zt.setTextureUnits(b.state.textureUnits),ct===!0&&Q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,O!==null&&O.renderEnd()};function wh(A,U,q,G){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Nt=U.isArrayCamera?dt:tt;if(!A.frustumCulled||A.intersectsFrustum(Nt)){G&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);let yt=rt.update(A),At=A.material;At.visible&&w.push(A,yt,At,q,Ft.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Nt=U.isArrayCamera?dt:tt;if(!A.frustumCulled||A.intersectsFrustum(Nt)){let yt=rt.update(A),At=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ft.copy(yt.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(At)){let Vt=yt.groups;for(let qt=0,le=Vt.length;qt<le;qt++){let Ot=Vt[qt],re=At[Ot.materialIndex];re&&re.visible&&w.push(A,yt,re,q,Ft.z,Ot,U)}}else At.visible&&w.push(A,yt,At,q,Ft.z,null,U)}}}let vt=A.children;for(let Nt=0,yt=vt.length;Nt<yt;Nt++)wh(vt[Nt],U,q,G)}function df(A,U,q,G){let{opaque:H,transmissive:vt,transparent:Nt}=A;b.setupLightsView(q),ct===!0&&Q.setGlobalState(R.clippingPlanes,q),G&&it.viewport(st.copy(G)),H.length>0&&bo(H,U,q),vt.length>0&&bo(vt,U,q),Nt.length>0&&bo(Nt,U,q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function ff(A,U,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let Ot=j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Ui(1,1,{generateMipmaps:!0,type:Ot?rn:bi,minFilter:qs,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let vt=b.state.transmissionRenderTarget[G.id],Nt=G.viewport||st;vt.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),At=R.getActiveCubeFace(),Vt=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(B),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),ie&&Dt.render(q);let qt=R.toneMapping;R.toneMapping=bn;let le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ct===!0&&Q.setGlobalState(R.clippingPlanes,G),bo(A,q,G),zt.updateMultisampleRenderTarget(vt),zt.updateRenderTargetMipmap(vt),j.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let re=0,Ue=U.length;re<Ue;re++){let be=U[re],{object:ve,geometry:ei,material:Ut,group:hi}=be;if(Ut.side===Xi&&ve.layers.test(G.layers)){let fe=Ut.side;Ut.side=mi,Ut.needsUpdate=!0,pf(ve,q,G,ei,Ut,hi),Ut.side=fe,Ut.needsUpdate=!0,Ot=!0}}Ot===!0&&(zt.updateMultisampleRenderTarget(vt),zt.updateRenderTargetMipmap(vt))}R.setRenderTarget(yt,At,Vt),R.setClearColor(B,nt),le!==void 0&&(G.viewport=le),R.toneMapping=qt}function bo(A,U,q){let G=U.isScene===!0?U.overrideMaterial:null;for(let H=0,vt=A.length;H<vt;H++){let Nt=A[H],{object:yt,geometry:At,group:Vt}=Nt,qt=Nt.material;qt.allowOverride===!0&&G!==null&&(qt=G),yt.layers.test(q.layers)&&pf(yt,U,q,At,qt,Vt)}}function pf(A,U,q,G,H,vt){O!==null&&H.isNodeMaterial&&O.setObject(A,H),A.onBeforeRender(R,U,q,G,H,vt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(R,U,q,G,A,vt),H.transparent===!0&&H.side===Xi&&H.forceSinglePass===!1?(H.side=mi,H.needsUpdate=!0,R.renderBufferDirect(q,U,G,H,A,vt),H.side=gs,H.needsUpdate=!0,R.renderBufferDirect(q,U,G,H,A,vt),H.side=Xi):R.renderBufferDirect(q,U,G,H,A,vt),A.onAfterRender(R,U,q,G,H,vt)}function mf(A){let U=0;for(let q of A)q.texture!==null&&U++;return U}function ea(A,U,q){U.isScene!==!0&&(U=Kt);let G=It.get(A),H=b.state.lights,vt=b.state.shadowsArray,Nt=H.state.version,yt=et.getParameters(A,H.state,vt,U,q,b.state.lightProbeGridArray),At=et.getProgramCacheKey(yt),Vt=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=E.get(A.envMap||G.environment,qt),G.envMapRotation=G.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",te),Vt=new Map,G.programs=Vt,G.programVariants=new Map);let le=Vt.get(At);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===Nt)return _f(A,yt),le}else yt.uniforms=et.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,q,yt),A.onBeforeCompile(yt,R),le=et.acquireProgram(yt,At),Vt.set(At,le),G.uniforms=yt.uniforms;let Ot=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=Q.uniform),_f(A,yt),G.needsLights=og(A),G.lightsStateVersion=Nt,G.needsLights&&(Ot.ambientLightColor.value=H.state.ambient,Ot.sunLights.value=H.state.sun,Ot.sunLightShadows.value=H.state.sunShadow,Ot.directionalLights.value=H.state.directional,Ot.directionalLightShadows.value=H.state.directionalShadow,Ot.spotLights.value=H.state.spot,Ot.spotLightShadows.value=H.state.spotShadow,Ot.rectAreaLights.value=H.state.rectArea,Ot.ltc_1.value=H.state.rectAreaLTC1,Ot.ltc_2.value=H.state.rectAreaLTC2,Ot.pointLights.value=H.state.point,Ot.pointLightShadows.value=H.state.pointShadow,Ot.hemisphereLights.value=H.state.hemi,Ot.sunShadowMatrix.value=H.state.sunShadowMatrix,Ot.sunShadowCascade.value=H.state.sunShadowCascade,Ot.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ot.spotLightMatrix.value=H.state.spotLightMatrix,Ot.spotLightMap.value=H.state.spotLightMap,Ot.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=mf(b.state.lightProbeGridArray),G.currentProgram=le,G.uniformsList=null,le}function sg(A,U,q,G,H){let vt=It.get(A),Nt=vt.currentProgram.id+","+G+","+H,yt=vt.programVariants.get(Nt);return yt===void 0?(yt=ea(A,U,q),vt.programVariants.set(Nt,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=G,vt.toneMapping=H),yt}function gf(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=Yr.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function _f(A,U){let q=It.get(A);q.outputColorSpace=U.outputColorSpace,q.batching=U.batching,q.batchingColor=U.batchingColor,q.instancing=U.instancing,q.instancingColor=U.instancingColor,q.instancingMorph=U.instancingMorph,q.skinning=U.skinning,q.morphTargets=U.morphTargets,q.morphNormals=U.morphNormals,q.morphColors=U.morphColors,q.morphTargetsCount=U.morphTargetsCount,q.numClippingPlanes=U.numClippingPlanes,q.numIntersection=U.numClipIntersection,q.vertexAlphas=U.vertexAlphas,q.vertexTangents=U.vertexTangents,q.toneMapping=U.toneMapping}function rg(A,U,q,G,H){U.isScene!==!0&&(U=Kt),zt.resetTextureUnits();let vt=U.fog,Nt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,yt=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ce.workingColorSpace,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Vt=E.get(G.envMap||Nt,At),qt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,le=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ot=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,Ue=!!q.morphAttributes.color,be=bn;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(be=R.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ei=ve!==void 0?ve.length:0,Ut=It.get(G),hi=b.state.lights;if(ct===!0&&(Pt===!0||A!==Y)){let Te=A===Y&&G.id===X;Q.setState(G,A,Te)}let fe=!1,Ms=!1;G.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==hi.state.version||H.isBatchedMesh&&Ut.batching===!1||!H.isBatchedMesh&&Ut.batching===!0||H.isBatchedMesh&&Ut.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ut.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ut.instancing===!1||!H.isInstancedMesh&&Ut.instancing===!0||H.isSkinnedMesh&&Ut.skinning===!1||!H.isSkinnedMesh&&Ut.skinning===!0||H.isInstancedMesh&&Ut.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ut.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ut.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ut.instancingMorph===!1&&H.morphTexture!==null||Ut.envMap!==Vt||G.fog===!0&&Ut.fog!==vt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection)||Ut.vertexAlphas!==qt||Ut.vertexTangents!==le||Ut.morphTargets!==Ot||Ut.morphNormals!==re||Ut.morphColors!==Ue||Ut.morphTargetsCount!==ei||Ut.numLightProbeGrids!==mf(b.state.lightProbeGridArray)?fe=!0:(Ut.outputColorSpace!==yt||Ut.toneMapping!==be)&&(Ms=!0):(fe=!0,Ut.__version=G.version);let ii=Ut.currentProgram;(fe===!0||Ms===!0)&&(ii=Ms===!0?sg(G,U,H,yt,be):ea(G,U,H),O&&G.isNodeMaterial&&O.onUpdateProgram(G,ii,Ut));let wo=!1,$n=!1,bs=!1,de=ii.getUniforms(),Ye=Ut.uniforms;if(it.useProgram(ii.program)&&(wo=!0,$n=!0,bs=!0),G.id!==X&&(X=G.id,$n=!0),wo||Y!==A){it.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),de.setValue(N,"projectionMatrix",A.projectionMatrix),de.setValue(N,"viewMatrix",A.matrixWorldInverse);let Ge=de.map.cameraPosition;Ge!==void 0&&Ge.setValue(N,Yt.setFromMatrixPosition(A.matrixWorld)),Et.logarithmicDepthBuffer&&de.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,$n=!0,bs=!0)}if(Ut.needsLights&&(hi.state.sunShadowMap.length>0&&de.setValue(N,"sunShadowMap",hi.state.sunShadowMap,zt),hi.state.directionalShadowMap.length>0&&de.setValue(N,"directionalShadowMap",hi.state.directionalShadowMap,zt),hi.state.spotShadowMap.length>0&&de.setValue(N,"spotShadowMap",hi.state.spotShadowMap,zt),hi.state.pointShadowMap.length>0&&de.setValue(N,"pointShadowMap",hi.state.pointShadowMap,zt)),H.isSkinnedMesh){de.setOptional(N,H,"bindMatrix"),de.setOptional(N,H,"bindMatrixInverse");let Te=H.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),de.setValue(N,"boneTexture",Te.boneTexture,zt))}H.isBatchedMesh&&(de.setOptional(N,H,"batchingTexture"),de.setValue(N,"batchingTexture",H._matricesTexture,zt),de.setOptional(N,H,"batchingIdTexture"),de.setValue(N,"batchingIdTexture",H._indirectTexture,zt),de.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&de.setValue(N,"batchingColorTexture",H._colorsTexture,zt));let Ji=q.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&I.update(H,q,ii),($n||Ut.receiveShadow!==H.receiveShadow)&&(Ut.receiveShadow=H.receiveShadow,de.setValue(N,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Ye.envMapIntensity.value=U.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=fb()),$n){if(de.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&ag(Ye,bs),vt&&G.fog===!0&&ft.refreshFogUniforms(Ye,vt),ft.refreshMaterialUniforms(Ye,G,ht,Mt,b.state.transmissionRenderTarget[A.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Te=v,Ge=0;for(let ln of b.state.lightProbeGridArray)ln.texture!==null&&(Te.textures[Ge]=ln.texture,Te.min[Ge]=ln.boundingBox.min,Te.max[Ge]=ln.boundingBox.max,Te.resolution[Ge]=ln.resolution,Te.intensity[Ge]=ln.intensity,Ge++);for(let ln in Te)Te[ln].length=Ge;Ye.probesSH.value=Te.textures,Ye.probesMin.value=Te.min,Ye.probesMax.value=Te.max,Ye.probesResolution.value=Te.resolution,Ye.probesIntensity.value=Te.intensity}Yr.upload(N,gf(Ut),Ye,zt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Yr.upload(N,gf(Ut),Ye,zt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(N,"center",H.center),de.setValue(N,"modelViewMatrix",H.modelViewMatrix),de.setValue(N,"normalMatrix",H.normalMatrix),de.setValue(N,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Te=G.uniformsGroups;for(let Ge=0,ln=Te.length;Ge<ln;Ge++){let vf=Te[Ge];bt.update(vf,ii),bt.bind(vf,ii)}}return ii}function ag(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function og(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,U,q){let G=It.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),It.get(A.texture).__webglTexture=U,It.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let q=It.get(A);q.__webglFramebuffer=U,q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,q=0){$=A,W=U,z=q;let G=null,H=!1,vt=!1;if(A){let yt=It.get(A);if(yt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(N.FRAMEBUFFER,yt.__webglFramebuffer),st.copy(A.viewport),mt.copy(A.scissor),Z=A.scissorTest,it.viewport(st),it.scissor(mt),it.setScissorTest(Z),X=-1;return}else if(yt.__webglFramebuffer===void 0)zt.setupRenderTarget(A);else if(yt.__hasExternalTextures)zt.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let qt=A.depthTexture;if(yt.__boundDepthTexture!==qt){if(qt!==null&&It.has(qt)&&(A.width!==qt.image.width||A.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let Vt=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?G=Vt[U][q]:G=Vt[U],H=!0):A.samples>0&&zt.useMultisampledRTT(A)===!1?G=It.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?G=Vt[q]:G=Vt,st.copy(A.viewport),mt.copy(A.scissor),Z=A.scissorTest}else st.copy(Ct).multiplyScalar(ht).round(),mt.copy(Zt).multiplyScalar(ht).round(),Z=jt;if(q!==0&&(G=P),it.bindFramebuffer(N.FRAMEBUFFER,G)&&it.drawBuffers(A,G),it.viewport(st),it.scissor(mt),it.setScissorTest(Z),H){let yt=It.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,yt.__webglTexture,q)}else if(vt){let yt=U;for(let At=0;At<A.textures.length;At++){let Vt=It.get(A.textures[At]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+At,Vt.__webglTexture,q,yt)}}else if(A!==null&&q!==0){let yt=It.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,q)}X=-1};function xf(A){let U=It.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Et.textureFormatReadable(A.format),U.__typeReadable=Et.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,q,G,H,vt,Nt,yt=0){if(!(A&&A.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(At=At[Nt]),Array.isArray(At)&&(At=At[0]),At){let Vt=it.getBoundFramebuffer(N.READ_FRAMEBUFFER);it.bindFramebuffer(N.READ_FRAMEBUFFER,At);try{let qt=A.textures[yt],le=qt.format,Ot=qt.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let re=xf(qt);if(re.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-G&&q>=0&&q<=A.height-H&&N.readPixels(U,q,G,H,ut.convert(le),ut.convert(Ot),vt)}finally{it.bindFramebuffer(N.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,U,q,G,H,vt,Nt,yt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(At=At[Nt]),Array.isArray(At)&&(At=At[0]),At)if(U>=0&&U<=A.width-G&&q>=0&&q<=A.height-H){let Vt=it.getBoundFramebuffer(N.READ_FRAMEBUFFER);it.bindFramebuffer(N.READ_FRAMEBUFFER,At);let qt=A.textures[yt],le=qt.format,Ot=qt.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt);let re=xf(qt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.bufferData(N.PIXEL_PACK_BUFFER,vt.byteLength,N.STREAM_READ),N.readPixels(U,q,G,H,ut.convert(le),ut.convert(Ot),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(N.READ_FRAMEBUFFER,Vt);let be=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await n0(N,be,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ue),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,vt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ue),N.deleteSync(be),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,q=0){let G=Math.pow(2,-q),H=Math.floor(A.image.width*G),vt=Math.floor(A.image.height*G),Nt=U!==null?U.x:0,yt=U!==null?U.y:0;zt.setTexture2D(A,0),it.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Nt,yt,H,vt),it.unbindTexture()},this.copyTextureToTexture=function(A,U,q=null,G=null,H=0,vt=0){let Nt,yt,At,Vt,qt,le,Ot,re,Ue,be=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(q!==null)Nt=q.max.x-q.min.x,yt=q.max.y-q.min.y,At=q.isBox3?q.max.z-q.min.z:1,Vt=q.min.x,qt=q.min.y,le=q.isBox3?q.min.z:0;else{let de=Math.pow(2,-H);Nt=Math.floor(A.width*de),yt=Math.floor(A.height*de),A.isDataArrayTexture?At=be.depth:A.isData3DTexture?At=Math.floor(be.depth*de):At=1,Vt=0,qt=0,le=0}G!==null?(Ot=G.x,re=G.y,Ue=G.z):(Ot=0,re=0,Ue=0);let ve=ut.convert(U.format),ei=ut.convert(U.type),Ut;U.isData3DTexture?(zt.setTexture3D(U,0),Ut=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(zt.setTexture2DArray(U,0),Ut=N.TEXTURE_2D_ARRAY):(zt.setTexture2D(U,0),Ut=N.TEXTURE_2D),it.activeTexture(N.TEXTURE0),it.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),it.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),it.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);let hi=it.getParameter(N.UNPACK_ROW_LENGTH),fe=it.getParameter(N.UNPACK_IMAGE_HEIGHT),Ms=it.getParameter(N.UNPACK_SKIP_PIXELS),ii=it.getParameter(N.UNPACK_SKIP_ROWS),wo=it.getParameter(N.UNPACK_SKIP_IMAGES);it.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),it.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),it.pixelStorei(N.UNPACK_SKIP_PIXELS,Vt),it.pixelStorei(N.UNPACK_SKIP_ROWS,qt),it.pixelStorei(N.UNPACK_SKIP_IMAGES,le);let $n=A.isDataArrayTexture||A.isData3DTexture,bs=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let de=It.get(A),Ye=It.get(U),Ji=It.get(de.__renderTarget),Te=It.get(Ye.__renderTarget);it.bindFramebuffer(N.READ_FRAMEBUFFER,Ji.__webglFramebuffer),it.bindFramebuffer(N.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ge=0;Ge<At;Ge++)$n&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(A).__webglTexture,H,le+Ge),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,It.get(U).__webglTexture,vt,Ue+Ge)),N.blitFramebuffer(Vt,qt,Vt+Nt,qt+yt,Ot,re,Ot+Nt,re+yt,N.DEPTH_BUFFER_BIT,N.NEAREST);it.bindFramebuffer(N.READ_FRAMEBUFFER,null),it.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||It.has(A)){let de=It.get(A),Ye=It.get(U);it.bindFramebuffer(N.READ_FRAMEBUFFER,F),it.bindFramebuffer(N.DRAW_FRAMEBUFFER,k);for(let Ji=0;Ji<At;Ji++)$n?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,de.__webglTexture,H,le+Ji):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,de.__webglTexture,H),bs?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ye.__webglTexture,vt,Ue+Ji):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ye.__webglTexture,vt),H!==0?N.blitFramebuffer(Vt,qt,Vt+Nt,qt+yt,Ot,re,Ot+Nt,re+yt,N.COLOR_BUFFER_BIT,N.NEAREST):bs?N.copyTexSubImage3D(Ut,vt,Ot,re,Ue+Ji,Vt,qt,Nt,yt):N.copyTexSubImage2D(Ut,vt,Ot,re,Vt,qt,Nt,yt);it.bindFramebuffer(N.READ_FRAMEBUFFER,null),it.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else bs?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ut,vt,Ot,re,Ue,Nt,yt,At,ve,ei,be.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Ut,vt,Ot,re,Ue,be.width,be.height,At,ve,be.data):N.texSubImage3D(Ut,vt,Ot,re,Ue,Nt,yt,At,ve,ei,be):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,vt,Ot,re,Nt,yt,ve,ei,be.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,vt,Ot,re,be.width,be.height,ve,be.data):N.texSubImage2D(N.TEXTURE_2D,vt,Ot,re,Nt,yt,ve,ei,be);it.pixelStorei(N.UNPACK_ROW_LENGTH,hi),it.pixelStorei(N.UNPACK_IMAGE_HEIGHT,fe),it.pixelStorei(N.UNPACK_SKIP_PIXELS,Ms),it.pixelStorei(N.UNPACK_SKIP_ROWS,ii),it.pixelStorei(N.UNPACK_SKIP_IMAGES,wo),vt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&N.generateMipmap(Ut),it.unbindTexture()},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&zt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?zt.setTextureCube(A,0):A.isData3DTexture?zt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?zt.setTexture2DArray(A,0):zt.setTexture2D(A,0),it.unbindTexture()},this.resetState=function(){W=0,z=0,$=null,it.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};function Zd(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new je;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=q0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][d]);let p=q0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function q0(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?gi:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ni(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let g=h.getComponent(d,p);o.setComponent(d+u,p,g)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var pb=new Float64Array(1),q2=new Int32Array(pb.buffer);var Jd={bdc_main:[[[-12.2,-30.5,-14.2,-29.5,-14.6,-30,-17.7,-28.3,-17.5,-27.7,-19.5,-26.4,-21.2,-25,-21.7,-25.3,-23,-24.2,-24.2,-23,-23.9,-22.5,-26.8,-18.9,-27.3,-19.2,-29.1,-16.2,-28.7,-15.9,-30.7,-11.6,-31.2,-11.8,-32.3,-8.5,-31.8,-8.2,-32.6,-3.7,-33.2,-3.6,-33.4,-.1,-33,-.1,-33,0,-32.8,0,-32.5,4.6,-33,4.8,-32.7,6.5,-32.4,8.2,-31.9,8.3,-30.4,12.6,-30.8,12.9,-29.3,16.1,-28.8,15.9,-26.4,19.7,-26.8,20.1,-24.6,22.8,-24.3,22.5,-24.1,22.5,-21.1,25.4,-21.3,25.9,-18.5,28,-18.1,27.6,-14.5,29.7,-14.6,30.3,-13,31,-11.4,31.6,-11.3,31.3,-11.1,31.4,-11,31.2,-7,32.4,-7,32.9,-3.6,33.5,-3.4,33,.8,33.2,1,34.5,4.4,34.2,4.4,33.8,9.1,32.9,9.2,33.3,12.5,32.2,12.2,30.9,16,29.2,16.3,29.6,19.3,27.8,19.1,27.3,22.6,24.5,22.7,24.6,26.8,20,26.7,19.8,29.3,15.7,29.9,15.8,31.4,12.7,30.9,12.4,32.4,7.8,32.6,7.8,32.6,7.6,33,7.7,33.5,4.4,33,4.2,33.3,-.4,33.4,-.6,33.8,-.6,33.5,-4.1,33,-4.1,32.1,-8.6,32.6,-8.9,31.4,-12.2,30.9,-12.1,28.9,-16.3,29.3,-16.6,27.4,-19.5,26.9,-19.3,23.9,-22.8,24.2,-23.3,21.7,-25.7,21.2,-25.3,17.5,-28,17.6,-28.5,14.6,-30.2,14.2,-29.7,10.2,-31.3,10.3,-31.5,10.1,-31.5,10.3,-31.9,9.1,-32.2,9.1,-33.2,6.8,-33.2,6.8,-35.5,-6.7,-35.6,-6.8,-33.3,-9.1,-33.3,-9.1,-32.1,-10.2,-31.8,-10.2,-31.2]]],bdc:{ctx:[[21.2,[[-91.9,-7.7,-91.6,-24.9,-96.7,-27.4,-97.2,-25.5,-94.7,-24.2,-94.3,-7.6]]],[24.4,[[-94.2,-4.2,-94.7,-24.2,-97.2,-25.5,-110.5,-17.2,-102,-.4]]],[21.2,[[-103.2,-2.5,-109.9,.5,-104.2,9.4,-93.9,4.8,-94.2,-4.1,-102,-.4],[-103.1,2.8,-103,4.7,-104.5,4.9,-105.3,3.7]]],[18,[[-120.1,16.3,-125.2,5.8,-144.7,17.6,-130.3,41.9,-112.8,31.6,-115.1,26.9,-110.2,24.7,-112.8,19.2,-112.3,17.7,-107.2,15.4,-105.9,16.3,-103.3,21.5,-93.5,17.1,-93.9,4.8],[-118.3,26.6,-120.9,22.1,-118.1,21.1,-115.6,26.6]]],[.5,[[-31.3,85.7,-26,91.5,-24.2,85.6,-25.3,84.4]]],[4,[[23.6,25.4,24.4,24.5,25.4,25.3,27,25.5,28.1,24.3,28.2,22.7,27,21.7,27.7,20.8,26.8,20,22.7,24.6]]],[4.5,[[59.6,37.1,53.7,37.6,52.9,55.7,58.2,53.7,60.7,46.5]]],[4,[[72.8,64.7,74.6,64.8,74.9,57.7,73.1,57.6]]],[14.8,[[80.9,39.3,80.1,61.5,89.4,62.4,88.8,67,87.7,67,86.8,74.9,90,75.1,93.1,49.1,95.1,49.3,95.4,45.7,93.9,45.5,94.7,40.5]]],[24.4,[[97.1,16.1,92.4,15.8,91,29.1,93.5,29,93.1,33.9,95.3,34.2]]],[21.2,[[92.4,15.8,87.7,15.5,86.1,28.4,88.6,28.5,88,33.4,91.5,33.8,91,29.1]]],[27.6,[[88.3,-57.3,84.6,-53.9,83.7,-32,103.1,-30.5,102.3,-33.3,101.8,-41.7,102.8,-56.6],[94,-36.1,94.3,-42.8,95.8,-44,98.2,-43.8,98.2,-42.4,99.8,-41.9,99.4,-35.7]]],[24.4,[[82.8,-10.6,100.8,-9.2,103.1,-30.5,83.7,-32],[93.8,-14.6,92.7,-14.6,91.2,-16.3,91.6,-25.2,92.9,-26.6,97.4,-26.4,97.4,-24.5,95.2,-24.6,94.2,-23.8]]],[11.6,[[82,9.8,98.5,10.9,100.8,-9.2,82.8,-10.6],[90.4,-1.5,90.8,-4.9,93.5,-4.8,93,-1.2]]],[14.8,[[87.7,15.5,81.5,15.1,80.6,28,86.1,28.4]]],[21.2,[[81.3,28.1,80.9,39.3,87.7,39.9,88.6,28.5]]],[4,[[74.2,31.9,77.1,32.1,77.3,28.6,74.4,28.4]]],[25,[[49.9,-10.5,63.1,-9.9,64.5,-52,63.5,-52.4,64.7,-54.9,64,-57.1,61.3,-58.6,58.7,-57.7,58.2,-58.7,15.5,-61.1,14.9,-48,26.9,-42.6,31.5,-39.5,38,-33.4,45.5,-22.8,47.5,-18.4]]],[.5,[[-21.6,84.6,-15.6,91,-9,84.9,-15,78.5]]],[.5,[[-24.1,81.9,-17.5,75.8,-23.6,69.2,-30.1,75.3]]],[.5,[[-32.5,72.8,-26,66.7,-32.1,60.1,-38.6,66.2]]],[.5,[[-34.4,57.6,-40.5,51,-47.1,57.1,-41,63.6]]],[.5,[[-42.7,73,-41.1,67.1,-42.1,65.9,-47.9,67.2]]],[4,[[-40.6,31.6,-39.2,31.1,-38.7,30.1,-40,28.5,-41,28.6,-41.8,29.7,-41.4,31.1]]],[5.2,[[-67.4,54.5,-61.5,60.9,-58.6,59.6,-55.9,56.3,-55.5,52.9,-56.1,51.1,-57.9,49.4,-60.2,48.6,-62.1,48.7,-64.8,49.9,-66.9,52]]],[21.2,[[-90.3,47.9,-90.9,26.1,-93.2,26.1,-92.6,47.9]]],[4,[[-90.9,2.6,-91.1,-4.3,-94.2,-4.2,-94,2.7]]],[25,[[-13.1,-49.1,-12.4,-62.4,-53.2,-64.1,-53.6,-63.2,-55.9,-64.3,-58,-63.9,-59.8,-61.4,-58.9,-58.4,-59.9,-58,-61.1,-29.2,-64.9,-29.4,-65.5,-17.1,-61.7,-16.9,-61.7,-13.2,-52.4,-12.9,-52.6,-15.5,-48.4,-15.4,-45.9,-21.8,-43,-27.1,-36.2,-35.7,-30.3,-40.8,-25.1,-44.2]]],[4,[[-6.9,-82.7,-9.4,-82.9,-10,-82.5,-10,-81.3,-7.3,-80.9,-6.5,-81.7]]],[21.2,[[-30.2,-111.3,-18.1,-114,-18.4,-117.3,-26.1,-117.7,-25.5,-128.9,-19.7,-128.7,-23.1,-153.8,-25.5,-163.7,-76,-133.1,-73.3,-122.9,-69,-125.5,-67.6,-125.3,-66.6,-123.7,-68.2,-123.3,-68.4,-121.7,-66.8,-121.6,-67.2,-113,-66.3,-112.9,-66.4,-111.1,-70.3,-111.2,-69.5,-108.5,-75.9,-106.7,-75.2,-103.1,-77,-102.6,-72.3,-84.9,-53.6,-84.1,-53.3,-83.5,-51.8,-84,-44.6,-83.6,-44.3,-83.1,-43.1,-83.6,-21.6,-82.5,-17.4,-84.9,-19.5,-90.7,-24.6,-87.6,-27.1,-94,-32.6,-94.2,-32.1,-103.5,-29,-103.3],[-32,-138.4,-32.9,-146.4,-29.4,-149.3,-28,-149.5,-26.5,-139],[-43.4,-94.7,-52.4,-95.2,-52,-107.2,-57.4,-107.5,-56.4,-127.4,-51,-127.2,-50.5,-137.7,-49.3,-138.9,-42.3,-138.4,-41.3,-137.2,-41.9,-126.9,-36.5,-126.5,-37.4,-106.5,-42.8,-106.7],[-63.9,-105.7,-62.9,-104.4,-63.4,-95.8,-70.4,-96.1,-69.8,-105.9]]],[21.2,[[-7,-95.3,-6.6,-116,-30.2,-111.3,-28,-97.3,-24.6,-87.6,-19.5,-90.7,-17.4,-84.9,-11.2,-88.3],[-11.7,-99.9,-14,-96.1,-17.7,-94,-20.5,-102.2,-12,-104.2]]],[4,[[16.8,-90.8,19.5,-92.3,18.6,-93.8,15.9,-92.2]]],[21.2,[[43.3,-88.2,48.5,-79.4,51.3,-81,46,-89.9]]]],parts:[[0,36.3,0,[[6.6,-.6,6,-2.8,4.6,-4.6,2.7,-5.9,.4,-6.5,-1.8,-6.2,-3.9,-5.2,-5.5,-3.6,-6.5,-1.5,-6.7,.6,-6.3,2.6,-5.3,4.4,-3.8,5.8,-1.9,6.6,.1,6.9,2.2,6.5,4,5.6,5.6,3.9,6.5,1.7]]],[4,0,0,[[-48.7,-33.7,-46.6,-37.5,-44.4,-40.5,-41.6,-43,-36,-46.4,-49.9,-46.9,-50,-31.9]]],[5,17.3,0,[[-6.1,-34,-5.8,-33.9,-5.2,-34.1,-5.1,-34.6,-5.3,-34.9,-5.9,-35,-6.2,-34.8,-6.3,-34.4]]],[6,1.5,0,[[-6.7,-35.6,-6.8,-33.3,-3.1,-33.3,-3.1,-35.6]]],[7,17.3,0,[[-4.5,-34,-4,-33.8,-3.7,-34,-3.6,-34.6,-3.8,-34.9,-4.1,-35,-4.5,-34.9,-4.7,-34.6]]],[8,19.3,17.3,[[-6.7,-35.6,-6.8,-33.3,6.8,-33.2,6.8,-35.5]]],[9,20.5,0,[[-5.9,-33.3,-6.1,-19.4,5.8,-19.3,5.9,-33.2]]],[10,1.5,0,[[3.2,-35.5,3.2,-33.2,6.8,-33.2,6.8,-35.5]]],[11,17.3,0,[[3.8,-34,4.2,-33.8,4.7,-34,4.8,-34.5,4.6,-34.8,4.2,-35,3.7,-34.7,3.7,-34.3]]],[12,17.3,0,[[5.3,-33.9,5.7,-33.8,6.2,-34,6.3,-34.5,6.1,-34.8,5.8,-34.9,5.3,-34.7,5.2,-34.3]]],[13,34.8,0,[[-6.1,-19.4,-9.1,-18.1,-11.4,-16.8,-13.6,-15.1,-16.3,-12.1,-18.4,-8.5,-19.8,-4.6,-20.3,-.4,-20,3.3,-19,7,-17.3,10.6,-15,13.7,-12.1,16.2,-9,18.2,-5.7,19.4,-2.1,20.1,1.3,20.2,4.8,19.6,8.3,18.4,11.3,16.7,14,14.5,16.3,11.8,18,8.9,19.3,5.7,20,2.4,20.1,-.8,19.6,-4.4,18.6,-7.6,16.9,-11,14.8,-13.7,11.9,-16.3,8.9,-18.2,5.8,-19.3,1.1,-20.2,-2.5,-20.1]]],[14,34.9,0,[[10.5,11.3,13.5,7.4,15.1,2.7,15.1,-2.3,13.6,-7,10.6,-10.9,6.2,-13.9,1,-15.2,-4.3,-14.7,-9.1,-12.4,-12.8,-8.6,-15,-3.7,-15.5,1.2,-14.3,6,-11.7,10.3,-7.9,13.4,-3.3,15.2,1.6,15.5,6.4,14.1]]],[15,19.4,0,[[6.5,32.1,12.1,30.5,17.3,27.9,22,24.4,25.9,20.2,29.1,15.3,31.3,10,32.6,4.3,32.8,-1.5,32,-7.2,30.2,-12.8,27.5,-17.9,23.8,-22.4,19.4,-26.2,14.5,-29.2,9,-31.2,3.3,-32.3,-2.5,-32.3,-8.2,-31.2,-12.1,-29.9,-15.8,-28.1,-19.2,-25.8,-22.3,-23.2,-25.1,-20.1,-27.4,-16.7,-29.4,-13.1,-30.8,-9.2,-31.7,-5.2,-32.1,-1.1,-32,3,-31.4,7.1,-30.3,11,-28.7,14.8,-26.6,18.4,-24.1,21.6,-21.2,24.5,-18,27.1,-14.4,29.2,-10.6,30.8,-5,32.2,.8,32.7],[-6.1,-19.4,-2.5,-20.1,1.1,-20.2,5.8,-19.3,8.9,-18.2,11.9,-16.3,14.8,-13.7,16.9,-11,18.6,-7.6,19.6,-4.4,20.1,-.8,20,2.4,19.3,5.7,18,8.9,16.3,11.8,14,14.5,11.3,16.7,8.3,18.4,4.8,19.6,1.3,20.2,-2.1,20.1,-5.7,19.4,-9,18.2,-12.1,16.2,-15,13.7,-17.3,10.6,-19,7,-20,3.3,-20.3,-.4,-19.8,-4.6,-18.4,-8.5,-16.3,-12.1,-13.6,-15.1,-11.4,-16.8,-9.1,-18.1]]]],water:[]},radio_main:[[[24.4,-80.4,18.9,-81.9,13.3,-83.1,7.6,-84,-3.7,-84.6,-9.5,-84.4,-15.2,-83.7,-20.8,-82.7,-26.3,-81.4,-31.8,-79.6,-37.1,-77.6,-42.3,-75.2,-47.3,-72.4,-52.1,-69.4,-56.8,-66,-61.2,-62.4,-65.3,-58.4,-69.2,-54.2,-72.8,-49.8,-76.8,-44.1,-64.6,-35.9,-67.1,-31.6,-69.4,-27.1,-71.3,-22.5,-72.9,-17.8,-74.1,-12.9,-75.1,-8,-75.7,-3.1,-75.9,1.9,-75.9,6.9,-75.4,11.9,-74.7,16.8,-73.6,21.6,-72.2,26.4,-70.5,31.1,-68.4,35.7,-66.1,40.1,-63.5,44.3,-60.5,48.4,-57.4,52.2,-53.9,55.8,-50.2,59.2,-46.3,62.3,-42.3,65.2,-38,67.8,-33.5,70,-28.9,72,-24.2,73.6,-19.4,74.9,-14.5,76,-9.6,76.6,-6.2,76.9,.4,76.9,5.4,76.6,10.3,75.9,15.2,74.9,20,73.5,24.7,71.9,29.3,69.9,33.7,67.6,37.9,65,42,62.2,45.9,59,49.5,55.6,53,52,56.1,48.1,59,44.1,61.6,39.8,63.9,35.4,65.9,30.9,67.6,26.2,69,21.4,70,16.5,70.7,11.5,71.1,6.6,71.1,1.6,70.8,-3.4,70.2,-8.4,69.2,-13.3,67.9,-18.1,66.3,-22.8,63.4,-29.4,75.6,-37.3,72.8,-42.2,70,-46.5,66.3,-51.6,62.5,-56,58.5,-60,54.3,-63.9,49.7,-67.4,45.1,-70.6,40.1,-73.6,35,-76.2,29.8,-78.4],[29,-12.1,30.2,-9.5,31.1,-6.9,31.9,-4.2,32.4,-1.4,32.7,1.9,32.5,7.1,32.1,9.9,31.5,12.6,30.6,15.3,29.1,18.8,19.5,13.6,21,9.5,21.4,7.4,21.7,5.3,21.7,1.8,21.3,-1.2,20.8,-3.3,20.1,-5.3,18.5,-8.5,27.7,-14.6],[16.1,19,18.1,16.1,27.9,21.4,26.3,23.8,24.6,26,22.7,28.2,20.6,30.1,17.3,32.5,13.5,34.7,10.9,35.9,8.2,36.8,3.3,37.9,4,22.6,4.6,22.6,5.7,26.1,9.6,24.3,11.4,23.2,13.4,21.7],[-12.2,21.2,-11.6,21.4,-12.2,36.7,-17.1,35.2,-19.7,34.1,-22.1,32.7,-25.8,30.2,-28.8,27.5,-30.7,25.4,-32.4,23.2,-34,20.8,-35.3,18.3,-25.1,14,-24.6,15,-23.4,16.8,-20.9,19.7,-19.1,21.4,-17.3,22.7,-13.6,24.7],[-26.9,7.3,-26.1,11.5,-36.3,15.8,-37.3,11.8,-38,6.1,-38,3.3,-37.4,-1.9,-36.7,-5.1,-35.8,-7.8,-34.7,-10.3,-31.9,-15.3,-30.5,-17.1,-22,-10.3,-24,-7.3,-24.9,-5.3,-25.7,-3.4,-26.5,-.5,-27,3]]],radio:{ctx:[[27.6,[[-125.7,-68,-111,-79.7,-115.1,-88.5,-141,-86.9,-140.3,-77.8,-134,-78.2,-132.7,-76.6,-131.7,-77.4,-132.7,-79,-127.7,-79.5,-127.5,-76.7,-130.6,-74]]],[21.2,[[-114,-91.4,-126.2,-90.5,-125.9,-87.8,-115.1,-88.5,-111,-79.7,-109.3,-81]]],[10.8,[[-133.8,-32.8,-107.2,-30,-104.9,-31.6,-103.8,-32.8,-101.5,-54.5,-102.5,-56.8,-104.5,-57.9,-105.9,-57.8,-107.9,-56.4,-111.8,-56,-127,-44.4,-128.8,-41.7,-131.3,-40,-132.8,-38,-133.8,-34.3]]],[8.4,[[-138.7,-57.6,-125.7,-68,-134,-78.2,-140.3,-77.8,-139.8,-71.5,-138.1,-72.4,-137.6,-71.8,-140.9,-69.2,-141.6,-70.1,-145.9,-66.8]]],[30.8,[[-110.1,-21.9,-142.8,-25.6,-143.4,-24.2,-145.7,-25.2,-146.9,-24.3,-147.3,-23,-147.8,-22.9,-148.7,-23.9,-165.5,-10.4,-165.1,-8.6,-148.4,-3.2,-146.6,-8.7,-132.2,-4.2,-107.1,-1.8,-105.8,-14.2,-105.8,-17.2,-106.7,-18,-106.3,-19.6,-107.4,-20.8,-109,-20.7]]],[9.1,[[-169.4,29.2,-170,28,-164,10.2,-152.3,14.2,-153.5,17.8,-151.6,18.4,-150.7,20.2,-151.4,22,-141.7,25.3,-139.5,18.7,-137.9,18.1,-138.9,16.7,-137.5,12.7,-141.4,11.4,-141.9,9.5,-143.8,10.4,-142.1,5.1,-138.2,3.2,-140.2,-.2,-138.4,-6.2,-146.6,-8.7,-148.4,-3.2,-166.4,-9,-168.1,-4.1,-171.8,-5.4,-173.9,.5,-177.3,-.7,-180,8.5,-187.6,14.4,-191,22.1,-192.6,23.2,-192.4,24.4,-191.6,24.8,-192.2,33.2,-188.3,41.5,-181.6,47.3,-181.3,48.9,-179.4,48.6,-171.4,51.5,-162.4,50.6,-155.6,45.3,-153.6,45,-153.7,43.2,-149.3,35.9]]],[4,[[-113.3,57,-116,56.7,-117,66.5,-114.3,66.9]]],[21.2,[[-138.9,37.3,-143.8,35.6,-150.1,55.2,-145.3,56.7]]],[30.8,[[-115.6,51.7,-113.3,31.1,-111.6,30.5,-111,29.2,-111.9,27.7,-112.9,27.4,-112.3,21.4,-121.7,19.9,-121.7,20.3,-122.8,20.3,-123.3,24.7,-126.6,24.4,-127.5,33.6,-130.8,33.2,-133.9,63.6,-117,66.5,-115.8,55.3,-114.1,55,-113.3,53.7,-113.9,52.3]]],[21.2,[[-108.2,9.4,-111,9.2,-112.8,26.6,-110,27]]],[30.8,[[-121.1,15.1,-121.1,14.5,-122.1,14.4,-122.8,20.3,-121.7,20.3,-121.7,19.9,-112.3,21.4,-111.7,15.6]]],[30.8,[[-109.8,-2.1,-123.7,-3.6,-125,9.4,-121.6,9.8,-122.1,14.4,-121.1,14.5,-121.1,15.1,-111.7,15.6,-110.9,8.2,-109.5,8.1,-108.5,6.7,-109,5.3,-110.5,4.6]]],[4,[[-107.1,-1.8,-109.8,-2.1,-110.4,3.6,-107.7,3.9]]],[4,[[-89.7,32.6,-85.1,36.1,-82.5,32.8,-87.2,29.3]]],[21.2,[[-110.7,32.8,-113.4,32.4,-115.5,50.7,-112.6,51]]],[21.2,[[-23.9,166.1,-23.9,162.1,-21.4,162.1,-21.5,146.8,-27.2,146.8,-26.9,179.8,-28.1,179.7,-29.4,178.6,-29.5,174.7,-33.7,174.8,-33.7,173.5,-36.8,173.4,-36.8,174.8,-39.7,174.8,-39.7,146.9,-45.6,146.9,-45.5,156.2,-43.7,156.2,-43.2,157,-43.7,159,-43,161,-45.5,161.4,-45.4,174,-21.3,184.6,-21.4,166.2]]],[24.4,[[-15.3,182.2,-14.8,178.1,-15.6,175.7,-14.7,174.2,-8.7,174.4,-6.4,169.1,-6.5,164,-9.2,163.9,-9.3,164.6,-10.9,164.3,-10.1,159.6,-10.6,159.6,-10.5,157.3,-11.1,156.9,-9.8,155.6,-6.5,155.6,-6.6,146.7,-21.5,146.8,-21.4,161.4,-19.2,161.4,-19.1,166,-21.4,165.6,-21.3,184.6,-14.4,187.6,-12.6,183.3]]],[21.2,[[-12.6,125.5,-12.6,126.7,5.1,126.7,5.3,94,-20.5,93.9,-20.7,125.4]]],[21.2,[[-20.9,103.8,-26.9,104,-28,109.2,-20.9,109.1]]],[21.2,[[12.7,109,11.7,103.7,6.2,103.8,6.3,109.1]]],[21.2,[[14.3,115.3,6.3,115.8,7,126.3,15,125.8]]],[30.8,[[5.2,168.9,5.2,164.7,7.2,164.8,7.1,159.9,5.2,159.8,5.1,156.5,7.1,156.6,7.1,146.6,-6.6,146.7,-6.5,157.3,-2.7,157.3,-2.7,155.4,-.4,155.5,-.2,163.9,-2.6,163.8,-2.6,162.2,-6.5,162.1,-6.5,168.3]]],[30.8,[[30.3,163.5,33.7,155.7,33.2,147.8,31.6,146.6,23.8,146.6,22.3,161.5]]],[30.8,[[23.8,146.6,7.1,146.6,7.1,157.8,22.3,161.5]]],[4,[[137,25.6,140.1,26.9,140.1,23.8,138,22.8]]],[34,[[137.2,116,138.4,115.8,135.3,100.5,129.3,100.3,129.8,85,130.5,84.9,130.6,82.1,130,82.1,130.1,74.8,121.2,71,119.8,112,107.7,111.9,107.6,113.9,101.2,113.8,100.7,131.1,107.1,131.1,107.9,127.1,110.1,127.1,110.1,128.2,128.7,128.5,128.7,127.3,130.7,127.3,130.8,128.5,135.9,128.5,135.8,130.1,139.6,130]]],[27.6,[[101.1,116.8,91.1,116.6,88.5,131.1,100.7,131.1]]],[27.6,[[90.1,121.3,85.6,121.6,85.4,116.1,76.2,116.4,76.3,122,72,122.2,72.1,131.3,88.5,131.1]]],[34,[[85.9,99.7,89.1,92.9,90.1,93.4,91.8,89.6,90.8,89.1,94.2,82,79.9,80.2,73.6,94.4]]],[34,[[73.6,94.4,68.1,106.9,81.1,112.8,83.9,106.5,82.3,105.8,85.1,99.3]]],[27.6,[[69.9,121.3,74.8,109.9,68.1,106.9,60.3,124.6,64.7,131.3,72.1,131.3,72,122.2]]],[24.4,[[97.4,64.3,96.4,66.3,95.7,65.2,94.4,65.2,95.2,63.2,93.2,62.4,92.9,63,88.5,60.7,84.7,69.3,89.3,71.4,89.7,70.4,92.2,71.5,93.3,69,92.6,68.7,93.2,67.6,95.5,68.5,93.9,72.2,96.3,73.2,97,71.8,101.2,73.6,102.6,72.8,103.4,71.1,102.9,69.7,104.3,67]]],[27.6,[[91.4,75.3,89.5,75.4,92.2,71.5,89.7,70.4,89.3,71.4,84.7,69.3,79.9,80.2,97.2,82.4,100.1,77.7,99.6,77,101.2,73.6,97,71.8,96.3,73.2,93.9,72.2,92.9,74.6,93.4,75.9,92.8,76.9]]],[5.2,[[107.2,83.7,101.4,83,98.2,97.7,103.8,98.6]]],[4,[[101.4,79.9,100.9,81.8,104.3,82.6,104.8,80.8]]],[4,[[109.3,67.1,107.4,66.8,106.8,69.1,108.6,69.9]]],[4,[[108.6,69.9,106.8,69.1,105.4,75.4,107.2,76.2]]],[18,[[114.1,61.1,112.4,67.1,131.6,75.4,134.2,69.7]]],[24.4,[[105.7,56.3,92.1,52.4,88.5,60.7,92.9,63,93.2,62.4,95.2,63.2,96.9,59.2,99.2,60.2,97.4,64.3,104.3,67,105.4,66.7,105.9,65.4,105.3,64.1,106.4,61.8,111.2,63.7,110,66.7,112.4,67.1,114.5,59.8]]],[27.6,[[105.7,56.3,112.9,59.2,114.6,55.1,115.4,55.4,116.6,52.4,115.8,52.1,117.6,47.6,111.2,45.1,110.5,46.8,107.6,45.7,108.3,44,97.6,39.8,92.1,52.4,102.8,55.1,103.3,54,106.2,55.2],[108.9,49.7,112.3,51.1,111.4,53.5,107.9,52.2]]],[21.2,[[43.6,123.7,70.9,62.9,64.9,60.3,37.8,120.9]]],[30.8,[[106.8,19,97.6,39.8,105.8,43,106.7,41.1,112,43.5,119.3,26.7,110.2,22.8,111,20.9]]],[24.4,[[134.6,18.4,140.5,20.9,141.4,.7,140.4,.2,140.9,-1,139.3,-1.7,138.7,-.6,124.3,-6.7,125.8,-10,120.6,-12.4,109.1,14,113.2,15.8,114.1,13.7,133,22],[122.8,4.7,124.7,5.5,125.9,2.8,138.2,8.1,135.9,13.7,121.6,7.3]]],[5.2,[[123.6,-19.3,135.5,-13.7,135.1,-3.7,141.4,-3.6,142,-18.2,126.3,-25.4]]],[10.9,[[116.2,-38.9,111.3,-41,112.2,-43.1,108.5,-44.6,109,-45.8,102.7,-48.5,102,-46.8,94.4,-50,86.6,-31.6,95.7,-27.8,89.9,-14.2,103.2,-8.6]]],[3.5,[[88.4,-67.9,91.9,-79.9,70.7,-86,67.2,-73.9]]],[4,[[77.6,-24.3,81.4,-25.7,80,-29.4,76.3,-28.1]]]],parts:[[0,15,0,[[-3.1,-73.5,-15.7,-72,-22.1,-70.4,-30.3,-67.5,-38.7,-63.7,-46.8,-58.8,-54,-53,-26,-22.2,-21.5,-25.8,-16.6,-28.5,-11.2,-30.4,-5.6,-31.4,-3,-65.7]]],[1,0,0,[[-60.6,-8.5,-36.7,-5.1,-35.8,-7.8,-34.7,-10.3,-31.9,-15.3,-30.5,-17.1,-49.3,-32.3,-51.7,-29.4,-54.2,-25.5,-57.4,-18.8,-59.5,-13.1]]],[2,23,20,[[-14.2,-74.5,-3.2,-75.7,-3,-65.7,7.8,-65.2,8.7,-74.6,19.7,-72,22.1,-81,18.9,-81.9,13.3,-83.1,5.2,-84.2,-3.7,-84.6,-9.5,-84.4,-15.2,-83.7]]],[7,0,0,[[-37.4,-1.9,-61.4,-4.6,-62.1,3.9,-61.9,10.3,-61.4,14.1,-37.7,8.9,-38,3.3]]],[8,15,0,[[11.3,-30.8,15.5,-28.2,19.9,-26.6,24,-25.5,26.2,-25.7,27.7,-26.1,29.4,-27.1,38.2,-35.2,40.4,-37.6,42.9,-40.8,44.5,-43.5,47.2,-49.4,47.1,-52.3,46.5,-53.8,43.7,-57.1,41.1,-59.1,35.7,-62.5,32.2,-64.4,26.1,-67.2,20.5,-69,16.6,-68.2,13.2,-65.4,11.3,-62.7,8.7,-55,7.7,-51.3,6.7,-43,6.5,-37.5,8,-33.8]]],[9,15,0,[[7.8,-65.2,5.6,-30.6,11.1,-28.9,13.6,-27.7,16.1,-26.3,20.7,-22.9,23.4,-20.2,53.8,-48.1,49.4,-52.8,44.5,-57.3,39,-61.2,34.5,-64,28.3,-67,16.8,-71.5,8.6,-73.3]]],[10,34,0,[[60.6,-30.5,66,-34,67.2,-32,75.6,-37.3,72.8,-42.2,70,-46.5,62.1,-41,63.5,-38.5,57.9,-34.9]]],[10,34,0,[[-61.9,-36.8,-58.8,-40.9,-64.1,-44.7,-62.7,-46.4,-70.6,-52.5,-72.8,-49.8,-76.8,-44.1,-68.9,-38.7,-67.3,-40.7]]],[11,20,0,[[-26,-22.2,-21.5,-25.8,-16.6,-28.5,-11.2,-30.4,-5.6,-31.4,-3,-65.7,7.8,-65.2,5.6,-30.6,11.1,-28.9,13.6,-27.7,16.1,-26.3,20.7,-22.9,23.4,-20.2,53.8,-48.1,60.4,-39.9,70,-46.5,66.3,-51.6,62.5,-56,58.5,-60,54.3,-63.9,49.7,-67.4,45.1,-70.6,40.1,-73.6,35,-76.2,29.8,-78.4,24.4,-80.4,18.9,-81.9,13.3,-83.1,5.2,-84.2,-3.7,-84.6,-9.5,-84.4,-15.2,-83.7,-20.8,-82.7,-26.3,-81.4,-31.8,-79.6,-37.1,-77.6,-42.3,-75.2,-47.3,-72.4,-52.1,-69.4,-56.8,-66,-61.2,-62.4,-65.3,-58.4,-70.6,-52.5,-61.2,-45.3,-54,-53]]],[12,15,0,[[-3,-65.7,-5.6,-31.4,0,-31.5,5.6,-30.6,7.8,-65.2]]],[13,0,0,[[49,-28.8,27.7,-14.6,29,-12.1,31.1,-6.9,31.9,-4.2,32.4,-1.4,56.7,-9.3,54.9,-15.8,52.7,-21.5]]],[14,31,0,[[47.6,-31.3,52.7,-21.5,54.9,-15.8,56.7,-9.3,57.6,-3.4,58.4,4.5,58.3,10.4,57,17.1,54.8,24.5,53.2,28.5,51.8,31.2,48.8,36.5,46.4,40,41.5,45.5,36.6,49.9,31.7,53.9,26.2,57.2,20.3,60.1,7.9,63.9,1.7,64.7,-3.8,65,-8.5,64.8,-13.6,64,-20.4,62.3,-25.7,60.2,-31.3,57.8,-37.7,54.1,-42.5,50.3,-47.5,45.1,-51.9,39.2,-54.8,34.2,-56.6,30.3,-58.7,25.3,-59.8,22.2,-61,16.5,-61.9,10.3,-62.1,3.9,-61.2,-6.3,-59.5,-13.1,-57.4,-18.8,-54.2,-25.5,-51.7,-29.4,-47.7,-34.3,-62.7,-46.4,-64.1,-44.7,-58.8,-40.9,-61.9,-36.8,-67.3,-40.7,-68.9,-38.7,-64.6,-35.9,-67.1,-31.6,-69.4,-27.1,-71.3,-22.5,-72.9,-17.8,-74.1,-12.9,-75.1,-8,-75.7,-3.1,-75.9,1.9,-75.9,6.9,-75.4,11.9,-74.7,16.8,-73.6,21.6,-72.2,26.4,-70.5,31.1,-68.4,35.7,-66.1,40.1,-63.5,44.3,-60.5,48.4,-57.4,52.2,-53.9,55.8,-50.2,59.2,-46.3,62.3,-42.3,65.2,-38,67.8,-33.5,70,-28.9,72,-24.2,73.6,-19.4,74.9,-14.5,76,-9.6,76.6,-6.2,76.9,.4,76.9,5.4,76.6,10.3,75.9,15.2,74.9,20,73.5,24.7,71.9,29.3,69.9,33.7,67.6,37.9,65,42,62.2,45.9,59,49.5,55.6,53,52,56.1,48.1,59,44.1,61.6,39.8,63.9,35.4,65.9,30.9,67.6,26.2,69,21.4,70,16.5,70.7,11.5,71.1,6.6,71.1,1.6,70.8,-3.4,70.2,-8.4,69.2,-13.3,67.9,-18.1,66.3,-22.8,63.4,-29.4,67.2,-32,66,-34,60.6,-30.5,57.9,-34.9,63.5,-38.5,62.1,-41]]],[15,24,0,[[-11,8.5,4.5,9.2,4.5,11.1,5.5,10.1,7.3,7.6,8,5.7,8.4,4,8.5,2.1,8.4,.3,7.9,-1.7,7,-3.7,5.9,-5.4,4.1,-7.1,1.6,-8.7,-.7,-9.5,-2.8,-9.8,-4.9,-9.7,-6.9,-9.3,-8.9,-8.5,-10.8,-7.3,-12.4,-5.8,-13.7,-4,-14.7,-2.1,-15.3,.3,-15.4,2.7,-15.1,5.2,-14.5,6.7,-13.7,8.4,-12.7,9.8,-11.2,10.7]]],[16,18,15,[[19.5,13.6,18.1,16.1,50.5,33.7,51.8,31.2]]],[16,18,15,[[49,-28.8,47.6,-31.3,17,-10.8,18.5,-8.5]]],[16,18,15,[[-20.4,-12.2,-47.7,-34.3,-49.3,-32.3,-22,-10.3]]],[16,18,15,[[-25.1,14,-26.1,11.5,-58.7,25.3,-57.6,27.7]]],[17,24,0,[[20.3,11.6,21.4,7.4,21.7,5.3,21.7,1.8,21.3,-1.2,20.1,-5.3,18.5,-8.5,17,-10.8,14.3,-14.1,11,-16.7,7.3,-18.8,5.3,-19.6,3.3,-20.1,-.6,-20.7,-5.2,-20.6,-7.3,-20.2,-11.4,-19,-13.3,-18,-16.8,-15.7,-18.4,-14.3,-20.4,-12.2,-22,-10.3,-24,-7.3,-25.7,-3.4,-26.5,-.5,-27,3,-27,5.1,-26.9,7.3,-26.1,11.5,-25.1,14,-23.4,16.8,-20.9,19.7,-17.3,22.7,-13.6,24.7,-12.2,21.2,-11.6,21.4,-11.2,10.7,-12.7,9.8,-13.7,8.4,-14.5,6.7,-15.1,5.2,-15.4,2.7,-15.3,.3,-14.7,-2.1,-13.7,-4,-12.4,-5.8,-10.8,-7.3,-8.9,-8.5,-6.9,-9.3,-4.9,-9.7,-2.8,-9.8,-.7,-9.5,1.6,-8.7,4.1,-7.1,5.9,-5.4,7,-3.7,7.9,-1.7,8.4,.3,8.5,2.1,8.4,4,8,5.7,7.3,7.6,6.5,8.9,5.5,10.1,4.5,11.1,4,22.6,4.6,22.6,5.7,26.1,9.6,24.3,13.4,21.7,16.1,19,17.4,17.3,19.5,13.6]]],[18,10,0,[[26.3,23.8,22.7,28.2,20.6,30.1,17.3,32.5,13.5,34.7,10.9,35.9,8.2,36.8,3.3,37.9,1.7,64.7,7.9,63.9,20.3,60.1,26.2,57.2,31.7,53.9,36.6,49.9,41.5,45.5,46.4,40,48.8,36.5,53.2,28.5,54.8,24.5,57,17.1,58.3,10.4,58.4,4.5,57.6,-3.4,56.7,-9.3,54.9,-15.8,52.7,-21.5,49,-28.8,27.7,-14.6,29,-12.1,30.2,-9.5,31.9,-4.2,32.4,-1.4,32.7,1.9,32.5,7.1,32.1,9.9,31.5,12.6,30.6,15.3,27.9,21.4]]],[18,10,0,[[-19.7,34.1,-22.1,32.7,-25.8,30.2,-28.8,27.5,-30.7,25.4,-34,20.8,-35.3,18.3,-36.3,15.8,-37.3,11.8,-38,6.1,-38,3.3,-37.4,-1.9,-36.7,-5.1,-35.8,-7.8,-34.7,-10.3,-31.9,-15.3,-30.5,-17.1,-49.3,-32.3,-51.7,-29.4,-54.2,-25.5,-57.4,-18.8,-59.5,-13.1,-61.2,-6.3,-62.1,3.9,-61.9,10.3,-61,16.5,-59.8,22.2,-58.7,25.3,-56.6,30.3,-54.8,34.2,-51.9,39.2,-47.5,45.1,-42.5,50.3,-37.7,54.1,-31.3,57.8,-25.7,60.2,-20.4,62.3,-13.6,64,-12.2,36.7,-17.1,35.2]]],[19,62,0,[[-11,8.5,-12.5,42.8,3.1,43.4,4.5,9.2]]],[20,68,65,[[-11,8.5,-12.5,42.8,3.1,43.4,4.5,9.2]]],[21,65,62,[[-11.6,41.6,2.1,42.2,3.4,10.1,-10.3,9.5]]],[22,20,0,[[-8.5,64.8,-3.8,65,1.7,64.7,3.1,43.4,-12.5,42.8,-13.6,64]]]],water:[[[-108.2,-176.4,-105.1,-177.4,61.2,-170.9,168.9,-163.1,170.6,-166.5,186.4,-165.2,185.5,-162.9,290.3,-156.9,274.4,-183.3,255.1,-209.3,233.3,-233.3,217.3,-247.9,12.3,-254.8,-9.7,-252.4,-70,-253.7,-118.1,-256.4,-130.2,-260,-133.5,-262,-138.1,-266.6,-139.1,-269.6,-139,-272.3,-137.9,-275,-133.4,-279.4,-126.4,-282.1,-114.9,-283.7,-26.3,-282.7,.8,-279.5,16.2,-276,189.3,-270,183.3,-274.4,155.6,-291,126.3,-304.9,95.8,-315.8,64.4,-323.7,32.3,-328.4,0,-330,-32.3,-328.4,-64.4,-323.7,-95.8,-315.8,-126.3,-304.9,-155.6,-291,-183.3,-274.4,-209.3,-255.1,-233.3,-233.3,-255.1,-209.3,-274.4,-183.3]]]}};var Y0=726032,tf=318093,gb=15001823;var Kd=4149320,Me=s=>s*Math.PI/180,kt=(s,t,e=0)=>new L(s*Math.cos(Me(t)),e,-s*Math.sin(Me(t))),oh=s=>s*s*(3-2*s),Xn=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),Ti=(s,t,e)=>s+(t-s)*e;function ci(s){let t=i=>{let n=[];for(let r=0;r<i.length;r+=2)n.push(new pt(i[r],i[r+1]));return n},e=new Wi(t(s[0]));for(let i=1;i<s.length;i++)e.holes.push(new us(t(s[i])));return e}var we=(s,t,e=0,i=48)=>{let n=new zr(s,{depth:t,bevelEnabled:!1,curveSegments:i});return n.rotateX(-Math.PI/2),n.translate(0,e,0),n};function lh(s,t,e,i){let n=new Wi,r=Math.max(6,Math.ceil(Math.abs(i-e)/3)),a=(o,l)=>[o*Math.cos(Me(l)),o*Math.sin(Me(l))];for(let o=0;o<=r;o++){let l=a(t,Ti(e,i,o/r));o?n.lineTo(...l):n.moveTo(...l)}for(let o=r;o>=0;o--)n.lineTo(...a(s,Ti(e,i,o/r)));return n}function _b(s,t){let e=new Wi;if(e.absarc(0,0,t,0,Math.PI*2),s>.1){let i=new us;i.absarc(0,0,s,0,Math.PI*2,!0),e.holes.push(i)}return e}var oe=(s,t,e,i,n=0,r=360)=>r-n>=360?we(_b(s,t),e,i,120):we(lh(s,t,n,r),e,i);function ge(s,t,e,i,n=0){let r=new nn(s,t,e);return r.translate(0,t/2,0),r.rotateY(n),r.translate(i.x,i.y,i.z),r}var wi=(s,t,e,i=s,n=16)=>{let r=new Va(s,i,t,n);return r.translate(e.x,e.y+t/2,e.z),r},yo=class{constructor(){this.scene=new ks,this.root=new _n,this.scene.add(this.root),this.fades=[],this.routes={},this.uW={value:.3},this.scene.fog=new Ua(Y0,240,560),this.scene.add(new so(15987951,1451037,1.5));let t=new Vr(16774886,2.6);t.position.set(-90,130,70),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.radius=4,t.shadow.bias=-6e-4,t.shadow.normalBias=.25,Object.assign(t.shadow.camera,{left:-130,right:130,top:130,bottom:-130,near:10,far:360}),this.scene.add(t);let e=new Vr(10475712,.5);e.position.set(80,50,-90),this.scene.add(e)}mat(t,e={}){return new to({color:t,roughness:.92,metalness:0,...e})}mesh(t,e,i=!0){Array.isArray(t)&&(t=Zd(t.map(r=>{let a=r.index?r.toNonIndexed():r;for(let o of Object.keys(a.attributes))["position","normal"].includes(o)||a.deleteAttribute(o);return a})));let n=new ti(t,e);return n.castShadow=n.receiveShadow=i,this.root.add(n),n}lines(t,e,i,n=30){let r=new Ur(new Ga(t,n),new Vs({color:e,transparent:!0,opacity:i}));return this.root.add(r),r}fade(t,e,i,n,r,a=1,o="shell"){return t.material.transparent=!0,this.fades.push({m:t,to:e,lift:i,a:n,b:r,from:a,group:o}),t}ctx(t,e){this.mesh(t.ctx.map(([i,n])=>we(ci(n),i,0)),this.mat(e))}route(t,e,i,n,r={}){let a=new Or(e.map(g=>g.clone()),!1,"centripetal",.5),o=420,l=(g,m)=>{let _=new Hi({color:tf,transparent:!0,fog:!1,toneMapped:!1,...m});_.onBeforeCompile=v=>{v.uniforms.uW=this.uW,v.vertexShader=`uniform float uW;
`+v.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = position + normal * uW * ${g.toFixed(2)};`)},_.customProgramCacheKey=()=>"w"+g;let y=new Qa(a,o,.001,8),S=new ti(y,_);return this.scene.add(S),S.renderOrder=5,S.frustumCulled=!1,S},c=1,h=new _n;this.scene.add(h);let u=l(c,{opacity:1}),d=l(c,{opacity:.38,depthTest:!1}),f=l(2.6,{opacity:.1,depthWrite:!1});h.add(u,d,f);let p=new Nr(new nn(3,3,3),new Hi({color:15987951,toneMapped:!1,fog:!1}),7);h.add(p),p.frustumCulled=!1,this.routes[t]={g:h,c:a,tubes:[u,d,f],n:u.geometry.index.count,marks:i.map(g=>({u:g,p:a.getPointAt(g)})),cams:n,walkers:p,shift:r},h.visible=!1}update(t,e,i,n){let r=this.routes[t].shift;for(let v of this.fades){let w=oh(Xn((i-(r[v.group]||0)-v.a)/(v.b-v.a)));v.m.material.opacity=Ti(v.from,v.to,w),v.m.position.y=v.lift*w,v.m.visible=v.m.material.opacity>.01,v.m.material.depthWrite=v.m.material.opacity>.9,v.m.castShadow=v.m.material.opacity>.6}for(let[v,w]of Object.entries(this.routes))w.g.visible=v===t;if(this.only)for(let[v,w]of this.only)v!==t&&(w.visible=!1);let a=this.routes[t],o=a.marks,l=Xn(Math.floor(i),0,o.length),c=Xn(i-l),h=l===0?o[0].u+1e-4:l>=o.length?1:Ti(o[l-1].u,o[l].u,oh(Xn(c/.8)));i<.5&&(h=0),a.u=h;let u=a.shift.cut,d=a.u0=u?u[1]*oh(Xn((i-u[0])/.6)):0,f=v=>Math.floor(a.n*v/48)*48;for(let v of a.tubes)v.geometry.setDrawRange(f(d),Math.max(0,f(h)-f(d)));let p=new $e;for(let v=0;v<7;v++){let w=(n*.035+v/7)%1;w*=1,p.position.copy(a.c.getPointAt(Xn(w))),p.scale.setScalar(this.uW.value*(w<h&&w>=d?Math.min(1,(h-w)*30,w*40+.01):1e-4)),p.rotation.y=n*.4+v,p.updateMatrix(),a.walkers.setMatrixAt(v,p.matrix)}a.walkers.instanceMatrix.needsUpdate=!0;let g=a.cams,m=Xn(Math.floor(i),0,g.length-2),_=oh(Xn(i-m)),y=g[m],S=g[m+1];return{t:new L(...y.t).lerp(new L(...S.t),_),az:Ti(y.az,S.az,_),el:Ti(y.el,S.el,_),d:Ti(y.d,S.d,_)}}},Qd=class extends yo{constructor(){super(),this.w=.28;let t=Jd.bdc,e=this.mat(gb),i=this.mat(Kd),n=()=>this.mat(15658210),r=-9;this.fade(this.mesh(t.ctx.map(([j,Et])=>we(ci(Et),j,0)),this.mat(3360060)),.05,0,.45,1.1),this.fade(this.mesh(oe(33,180,.4,-.4),this.mat(1780003)),.25,0,1.9,2.8,1,"floor"),this.fade(this.mesh(oe(.01,33,.4,-.4),this.mat(10135198)),0,0,1.9,2.7,1,"floor");let a=25,o=j=>270+j*360/a,l=[oe(20.2,32.4,18.6,0),oe(20,33.2,.8,18.6),oe(32.2,33,.5,9.2),oe(20.2,21,3.4,19.4)];for(let j=0;j<a*2;j++)l.push(ge(.9,18.6,.8,kt(32.6,o(j/2+.25)),Me(o(j/2+.25)+90)));l.push(ge(13,19.6,7,kt(31.4,270)));let c=[];for(let j of[-5.4,-3.2,3.2,5.4])c.push(wi(.75,16.6,new L(j,0,35.6),.85));l.push(...c,ge(13.4,2.4,2.6,new L(0,16.6,35.4)));let h=new Wi([[-6.9,0],[6.9,0],[0,3]].map(j=>new pt(...j))),u=new zr(h,{depth:2.6,bevelEnabled:!1});u.translate(0,19,34.1),l.push(u);let d=0;this.fade(this.mesh(l,n()),.07,d,1.7,2.8);let f=[];for(let j=1;j<a;j++){let Et=o(j);Math.abs(Et-270)<11||Math.abs(Et-630)<11||f.push(ge(3.3,6.4,.5,kt(32.35,Et,.3),Me(Et+90)),ge(1.5,4.2,.5,kt(32.35,Et-2,11.4),Me(Et+88)),ge(1.5,4.2,.5,kt(32.35,Et+2,11.4),Me(Et+92)))}this.fade(this.mesh(f,this.mat(2241323)),.05,d,1.7,2.8),this.fade(this.mesh([ge(2.6,6.6,.4,new L(0,0,35)),ge(1.7,5,.4,new L(-4.3,0,35)),ge(1.7,5,.4,new L(4.3,0,35))],this.mat(14721610,{emissive:12613664,emissiveIntensity:.6})),.05,d,1.7,2.8);let p=new ds(20.2,50,14,0,Math.PI*2,0,Math.PI/2);p.scale(1,.72,1),p.translate(0,22.6,0),this.fade(this.mesh(p,this.mat(12571594,{roughness:.35,side:Xi})),0,d,1.6,2.5,.5);let g=new Ur(new ja(new ds(20.3,25,9,0,Math.PI*2,0,Math.PI/2).scale(1,.72,1).translate(0,22.6,0)),new Vs({color:15987951}));this.root.add(g),this.fade(g,.05,d,1.6,2.5,.55),this.fade(this.mesh([oe(14.2,14.7,9,0,276,624),oe(14.2,14.7,2.4,6.6,264,276)],this.mat(12172984)),.05,d,1.7,2.8,1,"floor"),this.only=[];let m=(j,Et)=>(this.only.push([j,Et]),Et),_=o(-3);m("evening",this.fade(this.mesh([ge(3.8,6.8,.5,kt(32.6,_,.1),Me(_+90))],this.mat(1383193),!1),.3,0,2,2.8)),m("evening",this.fade(this.mesh([-1.35,-.45,.45,1.35].flatMap(j=>{let Et=kt(32.9,_,0),it=Me(_+90),Xt=It=>new L(Et.x+j*Math.cos(it),It,Et.z-j*Math.sin(it));return[ge(.62,2.9,.4,Xt(1.3),it),ge(.62,1.5,.4,Xt(5.1),it)]}),this.mat(16762460,{emissive:16755504,emissiveIntensity:.9}),!1),.3,0,2,2.8));let y=14.4,S=62,v=152,w=(j,Et)=>m("evening",this.fade(this.mesh(j,Et),1,0,4.7,5.5,0)),b=j=>this.mat(j);w([oe(20.6,32,.4,y-.4,S,v)],b(14278100)),w([oe(20.6,25.2,.06,y,S,v),oe(27.4,32,.06,y,S,v)],b(3818560));let x=[];for(let j=S;j<=v;j+=3)x.push(ge(.16,3,.16,kt(31.8,j,y)));w([...x,oe(31.7,31.9,.14,y+1.6,S,v),oe(31.7,31.9,.14,y+3,S,v),oe(31.6,32,.6,y,S,v)],b(1581597)),w([oe(20.6,20.9,1.1,y,S,v)],b(15001823));let M=[],C=[],R=[];for(let j=S+5;j<v-2;j+=9)for(let Et of[22.9,29.6]){let it=kt(Et,j,y);M.push(wi(.95,.08,it.clone().setY(y+.75),.95,24),wi(.09,.75,it)),R.push(wi(.16,.3,it.clone().setY(y+.9),.24,12));for(let Xt=0;Xt<7;Xt++){let It=Xt/7*Math.PI*2;C.push(ge(.46,.8,.46,new L(it.x+1.5*Math.cos(It),y,it.z+1.5*Math.sin(It)),-It))}}w(M,b(15987951)),w(C,b(Kd)),w(R,this.mat(16761722,{emissive:16752704,emissiveIntensity:1}));let D=(j,Et,it=r)=>new L((j-888)*.0603,it,(Et-565)*.0603),O=3.4;this.mesh(oe(.01,31.6,.5,r-.5),this.mat(2503981)),this.mesh(oe(.01,19.6,.16,r),this.mat(14014673)),this.mesh([oe(19.6,20.2,O,r,-56,160),oe(19.6,20.2,O,r,168,223),oe(19.6,20.2,O,r,234,262),oe(19.6,20.2,O,r,278,304),oe(31.2,31.7,1.2,r)],this.mat(12041911));let P=[],F=-21.5,k=24.3,W=new Wi,z=40,$=j=>Me(Ti(238,302,j/z)),X=[[0,6],[34,40]],Y=(j,Et)=>{let it=new Wi;for(let Xt=j;Xt<=Et;Xt++){let It=k*Math.cos($(Xt)),zt=-F*0+k*Math.sin($(Xt))-F;Xt===j?it.moveTo(It,zt):it.lineTo(It,zt)}for(let Xt=Et;Xt>=j;Xt--)it.lineTo((k+.5)*Math.cos($(Xt)),(k+.5)*Math.sin($(Xt))-F);return we(it,O,r)};P.push(Y(5,36)),this.mesh(P,this.mat(13225672));let st=D(888,548),mt=[],Z=[],B=284,nt=11;for(let j=0;j<nt;j++){let Et=6.2+j*1.02,it=r+.15+j*.3,Xt=lh(Et-.5,Et+.52,12,168),It=we(Xt,.3+j*.3,0);It.translate(st.x,r,st.z),Z.push(It);let zt=Math.min(B,Math.round(18+j*1.8));B-=zt;for(let E=0;E<zt;E++){let T=Ti(17,163,(E+.5)/zt);(Math.abs(T-62)<2.4||Math.abs(T-118)<2.4)&&(T+=T<62||T>90&&T<118?-2.2:2.2),mt.push([st.x+Et*Math.cos(Me(T)),it+.16,st.z-Et*Math.sin(Me(T)),Me(T+90)])}}this.mesh(Z,this.mat(11121322)),this.seats(mt,Kd);let _t=we(lh(.01,4.7,0,180),.45,0);_t.translate(st.x,r+.1,st.z),this.mesh([_t,ge(9.4,.45,1.6,new L(st.x,r+.1,st.z+.8))],this.mat(15987951)),this.mesh(ge(6,2.4,.12,new L(0,r+1,st.z+1.5)),this.mat(141852,{emissive:318093,emissiveIntensity:.14}));let Mt=[];for(let j of[205,228,250,290,312,335])Mt.push(wi(.24,O,kt(14.6,j,r)),wi(.5,.9,kt(14.6,j,r),.75,4));this.mesh(Mt,this.mat(1845026));let ht=[];for(let[j,Et]of[[11,238],[16.8,244],[12,262],[16.6,268],[12,280],[16.8,292],[11,302]])ht.push(wi(.45,.06,kt(j,Et,r+1.1)),wi(.05,1.1,kt(j,Et,r)),wi(.3,.05,kt(j,Et,r+.1)));this.mesh(ht,this.mat(1056794));let Lt=[];for(let j=-2;j<=2;j++)Lt.push(ge(1.5,1.5,.16,kt(19.45,251+j*5,r+.9),Me(251+j*5+90)));this.mesh(Lt,new Hi({color:tf,toneMapped:!1}),!1);let se=[],Ct=o(-3),Zt=9,jt=(j,Et,it)=>{for(let Xt=0;Xt<it;Xt++){let It=Xt/(it-1),zt=j.clone().lerp(Et,It);se.push(ge(1.8,.28,.42,zt,Math.atan2(Et.x-j.x,Et.z-j.z)))}},tt=kt(30.6,Ct,0),dt=kt(26.2,Ct-7,0),ct=[[tt,0],[kt(27.2,Ct+1),-2.2],[kt(23,Ct+1),-2.2],[kt(23,Ct-7),-5],[kt(26.6,Ct-8),-5],[kt(27,Ct),-7],[kt(24,Ct+2),r]];for(let j=0;j<ct.length-1;j++)jt(ct[j][0].clone().setY(ct[j][1]),ct[j+1][0].clone().setY(ct[j+1][1]),11);for(let j=0;j<26;j++)se.push(ge(6.6,.3,.5,new L(0,Ti(r,-.6,j/25),20.4+j*.44)));this.mesh(se,e);let Pt=ct.map(([j,Et])=>j.clone().setY(Et+.7)),lt=r+.75,Yt=[kt(20.4,Ct-5,lt),kt(16.6,226,lt)],Ft=[new L(-13,lt,5.4),new L(-11.2,lt,.5),new L(-5.5,lt+.2,-3.4)],Kt=[new L(-11.2,lt,1.5),new L(-13.2,lt,6.6),kt(15.4,240,lt),kt(15.8,262,lt),kt(16,280,lt)],ie=(j,Et,it,Xt,It=7)=>Array.from({length:It},(zt,E)=>kt(j,Ti(Et,it,E/(It-1)),Xt)),ue=[kt(19.9,273,lt),kt(24.5,284,lt),kt(26,318,lt),kt(26,355,lt),kt(26,390,lt),kt(26,404,lt),kt(26,406,0),kt(26,408,y+.7),...ie(26.2,60,108,y+.7,6)];this.route("evening",[kt(45,o(-5.9),.7),...ie(38.5,o(-5.1),o(-3.3),.7,5),kt(34.5,Ct,.7),...Pt,...Yt,...Ft,...Kt,...ue],[.02,.14,.22,.375,.513,1],[{t:[0,8,4],az:-4,el:40,d:168},{t:[-12,5,4],az:-82,el:26,d:118},{t:[-20,2,13],az:-60,el:24,d:76},{t:[-16,-5,13],az:-38,el:44,d:66},{t:[0,-8,-2],az:-16,el:54,d:66},{t:[0,-8,5],az:8,el:48,d:64},{t:[2,13,-20],az:38,el:42,d:82}]);let N=.7,Jt=(j,Et,it=N)=>new L(j,it,Et);this.route("morning",[Jt(0,52),Jt(0,44),Jt(0,37),Jt(1.6,33.6),Jt(4.9,30.5),Jt(5,24),Jt(3,18),Jt(.6,13),Jt(2.4,6),Jt(5.4,0),Jt(2,-5.6),Jt(-4,-4),Jt(-5.2,2),Jt(-1.4,9),Jt(-.8,14),Jt(-3.4,18.5),Jt(-5,24),Jt(-4.6,30.4),Jt(-1.6,33),Jt(0,31.2,.4),Jt(0,20.6,r+1),kt(16.8,266,lt),kt(16.4,246,lt),kt(16.6,228,lt),...Ft,...Kt],[.075,.13,.32,.83,1],[{t:[0,8,4],az:-2,el:40,d:168},{t:[0,8,22],az:14,el:18,d:104},{t:[0,2,20],az:26,el:40,d:82},{t:[0,2,4],az:-14,el:48,d:84},{t:[0,-8,-2],az:-16,el:54,d:66},{t:[0,-8,5],az:8,el:48,d:64}],{shell:-.75,floor:1.1,cut:[3.15,.585]})}};yo.prototype.seats=function(s,t,e=.52){let i=Zd([new nn(e,.4,e),new nn(e,.55,.12).translate(0,.35,.24)]),n=new Nr(i,this.mat(t),s.length),r=new $e;return s.forEach(([a,o,l,c],h)=>{r.position.set(a,o+.2,l),r.rotation.y=c,r.updateMatrix(),n.setMatrixAt(h,r.matrix)}),n.castShadow=n.receiveShadow=!0,this.root.add(n),n};var jd=class extends yo{constructor(){super(),this.w=.5;let t=Jd.radio,e=Z=>t.parts.filter(B=>B[0]===Z);this.scene.fog.near=330,this.scene.fog.far=760,this.fade(this.mesh(t.ctx.map(([Z,B])=>we(ci(B),Z,0)),this.mat(3360060)),.22,0,2.6,3.6),this.mesh(oe(.01,330,.4,-.8),this.mat(1450781)),this.mesh(oe(.01,96,.3,-.35),this.mat(2372652)),t.water.length&&this.mesh(t.water.map(Z=>we(ci(Z),.3,-.35)),this.mat(2841178,{roughness:.3}));let i=()=>this.mat(15790056),n=1.6,r=2.7,a=e(14).map(Z=>we(ci(Z[3]),31,0));this.fade(this.mesh(a,i()),.06,0,n,r);let o=[];for(let Z=1;Z<9;Z++)for(let B=41;B<216;B+=3.5)Z>1&&o.push(ge(3,1.3,.3,kt(77.35,B,1.5+Z*3.2),Me(B+90)));this.fade(this.mesh(o,this.mat(2768180)),.03,0,n,r),this.fade(this.mesh(e(10).map(Z=>we(ci(Z[3]),34,0)),this.mat(14606295)),.08,0,n,r),this.fade(this.mesh(e(11).map(Z=>we(ci(Z[3]),14,0)),this.mat(13225927)),.05,0,.6,1.4),this.fade(this.mesh([...e(0),...e(8),...e(9)].map(Z=>we(ci(Z[3]),15.2,0)),this.mat(12173753)),.14,0,.6,1.5),this.fade(this.mesh(e(2).map(Z=>we(ci(Z[3]),3,20)),i()),.1,0,.6,1.5),this.fade(this.mesh(e(18).map(Z=>we(ci(Z[3]),10,0)),this.mat(11187372)),.05,0,n,r),this.fade(this.mesh(e(16).map(Z=>we(ci(Z[3]),3,15)),this.mat(14606295)),.12,0,n,r),this.fade(this.mesh(e(17).map(Z=>we(ci(Z[3]),24,0)),this.mat(12765891)),.08,0,.9,1.9),this.fade(this.mesh(e(19).map(Z=>we(ci(Z[3]),65,0)),i()),.12,0,n,r);let l=[];for(let Z=3;Z<21;Z++){let B=ci(e(19)[0][3]);l.push(we(B,.35,Z*3))}let c=this.mesh(l,this.mat(7044981));c.scale.set(1.008,1,1.008),this.fade(c,.04,0,n,r),this.mesh(oe(.01,78,.2,0),this.mat(2240809)),this.mesh(oe(.01,13,.1,.2),this.mat(14014673)),this.mesh(oe(24,30,.1,.2),this.mat(12765634)),this.mesh([ge(11,.1,74,new L(0,.2,49))],this.mat(14014673)),this.mesh([ge(.6,7,34,new L(6.4,.2,48))],this.mat(3046735));let h=[14172202,15233066,15769640,12069418];for(let Z=0;Z<9;Z++)this.mesh(ge(.6,7,3.7,new L(-6.4,.2,33+Z*3.8)),this.mat(h[Z*7%4]));this.mesh([oe(13,13.4,1.4,.2,-80,82),oe(13,13.4,1.4,.2,98,258)],this.mat(3359803)),this.mesh(we(lh(24,66,153,157),.1,.2),this.mat(14014673));let u=.35,d=3.3,f=65,p=76.1;this.mesh(oe(f,p,.25,u-.25,152,181),this.mat(8227458)),this.mesh(oe(f,p,.25,u-.25,184,213),this.mat(14014673)),this.mesh([oe(f-.5,f,6,u,158,197.6),oe(f-.5,f,6,u,201.4,213),oe(f,p,6,u,182,183)],this.mat(15658210));let g=[];for(let Z=153;Z<214;Z+=4.1)Math.abs(Z-182.5)>1.5&&g.push(ge(1.1,6,1.1,kt(p,Z,u),Me(Z+90)));this.mesh(g,i()),this.mesh(ge(9.6,5,.3,kt(70.5,183.4,u+.3),Me(183.4)),this.mat(2775708,{emissive:1325676,emissiveIntensity:.5})),this.mesh(ge(8.6,3.6,.3,kt(70.5,181.6,u+.6),Me(181.6)),this.mat(8008740,{emissive:3806216,emissiveIntensity:.5}));let m=this.mat(15987951,{transparent:!0,opacity:.38,depthWrite:!1});this.mesh([oe(f,f+2.8,.25,d-.25,154,212.5),oe(f+2.7,f+2.8,1,d,159,208)],m,!1),this.mesh([oe(f,p-1.5,.25,d-.25,152.5,156),oe(f,p-1.5,.25,d-.25,211,213)],this.mat(15001823));let _=[];for(let Z=186;Z<210;Z+=2.4)for(let B=69;B<75;B+=2)_.push(wi(.14,.7,kt(B,Z,5.4),.14,8));this.mesh(_,new Hi({color:16767392,toneMapped:!1}),!1);let y=[];for(let[Z,B]of[[69.5,187.5],[73,190],[69.5,194],[73.5,196.5],[73,202]])y.push(wi(.6,.08,kt(Z,B,u+1.1)),wi(.08,1.1,kt(Z,B,u)));for(let[Z,B]of[[69,166],[73,168],[69.5,171.5],[73.5,174],[69.5,177]])y.push(wi(.6,.08,kt(Z,B,u+1.1)),wi(.08,1.1,kt(Z,B,u)));this.mesh(y,this.mat(1056794));let S=[];for(let Z of[170,188])for(let B=0;B<5;B++)S.push(ge(1.5,1.5,.2,kt(f+.25,Z+B*1.6,u+.6),Me(Z+B*1.6+90)));this.mesh(S,new Hi({color:tf,toneMapped:!1}),!1);let v=[];for(let[Z,B]of[[161.4,156],[205.6,211]])for(let nt=0;nt<17;nt++){let _t=Ti(Z,B,nt/16);v.push(ge(2.6,.24,.5,kt(71.5,_t,Ti(u,d-.3,nt/16)),Me(_t)))}this.mesh(v,this.mat(13211740));let w=ci(e(1)[0][3]);this.mesh(we(w,.3,u-.25),this.mat(14267772));let b=this.mesh(we(w,11,u),this.mat(9068348));this.fade(b,.08,0,n,r);let x=this.lines(we(w,11,u),15779984,0,40);this.fade(x,.6,0,n,r,0);let M=200.4,C=Math.cos(Me(M)),R=Math.sin(Me(M)),D=(Z,B)=>[Z*C-B*R,Z*R+B*C],O=Z=>Z*.222-2.2,P=4.9,F=.36,k=[],W=[],z=(Z,B)=>{let nt=new Wi,_t=Mt=>{let ht=O(Mt-1);return[[Mt-(ht-P)*F,-ht],[Mt,-P],[Mt,P],[Mt-(ht-P)*F,ht]]};return[..._t(Z),..._t(B).reverse()].forEach((Mt,ht)=>{let Lt=D(...Mt);ht?nt.lineTo(...Lt):nt.moveTo(...Lt)}),nt},$=237;for(let Z=0;Z<8;Z++){let B=46.6+Z*1.12,nt=O(B-1),_t=2*P,Mt=(nt-P)*Math.hypot(1,F),ht=Z===7?$:Math.round(26+Z*1.05);$-=ht,k.push(we(z(B,B+1.14),.12+Z*.32,u));for(let Lt=0;Lt<ht;Lt++){let se=(Lt+.5)/ht*(_t+2*Mt);se+=se<Mt?-.25:se>_t+Mt?.25:0;let Ct,Zt,jt=0;se<Mt?(Ct=-nt+se*(nt-P)/Mt,jt=1):se>Mt+_t?(Ct=P+(se-Mt-_t)*(nt-P)/Mt,jt=-1):Ct=se-Mt-P,Zt=B+.55-Math.max(0,Math.abs(Ct)-P)*F;let tt=D(Zt,Ct);W.push([tt[0],u+.12+Z*.32,-tt[1],Me(M+90)-jt*Math.atan(F)])}}this.mesh(k,this.mat(12884578)),this.seats(W,4016742,.5),this.mesh(we(z(55.8,59.4),.4,u+5),this.mat(13666876,{transparent:!0,opacity:.35,depthWrite:!1}),!1),this.mesh(ge(9,4,.2,kt(37,M,u+1.2),Me(M+90)),this.mat(141852,{emissive:318093,emissiveIntensity:.16}));for(let Z of[7])this.fade(this.mesh(e(Z).map(B=>we(ci(B[3]),9,0)),this.mat(10135198)),.1,0,n,r);let X=1.3,Y=(Z,B,nt=X)=>kt(Z,B,nt),st=(Z,B,nt=X)=>new L(Z,nt,B),mt=(Z,B,nt,_t,Mt=5)=>Array.from({length:Mt},(ht,Lt)=>kt(Z,Ti(B,nt,Lt/(Mt-1)),_t));this.route("main",[st(0,108),st(0,90),st(0,66),st(0,40),st(0,20),st(-1,6),st(-9,5),...mt(27,205,165,X,5),Y(33,155),Y(48,155),Y(62,155),Y(67.5,158.5),Y(70,163),Y(70.5,169),Y(71.8,173),Y(73.2,169),Y(72.4,164),Y(71.5,161.6),Y(71.5,156,d+.9),Y(67,155.6,d+.9),...mt(66.4,160,207,d+.9,8),Y(68,210.6,d+.9),Y(71.5,210.8,d+.9),Y(71.5,205.6,X),Y(70,202),Y(65,199.6),Y(60.5,199.8,3.6),Y(54,200,3.7),Y(60,200.6,3.6),Y(65,200),Y(69.5,197),Y(71,191.5)],[.06,.285,.584,.932,1],[{t:[0,14,0],az:24,el:32,d:330},{t:[0,8,50],az:14,el:22,d:190},{t:[0,4,24],az:-8,el:50,d:130},{t:[-66,4,-8],az:-62,el:42,d:104},{t:[-58,4,14],az:-70,el:44,d:88},{t:[-64,6,14],az:-92,el:42,d:86}])}},ch=class{constructor(t){this.cv=t;let e=this.r=new $r({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"});e.setClearColor(Y0),e.shadowMap.enabled=!0,e.shadowMap.type=Hs,e.toneMapping=oo,e.toneMappingExposure=.92,e.shadowMap.autoUpdate=!1,this.cam=new Ke(30,1,1,1400),this.models={},this.drag=0,this.dragT=0,this.v=new L}get(t){return this.models[t]||=t==="bdc"?new Qd:new jd}warm(){for(let t of["bdc","radio"]){let e=this.get(t);this.r.compile(e.scene,this.cam)}}render(t,e,i,n,r){let a=this.get(t),o=this.cv.clientWidth,l=this.cv.clientHeight,c=Math.min(devicePixelRatio||1,1.75);if(!o)return null;(this.W!==o||this.H!==l||this.D!==c)&&(this.W=o,this.H=l,this.D=c,this.r.setPixelRatio(c),this.r.setSize(o,l,!1));let h=a.update(e,0,i,n);this.drag+=(this.dragT-this.drag)*.12;let u=Me(h.az+this.drag+Math.sin(n*.12)*2),d=Me(h.el),f=l>o,p=h.d*(f?Math.max(1.12,.98*l/o*.78):1.02),g=this.cam;g.aspect=o/l,g.fov=30,g.position.set(h.t.x+p*Math.cos(d)*Math.sin(u),h.t.y+p*Math.sin(d),h.t.z+p*Math.cos(d)*Math.cos(u)),g.lookAt(h.t),a.uW.value=p*(f?.0036:.0031),f?g.setViewOffset(o,l,0,l*.13,o,l):g.setViewOffset(o,l,-o*.15,0,o,l),g.updateProjectionMatrix();let m=t+Math.round(Xn(i,0,6)*12);m!==this.sk&&(this.sk=m,this.r.shadowMap.needsUpdate=!0),this.r.render(a.scene,g);let _=a.routes[e];return _.marks.map(y=>{let S=this.v.copy(y.p);return S.y+=.6,S.project(g),[(S.x+1)/2*o,(1-S.y)/2*l,_.u>=y.u-.02&&y.u>=_.u0]})}};var hh={s105:[231,101,18,0],s105stage:[189,98.5,4,0],foyerC2:[266.7,113,9.6,48]},vs=s=>s*Math.PI/180,uh=class{constructor(t){this.cv=t,this.r=new $r({canvas:t,antialias:!0}),this.r.setClearColor(726032),this.s=new ks,this.cam=new Ke(52,1,.1,50),this.m={},this.yaw=0,this.pitch=0,this.ty=0,this.tp=0,this.cur=null,this.auto=1}load(){for(let[t,[e,i,n]]of Object.entries(hh)){let r=new ds(10,96,48,-Math.PI/2-vs(e)/2,vs(e),Math.PI/2-vs(i)/2-vs(n),vs(i));r.scale(-1,1,1);let a=new io().load(`assets/pano-${t}.webp`,()=>{this.r.initTexture(a),this.dirty=!0});a.colorSpace=fi,a.anisotropy=4,a.generateMipmaps=!1,a.minFilter=Qe;let o=new ti(r,new Hi({map:a,transparent:!0,opacity:0,depthTest:!1}));this.s.add(o),this.m[t]=o}this.show("s105")}show(t){this.cur=t,this.ty=this.yaw=this.ty*.2+hh[t][3]*1,this.tp=0,this.pitch*=.3,this.dirty=!0;for(let e in this.m)this.m[e].renderOrder=e===t?2:1}move(t,e){let i=this.cam.fov/this.cv.clientHeight;this.ty-=t*i*1.1,this.tp+=e*i,this.auto=0}render(t){let e=this.cv.clientWidth,i=this.cv.clientHeight,n=Math.min(devicePixelRatio||1,2);if(!e||!this.cur)return;(this.W!==e||this.H!==i)&&(this.W=e,this.H=i,this.r.setPixelRatio(n),this.r.setSize(e,i,!1));let[r,a,o]=hh[this.cur],l=this.cam.fov=i>e?68:54,c=2*Math.atan(Math.tan(vs(l/2))*e/i)*180/Math.PI,h=Math.max(0,(r-34-c)/2),u=Math.max(2,(a-12-l)/2);this.auto&&(this.ty=Math.max(-h,Math.min(h,hh[this.cur][3]))+Math.sin(t*.16)*Math.min(18,h)),this.ty=Math.max(-h,Math.min(h,this.ty)),this.tp=Math.max(o-u,Math.min(o+u,this.tp)),this.yaw+=(this.ty-this.yaw)*.09,this.pitch+=(this.tp-this.pitch)*.09;for(let d in this.m){let f=this.m[d].material,p=d===this.cur?1:this.m[this.cur].material.opacity>.98?0:f.opacity;f.opacity+=(p-f.opacity)*.1,d!==this.cur&&f.opacity<.02&&(f.opacity=0),this.m[d].visible=f.opacity>0}this.cam.aspect=e/i,this.cam.updateProjectionMatrix(),this.cam.rotation.set(vs(this.pitch),vs(-this.yaw),0,"YXZ"),this.r.render(this.s,this.cam)}};var Ee=(s,t=document)=>t.querySelector(s),Ve=(s,t=document)=>[...t.querySelectorAll(s)],qn=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),Kr=(s,t,e)=>s+(t-s)*e,$0=s=>s*s*(3-2*s),xb=matchMedia("(prefers-reduced-motion:reduce)").matches,_i=xb?.01:1,Mo=matchMedia("(orientation:portrait)"),lf=document.documentElement,Yi=Ee("#home"),So=Ee("#pages"),ta=Ee("#top");history.scrollRestoration="manual";var vb=s=>`<picture><source media="(orientation:portrait)" srcset="assets/hero-${s}-p.webp"><img src="assets/hero-${s}.webp" alt="" fetchpriority="high"></picture>`;Ee("#heroes").innerHTML=rs.map(s=>`<div class="layer">${vb(s.hero)}</div>`).join("")+'<div class="shade"></div>';var yb=["Bourse morning","Bourse evening","Radio"];ta.innerHTML=`<a class="brand" href="#/"><i></i>Horizon France 2027</a><nav aria-label="Visits">${rs.map((s,t)=>`<a href="#/${s.id}"><span class="long">${s.venue}${t<2?", "+(t?"evening":"morning"):""}</span><span class="short">${yb[t]}</span></a>`).join("")}</nav>`;Yi.innerHTML=rs.map(s=>`<a class="slice" href="#/${s.id}"><div class="in-s"><div class="sq"></div><h2>${s.venue}</h2><p>${s.part}</p><p>${s.hours}</p></div></a>`).join("");var Z0=(s,t)=>`<${t}>${s.venue.replace("Maison de la Radio","Maison|de la Radio").replace("Bourse de Commerce","Bourse de|Commerce").split("|").map(e=>`<span class="ln"><span>${e}</span></span>`).join("")}</${t}>`;So.innerHTML=rs.map((s,t)=>{let e=rs[(t+1)%3];return`<article class="page" id="p-${s.id}">
  <section class="hero">${Z0(s,"h1")}<div class="row"><b>${s.part}</b><span>${s.hours}</span><span>Thursday 3 June 2027</span></div></section>
  <section class="info"><p class="lead">${s.intro}</p>
    <ul class="facts">${s.facts.map(i=>`<li><b>${i[0]}</b><span>${i[1]}</span></li>`).join("")}</ul>
    <ol class="day">${s.day.map((i,n)=>`<li style="--f:${i[3]}" class="${i[1]==="Plenary"?"main":i[3]>100?"eve":i[3]?"":"end"}"><div class="bar">${i[1]}</div><div class="t">${i[0]}<span>${i[2]}</span></div></li>`).join("")}</ol>
    ${s.note?`<p class="note">${s.note}</p>`:""}</section>
  <section class="model" style="height:${(s.steps.length+1.6)*85}vh"><div class="stick"><div class="cv"></div>${s.steps.map((i,n)=>`<div class="pin"><b>${n+1}</b><span>${i[0]}</span></div>`).join("")}
    <div class="side"><h2>Guest route</h2><ol class="steps">${s.steps.map((i,n)=>`<li><i>${n+1}</i><b>${i[0]}</b><p>${i[1]}</p></li>`).join("")}</ol></div><div class="hint">Drag to turn</div></div></section>
  <section class="film ${s.model==="bdc"?"tall":""}"><div class="stick"><canvas class="amb" width="32" height="32"></canvas><div class="fr"><canvas></canvas></div><ul class="cap">${s.film.map(i=>`<li>${i[3]?'<div class="tag">Visualisation</div>':""}<h2>${i[1]}</h2><p>${i[2]}</p></li>`).join("")}</ul><div class="prog">${s.film.map(()=>"<i></i>").join("")}</div></div></section>
  ${s.panos?`<section class="pano"><canvas></canvas><div class="eyebrow">Look around</div><div class="tabs">${s.panos.map((i,n)=>`<button data-p="${i[0]}" class="${n?"":"on"}">${i[1]}<span>${i[2]}</span></button>`).join("")}</div></section>`:""}
  ${s.acts.map(i=>`<section class="act" style="height:${i.from?300:170}vh"><div class="stick"><div class="im"><img src="assets/${i.to}.webp" alt="${i.title}, visualisation" decoding="async">${i.from?`<img class="real" src="assets/${i.from}.webp" alt="${i.title}, empty room" decoding="async">`:""}</div>${i.from?'<div class="edge"></div>':""}<div class="cap"><div><div class="eyebrow">${i.tag}</div><h2>${i.title}</h2><p>${i.text}</p></div><div class="tag">Visualisation</div></div></div></section>`).join("")}
  <section class="access"><h2>Getting there</h2><dl>${s.access.map(i=>`<div><dt>${i[0]}</dt><dd>${i[1]}</dd></div>`).join("")}</dl></section>
  <footer class="foot"><span>Trustpilot Horizon France 2027, Pavillon Noir</span><span>Building footprints \xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a>, Overture Maps Foundation</span></footer>
  <a class="next" href="#/${e.id}"><div class="eyebrow">Next visit</div>${Z0(e,"h2")}<div class="row"><b>${e.part}</b><span>${e.hours}</span></div></a></article>`}).join("");var $i=Ve(".layer").map((s,t)=>({el:s,img:Ee("img",s),a:t/3,b:(t+1)/3,z:1,s:1})),mh=Ee(".shade"),K0=Ve(".slice");function Zs(){let s=Mo.matches;$i.forEach((t,e)=>{let i=t.b-t.a<5e-4;if(t.el.style.visibility=i?"hidden":"visible",i)return;let n=(t.a*100).toFixed(3)+"%",r=((1-t.b)*100).toFixed(3)+"%",a=((t.a+t.b)/2-.5)*100;t.el.style.clipPath=s?`inset(${n} 0 ${r} 0)`:`inset(0 ${r} 0 ${n})`,t.el.style.zIndex=t.z,t.img.style.transform=s?`translate3d(0,${a.toFixed(3)}%,0) scale(${t.s})`:`translate3d(${a.toFixed(3)}%,0,0) scale(${t.s})`}),Ne||K0.forEach((t,e)=>{let i=$i[e];s?(t.style.top=i.a*100+"%",t.style.height=(i.b-i.a)*100+"%",t.style.width=""):(t.style.left=i.a*100+"%",t.style.width=(i.b-i.a)*100+"%",t.style.top=t.style.height="")})}var jr=s=>{$i.forEach((t,e)=>{t.a=0,t.b=e===s?1:0,t.z=1,t.s=1}),_h=s,Zs()},Sb=s=>{let t=s==null||s<0?[1,1,1]:[0,1,2].map(i=>i===s?1.42:.79),e=0;return t.map(i=>{let n=[e/3,(e+i)/3];return e+=i,n})},Ne=null,_h=-1,Ei=!1,dh=null,af=(s,t=.9,e="power3.out")=>{let i=Sb(s);$i.forEach((n,r)=>We.to(n,{a:i[r][0],b:i[r][1],s:1,duration:t*_i,ease:e,overwrite:!0,onUpdate:r?null:Zs}))};K0.forEach((s,t)=>{s.addEventListener("pointerenter",e=>e.pointerType==="mouse"&&!Ei&&!Ne&&af(t)),s.addEventListener("focus",()=>!Ei&&!Ne&&s.matches(":focus-visible")&&af(t))});Yi.addEventListener("pointerleave",()=>!Ei&&!Ne&&af(-1));var ys=new Ip({lerp:.1,wheelMultiplier:.95,autoRaf:!1,anchors:!1,prevent:()=>!1}),xh=document.createElement("canvas"),Yn,on,vh={};rs.forEach((s,t)=>{let e=Ee("#p-"+s.id),i=Ee(".film",e),n=Mo.matches?12:15,r=new Wo(Ee(".fr canvas",i),s.film,s.model==="bdc"&&Ee(".amb",i));i.style.height=`calc(${Math.round(r.length*n)}px + 100vh)`,vh[s.id]={v:s,i:t,el:e,F:r,film:i,model:Ee(".model",e),pano:Ee(".pano",e),acts:Ve(".act",e).map((a,o)=>({el:a,im:Ee(".im",a),real:Ee(".real",a),edge:Ee(".edge",a),tag:Ee(".tag",a),z:s.acts[o].zone||[0,0,1920,1080]})),pins:Ve(".pin",e),steps:Ve(".steps li",e),caps:Ve(".film .cap li",e),prog:Ve(".prog i",e),next:Ee(".next",e),light:Ve(".info,.access,.foot",e),hint:Ee(".hint",e)}});var Ai=innerHeight,qi=innerWidth,yh=()=>{if(qi=innerWidth,Ai=innerHeight,Ne)for(let s of["model","film","pano","next"])Ne[s]&&(Ne["_"+s]=ef(Ne[s]));Ne&&(Ne.acts.forEach(s=>s.b=ef(s.el)),Ne._light=Ne.light.map(ef))},ef=s=>{let t=s.getBoundingClientRect();return{t:t.top+scrollY,h:t.height}},fh=(s,t,e=0)=>s&&t+Ai+e>s.t&&t-e<s.t+s.h,nf=(s,t)=>qn((t-s.t)/Math.max(1,s.h-Ai)),En=0,of=0;function Q0(s,t){let e=Ne;if(!e||!e._next)return;let i=s>e._next.t-Ai*1.4,n=i?(e.i+1)%3:e.i;if(!Ei&&n!==_h&&jr(n),!Ei){let r=$i[_h],a=qn(i?(e._next.t-s)/Ai:s/Ai),o=1+a*.12;mh.style.opacity=a*.5,Math.abs(r.s-o)>2e-4&&(r.s=o,Zs())}if(!Ei){let r=s-(e.y||0);s<Ai*.5||r<-3?ta.classList.remove("up"):r>3&&ta.classList.add("up")}if(e.y=s,ta.classList.toggle("dark",!Ei&&e._light.some(r=>r.t-s<44&&r.t+r.h-s>44)),Yn&&!Ei&&fh(e._model,s,60)){let r=e.v.steps.length,a=nf(e._model,s),o=qn(a*1.04)*(r+.35)+.001;En+=(o-En)*(1-Math.pow(8e-4,t)),Math.abs(o-En)>2&&(En=o);let l=Yn.render(e.v.model,e.v.route,Math.min(En,r),of),c=En<.55?-1:qn(Math.floor(En+.35),1,r)-1;l&&l.forEach((h,u)=>{let d=e.pins[u];d.style.transform=`translate3d(${h[0].toFixed(1)}px,${h[1].toFixed(1)}px,0)`,d.classList.toggle("ok",h[2]&&En>.6&&(Mo.matches?h[1]<Ai*.72&&h[0]>12&&h[0]<qi-12:h[0]>qi*.36)),d.classList.toggle("lf",h[0]>qi-190),d.classList.toggle("cur",u===c)}),En>1.6&&(e.hint.style.opacity=0),e.steps.forEach((h,u)=>h.classList.toggle("on",u===Math.max(c,Mo.matches?0:-1)))}if(!Ei&&fh(e._film,s,Ai*.5)){let r=nf(e._film,s),a=e.F.tick(r),o=e.F;e.live=1,e.caps.forEach((l,c)=>{l.classList.toggle("on",c===a),l.classList.toggle("off",c<a)}),e.prog.forEach((l,c)=>l.style.setProperty("--p",qn((o.p-o.ch[c].a)/(o.ch[c].b-o.ch[c].a)).toFixed(3)))}else!Ei&&e.live&&(e.F.free(),e.live=0);on&&!Ei&&fh(e._pano,s)&&on.render(of);for(let r of e.acts)if(fh(r.b,s,40)){let a=nf(r.b,s),o=r.z,l=r.real?$0(qn((a-.14)/.5)):1,c=r.real?$0(qn((a-.58)/.36)):1,h=o[2]-o[0],u=o[3]-o[1],d=Math.max(qi/h,Ai/u),f=Math.max(qi/1920,Ai/1080),p=qi/Ai<1.2?Kr(-.12,.12,a)*1920:0,g=Kr(d,f,c)*(r.real?1:Kr(1.1,1,a)),m=Kr((o[0]+o[2])/2,qn(960+p,qi/2/g,1920-qi/2/g),c),_=Kr((o[1]+o[3])/2,540,c);if(r.im.style.transform=`scale(${g.toFixed(4)}) translate(${(-m).toFixed(2)}px,${(-_).toFixed(2)}px)`,r.real){let y=Kr(qi+6,-6,l),S=Math.min((y-qi/2)/g+m,o[2]-1);r.real.style.clipPath=`inset(0 ${(1920-S).toFixed(1)}px 0 0)`,r.edge.style.transform=`translateX(${((S-m)*g+qi/2).toFixed(1)}px)`,r.edge.style.opacity=l>.001&&l<.999?1:0;let v=l<.5?"Empty room":"Visualisation";r.tag.textContent!==v&&(r.tag.textContent=v)}}}var J0=performance.now();function j0(s){requestAnimationFrame(j0);let t=Math.min(.1,(s-J0)/1e3);J0=s,of+=t,ys.raf(s),Q0(scrollY,t)}var gh=(s,t=".hero")=>Ve(`${t} .ln>span`,s);function Qr(s){if(Object.values(vh).forEach(t=>{t.el.classList.toggle("on",t===s),t!==s&&t.live&&(t.F.free(),t.live=0)}),Ne=s,s){let t=Ee(".cv",s.model);xh.parentNode!==t&&t.appendChild(xh),En=0}window.scrollTo(0,0),ys.resize(),ys.scrollTo(0,{immediate:!0,force:!0}),yh(),Ve("nav a",ta).forEach((t,e)=>{t.classList.toggle("on",!!s&&s.i===e),s&&s.i===e?t.setAttribute("aria-current","page"):t.removeAttribute("aria-current")}),lf.classList.toggle("in",!!s),document.title=s?`${s.v.venue}, ${s.v.part.toLowerCase()}`:"Horizon France 2027, venue visits",Yi.inert=!!s}var sf=(s,t,e,i={})=>We.to(s,{opacity:t,duration:e*_i,ease:"power2.inOut",...i}).then(),ph=(s,t,e="expo.inOut")=>new Promise(i=>{let n=We.timeline({onUpdate:Zs,onComplete:i});$i.forEach((r,a)=>{let o=s(a);o&&n.to(r,{...o,duration:t*_i,ease:e,overwrite:!0},0)})}),rf=s=>{We.fromTo(gh(s.el),{yPercent:108},{yPercent:0,duration:1.1*_i,ease:"expo.out",stagger:.09*_i,overwrite:!0}),We.fromTo(Ee(".hero .row",s.el),{opacity:0},{opacity:1,duration:.9*_i,delay:.35*_i,overwrite:!0})};async function Sh(s,t){let e=vh[s]||null;if(Ei){dh={c:s};return}if(e===Ne&&!t)return;Ei=!0;let i=Ne;if(ys.stop(),ta.classList.remove("dark","up"),e&&eg(e),t)e?(jr(e.i),Yi.style.display="none",Qr(e),rf(e)):($i.forEach((n,r)=>{n.a=n.b=(r+.5)/3}),Zs(),Qr(null),We.from(Ve(".in-s",Yi),{opacity:0,y:24,duration:1*_i,delay:.5*_i,stagger:.08}),await ph(n=>({a:n/3,b:(n+1)/3}),1.2));else if(i){let n=scrollY;if(e&&n>i._next.t-Ai*.5&&e.i===(i.i+1)%3)await new Promise(a=>ys.scrollTo(i._next.t,{duration:.7*_i,force:!0,onComplete:a,lock:!0})),Qr(e),We.set(gh(e.el),{yPercent:0}),We.set(Ee(".hero .row",e.el),{opacity:1}),We.fromTo(Ve(".hero .row>:nth-child(3)",e.el),{opacity:0},{opacity:.84,duration:.8*_i}),jr(e.i);else{let a=n>Ai*.6;if(a&&(jr(i.i),mh.style.opacity=0),await sf(So,0,a?.45:.3),We.to(mh,{opacity:0,duration:.4}),e){let o=$i[e.i],l=e.i>i.i;Object.assign(o,{a:l?1:0,b:l?1:0,z:5,s:1}),We.set(gh(e.el),{yPercent:108}),We.set(Ee(".hero .row",e.el),{opacity:0});let c=ph(h=>h===e.i?{a:0,b:1}:null,1.05);await new Promise(h=>setTimeout(h,520*_i)),Qr(e),So.style.opacity=1,rf(e),await c,jr(e.i)}else{Qr(null),So.style.opacity=1,Yi.style.display="",We.set(Ve(".in-s",Yi),{opacity:0});let o=$i[i.i];$i.forEach((c,h)=>{c.s=1,h!==i.i&&(c.a=c.b=h<i.i?0:1,c.z=3)});let l=ph(c=>({a:c/3,b:(c+1)/3}),1.1);await new Promise(c=>setTimeout(c,560*_i)),We.fromTo(Ve(".in-s",Yi),{opacity:0,y:18},{opacity:1,y:0,duration:.8*_i,stagger:.07,overwrite:!0}),await l,_h=-1}}}else{$i.forEach((r,a)=>r.z=a===e.i?3:1),sf(Ve(".in-s",Yi),0,.35);let n=ph(r=>r===e.i?{a:0,b:1}:r<e.i?{a:0,b:0}:{a:1,b:1},1.15);await new Promise(r=>setTimeout(r,620*_i)),We.set(gh(e.el),{yPercent:108}),We.set(Ee(".hero .row",e.el),{opacity:0}),Qr(e),rf(e),await n,Yi.style.display="none",jr(e.i)}if(e?ys.start():(We.set(Ve(".in-s",Yi),{clearProps:t?"":"transform"}),sf(Ve(".in-s",Yi),1,.3),ys.stop()),mh.style.opacity=0,Ei=!1,dh){let n=dh;dh=null,n.c!==(Ne?Ne.v.id:"")&&Sh(n.c)}}var tg=()=>location.hash.replace(/^#\/?/,"");addEventListener("hashchange",()=>Sh(tg()));var eg=s=>{Xo(s.v.film,[4,2,1],!0)};function Mb(){let s=navigator.connection&&navigator.connection.saveData,t=rs.map(i=>i.film);t.forEach(i=>Xo(i,[8])),s||[4,2,1].forEach(i=>t.forEach(n=>Xo(n,[i]))),Ne&&eg(Ne),Ve(".act img").forEach(i=>i.decode&&i.decode().catch(()=>{}));let e=window.requestIdleCallback||(i=>setTimeout(i,60));e(()=>{try{Yn=new ch(xh)}catch{lf.classList.add("nogl");return}e(()=>{Yn.get("bdc"),e(()=>{Yn.get("radio"),e(()=>{Yn.warm(),e(()=>{on=new uh(Ee(".pano canvas")),on.load()})})})})})}function ig(s,t){let e,i,n=!1;s.addEventListener("pointerdown",r=>{n=!0,e=r.clientX,i=r.clientY,r.pointerType==="mouse"&&s.setPointerCapture(r.pointerId)}),s.addEventListener("pointermove",r=>{n&&(t(r.clientX-e,r.clientY-i),e=r.clientX,i=r.clientY)});for(let r of["pointerup","pointercancel"])s.addEventListener(r,()=>n=!1)}ig(xh,s=>{Yn&&(Yn.dragT-=s*.32),Ne&&Ne.hint&&(Ne.hint.style.opacity=0)});var Mh=Ee(".pano canvas");ig(Mh,(s,t)=>on&&on.move(s,t));Mh.tabIndex=0;Mh.setAttribute("aria-label","Panorama, use the arrow keys to look around");Mh.addEventListener("keydown",s=>{let t={ArrowLeft:60,ArrowRight:-60}[s.key];t&&on&&(on.move(t,0),s.preventDefault())});Ve(".pano .tabs button").forEach(s=>s.addEventListener("click",()=>{on&&(on.show(s.dataset.p),Ve(".pano .tabs button").forEach(t=>t.classList.toggle("on",t===s)))}));addEventListener("resize",()=>{yh(),Zs()});new ResizeObserver(yh).observe(So);Mo.addEventListener("change",()=>{Zs(),yh()});window.__site={byId:vh,lenis:ys,get viewer(){return Yn},get pano(){return on},sections:Q0,go:Sh};Promise.race([Promise.all([document.fonts.load("800 40px Inter"),...$i.map(s=>s.img.decode().catch(()=>{}))]),new Promise(s=>setTimeout(s,2500))]).then(()=>{lf.classList.add("ready"),Sh(tg(),!0).then(Mb),requestAnimationFrame(j0)});
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
