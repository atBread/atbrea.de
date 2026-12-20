/* banner.js —— 站点 banner 轮播及转场接入 */

(function () {
  const banner = document.querySelector('.embla');
  if (!banner) return;

  // 主站转场本身不感知 banner，这里补上 banner 专属的层级与淡出行为
  const mainMorphTo = window.morphTo;

  // 浏览器返回键从 bfcache 恢复时，清掉 banner 残留的淡出状态
  window.addEventListener('pageshow', () => {
    banner.style.transition = '';
    banner.style.opacity = '';
  });

  if (typeof mainMorphTo !== 'function') return;

  window.morphTo = function (button, href) {
    const fromBanner = !!(button && button.closest && button.closest('.embla'));
    const result = mainMorphTo(button, href);
    if (!fromBanner) return result;

    // 展开层现在挂在 body 上、z-index 999998（高于 banner 的 10001），
    // 不再把它压到 10000，避免被 banner 挡住；banner 自身同步淡出
    requestAnimationFrame(() => {
      banner.style.transition = 'opacity 600ms cubic-bezier(0.22,1,0.36,1)';
      banner.style.opacity = '0';
    });
    return result;
  };
})();

/* Embla Carousel core + Autoplay plugin — extracted verbatim from astrobox.online BannerCarousel bundle */
function i(e){return Object.prototype.toString.call(e)===`[object Object]`}function a(e){return i(e)||Array.isArray(e)}function o(){return!!(typeof window<`u`&&window.document&&window.document.createElement)}function s(e,t){let n=Object.keys(e),r=Object.keys(t);return n.length!==r.length||JSON.stringify(Object.keys(e.breakpoints||{}))!==JSON.stringify(Object.keys(t.breakpoints||{}))?!1:n.every(n=>{let r=e[n],i=t[n];return typeof r==`function`?`${r}`==`${i}`:!a(r)||!a(i)?r===i:s(r,i)})}function c(e){return e.concat().sort((e,t)=>e.name>t.name?1:-1).map(e=>e.options)}function l(e,t){if(e.length!==t.length)return!1;let n=c(e),r=c(t);return n.every((e,t)=>{let n=r[t];return s(e,n)})}function u(e){return typeof e==`number`}function d(e){return typeof e==`string`}function f(e){return typeof e==`boolean`}function p(e){return Object.prototype.toString.call(e)===`[object Object]`}function m(e){return Math.abs(e)}function h(e){return Math.sign(e)}function g(e,t){return m(e-t)}function _(e,t){return e===0||t===0||m(e)<=m(t)?0:m(g(m(e),m(t))/e)}function v(e){return Math.round(e*100)/100}function y(e){return w(e).map(Number)}function b(e){return e[x(e)]}function x(e){return Math.max(0,e.length-1)}function S(e,t){return t===x(e)}function C(e,t=0){return Array.from(Array(e),(e,n)=>t+n)}function w(e){return Object.keys(e)}function T(e,t){return[e,t].reduce((e,t)=>(w(t).forEach(n=>{let r=e[n],i=t[n];e[n]=p(r)&&p(i)?T(r,i):i}),e),{})}function E(e,t){return t.MouseEvent!==void 0&&e instanceof t.MouseEvent}function D(e,t){let n={start:r,center:i,end:a};function r(){return 0}function i(e){return a(e)/2}function a(e){return t-e}function o(r,i){return d(e)?n[e](r):e(t,r,i)}return{measure:o}}function O(){let e=[];function t(t,n,i,a={passive:!0}){let o;if(`addEventListener`in t)t.addEventListener(n,i,a),o=()=>t.removeEventListener(n,i,a);else{let e=t;e.addListener(i),o=()=>e.removeListener(i)}return e.push(o),r}function n(){e=e.filter(e=>e())}let r={add:t,clear:n};return r}function k(e,t,n,r){let i=O(),a=1e3/60,o=null,s=0,c=0;function l(){i.add(e,`visibilitychange`,()=>{e.hidden&&m()})}function u(){p(),i.clear()}function d(e){if(!c)return;o||(o=e,n(),n());let i=e-o;for(o=e,s+=i;s>=a;)n(),s-=a;r(s/a),c&&=t.requestAnimationFrame(d)}function f(){c||=t.requestAnimationFrame(d)}function p(){t.cancelAnimationFrame(c),o=null,s=0,c=0}function m(){o=null,s=0}return{init:l,destroy:u,start:f,stop:p,update:n,render:r}}function A(e,t){let n=t===`rtl`,r=e===`y`,i=r?`y`:`x`,a=r?`x`:`y`,o=!r&&n?-1:1,s=u(),c=d();function l(e){let{height:t,width:n}=e;return r?t:n}function u(){return r?`top`:n?`right`:`left`}function d(){return r?`bottom`:n?`left`:`right`}function f(e){return e*o}return{scroll:i,cross:a,startEdge:s,endEdge:c,measureSize:l,direction:f}}function j(e=0,t=0){let n=m(e-t);function r(t){return t<e}function i(e){return e>t}function a(e){return r(e)||i(e)}function o(n){return a(n)?r(n)?e:t:n}function s(e){return n?e-n*Math.ceil((e-t)/n):e}return{length:n,max:t,min:e,constrain:o,reachedAny:a,reachedMax:i,reachedMin:r,removeOffset:s}}function M(e,t,n){let{constrain:r}=j(0,e),i=e+1,a=o(t);function o(e){return n?m((i+e)%i):r(e)}function s(){return a}function c(e){return a=o(e),d}function l(e){return u().set(s()+e)}function u(){return M(e,s(),n)}let d={get:s,set:c,add:l,clone:u};return d}function ee(e,t,n,r,i,a,o,s,c,l,u,d,p,v,y,b,x,S,C){let{cross:w,direction:T}=e,D=[`INPUT`,`SELECT`,`TEXTAREA`],k={passive:!1},A=O(),M=O(),ee=j(50,225).constrain(v.measure(20)),te={mouse:300,touch:400},ne={mouse:500,touch:600},re=y?43:25,ie=!1,ae=0,N=0,P=!1,F=!1,I=!1,L=!1;function oe(e){if(!C)return;function n(t){(f(C)||C(e,t))&&ue(t)}let r=t;A.add(r,`dragstart`,e=>e.preventDefault(),k).add(r,`touchmove`,()=>void 0,k).add(r,`touchend`,()=>void 0).add(r,`touchstart`,n).add(r,`mousedown`,n).add(r,`touchcancel`,B).add(r,`contextmenu`,B).add(r,`click`,fe,!0)}function se(){A.clear(),M.clear()}function ce(){let e=L?n:t;M.add(e,`touchmove`,de,k).add(e,`touchend`,B).add(e,`mousemove`,de,k).add(e,`mouseup`,B)}function le(e){let t=e.nodeName||``;return D.includes(t)}function R(){return(y?ne:te)[L?`mouse`:`touch`]}function z(e,t){let n=d.add(h(e)*-1),r=u.byDistance(e,!y).distance;return y||m(e)<ee?r:x&&t?r*.5:u.byIndex(n.get(),0).distance}function ue(e){let t=E(e,r);L=t,I=y&&t&&!e.buttons&&ie,ie=g(i.get(),o.get())>=2,!(t&&e.button!==0)&&(le(e.target)||(P=!0,a.pointerDown(e),l.useFriction(0).useDuration(0),i.set(o),ce(),ae=a.readPoint(e),N=a.readPoint(e,w),p.emit(`pointerDown`)))}function de(e){if(!E(e,r)&&e.touches.length>=2)return B(e);let t=a.readPoint(e),n=a.readPoint(e,w),o=g(t,ae),c=g(n,N);if(!F&&!L&&(!e.cancelable||(F=o>c,!F)))return B(e);let u=a.pointerMove(e);o>b&&(I=!0),l.useFriction(.3).useDuration(.75),s.start(),i.add(T(u)),e.preventDefault()}function B(e){let t=u.byDistance(0,!1).index!==d.get(),n=a.pointerUp(e)*R(),r=z(T(n),t),i=_(n,r),o=re-10*i,s=S+i/50;F=!1,P=!1,M.clear(),l.useDuration(o).useFriction(s),c.distance(r,!y),L=!1,p.emit(`pointerUp`)}function fe(e){I&&=(e.stopPropagation(),e.preventDefault(),!1)}function pe(){return P}return{init:oe,destroy:se,pointerDown:pe}}function te(e,t){let n,r;function i(e){return e.timeStamp}function a(n,r){let i=`client${(r||e.scroll)===`x`?`X`:`Y`}`;return(E(n,t)?n:n.touches[0])[i]}function o(e){return n=e,r=e,a(e)}function s(e){let t=a(e)-a(r),o=i(e)-i(n)>170;return r=e,o&&(n=e),t}function c(e){if(!n||!r)return 0;let t=a(r)-a(n),o=i(e)-i(n),s=i(e)-i(r)>170,c=t/o;return o&&!s&&m(c)>.1?c:0}return{pointerDown:o,pointerMove:s,pointerUp:c,readPoint:a}}function ne(){function e(e){let{offsetTop:t,offsetLeft:n,offsetWidth:r,offsetHeight:i}=e;return{top:t,right:n+r,bottom:t+i,left:n,width:r,height:i}}return{measure:e}}function re(e){function t(t){return t/100*e}return{measure:t}}function ie(e,t,n,r,i,a,o){let s=[e].concat(r),c,l,u=[],d=!1;function p(e){return i.measureSize(o.measure(e))}function h(i){if(!a)return;l=p(e),u=r.map(p);function o(n){for(let a of n){if(d)return;let n=a.target===e,o=r.indexOf(a.target),s=n?l:u[o];if(m(p(n?e:r[o])-s)>=.5){i.reInit(),t.emit(`resize`);break}}}c=new ResizeObserver(e=>{(f(a)||a(i,e))&&o(e)}),n.requestAnimationFrame(()=>{s.forEach(e=>c.observe(e))})}function g(){d=!0,c&&c.disconnect()}return{init:h,destroy:g}}function ae(e,t,n,r,i,a){let o=0,s=0,c=i,l=a,u=e.get(),d=0;function f(){let t=r.get()-e.get(),i=!c,a=0;return i?(o=0,n.set(r),e.set(r),a=t):(n.set(e),o+=t/c,o*=l,u+=o,e.add(o),a=u-d),s=h(a),d=u,C}function p(){return m(r.get()-t.get())<.001}function g(){return c}function _(){return s}function v(){return o}function y(){return x(i)}function b(){return S(a)}function x(e){return c=e,C}function S(e){return l=e,C}let C={direction:_,duration:g,velocity:v,seek:f,settled:p,useBaseFriction:b,useBaseDuration:y,useFriction:S,useDuration:x};return C}function N(e,t,n,r,i){let a=i.measure(10),o=i.measure(50),s=j(.1,.99),c=!1;function l(){return!(c||!e.reachedAny(n.get())||!e.reachedAny(t.get()))}function u(i){if(!l())return;let c=m(e[e.reachedMin(t.get())?`min`:`max`]-t.get()),u=n.get()-t.get(),d=s.constrain(c/o);n.subtract(u*d),!i&&m(u)<a&&(n.set(e.constrain(n.get())),r.useDuration(25).useBaseFriction())}function d(e){c=!e}return{shouldConstrain:l,constrain:u,toggleActive:d}}function P(e,t,n,r,i){let a=j(-t+e,0),o=d(),s=u(),c=f();function l(e,t){return g(e,t)<=1}function u(){let e=o[0],t=b(o);return j(o.lastIndexOf(e),o.indexOf(t)+1)}function d(){return n.map((e,t)=>{let{min:r,max:i}=a,o=a.constrain(e),s=!t,c=S(n,t);return s?i:c||l(r,o)?r:l(i,o)?i:o}).map(e=>parseFloat(e.toFixed(3)))}function f(){if(t<=e+i)return[a.max];if(r===`keepSnaps`)return o;let{min:n,max:c}=s;return o.slice(n,c)}return{snapsContained:c,scrollContainLimit:s}}function F(e,t,n){let r=t[0];return{limit:j(n?r-e:b(t),r)}}function I(e,t,n,r){let i=.1,{reachedMin:a,reachedMax:o}=j(t.min+i,t.max+i);function s(e){return e===1?o(n.get()):e===-1?a(n.get()):!1}function c(t){if(!s(t))return;let n=t*-1*e;r.forEach(e=>e.add(n))}return{loop:c}}function L(e){let{max:t,length:n}=e;function r(e){let r=e-t;return n?r/-n:0}return{get:r}}function oe(e,t,n,r,i){let{startEdge:a,endEdge:o}=e,{groupSlides:s}=i,c=d().map(t.measure),l=f(),u=p();function d(){return s(r).map(e=>b(e)[o]-e[0][a]).map(m)}function f(){return r.map(e=>n[a]-e[a]).map(e=>-m(e))}function p(){return s(l).map(e=>e[0]).map((e,t)=>e+c[t])}return{snaps:l,snapsAligned:u}}function se(e,t,n,r,i,a){let{groupSlides:o}=i,{min:s,max:c}=r,l=u();function u(){let r=o(a),i=!e||t===`keepSnaps`;return n.length===1?[a]:i?r:r.slice(s,c).map((e,t,n)=>{let r=!t,i=S(n,t);return r?C(b(n[0])+1):i?C(x(a)-b(n)[0]+1,b(n)[0]):e})}return{slideRegistry:l}}function ce(e,t,n,r,i){let{reachedAny:a,removeOffset:o,constrain:s}=r;function c(e){return e.concat().sort((e,t)=>m(e)-m(t))[0]}function l(n){let r=e?o(n):s(n),{index:i}=t.map((e,t)=>({diff:u(e-r,0),index:t})).sort((e,t)=>m(e.diff)-m(t.diff))[0];return{index:i,distance:r}}function u(t,r){let i=[t,t+n,t-n];if(!e)return t;if(!r)return c(i);let a=i.filter(e=>h(e)===r);return a.length?c(a):b(i)-n}function d(e,n){return{index:e,distance:u(t[e]-i.get(),n)}}function f(n,r){let o=i.get()+n,{index:s,distance:c}=l(o),d=!e&&a(o);return!r||d?{index:s,distance:n}:{index:s,distance:n+u(t[s]-c,0)}}return{byDistance:f,byIndex:d,shortcut:u}}function le(e,t,n,r,i,a,o){function s(i){let s=i.distance,c=i.index!==t.get();a.add(s),s&&(r.duration()?e.start():(e.update(),e.render(1),e.update())),c&&(n.set(t.get()),t.set(i.index),o.emit(`select`))}function c(e,t){s(i.byDistance(e,t))}function l(e,n){let r=t.clone().set(e);s(i.byIndex(r.get(),n))}return{distance:c,index:l}}function R(e,t,n,r,i,a,o,s){let c={passive:!0,capture:!0},l=0;function d(d){if(!s)return;function m(t){if(new Date().getTime()-l>10)return;o.emit(`slideFocusStart`),e.scrollLeft=0;let a=n.findIndex(e=>e.includes(t));u(a)&&(i.useDuration(0),r.index(a,0),o.emit(`slideFocus`))}a.add(document,`keydown`,p,!1),t.forEach((e,t)=>{a.add(e,`focus`,e=>{(f(s)||s(d,e))&&m(t)},c)})}function p(e){e.code===`Tab`&&(l=new Date().getTime())}return{init:d}}function z(e){let t=e;function n(){return t}function r(e){t=o(e)}function i(e){t+=o(e)}function a(e){t-=o(e)}function o(e){return u(e)?e:e.get()}return{get:n,set:r,add:i,subtract:a}}function ue(e,t){let n=e.scroll===`x`?o:s,r=t.style,i=null,a=!1;function o(e){return`translate3d(${e}px,0px,0px)`}function s(e){return`translate3d(0px,${e}px,0px)`}function c(t){if(a)return;let o=v(e.direction(t));o!==i&&(r.transform=n(o),i=o)}function l(e){a=!e}function u(){a||(r.transform=``,t.getAttribute(`style`)||t.removeAttribute(`style`))}return{clear:u,to:c,toggleActive:l}}function de(e,t,n,r,i,a,o,s,c){let l=.5,u=y(i),d=y(i).reverse(),f=_().concat(v());function p(e,t){return e.reduce((e,t)=>e-i[t],t)}function m(e,t){return e.reduce((e,n)=>p(e,t)>0?e.concat([n]):e,[])}function h(e){return a.map((n,i)=>({start:n-r[i]+l+e,end:n+t-l+e}))}function g(t,r,i){let a=h(r);return t.map(t=>{let r=i?0:-n,o=i?n:0,l=i?`end`:`start`,u=a[t][l];return{index:t,loopPoint:u,slideLocation:z(-1),translate:ue(e,c[t]),target:()=>s.get()>u?r:o}})}function _(){let e=o[0];return g(m(d,e),n,!1)}function v(){return g(m(u,t-o[0]-1),-n,!0)}function b(){return f.every(({index:e})=>p(u.filter(t=>t!==e),t)<=.1)}function x(){f.forEach(e=>{let{target:t,translate:n,slideLocation:r}=e,i=t();i!==r.get()&&(n.to(i),r.set(i))})}function S(){f.forEach(e=>e.translate.clear())}return{canLoop:b,clear:S,loop:x,loopPoints:f}}function B(e,t,n){let r,i=!1;function a(a){if(!n)return;function o(e){for(let n of e)if(n.type===`childList`){a.reInit(),t.emit(`slidesChanged`);break}}r=new MutationObserver(e=>{i||(f(n)||n(a,e))&&o(e)}),r.observe(e,{childList:!0})}function o(){r&&r.disconnect(),i=!0}return{init:a,destroy:o}}function fe(e,t,n,r){let i={},a=null,o=null,s,c=!1;function l(){s=new IntersectionObserver(e=>{c||(e.forEach(e=>{let n=t.indexOf(e.target);i[n]=e}),a=null,o=null,n.emit(`slidesInView`))},{root:e.parentElement,threshold:r}),t.forEach(e=>s.observe(e))}function u(){s&&s.disconnect(),c=!0}function d(e){return w(i).reduce((t,n)=>{let r=parseInt(n),{isIntersecting:a}=i[r];return(e&&a||!e&&!a)&&t.push(r),t},[])}function f(e=!0){if(e&&a)return a;if(!e&&o)return o;let t=d(e);return e&&(a=t),e||(o=t),t}return{init:l,destroy:u,get:f}}function pe(e,t,n,r,i,a){let{measureSize:o,startEdge:s,endEdge:c}=e,l=n[0]&&i,u=h(),d=g(),f=n.map(o),p=_();function h(){if(!l)return 0;let e=n[0];return m(t[s]-e[s])}function g(){if(!l)return 0;let e=a.getComputedStyle(b(r));return parseFloat(e.getPropertyValue(`margin-${c}`))}function _(){return n.map((e,t,n)=>{let r=!t,i=S(n,t);return r?f[t]+u:i?f[t]+d:n[t+1][s]-e[s]}).map(m)}return{slideSizes:f,slideSizesWithGaps:p,startGap:u,endGap:d}}function me(e,t,n,r,i,a,o,s,c){let{startEdge:l,endEdge:d,direction:f}=e,p=u(n);function h(e,t){return y(e).filter(e=>e%t===0).map(n=>e.slice(n,n+t))}function g(e){return e.length?y(e).reduce((n,u,p)=>{let h=b(n)||0,g=h===0,_=u===x(e),v=i[l]-a[h][l],y=i[l]-a[u][d],S=!r&&g?f(o):0,C=m(y-(!r&&_?f(s):0)-(v+S));return p&&C>t+c&&n.push(u),_&&n.push(e.length),n},[]).map((t,n,r)=>{let i=Math.max(r[n-1]||0);return e.slice(i,t)}):[]}function _(e){return p?h(e,n):g(e)}return{groupSlides:_}}function V(e,t,n,r,i,a,o){let{align:s,axis:c,direction:l,startIndex:u,loop:d,duration:f,dragFree:p,dragThreshold:m,inViewThreshold:h,slidesToScroll:g,skipSnaps:_,containScroll:v,watchResize:S,watchSlides:C,watchDrag:w,watchFocus:T}=a,E=ne(),j=E.measure(t),V=n.map(E.measure),H=A(c,l),U=H.measureSize(j),he=re(U),ge=D(s,U),W=!d&&!!v,{slideSizes:_e,slideSizesWithGaps:ve,startGap:ye,endGap:be}=pe(H,j,V,n,d||!!v,i),G=me(H,U,g,d,j,V,ye,be,2),{snaps:K,snapsAligned:xe}=oe(H,ge,j,V,G),q=-b(K)+b(ve),{snapsContained:Se,scrollContainLimit:Ce}=P(U,q,xe,v,2),J=W?Se:xe,{limit:Y}=F(q,J,d),X=M(x(J),u,d),we=X.clone(),Te=y(n),Ee=({dragHandler:e,scrollBody:t,scrollBounds:n,options:{loop:r}})=>{r||n.constrain(e.pointerDown()),t.seek()},De=({scrollBody:e,translate:t,location:n,offsetLocation:r,previousLocation:i,scrollLooper:a,slideLooper:o,dragHandler:s,animation:c,eventHandler:l,scrollBounds:u,options:{loop:d}},f)=>{let p=e.settled(),m=!u.shouldConstrain(),h=d?p:p&&m,g=h&&!s.pointerDown();g&&c.stop();let _=n.get()*f+i.get()*(1-f);r.set(_),d&&(a.loop(e.direction()),o.loop()),t.to(r.get()),g&&l.emit(`settle`),h||l.emit(`scroll`)},Oe=k(r,i,()=>Ee(Be),e=>De(Be,e)),ke=.68,Ae=J[X.get()],je=z(Ae),Me=z(Ae),Z=z(Ae),Q=z(Ae),$=ae(je,Z,Me,Q,f,ke),Ne=ce(d,J,q,Y,Q),Pe=le(Oe,X,we,$,Ne,Q,o),Fe=L(Y),Ie=O(),Le=fe(t,n,o,h),{slideRegistry:Re}=se(W,v,J,Ce,G,Te),ze=R(e,n,Re,Pe,$,Ie,o,T),Be={ownerDocument:r,ownerWindow:i,eventHandler:o,containerRect:j,slideRects:V,animation:Oe,axis:H,dragHandler:ee(H,e,r,i,Q,te(H,i),je,Oe,Pe,$,Ne,X,o,he,p,m,_,ke,w),eventStore:Ie,percentOfView:he,index:X,indexPrevious:we,limit:Y,location:je,offsetLocation:Z,previousLocation:Me,options:a,resizeHandler:ie(t,o,i,n,H,S,E),scrollBody:$,scrollBounds:N(Y,Z,Q,$,he),scrollLooper:I(q,Y,Z,[je,Z,Me,Q]),scrollProgress:Fe,scrollSnapList:J.map(Fe.get),scrollSnaps:J,scrollTarget:Ne,scrollTo:Pe,slideLooper:de(H,U,q,_e,ve,K,J,Z,n),slideFocus:ze,slidesHandler:B(t,o,C),slidesInView:Le,slideIndexes:Te,slideRegistry:Re,slidesToScroll:G,target:Q,translate:ue(H,t)};return Be}function H(){let e={},t;function n(e){t=e}function r(t){return e[t]||[]}function i(e){return r(e).forEach(n=>n(t,e)),c}function a(t,n){return e[t]=r(t).concat([n]),c}function o(t,n){return e[t]=r(t).filter(e=>e!==n),c}function s(){e={}}let c={init:n,emit:i,off:o,on:a,clear:s};return c}var U={align:`center`,axis:`x`,container:null,slides:null,containScroll:`trimSnaps`,direction:`ltr`,slidesToScroll:1,inViewThreshold:0,breakpoints:{},dragFree:!1,dragThreshold:10,loop:!1,skipSnaps:!1,duration:25,startIndex:0,active:!0,watchDrag:!0,watchResize:!0,watchSlides:!0,watchFocus:!0};function he(e){function t(e,t){return T(e,t||{})}function n(n){let r=n.breakpoints||{};return t(n,w(r).filter(t=>e.matchMedia(t).matches).map(e=>r[e]).reduce((e,n)=>t(e,n),{}))}function r(t){return t.map(e=>w(e.breakpoints||{})).reduce((e,t)=>e.concat(t),[]).map(e.matchMedia)}return{mergeOptions:t,optionsAtMedia:n,optionsMediaQueries:r}}function ge(e){let t=[];function n(n,r){return t=r.filter(({options:t})=>e.optionsAtMedia(t).active!==!1),t.forEach(t=>t.init(n,e)),r.reduce((e,t)=>Object.assign(e,{[t.name]:t}),{})}function r(){t=t.filter(e=>e.destroy())}return{init:n,destroy:r}}function W(e,t,n){let r=e.ownerDocument,i=r.defaultView,a=he(i),o=ge(a),s=O(),c=H(),{mergeOptions:l,optionsAtMedia:u,optionsMediaQueries:f}=a,{on:p,off:m,emit:h}=c,g=k,_=!1,v,y=l(U,W.globalOptions),b=l(y),x=[],S,C,w;function T(){let{container:t,slides:n}=b;C=(d(t)?e.querySelector(t):t)||e.children[0];let r=d(n)?C.querySelectorAll(n):n;w=[].slice.call(r||C.children)}function E(t){let n=V(e,C,w,r,i,t,c);return t.loop&&!n.slideLooper.canLoop()?E(Object.assign({},t,{loop:!1})):n}function D(e,t){_||(y=l(y,e),b=u(y),x=t||x,T(),v=E(b),f([y,...x.map(({options:e})=>e)]).forEach(e=>s.add(e,`change`,k)),b.active&&(v.translate.to(v.location.get()),v.animation.init(),v.slidesInView.init(),v.slideFocus.init(R),v.eventHandler.init(R),v.resizeHandler.init(R),v.slidesHandler.init(R),v.options.loop&&v.slideLooper.loop(),C.offsetParent&&w.length&&v.dragHandler.init(R),S=o.init(R,x)))}function k(e,t){let n=N();A(),D(l({startIndex:n},e),t),c.emit(`reInit`)}function A(){v.dragHandler.destroy(),v.eventStore.clear(),v.translate.clear(),v.slideLooper.clear(),v.resizeHandler.destroy(),v.slidesHandler.destroy(),v.slidesInView.destroy(),v.animation.destroy(),o.destroy(),s.clear()}function j(){_||(_=!0,s.clear(),A(),c.emit(`destroy`),c.clear())}function M(e,t,n){!b.active||_||(v.scrollBody.useBaseFriction().useDuration(t===!0?0:b.duration),v.scrollTo.index(e,n||0))}function ee(e){M(v.index.add(1).get(),e,-1)}function te(e){M(v.index.add(-1).get(),e,1)}function ne(){return v.index.add(1).get()!==N()}function re(){return v.index.add(-1).get()!==N()}function ie(){return v.scrollSnapList}function ae(){return v.scrollProgress.get(v.offsetLocation.get())}function N(){return v.index.get()}function P(){return v.indexPrevious.get()}function F(){return v.slidesInView.get()}function I(){return v.slidesInView.get(!1)}function L(){return S}function oe(){return v}function se(){return e}function ce(){return C}function le(){return w}let R={canScrollNext:ne,canScrollPrev:re,containerNode:ce,internalEngine:oe,destroy:j,off:m,on:p,emit:h,plugins:L,previousScrollSnap:P,reInit:g,rootNode:se,scrollNext:ee,scrollPrev:te,scrollProgress:ae,scrollSnapList:ie,scrollTo:M,selectedScrollSnap:N,slideNodes:le,slidesInView:F,slidesNotInView:I};return D(t,n),setTimeout(()=>c.emit(`init`),0),R}W.globalOptions=void 0;var ve={active:!0,breakpoints:{},delay:4e3,jump:!1,playOnInit:!0,stopOnFocusIn:!0,stopOnInteraction:!0,stopOnMouseEnter:!1,stopOnLastSnap:!1,rootNode:null};function ye(e,t){let n=e.scrollSnapList();return typeof t==`number`?n.map(()=>t):t(n,e)}function be(e,t){let n=e.rootNode();return t&&t(n)||n}function G(e={}){let t,n,r,i,a=null,o=0,s=!1,c=!1,l=!1,u=!1;function d(a,o){n=a;let{mergeOptions:s,optionsAtMedia:c}=o;if(t=c(s(s(ve,G.globalOptions),e)),n.scrollSnapList().length<=1)return;u=t.jump,r=!1,i=ye(n,t.delay);let{eventStore:l,ownerDocument:d}=n.internalEngine(),f=!!n.internalEngine().options.watchDrag,p=be(n,t.rootNode);l.add(d,`visibilitychange`,_),f&&n.on(`pointerDown`,y),f&&!t.stopOnInteraction&&n.on(`pointerUp`,b),t.stopOnMouseEnter&&l.add(p,`mouseenter`,x),t.stopOnMouseEnter&&!t.stopOnInteraction&&l.add(p,`mouseleave`,S),t.stopOnFocusIn&&n.on(`slideFocusStart`,g),t.stopOnFocusIn&&!t.stopOnInteraction&&l.add(n.containerNode(),`focusout`,h),t.playOnInit&&h()}function f(){n.off(`pointerDown`,y).off(`pointerUp`,b).off(`slideFocusStart`,g),g(),r=!0,s=!1}function p(){let{ownerWindow:e}=n.internalEngine();e.clearTimeout(o),o=e.setTimeout(D,i[n.selectedScrollSnap()]),a=new Date().getTime(),n.emit(`autoplay:timerset`)}function m(){let{ownerWindow:e}=n.internalEngine();e.clearTimeout(o),o=0,a=null,n.emit(`autoplay:timerstopped`)}function h(){if(!r){if(v()){l=!0;return}s||n.emit(`autoplay:play`),p(),s=!0}}function g(){r||(s&&n.emit(`autoplay:stop`),m(),s=!1)}function _(){if(v())return l=s,g();l&&h()}function v(){let{ownerDocument:e}=n.internalEngine();return e.visibilityState===`hidden`}function y(){c||g()}function b(){c||h()}function x(){c=!0,g()}function S(){c=!1,h()}function C(e){e!==void 0&&(u=e),h()}function w(){s&&g()}function T(){s&&h()}function E(){return s}function D(){let{index:e}=n.internalEngine(),r=e.clone().add(1).get(),i=n.scrollSnapList().length-1,a=t.stopOnLastSnap&&r===i;if(n.canScrollNext()?n.scrollNext(u):n.scrollTo(0,u),n.emit(`autoplay:select`),a)return g();h()}function O(){return a?i[n.selectedScrollSnap()]-(new Date().getTime()-a):null}return{name:`autoplay`,options:e,init:d,destroy:f,play:C,stop:w,reset:T,isPlaying:E,timeUntilNext:O}}G.globalOptions=void 0;

/* Bootstrap: identical to BannerCarousel props { options: { loop: true }, autoplay: true, autoplayIntervalMs: 5000 } */
(function () {
  const root = document.querySelector('.embla');
  const slides = Array.prototype.slice.call(root.querySelectorAll('.embla__slide'));
  const embla = W(root, { loop: true }, [G({ delay: 5000, stopOnInteraction: false })]);
  const sync = () => {
    const selected = embla.selectedScrollSnap();
    slides.forEach((slide, index) => {
      slide.className = 'embla__slide ' + (index === selected ? 'is-active' : 'is-inactive');
    });
  };
  embla.on('select', sync);
  sync();
  window.embla = embla;

  // 触控端：banner 上的滑动只用于轮播，不映射到主站蒙版
  const keepTouchLocal = (event) => event.stopPropagation();
  root.addEventListener('touchstart', keepTouchLocal, { passive: true });
  root.addEventListener('touchmove', keepTouchLocal, { passive: false });

  // 滚轮 / 触控板交互：
  //  - 触控板双指横向滑动（连续小 delta）→ 逐帧模拟「按住左键拖动」，banner 跟手，停手后由 Embla 吸附；
  //  - 离散鼠标滚轮 / Shift+滚轮（大 delta 或行模式）→ 等同「上一页 / 下一页」按钮，一次输入只翻一页；
  //  - 纯竖向滚轮仍交给主站蒙版，横向事件阻止冒泡以免映射蒙版。
  (function () {
    const DRAG = 'drag';
    const BUTTON = 'button';
    let mode = null;
    let lastWheelAt = 0;
    let buttonConsumed = false;
    let wheelAccum = 0;
    let padTimer = 0;
    let dragActive = false;
    let cursorX = 0;
    let cursorY = 0;
    let endTimer = 0;

    const makeMouseEvent = (type, x, y) => new MouseEvent(type, {
      bubbles: true, cancelable: true, view: window,
      button: 0, buttons: type === 'mouseup' ? 0 : 1,
      clientX: x, clientY: y
    });

    const startDrag = () => {
      const rect = root.getBoundingClientRect();
      cursorX = rect.left + rect.width / 2;
      cursorY = rect.top + rect.height / 2;
      dragActive = true;
      root.dispatchEvent(makeMouseEvent('mousedown', cursorX, cursorY));
    };

    const moveDrag = (delta) => {
      cursorX -= delta; // deltaX>0（向右滚）等价于手指向左拖，内容向左
      document.dispatchEvent(makeMouseEvent('mousemove', cursorX, cursorY));
    };

    const endDrag = () => {
      if (!dragActive) return;
      dragActive = false;
      document.dispatchEvent(makeMouseEvent('mouseup', cursorX, cursorY));
    };

    // 手动翻页后重置 5s 自动播放计时，让下一次自动切换从翻页时刻重新算
    const resetAutoplay = () => {
      const ap = embla.plugins().autoplay;
      if (!ap) return;
      if (ap.isPlaying && ap.isPlaying()) ap.reset();
      else if (ap.play) ap.play();
    };

    root.addEventListener('wheel', (event) => {
      const unit = event.deltaMode === 1 ? 16 : (event.deltaMode === 2 ? window.innerHeight : 1);
      const deltaX = event.deltaX * unit;
      const deltaY = event.deltaY * unit;
      const horizontal = event.shiftKey && !deltaX ? deltaY : deltaX;
      if (!horizontal) return;
      // 纯竖向滚动保留给蒙版
      if (!event.shiftKey && Math.abs(deltaX) <= Math.abs(deltaY)) return;
      event.preventDefault();
      event.stopPropagation();

      const now = performance.now();
      const gap = now - lastWheelAt;
      lastWheelAt = now;
      // 触控板按「累计位移」翻页，不按时间拆手势：一次滑动内部的间隔抖动
      // 若用时间阈值拆成两次，会各翻一页 = 偶数页，2 页轮播看起来就是没翻。
      const nextMode = (event.deltaMode !== 0 || Math.abs(horizontal) >= 60) ? BUTTON : DRAG;
      if (nextMode !== mode) {
        mode = nextMode;
        buttonConsumed = false;
        wheelAccum = 0;
        clearTimeout(padTimer); // 切到滚轮时取消触控板待翻页
        endDrag();
      }

      if (mode === DRAG) {
        // 触控板：累计本次滑动位移，但不立即翻页；手指抬起（wheel 静默 80ms）后
        // 再按净位移翻且只翻一页，避免滑动过程中的抖动导致一次翻多页。
        wheelAccum += horizontal;
        clearTimeout(padTimer);
        padTimer = setTimeout(() => {
          const total = wheelAccum;
          wheelAccum = 0;
          if (Math.abs(total) < 30) return; // 位移太小视为抖动，不翻
          if (total > 0) embla.scrollNext(); else embla.scrollPrev();
          resetAutoplay();
        }, 80);
      } else {
        // 鼠标滚轮：一次连续手势（180ms 内）只翻一页
        if (gap > 180) buttonConsumed = false;
        // 翻页按钮语义：一次连续滚动手势只走一页，吞掉同一次滚动的余波
        if (buttonConsumed) return;
        buttonConsumed = true;
        if (horizontal > 0) embla.scrollNext(); else embla.scrollPrev();
        resetAutoplay();
      }
    }, { passive: false });

    window.addEventListener('blur', endDrag);
  })();

  // Embla 默认 dragFree:false，拖拽结束后的 click 不会被引擎拦截。
  // 这里只做「拖拽 / 单击」判定并拦截误触跳转，不改引擎与拖拽参数，保持原有手感。
  let pressed = false;
  let dragged = false;
  let startX = 0;
  let startY = 0;
  let resetTimer = 0;
  let slideChanged = false;
  let heldTimer = 0;      // 鼠标长按连翻定时器
  let heldCount = 0;      // 本次按住已连翻页数
  let holdDelayTimer = 0; // 长按判定延迟：单击不翻页，避免吃掉 morph 跳转
  const HOLD_DELAY = 250; // 单击一般在 100-150ms 内松开，250ms 才算长按
  const DRAG_SLOP = 6;

  // 手动翻页后重置 5s 自动播放计时
  const resetAutoplayForHold = () => {
    const ap = embla.plugins().autoplay;
    if (!ap) return;
    if (ap.isPlaying && ap.isPlaying()) ap.reset();
    else if (ap.play) ap.play();
  };

  const stopHold = () => {
    clearTimeout(holdDelayTimer);
    holdDelayTimer = 0;
    clearInterval(heldTimer);
    heldTimer = 0;
  };

  const resetDragState = () => {
    dragged = false;
    slideChanged = false;
  };

  root.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pressed = true;
    resetDragState();
    startX = event.clientX;
    startY = event.clientY;
    clearTimeout(resetTimer);
    // 鼠标左键按住超过 250ms 才算长按，之后每 50ms 翻一页，松开或拖拽即停；
    // 短按（单击）不翻页，才能正常触发 morph 跳转；触屏不启用（交给 Embla 拖拽）
    if (event.pointerType === 'mouse' && event.button === 0) {
      stopHold();
      heldCount = 0;
      holdDelayTimer = setTimeout(() => {
        holdDelayTimer = 0;
        heldTimer = setInterval(() => {
          if (!pressed || dragged) { stopHold(); return; }
          embla.scrollNext();
          heldCount++;
          resetAutoplayForHold();
        }, 50);
      }, HOLD_DELAY);
    }
  }, { passive: true });

  window.addEventListener('pointermove', (event) => {
    if (!pressed) return;
    if (Math.hypot(event.clientX - startX, event.clientY - startY) > DRAG_SLOP) {
      if (!dragged) stopHold(); // 一旦判定为拖拽，立即停止长按连翻
      dragged = true;
    }
  }, { passive: true });

  const release = () => {
    if (!pressed) return;
    pressed = false;
    stopHold();
    // click 在 pointerup 之后触发，先保留标记，再兜底清理
    resetTimer = setTimeout(resetDragState, 400);
  };

  embla.on('pointerDown', () => { slideChanged = false; });
  embla.on('select', () => { if (pressed) slideChanged = true; });
  embla.on('pointerUp', release);
  window.addEventListener('pointerup', release, { passive: true });
  window.addEventListener('pointercancel', release, { passive: true });

  root.addEventListener('click', (event) => {
    if (!dragged && !slideChanged) return;
    event.preventDefault();
    event.stopPropagation();
    resetDragState();
    clearTimeout(resetTimer);
  }, true);

  // 真实单击 banner 页：复用蒙版按钮的「一镜到底」转场（拖拽/切页已被上面的捕获监听拦截）
  root.querySelectorAll('.embla__slide__main').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const href = link.getAttribute('href');
      if (!href || typeof window.morphTo !== 'function') return;
      event.preventDefault();
      window.morphTo(link, href);
    });
  });
})();

/* banner 顶部间距跟随蒙版展开进度：15px -> 30px；蒙版接近顶部时自动撑满 */
(function () {
  const banner = document.querySelector('.embla');
  const mask = document.getElementById('mask');
  const cfg = (typeof config !== 'undefined' && config && typeof config === 'object') ? config : null;
  if (cfg) cfg.stepSize = 50;
  const applyTop = () => {
    if (cfg) {
      const max = cfg.maxHeight || window.innerHeight;
      if (cfg.targetHeight >= max - 40) cfg.targetHeight = max;
      if (cfg.currentHeight >= max - 1) cfg.currentHeight = max;
    }
    const ratio = Math.max(0, Math.min(1, (parseFloat(mask.style.height) || 0) / (window.innerHeight || 1)));
    banner.style.top = (15 + 15 * ratio).toFixed(2) + 'px';
    requestAnimationFrame(applyTop);
  };
  applyTop();
})();
