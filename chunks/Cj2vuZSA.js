import{r as pe,c as Ni,o as un,a as Er,w as yn,g as W,S as fo,b as Ii,d as Mt,e as Dt,f as Se,h as Pa,n as yt,i as $t,j as rr,_ as tt,m as uc,k as Je,l as ee,p as Xn,u as Ve,q as rt,s as Pd,t as Ru,v as Cr,x as tl,y as Ys,F as wo,z as Pu,A as Iu,C as n0,B as i0,D as r0,E as s0,T as o0,G as a0,P as l0}from"./index-Buu0yCLc.js";const c0=(r="")=>{if(typeof r!="string")return()=>r;const e=r.split(/({.*?})/);return t=>e.map(n=>n.startsWith("{")&&n.endsWith("}")?t[n.slice(1,-1)]??n:n).join("")},Oi=pe(null),kf=pe({}),bn=(r,e={})=>{const t=kf.value[r];return t?c0(t)(e):""};var u0="1.3.11";function Bf(r,e,t){return Math.max(r,Math.min(e,t))}function d0(r,e,t){return(1-t)*r+t*e}function h0(r,e,t,n){return d0(r,e,1-Math.exp(-t*n))}function f0(r,e){return(r%e+e)%e}var p0=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const t=Bf(0,this.currentTime/this.duration,1);e=t>=1;const n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=h0(this.value,this.to,this.lerp*60,r),Math.round(this.value)===this.to&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};function m0(r,e){let t;return function(...n){let i=this;clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(i,n)},e)}}var g0=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){this.wrapper=r,this.content=e,t&&(this.debouncedResize=m0(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize,!1)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},zf=class{events={};emit(r,...e){let t=this.events[r]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(r,e){return this.events[r]?.push(e)||(this.events[r]=[e]),()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},Id=100/6,Fi={passive:!1},x0=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Fi),this.element.addEventListener("touchstart",this.onTouchStart,Fi),this.element.addEventListener("touchmove",this.onTouchMove,Fi),this.element.addEventListener("touchend",this.onTouchEnd,Fi)}touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new zf;on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,Fi),this.element.removeEventListener("touchstart",this.onTouchStart,Fi),this.element.removeEventListener("touchmove",this.onTouchMove,Fi),this.element.removeEventListener("touchend",this.onTouchEnd,Fi)}onTouchStart=r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})};onTouchMove=r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})};onTouchEnd=r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})};onWheel=r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r;const i=n===1?Id:n===2?this.window.width:1,s=n===1?Id:n===2?this.window.height:1;e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Ld=r=>Math.min(1,1.001-Math.pow(2,-10*r)),_0=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;__rafID=null;isTouching;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new p0;emitter=new zf;dimensions;virtualScroll;constructor({wrapper:r=window,content:e=document.documentElement,eventsTarget:t=r,smoothWheel:n=!0,syncTouch:i=!1,syncTouchLerp:s=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:f=!1,orientation:a="vertical",gestureOrientation:d=a==="horizontal"?"both":"vertical",touchMultiplier:h=1,wheelMultiplier:m=1,autoResize:x=!0,prevent:g,virtualScroll:p,overscroll:v=!0,autoRaf:_=!1,anchors:M=!1,autoToggle:E=!1,allowNestedScroll:T=!1,__experimental__naiveDimensions:C=!1}={}){window.lenisVersion=u0,(!r||r===document.documentElement)&&(r=window),typeof l=="number"&&typeof c!="function"?c=Ld:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:r,content:e,eventsTarget:t,smoothWheel:n,syncTouch:i,syncTouchLerp:s,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:f,gestureOrientation:d,orientation:a,touchMultiplier:h,wheelMultiplier:m,autoResize:x,prevent:g,virtualScroll:p,overscroll:v,autoRaf:_,anchors:M,autoToggle:E,allowNestedScroll:T,__experimental__naiveDimensions:C},this.dimensions=new g0(r,e,{autoResize:x}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.addEventListener("click",this.onClick,!1),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown,!1),this.virtualScroll=new x0(t,{touchMultiplier:h,wheelMultiplier:m}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&this.rootElement.addEventListener("transitionend",this.onTransitionEnd,{passive:!0}),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown,!1),this.options.anchors&&this.options.wrapper===window&&this.options.wrapper.removeEventListener("click",this.onClick,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this.__rafID&&cancelAnimationFrame(this.__rafID)}on(r,e){return this.emitter.on(r,e)}off(r,e){return this.emitter.off(r,e)}onScrollEnd=r=>{r instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&r.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};onTransitionEnd=r=>{if(r.propertyName.includes("overflow")){const e=this.isHorizontal?"overflow-x":"overflow-y",t=getComputedStyle(this.rootElement)[e];["hidden","clip"].includes(t)?this.internalStop():this.internalStart()}};setScroll(r){this.isHorizontal?this.options.wrapper.scrollTo({left:r,behavior:"instant"}):this.options.wrapper.scrollTo({top:r,behavior:"instant"})}onClick=r=>{const t=r.composedPath().find(n=>n instanceof HTMLAnchorElement&&(n.getAttribute("href")?.startsWith("#")||n.getAttribute("href")?.startsWith("/#")||n.getAttribute("href")?.startsWith("./#")));if(t){const n=t.getAttribute("href");if(n){const i=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0;let s=`#${n.split("#")[1]}`;["#","/#","./#","#top","/#top","./#top"].includes(n)&&(s=0),this.scrollTo(s,i)}}};onPointerDown=r=>{r.button===1&&this.reset()};onVirtualScroll=r=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(r)===!1)return;const{deltaX:e,deltaY:t,event:n}=r;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:t,event:n}),n.ctrlKey||n.lenisStopPropagation)return;const i=n.type.includes("touch"),s=n.type.includes("wheel");this.isTouching=n.type==="touchstart"||n.type==="touchmove";const o=e===0&&t===0;if(this.options.syncTouch&&i&&n.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}const c=this.options.gestureOrientation==="vertical"&&t===0||this.options.gestureOrientation==="horizontal"&&e===0;if(o||c)return;let u=n.composedPath();u=u.slice(0,u.indexOf(this.rootElement));const f=this.options.prevent;if(u.find(g=>g instanceof HTMLElement&&(typeof f=="function"&&f?.(g)||g.hasAttribute?.("data-lenis-prevent")||i&&g.hasAttribute?.("data-lenis-prevent-touch")||s&&g.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.checkNestedScroll(g,{deltaX:e,deltaY:t}))))return;if(this.isStopped||this.isLocked){n.cancelable&&n.preventDefault();return}if(!(this.options.syncTouch&&i||this.options.smoothWheel&&s)){this.isScrolling="native",this.animate.stop(),n.lenisStopPropagation=!0;return}let d=t;this.options.gestureOrientation==="both"?d=Math.abs(t)>Math.abs(e)?t:e:this.options.gestureOrientation==="horizontal"&&(d=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&t>0||this.animatedScroll===this.limit&&t<0))&&(n.lenisStopPropagation=!0),n.cancelable&&n.preventDefault();const h=i&&this.options.syncTouch,x=i&&n.type==="touchend";x&&(d=Math.sign(this.velocity)*Math.pow(Math.abs(this.velocity),this.options.touchInertiaExponent)),this.scrollTo(this.targetScroll+d,{programmatic:!1,...h?{lerp:x?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const r=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-r,this.direction=Math.sign(this.animatedScroll-r),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=r=>{const e=r-(this.time||r);this.time=r,this.animate.advance(e*.001),this.options.autoRaf&&(this.__rafID=requestAnimationFrame(this.raf))};scrollTo(r,{offset:e=0,immediate:t=!1,lock:n=!1,duration:i=this.options.duration,easing:s=this.options.easing,lerp:o=this.options.lerp,onStart:l,onComplete:c,force:u=!1,programmatic:f=!0,userData:a}={}){if(!((this.isStopped||this.isLocked)&&!u)){if(typeof r=="string"&&["top","left","start"].includes(r))r=0;else if(typeof r=="string"&&["bottom","right","end"].includes(r))r=this.limit;else{let d;if(typeof r=="string"?d=document.querySelector(r):r instanceof HTMLElement&&r?.nodeType&&(d=r),d){if(this.options.wrapper!==window){const m=this.rootElement.getBoundingClientRect();e-=this.isHorizontal?m.left:m.top}const h=d.getBoundingClientRect();r=(this.isHorizontal?h.left:h.top)+this.animatedScroll}}if(typeof r=="number"){if(r+=e,r=Math.round(r),this.options.infinite){if(f){this.targetScroll=this.animatedScroll=this.scroll;const d=r-this.animatedScroll;d>this.limit/2?r=r-this.limit:d<-this.limit/2&&(r=r+this.limit)}}else r=Bf(0,r,this.limit);if(r===this.targetScroll){l?.(this),c?.(this);return}if(this.userData=a??{},t){this.animatedScroll=this.targetScroll=r,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}f||(this.targetScroll=r),typeof i=="number"&&typeof s!="function"?s=Ld:typeof s=="function"&&typeof i!="number"&&(i=1),this.animate.fromTo(this.animatedScroll,r,{duration:i,easing:s,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",l?.(this)},onUpdate:(d,h)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=d-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=d,this.setScroll(this.scroll),f&&(this.targetScroll=d),h||this.emit(),h&&(this.reset(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}checkNestedScroll(r,{deltaX:e,deltaY:t}){const n=Date.now(),i=r._lenis??={};let s,o,l,c,u,f,a,d;const h=this.options.gestureOrientation;if(n-(i.time??0)>2e3){i.time=Date.now();const E=window.getComputedStyle(r);i.computedStyle=E;const T=E.overflowX,C=E.overflowY;if(s=["auto","overlay","scroll"].includes(T),o=["auto","overlay","scroll"].includes(C),i.hasOverflowX=s,i.hasOverflowY=o,!s&&!o||h==="vertical"&&!o||h==="horizontal"&&!s)return!1;u=r.scrollWidth,f=r.scrollHeight,a=r.clientWidth,d=r.clientHeight,l=u>a,c=f>d,i.isScrollableX=l,i.isScrollableY=c,i.scrollWidth=u,i.scrollHeight=f,i.clientWidth=a,i.clientHeight=d}else l=i.isScrollableX,c=i.isScrollableY,s=i.hasOverflowX,o=i.hasOverflowY,u=i.scrollWidth,f=i.scrollHeight,a=i.clientWidth,d=i.clientHeight;if(!s&&!o||!l&&!c||h==="vertical"&&(!o||!c)||h==="horizontal"&&(!s||!l))return!1;let m;if(h==="horizontal")m="x";else if(h==="vertical")m="y";else{const E=e!==0,T=t!==0;E&&s&&l&&(m="x"),T&&o&&c&&(m="y")}if(!m)return!1;let x,g,p,v,_;if(m==="x")x=r.scrollLeft,g=u-a,p=e,v=s,_=l;else if(m==="y")x=r.scrollTop,g=f-d,p=t,v=o,_=c;else return!1;return(p>0?x<g:x>0)&&v&&_}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const r=this.options.wrapper;return this.isHorizontal?r.scrollX??r.scrollLeft:r.scrollY??r.scrollTop}get scroll(){return this.options.infinite?f0(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(r){this._isScrolling!==r&&(this._isScrolling=r,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(r){this._isStopped!==r&&(this._isStopped=r,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(r){this._isLocked!==r&&(this._isLocked=r,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get className(){let r="lenis";return this.options.autoToggle&&(r+=" lenis-autoToggle"),this.isStopped&&(r+=" lenis-stopped"),this.isLocked&&(r+=" lenis-locked"),this.isScrolling&&(r+=" lenis-scrolling"),this.isScrolling==="smooth"&&(r+=" lenis-smooth"),r}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};const ts=pe(typeof window<"u"?window.location.pathname:"/"),v0=r=>r.match(/^\/project\/([^/]+)$/),nn=Ni(()=>{const r=v0(ts.value);return r?r[1]:null}),$s=Ni(()=>nn.value!==null&&!tr.value),Dd=pe(null),y0=Ni(()=>(nn.value&&(Dd.value=nn.value),Dd.value));let Nd=!1;function b0(){if(Nd||typeof window>"u")return;Nd=!0;const r=e=>{const t=history[e];history[e]=function(...n){t.apply(this,n),queueMicrotask(()=>{window.dispatchEvent(new Event("route-change"))})}};r("pushState"),r("replaceState")}function S0(){const r=()=>{const e=window.location.pathname;e!==ts.value&&(ts.value=e)};return un(()=>{b0(),r(),window.addEventListener("popstate",r),window.addEventListener("route-change",r)}),Er(()=>{window.removeEventListener("popstate",r),window.removeEventListener("route-change",r)}),{path:ts,projectId:nn,recentProjectId:y0}}const A0=500,tr=pe(!1);let dr=null;const M0=()=>(yn(nn,(r,e,t)=>{!(e===null&&r!==null)&&!(e!==null&&r===null)||(dr&&(clearTimeout(dr),dr=null),tr.value=!0,dr=setTimeout(()=>{tr.value=!1,dr=null},A0),t(()=>{dr&&clearTimeout(dr)}))}),{isTransitioning:tr}),Ct=pe(null);pe(null);const dc=pe(0),fl=()=>{fo.update()},T0=()=>{const r=t=>{const n=Ct.value;n&&(n.isScrolling==="smooth"&&Math.abs(n.velocity)>0&&(dc.value=Math.min(Math.abs(n.velocity*.75)||0,1)),n.raf(t*1e3))},e=()=>{Ct.value&&(Ct.value.destroy(),Ct.value.off("scroll",fl)),Ct.value=new _0({lerp:.08}),Ct.value.on("scroll",fl)};un(()=>{W.ticker.add(r),W.ticker.lagSmoothing(0),e()}),yn(tr,t=>{t?(Ct.value?.stop(),fo.clearScrollMemory()):(Ct.value?.start(),fo.update())}),Er(()=>{W.ticker.remove(r),Ct.value?.off("scroll",fl),Ct.value?.destroy(),Ct.value=null})};class Lu{events={};on(e,t){this.events[e]||(this.events[e]=[]),this.events[e].push(t)}once(e,t){const n=i=>{t(i),this.off(e,n)};this.on(e,n)}emit(e,t){this.events[e]?.forEach(n=>n(t||{}))}off(e,t){this.events[e]&&(this.events[e]=this.events[e].filter(n=>n!==t))}destroyEmitter(){this.events={}}}const Yn={sm:480,md:840,lg:1024,xl:1280},w0=["xl","lg","md","sm"],E0=r=>w0.find(e=>r>=Yn[e])||"sm";class C0 extends Lu{width;height;pixelRatio;breakpoint;visible;aspectRatio;isLandscape;resizeObserver;constructor(){super(),this.width=0,this.height=0,this.aspectRatio=0,this.pixelRatio=1,this.breakpoint="md",this.visible=!0,this.isLandscape=!1,this.resizeObserver=null,this.resize(),this.init()}init(){this.resizeObserver=new ResizeObserver(()=>{this.resize()}),this.resizeObserver.observe(document.documentElement),window.addEventListener("visibilitychange",this.visibilityChange.bind(this)),this.resize()}visibilityChange(){this.visible=document.visibilityState==="visible",this.visible?this.emit("show"):this.emit("hide")}matchMedia(e){const t=["sm","md","lg","xl"],n=t.indexOf(this.breakpoint),i=t.indexOf(e);return n>=i}setViewportUnits(){document.documentElement.style.setProperty("--vh",.01*window.innerHeight+"px"),document.documentElement.style.setProperty("--dvh",.01*window.innerHeight+"px"),document.documentElement.style.setProperty("--svh",.01*document.documentElement.clientHeight+"px"),document.documentElement.style.setProperty("--lvh","1vh"),document.documentElement.style.setProperty("--vw",.01*window.innerWidth+"px"),document.documentElement.style.setProperty("--dvw",.01*window.innerWidth+"px"),document.documentElement.style.setProperty("--svw",.01*document.documentElement.clientWidth+"px"),document.documentElement.style.setProperty("--lvw","1vw")}resize(){this.width=Math.max(window.innerWidth,document.documentElement.clientWidth),this.height=window.innerHeight,this.aspectRatio=this.width/this.height,this.pixelRatio=Math.min(window.devicePixelRatio,2),this.setViewportUnits(),this.breakpoint=E0(this.width),this.emit("resize",{width:this.width,height:this.height,pixelRatio:this.pixelRatio}),this.isLandscape=window.matchMedia("(orientation: landscape)").matches}destroy(){this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=null),window.removeEventListener("visibilitychange",this.visibilityChange.bind(this))}}const bt=new C0,Vf=({onUpdate:r}={})=>{let e=null;const t=pe(!1),n=pe(!1),i=()=>{if(e||(e=typeof window<"u"?document.querySelector("#about"):null),e){const s=e.getBoundingClientRect(),o=bt.isLandscape,l=s.top-(o?bt.height*.225:0)<0,c=s.bottom-36<0;n.value=l,t.value=l&&!c,typeof r=="function"&&r(e,s,l)}};return Ii(s=>{Ct.value&&Ct.value.on("scroll",i),s(()=>{Ct.value&&Ct.value.off("scroll",i)})}),{isDarkTheme:t,hasScrolledIntoView:n}},R0=Mt({__name:"ButtonWrapper",props:{renderAs:{},variant:{},rounded:{type:Boolean}},setup(r){const e=r,t=Ni(()=>["button-wrapper",{[`button-wrapper-${e.variant}`]:e.variant!==void 0},{"button-wrapper-rounded":e.rounded}]);return(n,i)=>(Se(),Dt(Pa(e.renderAs??"button"),{class:yt(t.value)},{default:$t(()=>[rr(n.$slots,"default",{},void 0,!0)]),_:3},8,["class"]))}}),P0=tt(R0,[["__scopeId","data-v-8f5c0673"]]),I0=Mt({__name:"ButtonRound",props:{size:{}},setup(r){const e=r,t=Ni(()=>["button-round",`button-round-size-${e.size??"md"}`,"children-unclickable"]);return(n,i)=>(Se(),Dt(P0,uc(e,{rounded:"",class:t.value}),{default:$t(()=>[rr(n.$slots,"default",{},void 0,!0)]),_:3},16,["class"]))}}),nl=tt(I0,[["__scopeId","data-v-801e9213"]]),L0={},D0={overflow:"visible",viewBox:"0 0 256 256",fill:"none",xmlns:"http://www.w3.org/2000/svg"};function N0(r,e){return Se(),Je("svg",D0,[...e[0]||(e[0]=[ee("path",{d:"M87 18L197 126.41L87 237",stroke:"var(--icon-color)","stroke-width":"var(--stroke-width, var(--stroke-lg))","vector-effect":"non-scaling-stroke","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])])}const Hf=tt(L0,[["render",N0]]),U0=(r,e,t)=>r+(e-r)*t,ls=(r,e,t)=>r+(e-r)*t,Gf=(r,e,t)=>Math.max(e,Math.min(r,t));var Cs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},pl={};/*!
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */var Ud;function O0(){return Ud||(Ud=1,(function(r){(function(){var e=function(){this.init()};e.prototype={init:function(){var a=this||t;return a._counter=1e3,a._html5AudioPool=[],a.html5PoolSize=10,a._codecs={},a._howls=[],a._muted=!1,a._volume=1,a._canPlayEvent="canplaythrough",a._navigator=typeof window<"u"&&window.navigator?window.navigator:null,a.masterGain=null,a.noAudio=!1,a.usingWebAudio=!0,a.autoSuspend=!0,a.ctx=null,a.autoUnlock=!0,a._setup(),a},volume:function(a){var d=this||t;if(a=parseFloat(a),d.ctx||f(),typeof a<"u"&&a>=0&&a<=1){if(d._volume=a,d._muted)return d;d.usingWebAudio&&d.masterGain.gain.setValueAtTime(a,t.ctx.currentTime);for(var h=0;h<d._howls.length;h++)if(!d._howls[h]._webAudio)for(var m=d._howls[h]._getSoundIds(),x=0;x<m.length;x++){var g=d._howls[h]._soundById(m[x]);g&&g._node&&(g._node.volume=g._volume*a)}return d}return d._volume},mute:function(a){var d=this||t;d.ctx||f(),d._muted=a,d.usingWebAudio&&d.masterGain.gain.setValueAtTime(a?0:d._volume,t.ctx.currentTime);for(var h=0;h<d._howls.length;h++)if(!d._howls[h]._webAudio)for(var m=d._howls[h]._getSoundIds(),x=0;x<m.length;x++){var g=d._howls[h]._soundById(m[x]);g&&g._node&&(g._node.muted=a?!0:g._muted)}return d},stop:function(){for(var a=this||t,d=0;d<a._howls.length;d++)a._howls[d].stop();return a},unload:function(){for(var a=this||t,d=a._howls.length-1;d>=0;d--)a._howls[d].unload();return a.usingWebAudio&&a.ctx&&typeof a.ctx.close<"u"&&(a.ctx.close(),a.ctx=null,f()),a},codecs:function(a){return(this||t)._codecs[a.replace(/^x-/,"")]},_setup:function(){var a=this||t;if(a.state=a.ctx&&a.ctx.state||"suspended",a._autoSuspend(),!a.usingWebAudio)if(typeof Audio<"u")try{var d=new Audio;typeof d.oncanplaythrough>"u"&&(a._canPlayEvent="canplay")}catch{a.noAudio=!0}else a.noAudio=!0;try{var d=new Audio;d.muted&&(a.noAudio=!0)}catch{}return a.noAudio||a._setupCodecs(),a},_setupCodecs:function(){var a=this||t,d=null;try{d=typeof Audio<"u"?new Audio:null}catch{return a}if(!d||typeof d.canPlayType!="function")return a;var h=d.canPlayType("audio/mpeg;").replace(/^no$/,""),m=a._navigator?a._navigator.userAgent:"",x=m.match(/OPR\/(\d+)/g),g=x&&parseInt(x[0].split("/")[1],10)<33,p=m.indexOf("Safari")!==-1&&m.indexOf("Chrome")===-1,v=m.match(/Version\/(.*?) /),_=p&&v&&parseInt(v[1],10)<15;return a._codecs={mp3:!!(!g&&(h||d.canPlayType("audio/mp3;").replace(/^no$/,""))),mpeg:!!h,opus:!!d.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(d.canPlayType('audio/wav; codecs="1"')||d.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;")||d.canPlayType("audio/m4a;")||d.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(d.canPlayType("audio/x-m4b;")||d.canPlayType("audio/m4b;")||d.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(d.canPlayType("audio/x-mp4;")||d.canPlayType("audio/mp4;")||d.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!!(!_&&d.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!!(!_&&d.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!d.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(d.canPlayType("audio/x-flac;")||d.canPlayType("audio/flac;")).replace(/^no$/,"")},a},_unlockAudio:function(){var a=this||t;if(!(a._audioUnlocked||!a.ctx)){a._audioUnlocked=!1,a.autoUnlock=!1,!a._mobileUnloaded&&a.ctx.sampleRate!==44100&&(a._mobileUnloaded=!0,a.unload()),a._scratchBuffer=a.ctx.createBuffer(1,1,22050);var d=function(h){for(;a._html5AudioPool.length<a.html5PoolSize;)try{var m=new Audio;m._unlocked=!0,a._releaseHtml5Audio(m)}catch{a.noAudio=!0;break}for(var x=0;x<a._howls.length;x++)if(!a._howls[x]._webAudio)for(var g=a._howls[x]._getSoundIds(),p=0;p<g.length;p++){var v=a._howls[x]._soundById(g[p]);v&&v._node&&!v._node._unlocked&&(v._node._unlocked=!0,v._node.load())}a._autoResume();var _=a.ctx.createBufferSource();_.buffer=a._scratchBuffer,_.connect(a.ctx.destination),typeof _.start>"u"?_.noteOn(0):_.start(0),typeof a.ctx.resume=="function"&&a.ctx.resume(),_.onended=function(){_.disconnect(0),a._audioUnlocked=!0,document.removeEventListener("touchstart",d,!0),document.removeEventListener("touchend",d,!0),document.removeEventListener("click",d,!0),document.removeEventListener("keydown",d,!0);for(var M=0;M<a._howls.length;M++)a._howls[M]._emit("unlock")}};return document.addEventListener("touchstart",d,!0),document.addEventListener("touchend",d,!0),document.addEventListener("click",d,!0),document.addEventListener("keydown",d,!0),a}},_obtainHtml5Audio:function(){var a=this||t;if(a._html5AudioPool.length)return a._html5AudioPool.pop();var d=new Audio().play();return d&&typeof Promise<"u"&&(d instanceof Promise||typeof d.then=="function")&&d.catch(function(){console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")}),new Audio},_releaseHtml5Audio:function(a){var d=this||t;return a._unlocked&&d._html5AudioPool.push(a),d},_autoSuspend:function(){var a=this;if(!(!a.autoSuspend||!a.ctx||typeof a.ctx.suspend>"u"||!t.usingWebAudio)){for(var d=0;d<a._howls.length;d++)if(a._howls[d]._webAudio){for(var h=0;h<a._howls[d]._sounds.length;h++)if(!a._howls[d]._sounds[h]._paused)return a}return a._suspendTimer&&clearTimeout(a._suspendTimer),a._suspendTimer=setTimeout(function(){if(a.autoSuspend){a._suspendTimer=null,a.state="suspending";var m=function(){a.state="suspended",a._resumeAfterSuspend&&(delete a._resumeAfterSuspend,a._autoResume())};a.ctx.suspend().then(m,m)}},3e4),a}},_autoResume:function(){var a=this;if(!(!a.ctx||typeof a.ctx.resume>"u"||!t.usingWebAudio))return a.state==="running"&&a.ctx.state!=="interrupted"&&a._suspendTimer?(clearTimeout(a._suspendTimer),a._suspendTimer=null):a.state==="suspended"||a.state==="running"&&a.ctx.state==="interrupted"?(a.ctx.resume().then(function(){a.state="running";for(var d=0;d<a._howls.length;d++)a._howls[d]._emit("resume")}),a._suspendTimer&&(clearTimeout(a._suspendTimer),a._suspendTimer=null)):a.state==="suspending"&&(a._resumeAfterSuspend=!0),a}};var t=new e,n=function(a){var d=this;if(!a.src||a.src.length===0){console.error("An array of source files must be passed with any new Howl.");return}d.init(a)};n.prototype={init:function(a){var d=this;return t.ctx||f(),d._autoplay=a.autoplay||!1,d._format=typeof a.format!="string"?a.format:[a.format],d._html5=a.html5||!1,d._muted=a.mute||!1,d._loop=a.loop||!1,d._pool=a.pool||5,d._preload=typeof a.preload=="boolean"||a.preload==="metadata"?a.preload:!0,d._rate=a.rate||1,d._sprite=a.sprite||{},d._src=typeof a.src!="string"?a.src:[a.src],d._volume=a.volume!==void 0?a.volume:1,d._xhr={method:a.xhr&&a.xhr.method?a.xhr.method:"GET",headers:a.xhr&&a.xhr.headers?a.xhr.headers:null,withCredentials:a.xhr&&a.xhr.withCredentials?a.xhr.withCredentials:!1},d._duration=0,d._state="unloaded",d._sounds=[],d._endTimers={},d._queue=[],d._playLock=!1,d._onend=a.onend?[{fn:a.onend}]:[],d._onfade=a.onfade?[{fn:a.onfade}]:[],d._onload=a.onload?[{fn:a.onload}]:[],d._onloaderror=a.onloaderror?[{fn:a.onloaderror}]:[],d._onplayerror=a.onplayerror?[{fn:a.onplayerror}]:[],d._onpause=a.onpause?[{fn:a.onpause}]:[],d._onplay=a.onplay?[{fn:a.onplay}]:[],d._onstop=a.onstop?[{fn:a.onstop}]:[],d._onmute=a.onmute?[{fn:a.onmute}]:[],d._onvolume=a.onvolume?[{fn:a.onvolume}]:[],d._onrate=a.onrate?[{fn:a.onrate}]:[],d._onseek=a.onseek?[{fn:a.onseek}]:[],d._onunlock=a.onunlock?[{fn:a.onunlock}]:[],d._onresume=[],d._webAudio=t.usingWebAudio&&!d._html5,typeof t.ctx<"u"&&t.ctx&&t.autoUnlock&&t._unlockAudio(),t._howls.push(d),d._autoplay&&d._queue.push({event:"play",action:function(){d.play()}}),d._preload&&d._preload!=="none"&&d.load(),d},load:function(){var a=this,d=null;if(t.noAudio){a._emit("loaderror",null,"No audio support.");return}typeof a._src=="string"&&(a._src=[a._src]);for(var h=0;h<a._src.length;h++){var m,x;if(a._format&&a._format[h])m=a._format[h];else{if(x=a._src[h],typeof x!="string"){a._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");continue}m=/^data:audio\/([^;,]+);/i.exec(x),m||(m=/\.([^.]+)$/.exec(x.split("?",1)[0])),m&&(m=m[1].toLowerCase())}if(m||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),m&&t.codecs(m)){d=a._src[h];break}}if(!d){a._emit("loaderror",null,"No codec support for selected audio sources.");return}return a._src=d,a._state="loading",window.location.protocol==="https:"&&d.slice(0,5)==="http:"&&(a._html5=!0,a._webAudio=!1),new i(a),a._webAudio&&o(a),a},play:function(a,d){var h=this,m=null;if(typeof a=="number")m=a,a=null;else{if(typeof a=="string"&&h._state==="loaded"&&!h._sprite[a])return null;if(typeof a>"u"&&(a="__default",!h._playLock)){for(var x=0,g=0;g<h._sounds.length;g++)h._sounds[g]._paused&&!h._sounds[g]._ended&&(x++,m=h._sounds[g]._id);x===1?a=null:m=null}}var p=m?h._soundById(m):h._inactiveSound();if(!p)return null;if(m&&!a&&(a=p._sprite||"__default"),h._state!=="loaded"){p._sprite=a,p._ended=!1;var v=p._id;return h._queue.push({event:"play",action:function(){h.play(v)}}),v}if(m&&!p._paused)return d||h._loadQueue("play"),p._id;h._webAudio&&t._autoResume();var _=Math.max(0,p._seek>0?p._seek:h._sprite[a][0]/1e3),M=Math.max(0,(h._sprite[a][0]+h._sprite[a][1])/1e3-_),E=M*1e3/Math.abs(p._rate),T=h._sprite[a][0]/1e3,C=(h._sprite[a][0]+h._sprite[a][1])/1e3;p._sprite=a,p._ended=!1;var O=function(){p._paused=!1,p._seek=_,p._start=T,p._stop=C,p._loop=!!(p._loop||h._sprite[a][2])};if(_>=C){h._ended(p);return}var S=p._node;if(h._webAudio){var A=function(){h._playLock=!1,O(),h._refreshBuffer(p);var H=p._muted||h._muted?0:p._volume;S.gain.setValueAtTime(H,t.ctx.currentTime),p._playStart=t.ctx.currentTime,typeof S.bufferSource.start>"u"?p._loop?S.bufferSource.noteGrainOn(0,_,86400):S.bufferSource.noteGrainOn(0,_,M):p._loop?S.bufferSource.start(0,_,86400):S.bufferSource.start(0,_,M),E!==1/0&&(h._endTimers[p._id]=setTimeout(h._ended.bind(h,p),E)),d||setTimeout(function(){h._emit("play",p._id),h._loadQueue()},0)};t.state==="running"&&t.ctx.state!=="interrupted"?A():(h._playLock=!0,h.once("resume",A),h._clearTimer(p._id))}else{var L=function(){S.currentTime=_,S.muted=p._muted||h._muted||t._muted||S.muted,S.volume=p._volume*t.volume(),S.playbackRate=p._rate;try{var H=S.play();if(H&&typeof Promise<"u"&&(H instanceof Promise||typeof H.then=="function")?(h._playLock=!0,O(),H.then(function(){h._playLock=!1,S._unlocked=!0,d?h._loadQueue():h._emit("play",p._id)}).catch(function(){h._playLock=!1,h._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),p._ended=!0,p._paused=!0})):d||(h._playLock=!1,O(),h._emit("play",p._id)),S.playbackRate=p._rate,S.paused){h._emit("playerror",p._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");return}a!=="__default"||p._loop?h._endTimers[p._id]=setTimeout(h._ended.bind(h,p),E):(h._endTimers[p._id]=function(){h._ended(p),S.removeEventListener("ended",h._endTimers[p._id],!1)},S.addEventListener("ended",h._endTimers[p._id],!1))}catch(K){h._emit("playerror",p._id,K)}};S.src==="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"&&(S.src=h._src,S.load());var B=window&&window.ejecta||!S.readyState&&t._navigator.isCocoonJS;if(S.readyState>=3||B)L();else{h._playLock=!0,h._state="loading";var V=function(){h._state="loaded",L(),S.removeEventListener(t._canPlayEvent,V,!1)};S.addEventListener(t._canPlayEvent,V,!1),h._clearTimer(p._id)}}return p._id},pause:function(a){var d=this;if(d._state!=="loaded"||d._playLock)return d._queue.push({event:"pause",action:function(){d.pause(a)}}),d;for(var h=d._getSoundIds(a),m=0;m<h.length;m++){d._clearTimer(h[m]);var x=d._soundById(h[m]);if(x&&!x._paused&&(x._seek=d.seek(h[m]),x._rateSeek=0,x._paused=!0,d._stopFade(h[m]),x._node))if(d._webAudio){if(!x._node.bufferSource)continue;typeof x._node.bufferSource.stop>"u"?x._node.bufferSource.noteOff(0):x._node.bufferSource.stop(0),d._cleanBuffer(x._node)}else(!isNaN(x._node.duration)||x._node.duration===1/0)&&x._node.pause();arguments[1]||d._emit("pause",x?x._id:null)}return d},stop:function(a,d){var h=this;if(h._state!=="loaded"||h._playLock)return h._queue.push({event:"stop",action:function(){h.stop(a)}}),h;for(var m=h._getSoundIds(a),x=0;x<m.length;x++){h._clearTimer(m[x]);var g=h._soundById(m[x]);g&&(g._seek=g._start||0,g._rateSeek=0,g._paused=!0,g._ended=!0,h._stopFade(m[x]),g._node&&(h._webAudio?g._node.bufferSource&&(typeof g._node.bufferSource.stop>"u"?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0),h._cleanBuffer(g._node)):(!isNaN(g._node.duration)||g._node.duration===1/0)&&(g._node.currentTime=g._start||0,g._node.pause(),g._node.duration===1/0&&h._clearSound(g._node))),d||h._emit("stop",g._id))}return h},mute:function(a,d){var h=this;if(h._state!=="loaded"||h._playLock)return h._queue.push({event:"mute",action:function(){h.mute(a,d)}}),h;if(typeof d>"u")if(typeof a=="boolean")h._muted=a;else return h._muted;for(var m=h._getSoundIds(d),x=0;x<m.length;x++){var g=h._soundById(m[x]);g&&(g._muted=a,g._interval&&h._stopFade(g._id),h._webAudio&&g._node?g._node.gain.setValueAtTime(a?0:g._volume,t.ctx.currentTime):g._node&&(g._node.muted=t._muted?!0:a),h._emit("mute",g._id))}return h},volume:function(){var a=this,d=arguments,h,m;if(d.length===0)return a._volume;if(d.length===1||d.length===2&&typeof d[1]>"u"){var x=a._getSoundIds(),g=x.indexOf(d[0]);g>=0?m=parseInt(d[0],10):h=parseFloat(d[0])}else d.length>=2&&(h=parseFloat(d[0]),m=parseInt(d[1],10));var p;if(typeof h<"u"&&h>=0&&h<=1){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"volume",action:function(){a.volume.apply(a,d)}}),a;typeof m>"u"&&(a._volume=h),m=a._getSoundIds(m);for(var v=0;v<m.length;v++)p=a._soundById(m[v]),p&&(p._volume=h,d[2]||a._stopFade(m[v]),a._webAudio&&p._node&&!p._muted?p._node.gain.setValueAtTime(h,t.ctx.currentTime):p._node&&!p._muted&&(p._node.volume=h*t.volume()),a._emit("volume",p._id))}else return p=m?a._soundById(m):a._sounds[0],p?p._volume:0;return a},fade:function(a,d,h,m){var x=this;if(x._state!=="loaded"||x._playLock)return x._queue.push({event:"fade",action:function(){x.fade(a,d,h,m)}}),x;a=Math.min(Math.max(0,parseFloat(a)),1),d=Math.min(Math.max(0,parseFloat(d)),1),h=parseFloat(h),x.volume(a,m);for(var g=x._getSoundIds(m),p=0;p<g.length;p++){var v=x._soundById(g[p]);if(v){if(m||x._stopFade(g[p]),x._webAudio&&!v._muted){var _=t.ctx.currentTime,M=_+h/1e3;v._volume=a,v._node.gain.setValueAtTime(a,_),v._node.gain.linearRampToValueAtTime(d,M)}x._startFadeInterval(v,a,d,h,g[p],typeof m>"u")}}return x},_startFadeInterval:function(a,d,h,m,x,g){var p=this,v=d,_=h-d,M=Math.abs(_/.01),E=Math.max(4,M>0?m/M:m),T=Date.now();a._fadeTo=h,a._interval=setInterval(function(){var C=(Date.now()-T)/m;T=Date.now(),v+=_*C,v=Math.round(v*100)/100,_<0?v=Math.max(h,v):v=Math.min(h,v),p._webAudio?a._volume=v:p.volume(v,a._id,!0),g&&(p._volume=v),(h<d&&v<=h||h>d&&v>=h)&&(clearInterval(a._interval),a._interval=null,a._fadeTo=null,p.volume(h,a._id),p._emit("fade",a._id))},E)},_stopFade:function(a){var d=this,h=d._soundById(a);return h&&h._interval&&(d._webAudio&&h._node.gain.cancelScheduledValues(t.ctx.currentTime),clearInterval(h._interval),h._interval=null,d.volume(h._fadeTo,a),h._fadeTo=null,d._emit("fade",a)),d},loop:function(){var a=this,d=arguments,h,m,x;if(d.length===0)return a._loop;if(d.length===1)if(typeof d[0]=="boolean")h=d[0],a._loop=h;else return x=a._soundById(parseInt(d[0],10)),x?x._loop:!1;else d.length===2&&(h=d[0],m=parseInt(d[1],10));for(var g=a._getSoundIds(m),p=0;p<g.length;p++)x=a._soundById(g[p]),x&&(x._loop=h,a._webAudio&&x._node&&x._node.bufferSource&&(x._node.bufferSource.loop=h,h&&(x._node.bufferSource.loopStart=x._start||0,x._node.bufferSource.loopEnd=x._stop,a.playing(g[p])&&(a.pause(g[p],!0),a.play(g[p],!0)))));return a},rate:function(){var a=this,d=arguments,h,m;if(d.length===0)m=a._sounds[0]._id;else if(d.length===1){var x=a._getSoundIds(),g=x.indexOf(d[0]);g>=0?m=parseInt(d[0],10):h=parseFloat(d[0])}else d.length===2&&(h=parseFloat(d[0]),m=parseInt(d[1],10));var p;if(typeof h=="number"){if(a._state!=="loaded"||a._playLock)return a._queue.push({event:"rate",action:function(){a.rate.apply(a,d)}}),a;typeof m>"u"&&(a._rate=h),m=a._getSoundIds(m);for(var v=0;v<m.length;v++)if(p=a._soundById(m[v]),p){a.playing(m[v])&&(p._rateSeek=a.seek(m[v]),p._playStart=a._webAudio?t.ctx.currentTime:p._playStart),p._rate=h,a._webAudio&&p._node&&p._node.bufferSource?p._node.bufferSource.playbackRate.setValueAtTime(h,t.ctx.currentTime):p._node&&(p._node.playbackRate=h);var _=a.seek(m[v]),M=(a._sprite[p._sprite][0]+a._sprite[p._sprite][1])/1e3-_,E=M*1e3/Math.abs(p._rate);(a._endTimers[m[v]]||!p._paused)&&(a._clearTimer(m[v]),a._endTimers[m[v]]=setTimeout(a._ended.bind(a,p),E)),a._emit("rate",p._id)}}else return p=a._soundById(m),p?p._rate:a._rate;return a},seek:function(){var a=this,d=arguments,h,m;if(d.length===0)a._sounds.length&&(m=a._sounds[0]._id);else if(d.length===1){var x=a._getSoundIds(),g=x.indexOf(d[0]);g>=0?m=parseInt(d[0],10):a._sounds.length&&(m=a._sounds[0]._id,h=parseFloat(d[0]))}else d.length===2&&(h=parseFloat(d[0]),m=parseInt(d[1],10));if(typeof m>"u")return 0;if(typeof h=="number"&&(a._state!=="loaded"||a._playLock))return a._queue.push({event:"seek",action:function(){a.seek.apply(a,d)}}),a;var p=a._soundById(m);if(p)if(typeof h=="number"&&h>=0){var v=a.playing(m);v&&a.pause(m,!0),p._seek=h,p._ended=!1,a._clearTimer(m),!a._webAudio&&p._node&&!isNaN(p._node.duration)&&(p._node.currentTime=h);var _=function(){v&&a.play(m,!0),a._emit("seek",m)};if(v&&!a._webAudio){var M=function(){a._playLock?setTimeout(M,0):_()};setTimeout(M,0)}else _()}else if(a._webAudio){var E=a.playing(m)?t.ctx.currentTime-p._playStart:0,T=p._rateSeek?p._rateSeek-p._seek:0;return p._seek+(T+E*Math.abs(p._rate))}else return p._node.currentTime;return a},playing:function(a){var d=this;if(typeof a=="number"){var h=d._soundById(a);return h?!h._paused:!1}for(var m=0;m<d._sounds.length;m++)if(!d._sounds[m]._paused)return!0;return!1},duration:function(a){var d=this,h=d._duration,m=d._soundById(a);return m&&(h=d._sprite[m._sprite][1]/1e3),h},state:function(){return this._state},unload:function(){for(var a=this,d=a._sounds,h=0;h<d.length;h++)d[h]._paused||a.stop(d[h]._id),a._webAudio||(a._clearSound(d[h]._node),d[h]._node.removeEventListener("error",d[h]._errorFn,!1),d[h]._node.removeEventListener(t._canPlayEvent,d[h]._loadFn,!1),d[h]._node.removeEventListener("ended",d[h]._endFn,!1),t._releaseHtml5Audio(d[h]._node)),delete d[h]._node,a._clearTimer(d[h]._id);var m=t._howls.indexOf(a);m>=0&&t._howls.splice(m,1);var x=!0;for(h=0;h<t._howls.length;h++)if(t._howls[h]._src===a._src||a._src.indexOf(t._howls[h]._src)>=0){x=!1;break}return s&&x&&delete s[a._src],t.noAudio=!1,a._state="unloaded",a._sounds=[],a=null,null},on:function(a,d,h,m){var x=this,g=x["_on"+a];return typeof d=="function"&&g.push(m?{id:h,fn:d,once:m}:{id:h,fn:d}),x},off:function(a,d,h){var m=this,x=m["_on"+a],g=0;if(typeof d=="number"&&(h=d,d=null),d||h)for(g=0;g<x.length;g++){var p=h===x[g].id;if(d===x[g].fn&&p||!d&&p){x.splice(g,1);break}}else if(a)m["_on"+a]=[];else{var v=Object.keys(m);for(g=0;g<v.length;g++)v[g].indexOf("_on")===0&&Array.isArray(m[v[g]])&&(m[v[g]]=[])}return m},once:function(a,d,h){var m=this;return m.on(a,d,h,1),m},_emit:function(a,d,h){for(var m=this,x=m["_on"+a],g=x.length-1;g>=0;g--)(!x[g].id||x[g].id===d||a==="load")&&(setTimeout((function(p){p.call(this,d,h)}).bind(m,x[g].fn),0),x[g].once&&m.off(a,x[g].fn,x[g].id));return m._loadQueue(a),m},_loadQueue:function(a){var d=this;if(d._queue.length>0){var h=d._queue[0];h.event===a&&(d._queue.shift(),d._loadQueue()),a||h.action()}return d},_ended:function(a){var d=this,h=a._sprite;if(!d._webAudio&&a._node&&!a._node.paused&&!a._node.ended&&a._node.currentTime<a._stop)return setTimeout(d._ended.bind(d,a),100),d;var m=!!(a._loop||d._sprite[h][2]);if(d._emit("end",a._id),!d._webAudio&&m&&d.stop(a._id,!0).play(a._id),d._webAudio&&m){d._emit("play",a._id),a._seek=a._start||0,a._rateSeek=0,a._playStart=t.ctx.currentTime;var x=(a._stop-a._start)*1e3/Math.abs(a._rate);d._endTimers[a._id]=setTimeout(d._ended.bind(d,a),x)}return d._webAudio&&!m&&(a._paused=!0,a._ended=!0,a._seek=a._start||0,a._rateSeek=0,d._clearTimer(a._id),d._cleanBuffer(a._node),t._autoSuspend()),!d._webAudio&&!m&&d.stop(a._id,!0),d},_clearTimer:function(a){var d=this;if(d._endTimers[a]){if(typeof d._endTimers[a]!="function")clearTimeout(d._endTimers[a]);else{var h=d._soundById(a);h&&h._node&&h._node.removeEventListener("ended",d._endTimers[a],!1)}delete d._endTimers[a]}return d},_soundById:function(a){for(var d=this,h=0;h<d._sounds.length;h++)if(a===d._sounds[h]._id)return d._sounds[h];return null},_inactiveSound:function(){var a=this;a._drain();for(var d=0;d<a._sounds.length;d++)if(a._sounds[d]._ended)return a._sounds[d].reset();return new i(a)},_drain:function(){var a=this,d=a._pool,h=0,m=0;if(!(a._sounds.length<d)){for(m=0;m<a._sounds.length;m++)a._sounds[m]._ended&&h++;for(m=a._sounds.length-1;m>=0;m--){if(h<=d)return;a._sounds[m]._ended&&(a._webAudio&&a._sounds[m]._node&&a._sounds[m]._node.disconnect(0),a._sounds.splice(m,1),h--)}}},_getSoundIds:function(a){var d=this;if(typeof a>"u"){for(var h=[],m=0;m<d._sounds.length;m++)h.push(d._sounds[m]._id);return h}else return[a]},_refreshBuffer:function(a){var d=this;return a._node.bufferSource=t.ctx.createBufferSource(),a._node.bufferSource.buffer=s[d._src],a._panner?a._node.bufferSource.connect(a._panner):a._node.bufferSource.connect(a._node),a._node.bufferSource.loop=a._loop,a._loop&&(a._node.bufferSource.loopStart=a._start||0,a._node.bufferSource.loopEnd=a._stop||0),a._node.bufferSource.playbackRate.setValueAtTime(a._rate,t.ctx.currentTime),d},_cleanBuffer:function(a){var d=this,h=t._navigator&&t._navigator.vendor.indexOf("Apple")>=0;if(!a.bufferSource)return d;if(t._scratchBuffer&&a.bufferSource&&(a.bufferSource.onended=null,a.bufferSource.disconnect(0),h))try{a.bufferSource.buffer=t._scratchBuffer}catch{}return a.bufferSource=null,d},_clearSound:function(a){var d=/MSIE |Trident\//.test(t._navigator&&t._navigator.userAgent);d||(a.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")}};var i=function(a){this._parent=a,this.init()};i.prototype={init:function(){var a=this,d=a._parent;return a._muted=d._muted,a._loop=d._loop,a._volume=d._volume,a._rate=d._rate,a._seek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++t._counter,d._sounds.push(a),a.create(),a},create:function(){var a=this,d=a._parent,h=t._muted||a._muted||a._parent._muted?0:a._volume;return d._webAudio?(a._node=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),a._node.gain.setValueAtTime(h,t.ctx.currentTime),a._node.paused=!0,a._node.connect(t.masterGain)):t.noAudio||(a._node=t._obtainHtml5Audio(),a._errorFn=a._errorListener.bind(a),a._node.addEventListener("error",a._errorFn,!1),a._loadFn=a._loadListener.bind(a),a._node.addEventListener(t._canPlayEvent,a._loadFn,!1),a._endFn=a._endListener.bind(a),a._node.addEventListener("ended",a._endFn,!1),a._node.src=d._src,a._node.preload=d._preload===!0?"auto":d._preload,a._node.volume=h*t.volume(),a._node.load()),a},reset:function(){var a=this,d=a._parent;return a._muted=d._muted,a._loop=d._loop,a._volume=d._volume,a._rate=d._rate,a._seek=0,a._rateSeek=0,a._paused=!0,a._ended=!0,a._sprite="__default",a._id=++t._counter,a},_errorListener:function(){var a=this;a._parent._emit("loaderror",a._id,a._node.error?a._node.error.code:0),a._node.removeEventListener("error",a._errorFn,!1)},_loadListener:function(){var a=this,d=a._parent;d._duration=Math.ceil(a._node.duration*10)/10,Object.keys(d._sprite).length===0&&(d._sprite={__default:[0,d._duration*1e3]}),d._state!=="loaded"&&(d._state="loaded",d._emit("load"),d._loadQueue()),a._node.removeEventListener(t._canPlayEvent,a._loadFn,!1)},_endListener:function(){var a=this,d=a._parent;d._duration===1/0&&(d._duration=Math.ceil(a._node.duration*10)/10,d._sprite.__default[1]===1/0&&(d._sprite.__default[1]=d._duration*1e3),d._ended(a)),a._node.removeEventListener("ended",a._endFn,!1)}};var s={},o=function(a){var d=a._src;if(s[d]){a._duration=s[d].duration,u(a);return}if(/^data:[^;]+;base64,/.test(d)){for(var h=atob(d.split(",")[1]),m=new Uint8Array(h.length),x=0;x<h.length;++x)m[x]=h.charCodeAt(x);c(m.buffer,a)}else{var g=new XMLHttpRequest;g.open(a._xhr.method,d,!0),g.withCredentials=a._xhr.withCredentials,g.responseType="arraybuffer",a._xhr.headers&&Object.keys(a._xhr.headers).forEach(function(p){g.setRequestHeader(p,a._xhr.headers[p])}),g.onload=function(){var p=(g.status+"")[0];if(p!=="0"&&p!=="2"&&p!=="3"){a._emit("loaderror",null,"Failed loading audio file with status: "+g.status+".");return}c(g.response,a)},g.onerror=function(){a._webAudio&&(a._html5=!0,a._webAudio=!1,a._sounds=[],delete s[d],a.load())},l(g)}},l=function(a){try{a.send()}catch{a.onerror()}},c=function(a,d){var h=function(){d._emit("loaderror",null,"Decoding audio data failed.")},m=function(x){x&&d._sounds.length>0?(s[d._src]=x,u(d,x)):h()};typeof Promise<"u"&&t.ctx.decodeAudioData.length===1?t.ctx.decodeAudioData(a).then(m).catch(h):t.ctx.decodeAudioData(a,m,h)},u=function(a,d){d&&!a._duration&&(a._duration=d.duration),Object.keys(a._sprite).length===0&&(a._sprite={__default:[0,a._duration*1e3]}),a._state!=="loaded"&&(a._state="loaded",a._emit("load"),a._loadQueue())},f=function(){if(t.usingWebAudio){try{typeof AudioContext<"u"?t.ctx=new AudioContext:typeof webkitAudioContext<"u"?t.ctx=new webkitAudioContext:t.usingWebAudio=!1}catch{t.usingWebAudio=!1}t.ctx||(t.usingWebAudio=!1);var a=/iP(hone|od|ad)/.test(t._navigator&&t._navigator.platform),d=t._navigator&&t._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),h=d?parseInt(d[1],10):null;if(a&&h&&h<9){var m=/safari/.test(t._navigator&&t._navigator.userAgent.toLowerCase());t._navigator&&!m&&(t.usingWebAudio=!1)}t.usingWebAudio&&(t.masterGain=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),t.masterGain.gain.setValueAtTime(t._muted?0:t._volume,t.ctx.currentTime),t.masterGain.connect(t.ctx.destination)),t._setup()}};r.Howler=t,r.Howl=n,typeof Cs<"u"?(Cs.HowlerGlobal=e,Cs.Howler=t,Cs.Howl=n,Cs.Sound=i):typeof window<"u"&&(window.HowlerGlobal=e,window.Howler=t,window.Howl=n,window.Sound=i)})();/*!
 *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
 *  
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */(function(){HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(t){var n=this;if(!n.ctx||!n.ctx.listener)return n;for(var i=n._howls.length-1;i>=0;i--)n._howls[i].stereo(t);return n},HowlerGlobal.prototype.pos=function(t,n,i){var s=this;if(!s.ctx||!s.ctx.listener)return s;if(n=typeof n!="number"?s._pos[1]:n,i=typeof i!="number"?s._pos[2]:i,typeof t=="number")s._pos=[t,n,i],typeof s.ctx.listener.positionX<"u"?(s.ctx.listener.positionX.setTargetAtTime(s._pos[0],Howler.ctx.currentTime,.1),s.ctx.listener.positionY.setTargetAtTime(s._pos[1],Howler.ctx.currentTime,.1),s.ctx.listener.positionZ.setTargetAtTime(s._pos[2],Howler.ctx.currentTime,.1)):s.ctx.listener.setPosition(s._pos[0],s._pos[1],s._pos[2]);else return s._pos;return s},HowlerGlobal.prototype.orientation=function(t,n,i,s,o,l){var c=this;if(!c.ctx||!c.ctx.listener)return c;var u=c._orientation;if(n=typeof n!="number"?u[1]:n,i=typeof i!="number"?u[2]:i,s=typeof s!="number"?u[3]:s,o=typeof o!="number"?u[4]:o,l=typeof l!="number"?u[5]:l,typeof t=="number")c._orientation=[t,n,i,s,o,l],typeof c.ctx.listener.forwardX<"u"?(c.ctx.listener.forwardX.setTargetAtTime(t,Howler.ctx.currentTime,.1),c.ctx.listener.forwardY.setTargetAtTime(n,Howler.ctx.currentTime,.1),c.ctx.listener.forwardZ.setTargetAtTime(i,Howler.ctx.currentTime,.1),c.ctx.listener.upX.setTargetAtTime(s,Howler.ctx.currentTime,.1),c.ctx.listener.upY.setTargetAtTime(o,Howler.ctx.currentTime,.1),c.ctx.listener.upZ.setTargetAtTime(l,Howler.ctx.currentTime,.1)):c.ctx.listener.setOrientation(t,n,i,s,o,l);else return u;return c},Howl.prototype.init=(function(t){return function(n){var i=this;return i._orientation=n.orientation||[1,0,0],i._stereo=n.stereo||null,i._pos=n.pos||null,i._pannerAttr={coneInnerAngle:typeof n.coneInnerAngle<"u"?n.coneInnerAngle:360,coneOuterAngle:typeof n.coneOuterAngle<"u"?n.coneOuterAngle:360,coneOuterGain:typeof n.coneOuterGain<"u"?n.coneOuterGain:0,distanceModel:typeof n.distanceModel<"u"?n.distanceModel:"inverse",maxDistance:typeof n.maxDistance<"u"?n.maxDistance:1e4,panningModel:typeof n.panningModel<"u"?n.panningModel:"HRTF",refDistance:typeof n.refDistance<"u"?n.refDistance:1,rolloffFactor:typeof n.rolloffFactor<"u"?n.rolloffFactor:1},i._onstereo=n.onstereo?[{fn:n.onstereo}]:[],i._onpos=n.onpos?[{fn:n.onpos}]:[],i._onorientation=n.onorientation?[{fn:n.onorientation}]:[],t.call(this,n)}})(Howl.prototype.init),Howl.prototype.stereo=function(t,n){var i=this;if(!i._webAudio)return i;if(i._state!=="loaded")return i._queue.push({event:"stereo",action:function(){i.stereo(t,n)}}),i;var s=typeof Howler.ctx.createStereoPanner>"u"?"spatial":"stereo";if(typeof n>"u")if(typeof t=="number")i._stereo=t,i._pos=[t,0,0];else return i._stereo;for(var o=i._getSoundIds(n),l=0;l<o.length;l++){var c=i._soundById(o[l]);if(c)if(typeof t=="number")c._stereo=t,c._pos=[t,0,0],c._node&&(c._pannerAttr.panningModel="equalpower",(!c._panner||!c._panner.pan)&&e(c,s),s==="spatial"?typeof c._panner.positionX<"u"?(c._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),c._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),c._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):c._panner.setPosition(t,0,0):c._panner.pan.setValueAtTime(t,Howler.ctx.currentTime)),i._emit("stereo",c._id);else return c._stereo}return i},Howl.prototype.pos=function(t,n,i,s){var o=this;if(!o._webAudio)return o;if(o._state!=="loaded")return o._queue.push({event:"pos",action:function(){o.pos(t,n,i,s)}}),o;if(n=typeof n!="number"?0:n,i=typeof i!="number"?-.5:i,typeof s>"u")if(typeof t=="number")o._pos=[t,n,i];else return o._pos;for(var l=o._getSoundIds(s),c=0;c<l.length;c++){var u=o._soundById(l[c]);if(u)if(typeof t=="number")u._pos=[t,n,i],u._node&&((!u._panner||u._panner.pan)&&e(u,"spatial"),typeof u._panner.positionX<"u"?(u._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),u._panner.positionY.setValueAtTime(n,Howler.ctx.currentTime),u._panner.positionZ.setValueAtTime(i,Howler.ctx.currentTime)):u._panner.setPosition(t,n,i)),o._emit("pos",u._id);else return u._pos}return o},Howl.prototype.orientation=function(t,n,i,s){var o=this;if(!o._webAudio)return o;if(o._state!=="loaded")return o._queue.push({event:"orientation",action:function(){o.orientation(t,n,i,s)}}),o;if(n=typeof n!="number"?o._orientation[1]:n,i=typeof i!="number"?o._orientation[2]:i,typeof s>"u")if(typeof t=="number")o._orientation=[t,n,i];else return o._orientation;for(var l=o._getSoundIds(s),c=0;c<l.length;c++){var u=o._soundById(l[c]);if(u)if(typeof t=="number")u._orientation=[t,n,i],u._node&&(u._panner||(u._pos||(u._pos=o._pos||[0,0,-.5]),e(u,"spatial")),typeof u._panner.orientationX<"u"?(u._panner.orientationX.setValueAtTime(t,Howler.ctx.currentTime),u._panner.orientationY.setValueAtTime(n,Howler.ctx.currentTime),u._panner.orientationZ.setValueAtTime(i,Howler.ctx.currentTime)):u._panner.setOrientation(t,n,i)),o._emit("orientation",u._id);else return u._orientation}return o},Howl.prototype.pannerAttr=function(){var t=this,n=arguments,i,s,o;if(!t._webAudio)return t;if(n.length===0)return t._pannerAttr;if(n.length===1)if(typeof n[0]=="object")i=n[0],typeof s>"u"&&(i.pannerAttr||(i.pannerAttr={coneInnerAngle:i.coneInnerAngle,coneOuterAngle:i.coneOuterAngle,coneOuterGain:i.coneOuterGain,distanceModel:i.distanceModel,maxDistance:i.maxDistance,refDistance:i.refDistance,rolloffFactor:i.rolloffFactor,panningModel:i.panningModel}),t._pannerAttr={coneInnerAngle:typeof i.pannerAttr.coneInnerAngle<"u"?i.pannerAttr.coneInnerAngle:t._coneInnerAngle,coneOuterAngle:typeof i.pannerAttr.coneOuterAngle<"u"?i.pannerAttr.coneOuterAngle:t._coneOuterAngle,coneOuterGain:typeof i.pannerAttr.coneOuterGain<"u"?i.pannerAttr.coneOuterGain:t._coneOuterGain,distanceModel:typeof i.pannerAttr.distanceModel<"u"?i.pannerAttr.distanceModel:t._distanceModel,maxDistance:typeof i.pannerAttr.maxDistance<"u"?i.pannerAttr.maxDistance:t._maxDistance,refDistance:typeof i.pannerAttr.refDistance<"u"?i.pannerAttr.refDistance:t._refDistance,rolloffFactor:typeof i.pannerAttr.rolloffFactor<"u"?i.pannerAttr.rolloffFactor:t._rolloffFactor,panningModel:typeof i.pannerAttr.panningModel<"u"?i.pannerAttr.panningModel:t._panningModel});else return o=t._soundById(parseInt(n[0],10)),o?o._pannerAttr:t._pannerAttr;else n.length===2&&(i=n[0],s=parseInt(n[1],10));for(var l=t._getSoundIds(s),c=0;c<l.length;c++)if(o=t._soundById(l[c]),o){var u=o._pannerAttr;u={coneInnerAngle:typeof i.coneInnerAngle<"u"?i.coneInnerAngle:u.coneInnerAngle,coneOuterAngle:typeof i.coneOuterAngle<"u"?i.coneOuterAngle:u.coneOuterAngle,coneOuterGain:typeof i.coneOuterGain<"u"?i.coneOuterGain:u.coneOuterGain,distanceModel:typeof i.distanceModel<"u"?i.distanceModel:u.distanceModel,maxDistance:typeof i.maxDistance<"u"?i.maxDistance:u.maxDistance,refDistance:typeof i.refDistance<"u"?i.refDistance:u.refDistance,rolloffFactor:typeof i.rolloffFactor<"u"?i.rolloffFactor:u.rolloffFactor,panningModel:typeof i.panningModel<"u"?i.panningModel:u.panningModel};var f=o._panner;f||(o._pos||(o._pos=t._pos||[0,0,-.5]),e(o,"spatial"),f=o._panner),f.coneInnerAngle=u.coneInnerAngle,f.coneOuterAngle=u.coneOuterAngle,f.coneOuterGain=u.coneOuterGain,f.distanceModel=u.distanceModel,f.maxDistance=u.maxDistance,f.refDistance=u.refDistance,f.rolloffFactor=u.rolloffFactor,f.panningModel=u.panningModel}return t},Sound.prototype.init=(function(t){return function(){var n=this,i=n._parent;n._orientation=i._orientation,n._stereo=i._stereo,n._pos=i._pos,n._pannerAttr=i._pannerAttr,t.call(this),n._stereo?i.stereo(n._stereo):n._pos&&i.pos(n._pos[0],n._pos[1],n._pos[2],n._id)}})(Sound.prototype.init),Sound.prototype.reset=(function(t){return function(){var n=this,i=n._parent;return n._orientation=i._orientation,n._stereo=i._stereo,n._pos=i._pos,n._pannerAttr=i._pannerAttr,n._stereo?i.stereo(n._stereo):n._pos?i.pos(n._pos[0],n._pos[1],n._pos[2],n._id):n._panner&&(n._panner.disconnect(0),n._panner=void 0,i._refreshBuffer(n)),t.call(this)}})(Sound.prototype.reset);var e=function(t,n){n=n||"spatial",n==="spatial"?(t._panner=Howler.ctx.createPanner(),t._panner.coneInnerAngle=t._pannerAttr.coneInnerAngle,t._panner.coneOuterAngle=t._pannerAttr.coneOuterAngle,t._panner.coneOuterGain=t._pannerAttr.coneOuterGain,t._panner.distanceModel=t._pannerAttr.distanceModel,t._panner.maxDistance=t._pannerAttr.maxDistance,t._panner.refDistance=t._pannerAttr.refDistance,t._panner.rolloffFactor=t._pannerAttr.rolloffFactor,t._panner.panningModel=t._pannerAttr.panningModel,typeof t._panner.positionX<"u"?(t._panner.positionX.setValueAtTime(t._pos[0],Howler.ctx.currentTime),t._panner.positionY.setValueAtTime(t._pos[1],Howler.ctx.currentTime),t._panner.positionZ.setValueAtTime(t._pos[2],Howler.ctx.currentTime)):t._panner.setPosition(t._pos[0],t._pos[1],t._pos[2]),typeof t._panner.orientationX<"u"?(t._panner.orientationX.setValueAtTime(t._orientation[0],Howler.ctx.currentTime),t._panner.orientationY.setValueAtTime(t._orientation[1],Howler.ctx.currentTime),t._panner.orientationZ.setValueAtTime(t._orientation[2],Howler.ctx.currentTime)):t._panner.setOrientation(t._orientation[0],t._orientation[1],t._orientation[2])):(t._panner=Howler.ctx.createStereoPanner(),t._panner.pan.setValueAtTime(t._stereo,Howler.ctx.currentTime)),t._panner.connect(t._node),t._paused||t._parent.pause(t._id,!0).play(t._id,!0)}})()})(pl)),pl}var ni=O0();const F0={sounds:!0,introWave:!0,startProject:!0},Ci=r=>F0[r],k0="data:audio/mpeg;base64,SUQzBAAAAAACbFRFTkMAAAANAAADTG9naWMgUHJvIFgAVERSQwAAAAwAAAMyMDE0LTEyLTMwAFRYWFgAAAARAAADY29kaW5nX2hpc3RvcnkAAFRYWFgAAAAaAAADdGltZV9yZWZlcmVuY2UAMTYxMDg5Njc0AFRYWFgAAAEJAAADdW1pZAAweDAwMDAwMDAwODQ1NTFGRkQ3MjFCMDA0OTQwNUUxQjVCRkY3RjAwMDBFMDJBRTMwMDAwNjAwMDAwODA0RjEyMDAwMDAwMDAwMDM2MDI3RDA1MDEwMDAwMDA3MEUwM0I3MUZGN0YwMDAwODA1NjFCNUJGRjdGMDAwMEVBNTZGRDg2AFRTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMABDVE9DAAAACgAAdG9jAAMBY2gwAENIQVAAAAAsAABjaDAAAAAAAAAAAAL//////////1RJVDIAAAAOAAADVGVtcG86IDEyMC4wAAAAAAAAAAAAAAD/+2AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAAMAAAQVAH9/f39/f39/f39/f39/f39/f39/f39/f39/f39/f39/f8DAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwP///////////////////////////////////////////wAAAABMYXZjNTguMTMAAAAAAAAAAAAAAAAkBpEAAAAAAAAEFURRWmEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+2BkAAACASFUbQUgBAAADSCgAAEPBR9p+UkAGAAANIMAAAAAC2IkAAAKQf5DcgLBP//+oI51DF0bZQDYbeowmRk6gJht6jFo20hWT7CHnOkbeiA4oH3iAEOCDvd/5cPzl/4PgAQ4S7qqAAAAAAAEBsW0AflAiN8AosBtDxcAqAmQb6ALw5IfLcnCqJTUkY8PgFLCbxqGhir4rwzpHECJVSS/5QSNycPG1VX+OweR7IgePmilf/jsK54zSWXDxukkpFGp//L5FDM1J8uE8xcMECZLqlS7MVIRWOwF1QAAAN23AIpzbD/8RHKYaA01IOZaT9tmexLka3/zuJLQlwV0U1/ITwX/+2JkFAjyWhbTfxTAAgAADSDgAAEIlMseILBxAAAANIAAAARF+peNhSWY77+9aMssldqVT94+S+obY6DzsxRb8ivTfsd1XECCf//8OPatqubd2J4OR8AGNV0yhE45YhSsHy58xprWOjdXmxkza8pM6k3+ql5sak3KtATOITp4BPFXdC3FjJJga/y3LExBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgZD0P8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",Du={bird:{spriteKey:"room",name:"bird"},click:{howl:new ni.Howl({src:[k0],loop:!1,volume:1,preload:!1})},gasp:{spriteKey:"contact",name:"gasp"},keyboard:{spriteKey:"typing",name:"keyboard"},mouseWheel0:{spriteKey:"room",name:"mouse-wheel-0"},mouseWheel1:{spriteKey:"room",name:"mouse-wheel-1"},mouseWheel2:{spriteKey:"room",name:"mouse-wheel-2"},notification:{spriteKey:"room",name:"notification"},snore:{spriteKey:"contact",name:"snore"}},Wf={mouseWheel:["mouseWheel0","mouseWheel1","mouseWheel2"]},B0=""+new URL("../assets/BiNDq2vJ.ogg",import.meta.url).href,z0=""+new URL("../assets/CzGwtbw4.mp3",import.meta.url).href,V0=""+new URL("../assets/nB8XpRV8.mp3",import.meta.url).href,il={contact:{howl:new ni.Howl({src:[B0],sprite:{gasp:[0,485.328798185941,!1],snore:[1200,2761.972789115646,!1]},preload:!1})},room:{howl:new ni.Howl({src:[z0],sprite:{bird:[0,136.8934240362812,!1],"mouse-wheel-0":[4400,208.6167800453515,!1],"mouse-wheel-1":[5600,312.993197278912,!1],"mouse-wheel-2":[6800,266.5532879818596,!1],notification:[8e3,961.972789115647,!1]},preload:!1})},typing:{howl:new ni.Howl({src:[V0],sprite:{keyboard:[0,2850,!1]},volume:.32,preload:!1})}},Nu=r=>{const e=Du[r];return"spriteKey"in e?il[e.spriteKey].howl:e.howl},H0=r=>{const e=Wf[r],t=e[Math.floor(Math.random()*e.length)];$n(t)},$n=r=>{if(!Ci("sounds"))return;if(r in Wf){H0(r);return}const e=Du[r];if(!e)return;const t=Nu(r);let n;return"spriteKey"in e?n=t.play(e.name):n=t.play(),n},_t={hero:1,about:0,"about-1":0,"about-2":0,projects:0,contact:0},G0=Object.keys(_t),Ot={hero:{in:1,out:0},about:{in:0,out:0},"about-1":{in:0,out:0},"about-2":{in:0,out:0},contact:{in:0,out:0}},W0=()=>{W.ticker.add(qf)},qf=()=>{for(const r of G0){const e=Ot[r];e&&(_t[r]=Math.max(0,Math.min(1,e.in*(1-e.out))))}},q0=()=>{W.ticker.remove(qf)},Xf={init:W0,destroy:q0},X0=2.0833332538604736*2;let ns=null,xa;const Yf=()=>{ns&&ns.kill(),ns=W.delayedCall(X0,()=>{xa=$n("snore"),Yf()})};Yf();$n("snore");const Y0=()=>{const r=$s.value?0:Gf(_t.contact*.5,0,1);il.contact.howl.volume(r)},$f=()=>{ns&&(ns.kill(),ns=null),xa&&(il.contact.howl.stop(xa),xa=void 0)},Ia=pe(!1),rl=()=>(un(()=>{Ia.value="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches}),{isTouch:Ia}),$0=()=>{const r=$s.value?0:Gf(_t.hero*.75,0,1);il.room.howl.volume(r)},Ks=pe(!1),an=pe(!1);ni.Howler.volume(0);const K0=()=>{const{isTouch:r}=rl(),e=pe(0),t=()=>{if(Ks.value=!0,r.value){an.value=!1;return}const l=localStorage.getItem("portfolio-soundsEnabled");l?an.value=l==="true":(an.value=!0,localStorage.setItem("portfolio-soundsEnabled","true"))},n=()=>{if(Ks.value){if(!r.value){Y0(),$0();const l=ni.Howler.volume();if(l>.99&&e.value===1)return;const c=e.value===1?.01:.05;ni.Howler.volume(ls(l,e.value,c))}}else{if(ni.Howler.ctx.state!=="running")return;t()}},i=()=>{ni.Howler.mute(document.visibilityState==="hidden")},s=l=>{l.code==="KeyM"&&!r.value&&(an.value=!an.value)};yn(an,l=>{!Ci("sounds")||r.value||(e.value=l?1:0,localStorage.setItem("portfolio-soundsEnabled",l.toString()))});const o=()=>{for(const l of Object.keys(Du)){const c=Nu(l);c&&c.load()}};un(()=>{Ci("sounds")&&(ni.Howler.volume(0),Ks.value&&(an.value=localStorage.getItem("portfolio-soundsEnabled")==="true"),W.ticker.add(n),window.addEventListener("visibilitychange",i),window.addEventListener("keydown",s),r.value||o())}),Er(()=>{Ci("sounds")&&(W.ticker.remove(n),window.removeEventListener("visibilitychange",i),window.removeEventListener("keydown",s),$f())})},j0={overflow:"visible",viewBox:"0 0 256 256",fill:"none",xmlns:"http://www.w3.org/2000/svg"},Z0=Mt({__name:"Volume",props:{active:{type:Boolean}},setup(r){const e=r;return(t,n)=>(Se(),Je("svg",j0,[ee("path",{d:"M127.166 17.4305C96.0324 23.3072 67.3994 42.1874 49.6444 68.4448C43.3927 77.8224 43.1426 78.0725 36.5157 78.0725C24.6374 78.0725 10.5085 87.075 4.88191 98.2031C1.13086 105.33 -0.494593 118.334 0.130582 134.338C0.880791 150.968 3.63156 159.22 11.2587 166.722C16.7602 172.349 27.6383 177.225 35.8906 177.85L42.5174 178.475L48.269 187.353C55.1459 197.981 67.6494 210.734 78.5275 217.987C96.4075 230.115 123.29 239.493 140.795 239.868C148.672 239.993 150.172 239.618 152.673 237.117L155.549 234.241L155.924 128.712L156.174 23.3072L153.298 19.8062C150.923 17.0554 149.172 16.3052 143.546 16.0551C139.795 15.8051 132.543 16.4302 127.166 17.4305Z",fill:"var(--icon-color)",class:yt({"volume-body":!0,"volume-body-active":e.active})},null,2),ee("path",{d:"M178.18 75.6969C170.803 77.6974 167.302 84.3243 169.928 91.0762C170.553 92.9517 173.179 96.9528 175.555 99.8286C177.93 102.704 181.431 108.456 183.307 112.582C186.433 119.209 186.808 121.335 186.808 133.713C186.808 146.592 186.558 147.967 182.807 156.094C180.556 160.721 176.43 167.347 173.679 170.598C169.553 175.475 168.678 177.475 168.678 181.851C168.678 191.479 177.68 196.981 186.683 192.98C190.809 190.979 199.811 179.476 204.813 169.723C217.316 144.716 214.816 111.582 198.561 88.7005C189.809 76.4471 185.557 73.6963 178.18 75.6969Z",fill:"var(--icon-color)",class:yt({"volume-wave-1":!0,"volume-wave-1-active":r.active})},null,2),ee("path",{d:"M206.438 43.6879C201.687 45.8135 198.061 52.9405 199.311 57.8169C199.686 59.5674 203.312 64.9439 207.438 69.8202C216.316 80.6983 222.443 91.8264 226.819 104.955C231.32 118.459 232.445 139.215 229.445 154.469C226.569 168.598 217.316 187.228 207.564 198.731C203.437 203.483 199.686 209.109 199.186 210.985C197.561 218.612 203.812 225.614 212.44 225.614C221.817 225.614 241.448 198.856 249.7 174.975C254.952 159.47 256.577 147.717 255.827 128.837C255.327 114.708 254.577 109.081 251.951 100.204C246.199 80.8233 238.572 66.8194 226.069 52.1903C217.691 42.5626 213.44 40.6871 206.438 43.6879Z",fill:"var(--icon-color)",class:yt({"volume-wave-2":!0,"volume-wave-2-active":r.active})},null,2)]))}}),J0=tt(Z0,[["__scopeId","data-v-d3482ce3"]]),Q0=Mt({__name:"SoundsToggle",props:{isDarkTheme:{type:Boolean}},setup(r){const{isTouch:e}=rl(),t=r,n=()=>{an.value=!an.value};return(i,s)=>Ve(e)?Xn("",!0):(Se(),Dt(nl,{key:0,variant:"theme",class:yt({"music-toggle":!0,"music-toggle-dark":t.isDarkTheme,"children-unclickable":!0}),onClick:n,"aria-label":Ve(an)&&Ve(Ks)?Ve(bn)("disable-sounds"):Ve(bn)("enable-sounds"),"data-cursor":"circle-white","data-sound":"click","data-hoversound":"hover"},{default:$t(()=>[rt(J0,{active:Ve(an)&&Ve(Ks)},null,8,["active"])]),_:1},8,["class","aria-label"]))}}),eg=tt(Q0,[["__scopeId","data-v-86d02f38"]]),Kf=()=>({push:n=>{typeof window<"u"&&window.history.pushState(null,"",n)},replace:n=>{typeof window<"u"&&window.history.replaceState(null,"",n)},back:()=>{typeof window<"u"&&window.history?.back?.()}}),Od=pe(!0);let Fd=!1;function tg(){return yn(ts,(r,e)=>{!Fd&&r!==e&&(Fd=!0,Od.value=!1)}),{isFirstRoute:Od}}const ng={class:"header-left"},ig={class:"header-right"},rg=Mt({__name:"Header",setup(r){const e=Kf(),{isFirstRoute:t}=tg(),{isDarkTheme:n}=Vf(),i=()=>{t.value?e.push("/"):e.back()},s=Ni(()=>({header:!0,"header-dark":n.value,[`project-${nn.value}`]:nn.value!==null}));return(o,l)=>(Se(),Je("header",{class:yt(s.value)},[ee("div",ng,[Ve(nn)!==null?(Se(),Dt(nl,{key:0,variant:"accent",onClick:i,"aria-label":Ve(bn)("back-to-home"),class:yt({"header-back":!0,"header-back-isProjectPage":Ve(nn)!==null}),"data-cursor":"circle-white","data-sound":"click","data-hoversound":"hover"},{default:$t(()=>[rt(Hf,{class:"header-back-icon"})]),_:1},8,["aria-label","class"])):Xn("",!0)]),ee("div",ig,[Ve(Ci)("sounds")?(Se(),Dt(eg,{key:0,class:"header-sounds-toggle",isDarkTheme:Ve(n)},null,8,["isDarkTheme"])):Xn("",!0)])],2))}}),sg=tt(rg,[["__scopeId","data-v-e866dd6f"]]),og={common:Object.assign({"./namespaces/common/de.json":()=>Pd(()=>import("./vEYZCQSk.js"),[],import.meta.url),"./namespaces/common/en.json":()=>Pd(()=>import("./BSmu4eaD.js"),[],import.meta.url)})},kd=new Map,ml=new Map,ag=(r,e)=>`${r}:${e}`,lg=(r,e)=>og[r][`./namespaces/${r}/${e}.json`],cg=async(r,e)=>{try{const t=ag(r,e),n=kd.get(t);if(n)return n;const i=ml.get(t);if(i)return i;const s=lg(r,e);if(!s)return null;const o=(async()=>{try{const l=await s(),c=l.default??l;return kd.set(t,c),c}finally{ml.delete(t)}})();return ml.set(t,o),o}catch(t){return console.error(`Error loading translations for namespace ${r} and locale ${e}:`,t),null}},ug={en:{iso:"en-US",name:"English"},de:{iso:"de-DE",name:"Deutsch"}},dg=()=>{un(()=>{if(Oi.value=window.localStorage.getItem("portfolio-locale"),!Oi.value){const r=navigator.language.split("-")[0];r in ug?Oi.value=r:Oi.value="en"}}),yn(Oi,()=>{Oi.value&&window.localStorage.setItem("portfolio-locale",Oi.value)}),yn(Oi,async r=>{r&&(kf.value=await cg("common",r)??{})},{immediate:!0})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uu="181",hg=0,Bd=1,fg=2,jf=1,pg=2,Si=3,Li=0,cn=1,Rn=2,Ri=0,is=1,hc=2,zd=3,Vd=4,mg=5,yr=100,gg=101,xg=102,_g=103,vg=104,yg=200,bg=201,Sg=202,Ag=203,fc=204,pc=205,Mg=206,Tg=207,wg=208,Eg=209,Cg=210,Rg=211,Pg=212,Ig=213,Lg=214,mc=0,gc=1,xc=2,cs=3,_c=4,vc=5,yc=6,bc=7,Zf=0,Dg=1,Ng=2,nr=0,Ug=1,Og=2,Fg=3,kg=4,Bg=5,zg=6,Vg=7,Hd="attached",Hg="detached",Jf=300,us=301,ds=302,Sc=303,Ac=304,sl=306,sr=1e3,ri=1001,La=1002,rn=1003,Qf=1004,Hs=1005,Ut=1006,_a=1007,wi=1008,di=1009,ep=1010,tp=1011,po=1012,Ou=1013,Tr=1014,Wn=1015,As=1016,Fu=1017,ku=1018,mo=1020,np=35902,ip=35899,rp=1021,sp=1022,Pn=1023,go=1026,xo=1027,Bu=1028,zu=1029,Vu=1030,Hu=1031,Gu=1033,va=33776,ya=33777,ba=33778,Sa=33779,Mc=35840,Tc=35841,wc=35842,Ec=35843,Cc=36196,Rc=37492,Pc=37496,Ic=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Oc=37813,Fc=37814,kc=37815,Bc=37816,zc=37817,Vc=37818,Hc=37819,Gc=37820,Wc=37821,qc=36492,Xc=36494,Yc=36495,$c=36283,Kc=36284,jc=36285,Zc=36286,Wu=2200,Gg=2201,Sr=2202,_o=2300,vo=2301,gl=2302,jr=2400,Zr=2401,Da=2402,qu=2500,Wg=2501,qg=0,op=1,Jc=2,Xg=3200,Yg=3201,ap=0,$g=1,Yi="",Vt="srgb",St="srgb-linear",Na="linear",dt="srgb",Lr=7680,Gd=519,Kg=512,jg=513,Zg=514,lp=515,Jg=516,Qg=517,ex=518,tx=519,Qc=35044,Wd="300 es",si=2e3,Ua=2001;function cp(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function yo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function nx(){const r=yo("canvas");return r.style.display="block",r}const qd={};function Oa(...r){const e="THREE."+r.shift();console.log(e,...r)}function Me(...r){const e="THREE."+r.shift();console.warn(e,...r)}function Xe(...r){const e="THREE."+r.shift();console.error(e,...r)}function bo(...r){const e=r.join(" ");e in qd||(qd[e]=!0,Me(...r))}function ix(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}class Rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xd=1234567;const js=Math.PI/180,hs=180/Math.PI;function Dn(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[r&255]+Wt[r>>8&255]+Wt[r>>16&255]+Wt[r>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function We(r,e,t){return Math.max(e,Math.min(t,r))}function Xu(r,e){return(r%e+e)%e}function rx(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function sx(r,e,t){return r!==e?(t-r)/(e-r):0}function Zs(r,e,t){return(1-t)*r+t*e}function ox(r,e,t,n){return Zs(r,e,1-Math.exp(-t*n))}function ax(r,e=1){return e-Math.abs(Xu(r,e*2)-e)}function lx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function cx(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function ux(r,e){return r+Math.floor(Math.random()*(e-r+1))}function dx(r,e){return r+Math.random()*(e-r)}function hx(r){return r*(.5-Math.random())}function fx(r){r!==void 0&&(Xd=r);let e=Xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function px(r){return r*js}function mx(r){return r*hs}function gx(r){return(r&r-1)===0&&r!==0}function xx(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function _x(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function vx(r,e,t,n,i){const s=Math.cos,o=Math.sin,l=s(t/2),c=o(t/2),u=s((e+n)/2),f=o((e+n)/2),a=s((e-n)/2),d=o((e-n)/2),h=s((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":r.set(l*f,c*a,c*d,l*u);break;case"YZY":r.set(c*d,l*f,c*a,l*u);break;case"ZXZ":r.set(c*a,c*d,l*f,l*u);break;case"XZX":r.set(l*f,c*m,c*h,l*u);break;case"YXY":r.set(c*h,l*f,c*m,l*u);break;case"ZYZ":r.set(c*m,c*h,l*f,l*u);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Vn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function at(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const yx={DEG2RAD:js,RAD2DEG:hs,generateUUID:Dn,clamp:We,euclideanModulo:Xu,mapLinear:rx,inverseLerp:sx,lerp:Zs,damp:ox,pingpong:ax,smoothstep:lx,smootherstep:cx,randInt:ux,randFloat:dx,randFloatSpread:hx,seededRandom:fx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:xx,floorPowerOfTwo:_x,setQuaternionFromProperEuler:vx,normalize:at,denormalize:Vn};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,l){let c=n[i+0],u=n[i+1],f=n[i+2],a=n[i+3],d=s[o+0],h=s[o+1],m=s[o+2],x=s[o+3];if(l<=0){e[t+0]=c,e[t+1]=u,e[t+2]=f,e[t+3]=a;return}if(l>=1){e[t+0]=d,e[t+1]=h,e[t+2]=m,e[t+3]=x;return}if(a!==x||c!==d||u!==h||f!==m){let g=c*d+u*h+f*m+a*x;g<0&&(d=-d,h=-h,m=-m,x=-x,g=-g);let p=1-l;if(g<.9995){const v=Math.acos(g),_=Math.sin(v);p=Math.sin(p*v)/_,l=Math.sin(l*v)/_,c=c*p+d*l,u=u*p+h*l,f=f*p+m*l,a=a*p+x*l}else{c=c*p+d*l,u=u*p+h*l,f=f*p+m*l,a=a*p+x*l;const v=1/Math.sqrt(c*c+u*u+f*f+a*a);c*=v,u*=v,f*=v,a*=v}}e[t]=c,e[t+1]=u,e[t+2]=f,e[t+3]=a}static multiplyQuaternionsFlat(e,t,n,i,s,o){const l=n[i],c=n[i+1],u=n[i+2],f=n[i+3],a=s[o],d=s[o+1],h=s[o+2],m=s[o+3];return e[t]=l*m+f*a+c*h-u*d,e[t+1]=c*m+f*d+u*a-l*h,e[t+2]=u*m+f*h+l*d-c*a,e[t+3]=f*m-l*a-c*d-u*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,u=l(n/2),f=l(i/2),a=l(s/2),d=c(n/2),h=c(i/2),m=c(s/2);switch(o){case"XYZ":this._x=d*f*a+u*h*m,this._y=u*h*a-d*f*m,this._z=u*f*m+d*h*a,this._w=u*f*a-d*h*m;break;case"YXZ":this._x=d*f*a+u*h*m,this._y=u*h*a-d*f*m,this._z=u*f*m-d*h*a,this._w=u*f*a+d*h*m;break;case"ZXY":this._x=d*f*a-u*h*m,this._y=u*h*a+d*f*m,this._z=u*f*m+d*h*a,this._w=u*f*a-d*h*m;break;case"ZYX":this._x=d*f*a-u*h*m,this._y=u*h*a+d*f*m,this._z=u*f*m-d*h*a,this._w=u*f*a+d*h*m;break;case"YZX":this._x=d*f*a+u*h*m,this._y=u*h*a+d*f*m,this._z=u*f*m-d*h*a,this._w=u*f*a-d*h*m;break;case"XZY":this._x=d*f*a-u*h*m,this._y=u*h*a-d*f*m,this._z=u*f*m+d*h*a,this._w=u*f*a+d*h*m;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],l=t[5],c=t[9],u=t[2],f=t[6],a=t[10],d=n+l+a;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(s-u)*h,this._z=(o-i)*h}else if(n>l&&n>a){const h=2*Math.sqrt(1+n-l-a);this._w=(f-c)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+u)/h}else if(l>a){const h=2*Math.sqrt(1+l-n-a);this._w=(s-u)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(c+f)/h}else{const h=2*Math.sqrt(1+a-n-l);this._w=(o-i)/h,this._x=(s+u)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,l=t._x,c=t._y,u=t._z,f=t._w;return this._x=n*f+o*l+i*u-s*c,this._y=i*f+o*c+s*l-n*u,this._z=s*f+o*u+n*c-i*l,this._w=o*f-n*l-i*c-s*u,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,s=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,i=-i,s=-s,o=-o,l=-l);let c=1-t;if(l<.9995){const u=Math.acos(l),f=Math.sin(u);c=Math.sin(c*u)/f,t=Math.sin(t*u)/f,this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+i*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(e=0,t=0,n=0){I.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,l=e.z,c=e.w,u=2*(o*i-l*n),f=2*(l*t-s*i),a=2*(s*n-o*t);return this.x=t+c*u+o*a-l*f,this.y=n+c*f+l*u-s*a,this.z=i+c*a+s*f-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,l=t.y,c=t.z;return this.x=i*c-s*l,this.y=s*o-n*c,this.z=n*l-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xl.copy(this).projectOnVector(e),this.sub(xl)}reflect(e){return this.sub(xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xl=new I,Yd=new qn;class ze{constructor(e,t,n,i,s,o,l,c,u){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,l,c,u)}set(e,t,n,i,s,o,l,c,u){const f=this.elements;return f[0]=e,f[1]=i,f[2]=l,f[3]=t,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],f=n[4],a=n[7],d=n[2],h=n[5],m=n[8],x=i[0],g=i[3],p=i[6],v=i[1],_=i[4],M=i[7],E=i[2],T=i[5],C=i[8];return s[0]=o*x+l*v+c*E,s[3]=o*g+l*_+c*T,s[6]=o*p+l*M+c*C,s[1]=u*x+f*v+a*E,s[4]=u*g+f*_+a*T,s[7]=u*p+f*M+a*C,s[2]=d*x+h*v+m*E,s[5]=d*g+h*_+m*T,s[8]=d*p+h*M+m*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8];return t*o*f-t*l*u-n*s*f+n*l*c+i*s*u-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8],a=f*o-l*u,d=l*c-f*s,h=u*s-o*c,m=t*a+n*d+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=a*x,e[1]=(i*u-f*n)*x,e[2]=(l*n-i*o)*x,e[3]=d*x,e[4]=(f*t-i*c)*x,e[5]=(i*s-l*t)*x,e[6]=h*x,e[7]=(n*c-u*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,l){const c=Math.cos(s),u=Math.sin(s);return this.set(n*c,n*u,-n*(c*o+u*l)+o+e,-i*u,i*c,-i*(-u*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _l=new ze,$d=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bx(){const r={enabled:!0,workingColorSpace:St,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Yi?Na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return bo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return bo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[St]:{primaries:e,whitePoint:n,transfer:Na,toXYZ:$d,fromXYZ:Kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:$d,fromXYZ:Kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),r}const et=bx();function Pi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function rs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Dr;class Sx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Dr===void 0&&(Dr=yo("canvas")),Dr.width=e.width,Dr.height=e.height;const i=Dr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ax=0;class Yu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,l=i.length;o<l;o++)i[o].isDataTexture?s.push(vl(i[o].image)):s.push(vl(i[o]))}else s=vl(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function vl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Sx.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}let Mx=0;const yl=new I;class Ht extends Rr{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=ri,i=ri,s=Ut,o=wi,l=Pn,c=di,u=Ht.DEFAULT_ANISOTROPY,f=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Dn(),this.name="",this.source=new Yu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Me(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Me(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sr:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sr:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Jf;Ht.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,i=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const c=e.elements,u=c[0],f=c[4],a=c[8],d=c[1],h=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(a-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(a+x)<.1&&Math.abs(m+g)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(u+1)/2,M=(h+1)/2,E=(p+1)/2,T=(f+d)/4,C=(a+x)/4,O=(m+g)/4;return _>M&&_>E?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=T/n,s=C/n):M>E?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=T/i,s=O/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=C/s,i=O/s),this.set(n,i,s,t),this}let v=Math.sqrt((g-m)*(g-m)+(a-x)*(a-x)+(d-f)*(d-f));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(a-x)/v,this.z=(d-f)/v,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tx extends Rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const i={width:e,height:t,depth:n.depth},s=new Ht(i);this.textures=[];const o=n.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Yu(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class or extends Tx{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class up extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wx extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=rn,this.minFilter=rn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(s,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rs),Oo.subVectors(this.max,Rs),Nr.subVectors(e.a,Rs),Ur.subVectors(e.b,Rs),Or.subVectors(e.c,Rs),ki.subVectors(Ur,Nr),Bi.subVectors(Or,Ur),hr.subVectors(Nr,Or);let t=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-hr.z,hr.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,hr.z,0,-hr.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-hr.y,hr.x,0];return!bl(t,Nr,Ur,Or,Oo)||(t=[1,0,0,0,1,0,0,0,1],!bl(t,Nr,Ur,Or,Oo))?!1:(Fo.crossVectors(ki,Bi),t=[Fo.x,Fo.y,Fo.z],bl(t,Nr,Ur,Or,Oo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const mi=[new I,new I,new I,new I,new I,new I,new I,new I],Fn=new I,Uo=new Kn,Nr=new I,Ur=new I,Or=new I,ki=new I,Bi=new I,hr=new I,Rs=new I,Oo=new I,Fo=new I,fr=new I;function bl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){fr.fromArray(r,s);const l=i.x*Math.abs(fr.x)+i.y*Math.abs(fr.y)+i.z*Math.abs(fr.z),c=e.dot(fr),u=t.dot(fr),f=n.dot(fr);if(Math.max(-Math.max(c,u,f),Math.min(c,u,f))>l)return!1}return!0}const Ex=new Kn,Ps=new I,Sl=new I;class hi{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ex.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ps.subVectors(e,this.center);const t=Ps.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ps.copy(e.center).add(Sl)),this.expandByPoint(Ps.copy(e.center).sub(Sl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const gi=new I,Al=new I,ko=new I,zi=new I,Ml=new I,Bo=new I,Tl=new I;class Eo{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Al.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Al);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ko),l=zi.dot(this.direction),c=-zi.dot(ko),u=zi.lengthSq(),f=Math.abs(1-o*o);let a,d,h,m;if(f>0)if(a=o*c-l,d=o*l-c,m=s*f,a>=0)if(d>=-m)if(d<=m){const x=1/f;a*=x,d*=x,h=a*(a+o*d+2*l)+d*(o*a+d+2*c)+u}else d=s,a=Math.max(0,-(o*d+l)),h=-a*a+d*(d+2*c)+u;else d=-s,a=Math.max(0,-(o*d+l)),h=-a*a+d*(d+2*c)+u;else d<=-m?(a=Math.max(0,-(-o*s+l)),d=a>0?-s:Math.min(Math.max(-s,-c),s),h=-a*a+d*(d+2*c)+u):d<=m?(a=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+u):(a=Math.max(0,-(o*s+l)),d=a>0?s:Math.min(Math.max(-s,-c),s),h=-a*a+d*(d+2*c)+u);else d=o>0?-s:s,a=Math.max(0,-(o*d+l)),h=-a*a+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,a),i&&i.copy(Al).addScaledVector(ko,d),h}intersectSphere(e,t){gi.subVectors(e.center,this.origin);const n=gi.dot(this.direction),i=gi.dot(gi)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,l,c;const u=1/this.direction.x,f=1/this.direction.y,a=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,i=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,i=(e.min.x-d.x)*u),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),a>=0?(l=(e.min.z-d.z)*a,c=(e.max.z-d.z)*a):(l=(e.max.z-d.z)*a,c=(e.min.z-d.z)*a),n>c||l>i)||((l>n||n!==n)&&(n=l),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,i,s){Ml.subVectors(t,e),Bo.subVectors(n,e),Tl.crossVectors(Ml,Bo);let o=this.direction.dot(Tl),l;if(o>0){if(i)return null;l=1}else if(o<0)l=-1,o=-o;else return null;zi.subVectors(this.origin,e);const c=l*this.direction.dot(Bo.crossVectors(zi,Bo));if(c<0)return null;const u=l*this.direction.dot(Ml.cross(zi));if(u<0||c+u>o)return null;const f=-l*zi.dot(Tl);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ke{constructor(e,t,n,i,s,o,l,c,u,f,a,d,h,m,x,g){ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,l,c,u,f,a,d,h,m,x,g)}set(e,t,n,i,s,o,l,c,u,f,a,d,h,m,x,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=l,p[13]=c,p[2]=u,p[6]=f,p[10]=a,p[14]=d,p[3]=h,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ke().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),o=1/Fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(i),u=Math.sin(i),f=Math.cos(s),a=Math.sin(s);if(e.order==="XYZ"){const d=o*f,h=o*a,m=l*f,x=l*a;t[0]=c*f,t[4]=-c*a,t[8]=u,t[1]=h+m*u,t[5]=d-x*u,t[9]=-l*c,t[2]=x-d*u,t[6]=m+h*u,t[10]=o*c}else if(e.order==="YXZ"){const d=c*f,h=c*a,m=u*f,x=u*a;t[0]=d+x*l,t[4]=m*l-h,t[8]=o*u,t[1]=o*a,t[5]=o*f,t[9]=-l,t[2]=h*l-m,t[6]=x+d*l,t[10]=o*c}else if(e.order==="ZXY"){const d=c*f,h=c*a,m=u*f,x=u*a;t[0]=d-x*l,t[4]=-o*a,t[8]=m+h*l,t[1]=h+m*l,t[5]=o*f,t[9]=x-d*l,t[2]=-o*u,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const d=o*f,h=o*a,m=l*f,x=l*a;t[0]=c*f,t[4]=m*u-h,t[8]=d*u+x,t[1]=c*a,t[5]=x*u+d,t[9]=h*u-m,t[2]=-u,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,h=o*u,m=l*c,x=l*u;t[0]=c*f,t[4]=x-d*a,t[8]=m*a+h,t[1]=a,t[5]=o*f,t[9]=-l*f,t[2]=-u*f,t[6]=h*a+m,t[10]=d-x*a}else if(e.order==="XZY"){const d=o*c,h=o*u,m=l*c,x=l*u;t[0]=c*f,t[4]=-a,t[8]=u*f,t[1]=d*a+x,t[5]=o*f,t[9]=h*a-m,t[2]=m*a-h,t[6]=l*f,t[10]=x*a+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cx,e,Rx)}lookAt(e,t,n){const i=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Vi.crossVectors(n,fn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Vi.crossVectors(n,fn)),Vi.normalize(),zo.crossVectors(fn,Vi),i[0]=Vi.x,i[4]=zo.x,i[8]=fn.x,i[1]=Vi.y,i[5]=zo.y,i[9]=fn.y,i[2]=Vi.z,i[6]=zo.z,i[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],f=n[1],a=n[5],d=n[9],h=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],_=n[7],M=n[11],E=n[15],T=i[0],C=i[4],O=i[8],S=i[12],A=i[1],L=i[5],B=i[9],V=i[13],H=i[2],K=i[6],Y=i[10],re=i[14],G=i[3],ie=i[7],ae=i[11],Ce=i[15];return s[0]=o*T+l*A+c*H+u*G,s[4]=o*C+l*L+c*K+u*ie,s[8]=o*O+l*B+c*Y+u*ae,s[12]=o*S+l*V+c*re+u*Ce,s[1]=f*T+a*A+d*H+h*G,s[5]=f*C+a*L+d*K+h*ie,s[9]=f*O+a*B+d*Y+h*ae,s[13]=f*S+a*V+d*re+h*Ce,s[2]=m*T+x*A+g*H+p*G,s[6]=m*C+x*L+g*K+p*ie,s[10]=m*O+x*B+g*Y+p*ae,s[14]=m*S+x*V+g*re+p*Ce,s[3]=v*T+_*A+M*H+E*G,s[7]=v*C+_*L+M*K+E*ie,s[11]=v*O+_*B+M*Y+E*ae,s[15]=v*S+_*V+M*re+E*Ce,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],l=e[5],c=e[9],u=e[13],f=e[2],a=e[6],d=e[10],h=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*c*a-i*u*a-s*l*d+n*u*d+i*l*h-n*c*h)+x*(+t*c*h-t*u*d+s*o*d-i*o*h+i*u*f-s*c*f)+g*(+t*u*a-t*l*h-s*o*a+n*o*h+s*l*f-n*u*f)+p*(-i*l*f-t*c*a+t*l*d+i*o*a-n*o*d+n*c*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8],a=e[9],d=e[10],h=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=a*g*u-x*d*u+x*c*h-l*g*h-a*c*p+l*d*p,_=m*d*u-f*g*u-m*c*h+o*g*h+f*c*p-o*d*p,M=f*x*u-m*a*u+m*l*h-o*x*h-f*l*p+o*a*p,E=m*a*c-f*x*c-m*l*d+o*x*d+f*l*g-o*a*g,T=t*v+n*_+i*M+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=v*C,e[1]=(x*d*s-a*g*s-x*i*h+n*g*h+a*i*p-n*d*p)*C,e[2]=(l*g*s-x*c*s+x*i*u-n*g*u-l*i*p+n*c*p)*C,e[3]=(a*c*s-l*d*s-a*i*u+n*d*u+l*i*h-n*c*h)*C,e[4]=_*C,e[5]=(f*g*s-m*d*s+m*i*h-t*g*h-f*i*p+t*d*p)*C,e[6]=(m*c*s-o*g*s-m*i*u+t*g*u+o*i*p-t*c*p)*C,e[7]=(o*d*s-f*c*s+f*i*u-t*d*u-o*i*h+t*c*h)*C,e[8]=M*C,e[9]=(m*a*s-f*x*s-m*n*h+t*x*h+f*n*p-t*a*p)*C,e[10]=(o*x*s-m*l*s+m*n*u-t*x*u-o*n*p+t*l*p)*C,e[11]=(f*l*s-o*a*s-f*n*u+t*a*u+o*n*h-t*l*h)*C,e[12]=E*C,e[13]=(f*x*i-m*a*i+m*n*d-t*x*d-f*n*g+t*a*g)*C,e[14]=(m*l*i-o*x*i-m*n*c+t*x*c+o*n*g-t*l*g)*C,e[15]=(o*a*i-f*l*i+f*n*c-t*a*c-o*n*d+t*l*d)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,l=e.y,c=e.z,u=s*o,f=s*l;return this.set(u*o+n,u*l-i*c,u*c+i*l,0,u*l+i*c,f*l+n,f*c-i*o,0,u*c-i*l,f*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,l=t._z,c=t._w,u=s+s,f=o+o,a=l+l,d=s*u,h=s*f,m=s*a,x=o*f,g=o*a,p=l*a,v=c*u,_=c*f,M=c*a,E=n.x,T=n.y,C=n.z;return i[0]=(1-(x+p))*E,i[1]=(h+M)*E,i[2]=(m-_)*E,i[3]=0,i[4]=(h-M)*T,i[5]=(1-(d+p))*T,i[6]=(g+v)*T,i[7]=0,i[8]=(m+_)*C,i[9]=(g-v)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Fr.set(i[0],i[1],i[2]).length();const o=Fr.set(i[4],i[5],i[6]).length(),l=Fr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],kn.copy(this);const u=1/s,f=1/o,a=1/l;return kn.elements[0]*=u,kn.elements[1]*=u,kn.elements[2]*=u,kn.elements[4]*=f,kn.elements[5]*=f,kn.elements[6]*=f,kn.elements[8]*=a,kn.elements[9]*=a,kn.elements[10]*=a,t.setFromRotationMatrix(kn),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,o,l=si,c=!1){const u=this.elements,f=2*s/(t-e),a=2*s/(n-i),d=(t+e)/(t-e),h=(n+i)/(n-i);let m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(l===si)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(l===Ua)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=a,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,i,s,o,l=si,c=!1){const u=this.elements,f=2/(t-e),a=2/(n-i),d=-(t+e)/(t-e),h=-(n+i)/(n-i);let m,x;if(c)m=1/(o-s),x=o/(o-s);else if(l===si)m=-2/(o-s),x=-(o+s)/(o-s);else if(l===Ua)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=a,u[9]=0,u[13]=h,u[2]=0,u[6]=0,u[10]=m,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Fr=new I,kn=new ke,Cx=new I(0,0,0),Rx=new I(1,1,1),Vi=new I,zo=new I,fn=new I,jd=new ke,Zd=new qn;class Sn{constructor(e=0,t=0,n=0,i=Sn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],l=i[8],c=i[1],u=i[5],f=i[9],a=i[2],d=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,h),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-a,s),this._z=0);break;case"ZXY":this._x=Math.asin(We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-a,h),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-a,s)):(this._x=0,this._y=Math.atan2(l,h));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zd.setFromEuler(this),this.setFromQuaternion(Zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Sn.DEFAULT_ORDER="XYZ";class dp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Px=0;const Jd=new I,kr=new qn,xi=new ke,Vo=new I,Is=new I,Ix=new I,Lx=new qn,Qd=new I(1,0,0),eh=new I(0,1,0),th=new I(0,0,1),nh={type:"added"},Dx={type:"removed"},Br={type:"childadded",child:null},wl={type:"childremoved",child:null};class Pt extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new I,t=new Sn,n=new qn,i=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ke},normalMatrix:{value:new ze}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Qd,e)}rotateY(e){return this.rotateOnAxis(eh,e)}rotateZ(e){return this.rotateOnAxis(th,e)}translateOnAxis(e,t){return Jd.copy(e).applyQuaternion(this.quaternion),this.position.add(Jd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qd,e)}translateY(e){return this.translateOnAxis(eh,e)}translateZ(e){return this.translateOnAxis(th,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vo.copy(e):Vo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Is,Vo,this.up):xi.lookAt(Vo,Is,this.up),this.quaternion.setFromRotationMatrix(xi),i&&(xi.extractRotation(i.matrixWorld),kr.setFromRotationMatrix(xi),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nh),Br.child=e,this.dispatchEvent(Br),Br.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dx),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nh),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,e,Ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,Lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(l=>({...l})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let u=0,f=c.length;u<f;u++){const a=c[u];s(e.shapes,a)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(s(e.materials,this.material[c]));i.material=l}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];i.animations.push(s(e.animations,c))}}if(t){const l=o(e.geometries),c=o(e.materials),u=o(e.textures),f=o(e.images),a=o(e.shapes),d=o(e.skeletons),h=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),a.length>0&&(n.shapes=a),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(l){const c=[];for(const u in l){const f=l[u];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Pt.DEFAULT_UP=new I(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Bn=new I,_i=new I,El=new I,vi=new I,zr=new I,Vr=new I,ih=new I,Cl=new I,Rl=new I,Pl=new I,Il=new st,Ll=new st,Dl=new st;class Hn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Bn.subVectors(e,t),i.cross(Bn);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Bn.subVectors(i,t),_i.subVectors(n,t),El.subVectors(e,t);const o=Bn.dot(Bn),l=Bn.dot(_i),c=Bn.dot(El),u=_i.dot(_i),f=_i.dot(El),a=o*u-l*l;if(a===0)return s.set(0,0,0),null;const d=1/a,h=(u*c-l*f)*d,m=(o*f-l*c)*d;return s.set(1-h-m,m,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,i,s,o,l,c){return this.getBarycoord(e,t,n,i,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,vi.x),c.addScaledVector(o,vi.y),c.addScaledVector(l,vi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Il.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Il.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Il,s.x),o.addScaledVector(Ll,s.y),o.addScaledVector(Dl,s.z),o}static isFrontFacing(e,t,n,i){return Bn.subVectors(n,t),_i.subVectors(e,t),Bn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Bn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return Hn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,l;zr.subVectors(i,n),Vr.subVectors(s,n),Cl.subVectors(e,n);const c=zr.dot(Cl),u=Vr.dot(Cl);if(c<=0&&u<=0)return t.copy(n);Rl.subVectors(e,i);const f=zr.dot(Rl),a=Vr.dot(Rl);if(f>=0&&a<=f)return t.copy(i);const d=c*a-f*u;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(zr,o);Pl.subVectors(e,s);const h=zr.dot(Pl),m=Vr.dot(Pl);if(m>=0&&h<=m)return t.copy(s);const x=h*u-c*m;if(x<=0&&u>=0&&m<=0)return l=u/(u-m),t.copy(n).addScaledVector(Vr,l);const g=f*m-h*a;if(g<=0&&a-f>=0&&h-m>=0)return ih.subVectors(s,i),l=(a-f)/(a-f+(h-m)),t.copy(i).addScaledVector(ih,l);const p=1/(g+x+d);return o=x*p,l=d*p,t.copy(n).addScaledVector(zr,o).addScaledVector(Vr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Nl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Xu(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Nl(o,s,e+1/3),this.g=Nl(o,s,e),this.b=Nl(o,s,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&Me("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],l=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Me("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Me("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=hp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Me("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return et.workingToColorSpace(qt.copy(this),e),Math.round(We(qt.r*255,0,255))*65536+Math.round(We(qt.g*255,0,255))*256+Math.round(We(qt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(qt.copy(this),t);const n=qt.r,i=qt.g,s=qt.b,o=Math.max(n,i,s),l=Math.min(n,i,s);let c,u;const f=(l+o)/2;if(l===o)c=0,u=0;else{const a=o-l;switch(u=f<=.5?a/(o+l):a/(2-o-l),o){case n:c=(i-s)/a+(i<s?6:0);break;case i:c=(s-n)/a+2;break;case s:c=(n-i)/a+4;break}c/=6}return e.h=c,e.s=u,e.l=f,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=Vt){et.workingToColorSpace(qt.copy(this),e);const t=qt.r,n=qt.g,i=qt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(Ho);const n=Zs(Hi.h,Ho.h,t),i=Zs(Hi.s,Ho.s,t),s=Zs(Hi.l,Ho.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qt=new be;be.NAMES=hp;let Nx=0;class ci extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=is,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=pc,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Me(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){Me(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fc&&(n.blendSrc=this.blendSrc),this.blendDst!==pc&&(n.blendDst=this.blendDst),this.blendEquation!==yr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Lr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Lr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Lr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class In extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new I,Go=new ge;let Ux=0;class it{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ux++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qc,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),s=at(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qc&&(e.usage=this.usage),e}}class fp extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class pp extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ui extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ox=0;const Tn=new ke,Ul=new Pt,Hr=new I,pn=new Kn,Ls=new Kn,zt=new I;class An extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cp(e)?pp:fp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return Ul.lookAt(e),Ul.updateMatrix(),this.applyMatrix4(Ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ui(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Ls.setFromBufferAttribute(l),this.morphTargetsRelative?(zt.addVectors(pn.min,Ls.min),pn.expandByPoint(zt),zt.addVectors(pn.max,Ls.max),pn.expandByPoint(zt)):(pn.expandByPoint(Ls.min),pn.expandByPoint(Ls.max))}pn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)zt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],c=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)zt.fromBufferAttribute(l,u),c&&(Hr.fromBufferAttribute(e,u),zt.add(Hr)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),l=[],c=[];for(let O=0;O<n.count;O++)l[O]=new I,c[O]=new I;const u=new I,f=new I,a=new I,d=new ge,h=new ge,m=new ge,x=new I,g=new I;function p(O,S,A){u.fromBufferAttribute(n,O),f.fromBufferAttribute(n,S),a.fromBufferAttribute(n,A),d.fromBufferAttribute(s,O),h.fromBufferAttribute(s,S),m.fromBufferAttribute(s,A),f.sub(u),a.sub(u),h.sub(d),m.sub(d);const L=1/(h.x*m.y-m.x*h.y);isFinite(L)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(a,-h.y).multiplyScalar(L),g.copy(a).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(L),l[O].add(x),l[S].add(x),l[A].add(x),c[O].add(g),c[S].add(g),c[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let O=0,S=v.length;O<S;++O){const A=v[O],L=A.start,B=A.count;for(let V=L,H=L+B;V<H;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const _=new I,M=new I,E=new I,T=new I;function C(O){E.fromBufferAttribute(i,O),T.copy(E);const S=l[O];_.copy(S),_.sub(E.multiplyScalar(E.dot(S))).normalize(),M.crossVectors(T,S);const L=M.dot(c[O])<0?-1:1;o.setXYZW(O,_.x,_.y,_.z,L)}for(let O=0,S=v.length;O<S;++O){const A=v[O],L=A.start,B=A.count;for(let V=L,H=L+B;V<H;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);const i=new I,s=new I,o=new I,l=new I,c=new I,u=new I,f=new I,a=new I;if(e)for(let d=0,h=e.count;d<h;d+=3){const m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),f.subVectors(o,s),a.subVectors(i,s),f.cross(a),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,g),l.add(f),c.add(f),u.add(f),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,h=t.count;d<h;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),a.subVectors(i,s),f.cross(a),n.setXYZ(d+0,f.x,f.y,f.z),n.setXYZ(d+1,f.x,f.y,f.z),n.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(l,c){const u=l.array,f=l.itemSize,a=l.normalized,d=new u.constructor(c.length*f);let h=0,m=0;for(let x=0,g=c.length;x<g;x++){l.isInterleavedBufferAttribute?h=c[x]*l.data.stride+l.offset:h=c[x]*f;for(let p=0;p<f;p++)d[m++]=u[h++]}return new it(d,f,a)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new An,n=this.index.array,i=this.attributes;for(const l in i){const c=i[l],u=e(c,n);t.setAttribute(l,u)}const s=this.morphAttributes;for(const l in s){const c=[],u=s[l];for(let f=0,a=u.length;f<a;f++){const d=u[f],h=e(d,n);c.push(h)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const u=o[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const u=n[c];e.data.attributes[c]=u.toJSON(e.data)}const i={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],f=[];for(let a=0,d=u.length;a<d;a++){const h=u[a];f.push(h.toJSON(e.data))}f.length>0&&(i[c]=f,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const u in i){const f=i[u];this.setAttribute(u,f.clone(t))}const s=e.morphAttributes;for(const u in s){const f=[],a=s[u];for(let d=0,h=a.length;d<h;d++)f.push(a[d].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,f=o.length;u<f;u++){const a=o[u];this.addGroup(a.start,a.count,a.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rh=new ke,pr=new Eo,Wo=new hi,sh=new I,qo=new I,Xo=new I,Yo=new I,Ol=new I,$o=new I,oh=new I,Ko=new I;class At extends Pt{constructor(e=new An,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const l=this.morphTargetInfluences;if(s&&l){$o.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const f=l[c],a=s[c];f!==0&&(Ol.fromBufferAttribute(a,e),o?$o.addScaledVector(Ol,f):$o.addScaledVector(Ol.sub(t),f))}t.add($o)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),pr.copy(e.ray).recast(e.near),!(Wo.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Wo,sh)===null||pr.origin.distanceToSquared(sh)>(e.far-e.near)**2))&&(rh.copy(s).invert(),pr.copy(e.ray).applyMatrix4(rh),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,u=s.attributes.uv,f=s.attributes.uv1,a=s.attributes.normal,d=s.groups,h=s.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=o[g.materialIndex],v=Math.max(g.start,h.start),_=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let M=v,E=_;M<E;M+=3){const T=l.getX(M),C=l.getX(M+1),O=l.getX(M+2);i=jo(this,p,e,n,u,f,a,T,C,O),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){const v=l.getX(g),_=l.getX(g+1),M=l.getX(g+2);i=jo(this,o,e,n,u,f,a,v,_,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){const g=d[m],p=o[g.materialIndex],v=Math.max(g.start,h.start),_=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let M=v,E=_;M<E;M+=3){const T=M,C=M+1,O=M+2;i=jo(this,p,e,n,u,f,a,T,C,O),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let g=m,p=x;g<p;g+=3){const v=g,_=g+1,M=g+2;i=jo(this,o,e,n,u,f,a,v,_,M),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Fx(r,e,t,n,i,s,o,l){let c;if(e.side===cn?c=n.intersectTriangle(o,s,i,!0,l):c=n.intersectTriangle(i,s,o,e.side===Li,l),c===null)return null;Ko.copy(l),Ko.applyMatrix4(r.matrixWorld);const u=t.ray.origin.distanceTo(Ko);return u<t.near||u>t.far?null:{distance:u,point:Ko.clone(),object:r}}function jo(r,e,t,n,i,s,o,l,c,u){r.getVertexPosition(l,qo),r.getVertexPosition(c,Xo),r.getVertexPosition(u,Yo);const f=Fx(r,e,t,n,qo,Xo,Yo,oh);if(f){const a=new I;Hn.getBarycoord(oh,qo,Xo,Yo,a),i&&(f.uv=Hn.getInterpolatedAttribute(i,l,c,u,a,new ge)),s&&(f.uv1=Hn.getInterpolatedAttribute(s,l,c,u,a,new ge)),o&&(f.normal=Hn.getInterpolatedAttribute(o,l,c,u,a,new I),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const d={a:l,b:c,c:u,normal:new I,materialIndex:0};Hn.getNormal(qo,Xo,Yo,d.normal),f.face=d,f.barycoord=a}return f}class Co extends An{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const l=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const c=[],u=[],f=[],a=[];let d=0,h=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ui(u,3)),this.setAttribute("normal",new ui(f,3)),this.setAttribute("uv",new ui(a,2));function m(x,g,p,v,_,M,E,T,C,O,S){const A=M/C,L=E/O,B=M/2,V=E/2,H=T/2,K=C+1,Y=O+1;let re=0,G=0;const ie=new I;for(let ae=0;ae<Y;ae++){const Ce=ae*L-V;for(let Qe=0;Qe<K;Qe++){const lt=Qe*A-B;ie[x]=lt*v,ie[g]=Ce*_,ie[p]=H,u.push(ie.x,ie.y,ie.z),ie[x]=0,ie[g]=0,ie[p]=T>0?1:-1,f.push(ie.x,ie.y,ie.z),a.push(Qe/C),a.push(1-ae/O),re+=1}}for(let ae=0;ae<O;ae++)for(let Ce=0;Ce<C;Ce++){const Qe=d+Ce+K*ae,lt=d+Ce+K*(ae+1),pt=d+(Ce+1)+K*(ae+1),mt=d+(Ce+1)+K*ae;c.push(Qe,lt,mt),c.push(lt,pt,mt),G+=6}l.addGroup(h,G,S),h+=G,d+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function fs(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Zt(r){const e={};for(let t=0;t<r.length;t++){const n=fs(r[t]);for(const i in n)e[i]=n[i]}return e}function kx(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function mp(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const Bx={clone:fs,merge:Zt};var zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ht extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zx,this.fragmentShader=Vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=kx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class gp extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new I,ah=new ge,lh=new ge;class en extends gp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hs*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,ah,lh),t.subVectors(lh,ah)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(js*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,u=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/u,i*=o.width/c,n*=o.height/u}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Gr=-90,Wr=1;class Hx extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new en(Gr,Wr,e,t);i.layers=this.layers,this.add(i);const s=new en(Gr,Wr,e,t);s.layers=this.layers,this.add(s);const o=new en(Gr,Wr,e,t);o.layers=this.layers,this.add(o);const l=new en(Gr,Wr,e,t);l.layers=this.layers,this.add(l);const c=new en(Gr,Wr,e,t);c.layers=this.layers,this.add(c);const u=new en(Gr,Wr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,l,c]=t;for(const u of t)this.remove(u);if(e===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,u,f]=this.children,a=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,l),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,u),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,f),e.setRenderTarget(a,d,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class xp extends Ht{constructor(e=[],t=us,n,i,s,o,l,c,u,f){super(e,t,n,i,s,o,l,c,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Gx extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xp(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Co(5,5,5),s=new ht({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ri});s.uniforms.tEquirect.value=t;const o=new At(i,s),l=t.minFilter;return t.minFilter===wi&&(t.minFilter=Ut),new Hx(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class _n extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wx={type:"move"};class Fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const l=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),p=this._getHandJoint(u,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const f=u.joints["index-finger-tip"],a=u.joints["thumb-tip"],d=f.position.distanceTo(a.position),h=.02,m=.005;u.inputState.pinching&&d>h+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=h-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(l.matrix.fromArray(i.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,i.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(i.linearVelocity)):l.hasLinearVelocity=!1,i.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(i.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return l!==null&&(l.visible=i!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class _p extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class qx{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qc,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const jt=new I;class $u{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Vn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Vn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Vn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Vn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),s=at(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new $u(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const ch=new I,uh=new st,dh=new st,Xx=new I,hh=new ke,Zo=new I,kl=new hi,fh=new ke,Bl=new Eo;class vp extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hd,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kl.copy(this.boundingSphere),kl.applyMatrix4(i),e.ray.intersectsSphere(kl)!==!1&&(fh.copy(i).invert(),Bl.copy(e.ray).applyMatrix4(fh),!(this.boundingBox!==null&&Bl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Me("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;uh.fromBufferAttribute(i.attributes.skinIndex,e),dh.fromBufferAttribute(i.attributes.skinWeight,e),ch.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){const o=dh.getComponent(s);if(o!==0){const l=uh.getComponent(s);hh.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(Xx.copy(ch).applyMatrix4(hh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class yp extends Pt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ku extends Ht{constructor(e=null,t=1,n=1,i,s,o,l,c,u=rn,f=rn,a,d){super(null,o,l,c,u,f,i,s,a,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ph=new ke,Yx=new ke;class ju{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Me("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){const l=e[s]?e[s].matrixWorld:Yx;ph.multiplyMatrices(l,t[s]),ph.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new ju(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ku(t,e,e,Pn,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const s=e.bones[n];let o=t[s];o===void 0&&(Me("Skeleton: No bone found with UUID:",s),o=new yp),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){const o=t[i];e.bones.push(o.uuid);const l=n[i];e.boneInverses.push(l.toArray())}return e}}class Fa extends it{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qr=new ke,mh=new ke,Jo=[],gh=new Kn,$x=new ke,Ds=new At,Ns=new hi;class bp extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$x)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),gh.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(gh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Ns.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Ns)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let l=0;l<n.length;l++)n[l]=i[o+l]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),e.ray.intersectsSphere(Ns)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,qr),mh.multiplyMatrices(n,qr),Ds.matrixWorld=mh,Ds.raycast(e,Jo);for(let o=0,l=Jo.length;o<l;o++){const c=Jo[o];c.instanceId=s,c.object=this,t.push(c)}Jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ku(new Float32Array(i*this.count),i,this.count,Bu,Wn));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<n.length;u++)o+=n[u];const l=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=l,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const zl=new I,Kx=new I,jx=new ze;class vr{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=zl.subVectors(n,t).cross(Kx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(zl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||jx.getNormalMatrix(e),i=this.coplanarPoint(zl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mr=new hi,Zx=new ge(.5,.5),Qo=new I;class Zu{constructor(e=new vr,t=new vr,n=new vr,i=new vr,s=new vr,o=new vr){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(i),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){const i=this.planes,s=e.elements,o=s[0],l=s[1],c=s[2],u=s[3],f=s[4],a=s[5],d=s[6],h=s[7],m=s[8],x=s[9],g=s[10],p=s[11],v=s[12],_=s[13],M=s[14],E=s[15];if(i[0].setComponents(u-o,h-f,p-m,E-v).normalize(),i[1].setComponents(u+o,h+f,p+m,E+v).normalize(),i[2].setComponents(u+l,h+a,p+x,E+_).normalize(),i[3].setComponents(u-l,h-a,p-x,E-_).normalize(),n)i[4].setComponents(c,d,g,M).normalize(),i[5].setComponents(u-c,h-d,p-g,E-M).normalize();else if(i[4].setComponents(u-c,h-d,p-g,E-M).normalize(),t===si)i[5].setComponents(u+c,h+d,p+g,E+M).normalize();else if(t===Ua)i[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);const t=Zx.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Qo.x=i.normal.x>0?e.max.x:e.min.x,Qo.y=i.normal.y>0?e.max.y:e.min.y,Qo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sp extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ka=new I,Ba=new I,xh=new ke,Us=new Eo,ea=new hi,Vl=new I,_h=new I;class Ju extends Pt{constructor(e=new An,t=new Sp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)ka.fromBufferAttribute(t,i-1),Ba.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ka.distanceTo(Ba);e.setAttribute("lineDistance",new ui(n,1))}else Me("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=s,e.ray.intersectsSphere(ea)===!1)return;xh.copy(i).invert(),Us.copy(e.ray).applyMatrix4(xh);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=this.isLineSegments?2:1,f=n.index,d=n.attributes.position;if(f!==null){const h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=h,g=m-1;x<g;x+=u){const p=f.getX(x),v=f.getX(x+1),_=ta(this,e,Us,c,p,v,x);_&&t.push(_)}if(this.isLineLoop){const x=f.getX(m-1),g=f.getX(h),p=ta(this,e,Us,c,x,g,m-1);p&&t.push(p)}}else{const h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=h,g=m-1;x<g;x+=u){const p=ta(this,e,Us,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){const x=ta(this,e,Us,c,m-1,h,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function ta(r,e,t,n,i,s,o){const l=r.geometry.attributes.position;if(ka.fromBufferAttribute(l,i),Ba.fromBufferAttribute(l,s),t.distanceSqToSegment(ka,Ba,Vl,_h)>n)return;Vl.applyMatrix4(r.matrixWorld);const u=e.ray.origin.distanceTo(Vl);if(!(u<e.near||u>e.far))return{distance:u,point:_h.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}const vh=new I,yh=new I;class Jx extends Ju{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)vh.fromBufferAttribute(t,i),yh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+vh.distanceTo(yh);e.setAttribute("lineDistance",new ui(n,1))}else Me("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qx extends Ju{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ap extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bh=new ke,eu=new Eo,na=new hi,ia=new I;class Mp extends Pt{constructor(e=new An,t=new Ap){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=s,e.ray.intersectsSphere(na)===!1)return;bh.copy(i).invert(),eu.copy(e.ray).applyMatrix4(bh);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,u=n.index,a=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),h=Math.min(u.count,o.start+o.count);for(let m=d,x=h;m<x;m++){const g=u.getX(m);ia.fromBufferAttribute(a,g),Sh(ia,g,c,i,e,t,this)}}else{const d=Math.max(0,o.start),h=Math.min(a.count,o.start+o.count);for(let m=d,x=h;m<x;m++)ia.fromBufferAttribute(a,m),Sh(ia,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Sh(r,e,t,n,i,s,o){const l=eu.distanceSqToPoint(r);if(l<t){const c=new I;eu.closestPointToPoint(r,c),c.applyMatrix4(n);const u=i.ray.origin.distanceTo(c);if(u<i.near||u>i.far)return;s.push({distance:u,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Tp extends Ht{constructor(e,t,n=Tr,i,s,o,l=rn,c=rn,u,f=go,a=1){if(f!==go&&f!==xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:a};super(d,i,s,o,l,c,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class wp extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let l=0,c=s-1,u;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),u=n[i]-o,u<0)l=i+1;else if(u>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(s-1);const f=n[i],d=n[i+1]-f,h=(o-f)/d;return(i+h)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);const o=this.getPoint(i),l=this.getPoint(s),c=t||(o.isVector2?new ge:new I);return c.copy(l).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new I,i=[],s=[],o=[],l=new I,c=new ke;for(let h=0;h<=e;h++){const m=h/e;i[h]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let u=Number.MAX_VALUE;const f=Math.abs(i[0].x),a=Math.abs(i[0].y),d=Math.abs(i[0].z);f<=u&&(u=f,n.set(1,0,0)),a<=u&&(u=a,n.set(0,1,0)),d<=u&&n.set(0,0,1),l.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],l),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),l.crossVectors(i[h-1],i[h]),l.length()>Number.EPSILON){l.normalize();const m=Math.acos(We(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(l,m))}o[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(We(s[0].dot(s[e]),-1,1));h/=e,i[0].dot(l.crossVectors(s[0],s[e]))>0&&(h=-h);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(i[m],h*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Qu extends fi{constructor(e=0,t=0,n=1,i=1,s=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new ge){const n=t,i=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);const l=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const f=Math.cos(this.aRotation),a=Math.sin(this.aRotation),d=c-this.aX,h=u-this.aY;c=d*f-h*a+this.aX,u=d*a+h*f+this.aY}return n.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class e_ extends Qu{constructor(e,t,n,i,s,o){super(e,t,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ed(){let r=0,e=0,t=0,n=0;function i(s,o,l,c){r=s,e=l,t=-3*s+3*o-2*l-c,n=2*s-2*o+l+c}return{initCatmullRom:function(s,o,l,c,u){i(o,l,u*(l-s),u*(c-o))},initNonuniformCatmullRom:function(s,o,l,c,u,f,a){let d=(o-s)/u-(l-s)/(u+f)+(l-o)/f,h=(l-o)/f-(c-o)/(f+a)+(c-l)/a;d*=f,h*=f,i(o,l,d,h)},calc:function(s){const o=s*s,l=o*s;return r+e*s+t*o+n*l}}}const ra=new I,Hl=new ed,Gl=new ed,Wl=new ed;class t_ extends fi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){const n=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*e;let l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:c===0&&l===s-1&&(l=s-2,c=1);let u,f;this.closed||l>0?u=i[(l-1)%s]:(ra.subVectors(i[0],i[1]).add(i[0]),u=ra);const a=i[l%s],d=i[(l+1)%s];if(this.closed||l+2<s?f=i[(l+2)%s]:(ra.subVectors(i[s-1],i[s-2]).add(i[s-1]),f=ra),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(u.distanceToSquared(a),h),x=Math.pow(a.distanceToSquared(d),h),g=Math.pow(d.distanceToSquared(f),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Hl.initNonuniformCatmullRom(u.x,a.x,d.x,f.x,m,x,g),Gl.initNonuniformCatmullRom(u.y,a.y,d.y,f.y,m,x,g),Wl.initNonuniformCatmullRom(u.z,a.z,d.z,f.z,m,x,g)}else this.curveType==="catmullrom"&&(Hl.initCatmullRom(u.x,a.x,d.x,f.x,this.tension),Gl.initCatmullRom(u.y,a.y,d.y,f.y,this.tension),Wl.initCatmullRom(u.z,a.z,d.z,f.z,this.tension));return n.set(Hl.calc(c),Gl.calc(c),Wl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ah(r,e,t,n,i){const s=(n-e)*.5,o=(i-t)*.5,l=r*r,c=r*l;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*l+s*r+t}function n_(r,e){const t=1-r;return t*t*e}function i_(r,e){return 2*(1-r)*r*e}function r_(r,e){return r*r*e}function Js(r,e,t,n){return n_(r,e)+i_(r,t)+r_(r,n)}function s_(r,e){const t=1-r;return t*t*t*e}function o_(r,e){const t=1-r;return 3*t*t*r*e}function a_(r,e){return 3*(1-r)*r*r*e}function l_(r,e){return r*r*r*e}function Qs(r,e,t,n,i){return s_(r,e)+o_(r,t)+a_(r,n)+l_(r,i)}class Ep extends fi{constructor(e=new ge,t=new ge,n=new ge,i=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ge){const n=t,i=this.v0,s=this.v1,o=this.v2,l=this.v3;return n.set(Qs(e,i.x,s.x,o.x,l.x),Qs(e,i.y,s.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class c_ extends fi{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){const n=t,i=this.v0,s=this.v1,o=this.v2,l=this.v3;return n.set(Qs(e,i.x,s.x,o.x,l.x),Qs(e,i.y,s.y,o.y,l.y),Qs(e,i.z,s.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cp extends fi{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class u_ extends fi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Rp extends fi{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Js(e,i.x,s.x,o.x),Js(e,i.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class d_ extends fi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){const n=t,i=this.v0,s=this.v1,o=this.v2;return n.set(Js(e,i.x,s.x,o.x),Js(e,i.y,s.y,o.y),Js(e,i.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pp extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const n=t,i=this.points,s=(i.length-1)*e,o=Math.floor(s),l=s-o,c=i[o===0?o:o-1],u=i[o],f=i[o>i.length-2?i.length-1:o+1],a=i[o>i.length-3?i.length-1:o+2];return n.set(Ah(l,c.x,u.x,f.x,a.x),Ah(l,c.y,u.y,f.y,a.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ge().fromArray(i))}return this}}var Mh=Object.freeze({__proto__:null,ArcCurve:e_,CatmullRomCurve3:t_,CubicBezierCurve:Ep,CubicBezierCurve3:c_,EllipseCurve:Qu,LineCurve:Cp,LineCurve3:u_,QuadraticBezierCurve:Rp,QuadraticBezierCurve3:d_,SplineCurve:Pp});class h_ extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let s=0;for(;s<i.length;){if(i[s]>=n){const o=i[s]-n,l=this.curves[s],c=l.getLength(),u=c===0?0:1-o/c;return l.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,s=this.curves;i<s.length;i++){const o=s[i],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(l);for(let u=0;u<c.length;u++){const f=c[u];n&&n.equals(f)||(t.push(f),n=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Mh[i.type]().fromJSON(i))}return this}}class tu extends h_{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Cp(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const s=new Rp(this.currentPoint.clone(),new ge(e,t),new ge(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,o){const l=new Ep(this.currentPoint.clone(),new ge(e,t),new ge(n,i),new ge(s,o));return this.curves.push(l),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Pp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,n,i,s,o),this}absarc(e,t,n,i,s,o){return this.absellipse(e,t,n,n,i,s,o),this}ellipse(e,t,n,i,s,o,l,c){const u=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+u,t+f,n,i,s,o,l,c),this}absellipse(e,t,n,i,s,o,l,c){const u=new Qu(e,t,n,i,s,o,l,c);if(this.curves.length>0){const a=u.getPoint(0);a.equals(this.currentPoint)||this.lineTo(a.x,a.y)}this.curves.push(u);const f=u.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ql extends tu{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new tu().fromJSON(i))}return this}}function f_(r,e,t=2){const n=e&&e.length,i=n?e[0]*t:r.length;let s=Ip(r,0,i,t,!0);const o=[];if(!s||s.next===s.prev)return o;let l,c,u;if(n&&(s=__(r,e,s,t)),r.length>80*t){l=r[0],c=r[1];let f=l,a=c;for(let d=t;d<i;d+=t){const h=r[d],m=r[d+1];h<l&&(l=h),m<c&&(c=m),h>f&&(f=h),m>a&&(a=m)}u=Math.max(f-l,a-c),u=u!==0?32767/u:0}return So(s,o,t,l,c,u,0),o}function Ip(r,e,t,n,i){let s;if(i===R_(r,e,t,n)>0)for(let o=e;o<t;o+=n)s=Th(o/n|0,r[o],r[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Th(o/n|0,r[o],r[o+1],s);return s&&ps(s,s.next)&&(Mo(s),s=s.next),s}function wr(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(ps(t,t.next)||Rt(t.prev,t,t.next)===0)){if(Mo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(r,e,t,n,i,s,o){if(!r)return;!o&&s&&A_(r,n,i,s);let l=r;for(;r.prev!==r.next;){const c=r.prev,u=r.next;if(s?m_(r,n,i,s):p_(r)){e.push(c.i,r.i,u.i),Mo(r),r=u.next,l=u.next;continue}if(r=u,r===l){o?o===1?(r=g_(wr(r),e),So(r,e,t,n,i,s,2)):o===2&&x_(r,e,t,n,i,s):So(wr(r),e,t,n,i,s,1);break}}}function p_(r){const e=r.prev,t=r,n=r.next;if(Rt(e,t,n)>=0)return!1;const i=e.x,s=t.x,o=n.x,l=e.y,c=t.y,u=n.y,f=Math.min(i,s,o),a=Math.min(l,c,u),d=Math.max(i,s,o),h=Math.max(l,c,u);let m=n.next;for(;m!==e;){if(m.x>=f&&m.x<=d&&m.y>=a&&m.y<=h&&Gs(i,l,s,c,o,u,m.x,m.y)&&Rt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function m_(r,e,t,n){const i=r.prev,s=r,o=r.next;if(Rt(i,s,o)>=0)return!1;const l=i.x,c=s.x,u=o.x,f=i.y,a=s.y,d=o.y,h=Math.min(l,c,u),m=Math.min(f,a,d),x=Math.max(l,c,u),g=Math.max(f,a,d),p=nu(h,m,e,t,n),v=nu(x,g,e,t,n);let _=r.prevZ,M=r.nextZ;for(;_&&_.z>=p&&M&&M.z<=v;){if(_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Gs(l,f,c,a,u,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=h&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&Gs(l,f,c,a,u,d,M.x,M.y)&&Rt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=p;){if(_.x>=h&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==o&&Gs(l,f,c,a,u,d,_.x,_.y)&&Rt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=h&&M.x<=x&&M.y>=m&&M.y<=g&&M!==i&&M!==o&&Gs(l,f,c,a,u,d,M.x,M.y)&&Rt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function g_(r,e){let t=r;do{const n=t.prev,i=t.next.next;!ps(n,i)&&Dp(n,t,t.next,i)&&Ao(n,i)&&Ao(i,n)&&(e.push(n.i,t.i,i.i),Mo(t),Mo(t.next),t=r=i),t=t.next}while(t!==r);return wr(t)}function x_(r,e,t,n,i,s){let o=r;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&w_(o,l)){let c=Np(o,l);o=wr(o,o.next),c=wr(c,c.next),So(o,e,t,n,i,s,0),So(c,e,t,n,i,s,0);return}l=l.next}o=o.next}while(o!==r)}function __(r,e,t,n){const i=[];for(let s=0,o=e.length;s<o;s++){const l=e[s]*n,c=s<o-1?e[s+1]*n:r.length,u=Ip(r,l,c,n,!1);u===u.next&&(u.steiner=!0),i.push(T_(u))}i.sort(v_);for(let s=0;s<i.length;s++)t=y_(i[s],t);return t}function v_(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){const n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function y_(r,e){const t=b_(r,e);if(!t)return e;const n=Np(t,r);return wr(n,n.next),wr(t,t.next)}function b_(r,e){let t=e;const n=r.x,i=r.y;let s=-1/0,o;if(ps(r,t))return t;do{if(ps(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const a=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(a<=n&&a>s&&(s=a,o=t.x<t.next.x?t:t.next,a===n))return o}t=t.next}while(t!==e);if(!o)return null;const l=o,c=o.x,u=o.y;let f=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Lp(i<u?n:s,i,c,u,i<u?s:n,i,t.x,t.y)){const a=Math.abs(i-t.y)/(n-t.x);Ao(t,r)&&(a<f||a===f&&(t.x>o.x||t.x===o.x&&S_(o,t)))&&(o=t,f=a)}t=t.next}while(t!==l);return o}function S_(r,e){return Rt(r.prev,r,e.prev)<0&&Rt(e.next,r,r.next)<0}function A_(r,e,t,n){let i=r;do i.z===0&&(i.z=nu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,M_(i)}function M_(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let o=n,l=0;for(let u=0;u<t&&(l++,o=o.nextZ,!!o);u++);let c=t;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,l--):(i=o,o=o.nextZ,c--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,t*=2}while(e>1);return r}function nu(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function T_(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function Lp(r,e,t,n,i,s,o,l){return(i-o)*(e-l)>=(r-o)*(s-l)&&(r-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(s-l)>=(i-o)*(n-l)}function Gs(r,e,t,n,i,s,o,l){return!(r===o&&e===l)&&Lp(r,e,t,n,i,s,o,l)}function w_(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!E_(r,e)&&(Ao(r,e)&&Ao(e,r)&&C_(r,e)&&(Rt(r.prev,r,e.prev)||Rt(r,e.prev,e))||ps(r,e)&&Rt(r.prev,r,r.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function ps(r,e){return r.x===e.x&&r.y===e.y}function Dp(r,e,t,n){const i=oa(Rt(r,e,t)),s=oa(Rt(r,e,n)),o=oa(Rt(t,n,r)),l=oa(Rt(t,n,e));return!!(i!==s&&o!==l||i===0&&sa(r,t,e)||s===0&&sa(r,n,e)||o===0&&sa(t,r,n)||l===0&&sa(t,e,n))}function sa(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function oa(r){return r>0?1:r<0?-1:0}function E_(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&Dp(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Ao(r,e){return Rt(r.prev,r,r.next)<0?Rt(r,e,r.next)>=0&&Rt(r,r.prev,e)>=0:Rt(r,e,r.prev)<0||Rt(r,r.next,e)<0}function C_(r,e){let t=r,n=!1;const i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function Np(r,e){const t=iu(r.i,r.x,r.y),n=iu(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Th(r,e,t,n){const i=iu(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mo(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function iu(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R_(r,e,t,n){let i=0;for(let s=e,o=t-n;s<t;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}class P_{static triangulate(e,t,n=2){return f_(e,t,n)}}class td{static area(e){const t=e.length;let n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return td.area(e)<0}static triangulateShape(e,t){const n=[],i=[],s=[];wh(e),Eh(n,e);let o=e.length;t.forEach(wh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,Eh(n,t[c]);const l=P_.triangulate(n,i);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}}function wh(r){const e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function Eh(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}class Un extends An{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,l=Math.floor(n),c=Math.floor(i),u=l+1,f=c+1,a=e/l,d=t/c,h=[],m=[],x=[],g=[];for(let p=0;p<f;p++){const v=p*d-o;for(let _=0;_<u;_++){const M=_*a-s;m.push(M,-v,0),x.push(0,0,1),g.push(_/l),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<l;v++){const _=v+u*p,M=v+u*(p+1),E=v+1+u*(p+1),T=v+1+u*p;h.push(_,M,T),h.push(M,E,T)}this.setIndex(h),this.setAttribute("position",new ui(m,3)),this.setAttribute("normal",new ui(x,3)),this.setAttribute("uv",new ui(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.width,e.height,e.widthSegments,e.heightSegments)}}class nd extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ap,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pi extends nd{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class I_ extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class L_ extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function aa(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function D_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function N_(r){function e(i,s){return r[i]-r[s]}const t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ch(r,e,t){const n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){const l=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[l+c]}return i}function Up(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}class Ro{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let l=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){const l=t[1];e<l&&(n=2,s=l);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){const l=n+o>>>1;e<t[l]?o=l:n=l+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class U_ extends Ro{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jr,endingEnd:jr}}intervalChanged_(e,t,n){const i=this.parameterPositions;let s=e-2,o=e+1,l=i[s],c=i[o];if(l===void 0)switch(this.getSettings_().endingStart){case Zr:s=e,l=2*t-n;break;case Da:s=i.length-2,l=t+i[s]-i[s+1];break;default:s=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zr:o=e,c=2*n-t;break;case Da:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const u=(n-t)*.5,f=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,f=this._offsetPrev,a=this._offsetNext,d=this._weightPrev,h=this._weightNext,m=(n-t)/(i-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,_=(-1-h)*g+(1.5+h)*x+.5*m,M=h*g-h*x;for(let E=0;E!==l;++E)s[E]=p*o[f+E]+v*o[u+E]+_*o[c+E]+M*o[a+E];return s}}class Op extends Ro{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=e*l,u=c-l,f=(n-t)/(i-t),a=1-f;for(let d=0;d!==l;++d)s[d]=o[u+d]*a+o[c+d]*f;return s}}class O_ extends Ro{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class jn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new O_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new U_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case vo:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Me("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);const l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,s=n.length;s===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==s;l++){const c=n[l];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(o!==null&&o>c){Xe("KeyframeTrack: Out of order keys.",this,l,c,o),e=!1;break}o=c}if(i!==void 0&&D_(i))for(let l=0,c=i.length;l!==c;++l){const u=i[l];if(isNaN(u)){Xe("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===gl,s=e.length-1;let o=1;for(let l=1;l<s;++l){let c=!1;const u=e[l],f=e[l+1];if(u!==f&&(l!==1||u!==e[0]))if(i)c=!0;else{const a=l*n,d=a-n,h=a+n;for(let m=0;m!==n;++m){const x=t[a+m];if(x!==t[d+m]||x!==t[h+m]){c=!0;break}}}if(c){if(l!==o){e[o]=e[l];const a=l*n,d=o*n;for(let h=0;h!==n;++h)t[d+h]=t[a+h]}++o}}if(s>0){e[o]=e[s];for(let l=s*n,c=o*n,u=0;u!==n;++u)t[c+u]=t[l+u];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=vo;class Ms extends jn{constructor(e,t,n){super(e,t,n)}}Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=_o;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Fp extends jn{constructor(e,t,n,i){super(e,t,n,i)}}Fp.prototype.ValueTypeName="color";class ms extends jn{constructor(e,t,n,i){super(e,t,n,i)}}ms.prototype.ValueTypeName="number";class F_ extends Ro{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-t)/(i-t);let u=e*l;for(let f=u+l;u!==f;u+=4)qn.slerpFlat(s,0,o,u-l,o,u,c);return s}}class gs extends jn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new F_(this.times,this.values,this.getValueSize(),e)}}gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ts extends jn{constructor(e,t,n){super(e,t,n)}}Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=_o;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;class xs extends jn{constructor(e,t,n,i){super(e,t,n,i)}}xs.prototype.ValueTypeName="vector";class ru{constructor(e="",t=-1,n=[],i=qu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(B_(n[o]).scale(i));const s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(jn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const s=t.length,o=[];for(let l=0;l<s;l++){let c=[],u=[];c.push((l+s-1)%s,l,(l+1)%s),u.push(0,1,0);const f=N_(c);c=Ch(c,1,f),u=Ch(u,1,f),!i&&c[0]===0&&(c.push(s),u.push(u[0])),o.push(new ms(".morphTargetInfluences["+t[l].name+"]",c,u).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,c=e.length;l<c;l++){const u=e[l],f=u.name.match(s);if(f&&f.length>1){const a=f[1];let d=i[a];d||(i[a]=d=[]),d.push(u)}}const o=[];for(const l in i)o.push(this.CreateFromMorphTargetSequence(l,i[l],t,n));return o}static parseAnimation(e,t){if(Me("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Xe("AnimationClip: No animation in JSONLoader data."),null;const n=function(a,d,h,m,x){if(h.length!==0){const g=[],p=[];Up(h,g,p,m),g.length!==0&&x.push(new a(d,g,p))}},i=[],s=e.name||"default",o=e.fps||30,l=e.blendMode;let c=e.length||-1;const u=e.hierarchy||[];for(let a=0;a<u.length;a++){const d=u[a].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const h={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)h[d[m].morphTargets[x]]=-1;for(const x in h){const g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){const _=d[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new ms(".morphTargetInfluence["+x+"]",g,p))}c=h.length*o}else{const h=".bones["+t[a].name+"]";n(xs,h+".position",d,"pos",i),n(gs,h+".quaternion",d,"rot",i),n(xs,h+".scale",d,"scl",i)}}return i.length===0?null:new this(s,c,i,l)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function k_(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ms;case"vector":case"vector2":case"vector3":case"vector4":return xs;case"color":return Fp;case"quaternion":return gs;case"bool":case"boolean":return Ms;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function B_(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=k_(r.type);if(r.times===void 0){const t=[],n=[];Up(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}const Ei={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};class z_{constructor(e,t,n){const i=this;let s=!1,o=0,l=0,c;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,s===!1&&i.onStart!==void 0&&i.onStart(f,o,l),s=!0},this.itemEnd=function(f){o++,i.onProgress!==void 0&&i.onProgress(f,o,l),o===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(f){i.onError!==void 0&&i.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,a){return u.push(f,a),this},this.removeHandler=function(f){const a=u.indexOf(f);return a!==-1&&u.splice(a,2),this},this.getHandler=function(f){for(let a=0,d=u.length;a<d;a+=2){const h=u[a],m=u[a+1];if(h.global&&(h.lastIndex=0),h.test(f))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const V_=new z_;class Pr{constructor(e){this.manager=e!==void 0?e:V_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Pr.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi={};class H_ extends Error{constructor(e,t){super(e),this.response=t}}class id extends Pr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Ei.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:i});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,c=this.responseType;fetch(o).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&Me("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;const f=yi[e],a=u.body.getReader(),d=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),h=d?parseInt(d):0,m=h!==0;let x=0;const g=new ReadableStream({start(p){v();function v(){a.read().then(({done:_,value:M})=>{if(_)p.close();else{x+=M.byteLength;const E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:h});for(let T=0,C=f.length;T<C;T++){const O=f[T];O.onProgress&&O.onProgress(E)}p.enqueue(M),v()}},_=>{p.error(_)})}}});return new Response(g)}else throw new H_(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(c){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(f=>new DOMParser().parseFromString(f,l));case"json":return u.json();default:if(l==="")return u.text();{const a=/charset="?([^;"\s]*)"?/i.exec(l),d=a&&a[1]?a[1].toLowerCase():void 0,h=new TextDecoder(d);return u.arrayBuffer().then(m=>h.decode(m))}}}).then(u=>{Ei.add(`file:${e}`,u);const f=yi[e];delete yi[e];for(let a=0,d=f.length;a<d;a++){const h=f[a];h.onLoad&&h.onLoad(u)}}).catch(u=>{const f=yi[e];if(f===void 0)throw this.manager.itemError(e),u;delete yi[e];for(let a=0,d=f.length;a<d;a++){const h=f[a];h.onError&&h.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Xr=new WeakMap;class G_ extends Pr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ei.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let a=Xr.get(o);a===void 0&&(a=[],Xr.set(o,a)),a.push({onLoad:t,onError:i})}return o}const l=yo("img");function c(){f(),t&&t(this);const a=Xr.get(this)||[];for(let d=0;d<a.length;d++){const h=a[d];h.onLoad&&h.onLoad(this)}Xr.delete(this),s.manager.itemEnd(e)}function u(a){f(),i&&i(a),Ei.remove(`image:${e}`);const d=Xr.get(this)||[];for(let h=0;h<d.length;h++){const m=d[h];m.onError&&m.onError(a)}Xr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function f(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ei.add(`image:${e}`,l),s.manager.itemStart(e),l.src=e,l}}class kp extends Pr{constructor(e){super(e)}load(e,t,n,i){const s=new Ht,o=new G_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}}class rd extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Xl=new ke,Rh=new I,Ph=new I;class sd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zu,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rh),Ph.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ph),t.updateMatrixWorld(),Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class W_ extends sd{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class q_ extends rd{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new W_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ih=new ke,Os=new I,Yl=new I;class X_ extends sd{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Os.setFromMatrixPosition(e.matrixWorld),n.position.copy(Os),Yl.copy(n.position),Yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yl),n.updateMatrixWorld(),i.makeTranslation(-Os.x,-Os.y,-Os.z),Ih.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih,n.coordinateSystem,n.reversedDepth)}}class Y_ extends rd{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new X_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class od extends gp{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,l=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $_ extends sd{constructor(){super(new od(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class K_ extends rd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new $_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class eo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const $l=new WeakMap;class j_ extends Pr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Me("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Me("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=Ei.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(u=>{if($l.has(o)===!0)i&&i($l.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(u),s.manager.itemEnd(e),u});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}const l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,l).then(function(u){return u.blob()}).then(function(u){return createImageBitmap(u,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(u){return Ei.add(`image-bitmap:${e}`,u),t&&t(u),s.manager.itemEnd(e),u}).catch(function(u){i&&i(u),$l.set(c,u),Ei.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ei.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Z_ extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class J_{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,s=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let l=0;l!==i;++l)n[s+l]=n[l];o=t}else{o+=t;const l=t/o;this._mixBufferRegion(n,s,0,l,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,u=t+t;c!==u;++c)if(n[c]!==n[c+t]){l.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){qn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){const o=this._workIndex*s;qn.multiplyQuaternionsFlat(e,o,e,t,e,n),qn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){const o=1-i;for(let l=0;l!==s;++l){const c=t+l;e[c]=e[c]*o+e[n+l]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){const l=t+o;e[l]=e[l]+e[n+o]*i}}}const ad="\\[\\]\\.:\\/",Q_=new RegExp("["+ad+"]","g"),ld="[^"+ad+"]",ev="[^"+ad.replace("\\.","")+"]",tv=/((?:WC+[\/:])*)/.source.replace("WC",ld),nv=/(WCOD+)?/.source.replace("WCOD",ev),iv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),rv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),sv=new RegExp("^"+tv+nv+iv+rv+"$"),ov=["material","materials","bones","map"];class av{constructor(e,t,n){const i=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ot{constructor(e,t,n){this.path=t,this.parsedPath=n||ot.parseTrackName(t),this.node=ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ot.Composite(e,t,n):new ot(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q_,"")}static parseTrackName(e){const t=sv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const s=n.nodeName.substring(i+1);ov.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(s){for(let o=0;o<s.length;o++){const l=s[o];if(l.name===t||l.uuid===t)return l;const c=n(l.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let s=t.propertyIndex;if(e||(e=ot.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}const o=e[i];if(o===void 0){const u=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ot.Composite=av;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class lv{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const s=t.tracks,o=s.length,l=new Array(o),c={endingStart:jr,endingEnd:jr};for(let u=0;u!==o;++u){const f=s[u].createInterpolant(null);l[u]=f,f.settings=c}this._interpolantSettings=c,this._interpolants=l,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Gg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,s=e._clip.duration,o=s/i,l=i/s;e.warp(1,o,t),this.warp(l,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,s=i.time,o=this.timeScale;let l=this._timeScaleInterpolant;l===null&&(l=i._lendControlInterpolant(),this._timeScaleInterpolant=l);const c=l.parameterPositions,u=l.sampleValues;return c[0]=s,c[1]=s+n,u[0]=e/o,u[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const s=this._startTime;if(s!==null){const c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),l=this._updateWeight(e);if(l>0){const c=this._interpolants,u=this._propertyBindings;switch(this.blendMode){case Wg:for(let f=0,a=c.length;f!==a;++f)c[f].evaluate(o),u[f].accumulateAdditive(l);break;case qu:default:for(let f=0,a=c.length;f!==a;++f)c[f].evaluate(o),u[f].accumulate(i,l)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,s=this._loopCount;const o=n===Sr;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Wu){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const l=Math.floor(i/t);i-=t*l,s+=Math.abs(l);const c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const u=e<0;this._setEndings(u,!u,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Zr,i.endingEnd=Zr):(e?i.endingStart=this.zeroSlopeAtStart?Zr:jr:i.endingStart=Da,t?i.endingEnd=this.zeroSlopeAtEnd?Zr:jr:i.endingEnd=Da)}_scheduleFading(e,t,n){const i=this._mixer,s=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=s,c[0]=t,l[1]=s+e,c[1]=n,this}}const cv=new Float32Array(1);class Lh extends Rr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,l=e._interpolants,c=n.uuid,u=this._bindingsByRootAndName;let f=u[c];f===void 0&&(f={},u[c]=f);for(let a=0;a!==s;++a){const d=i[a],h=d.name;let m=f[h];if(m!==void 0)++m.referenceCount,o[a]=m;else{if(m=o[a],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,h));continue}const x=t&&t._propertyBindings[a].binding.parsedPath;m=new J_(ot.create(n,h,x),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,h),o[a]=m}l[a].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,s=this._actionsByClip;let o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{const l=o.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const s=e._clip.uuid,o=this._actionsByClip,l=o[s],c=l.knownActions,u=c[c.length-1],f=e._byClipCacheIndex;u._byClipCacheIndex=f,c[f]=u,c.pop(),e._byClipCacheIndex=null;const a=l.actionByRoot,d=(e._localRoot||this._root).uuid;delete a[d],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,s=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,l=o[i],c=t[t.length-1],u=e._cacheIndex;c._cacheIndex=u,t[u]=c,t.pop(),delete l[s],Object.keys(l).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Op(new Float32Array(2),new Float32Array(2),1,cv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){const i=t||this._root,s=i.uuid;let o=typeof e=="string"?ru.findByName(i,e):e;const l=o!==null?o.uuid:e,c=this._actionsByClip[l];let u=null;if(n===void 0&&(o!==null?n=o.blendMode:n=qu),c!==void 0){const a=c.actionByRoot[s];if(a!==void 0&&a.blendMode===n)return a;u=c.knownActions[0],o===null&&(o=u._clip)}if(o===null)return null;const f=new lv(this,o,t,n);return this._bindAction(f,u),this._addInactiveAction(f,l,s),f}existingAction(e,t){const n=t||this._root,i=n.uuid,s=typeof e=="string"?ru.findByName(n,e):e,o=s?s.uuid:e,l=this._actionsByClip[o];return l!==void 0&&l.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let u=0;u!==n;++u)t[u]._update(i,e,s,o);const l=this._bindings,c=this._nActiveBindings;for(let u=0;u!==c;++u)l[u].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){const o=s.knownActions;for(let l=0,c=o.length;l!==c;++l){const u=o[l];this._deactivateAction(u);const f=u._cacheIndex,a=t[t.length-1];u._cacheIndex=null,u._byClipCacheIndex=null,a._cacheIndex=f,t[f]=a,t.pop(),this._removeInactiveBindingsForAction(u)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const l=n[o].actionByRoot,c=l[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(const o in s){const l=s[o];l.restoreOriginalState(),this._removeInactiveBinding(l)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class uv{constructor(){this.type="ShapePath",this.color=new be,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new tu,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,o){return this.currentPath.bezierCurveTo(e,t,n,i,s,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){const v=[];for(let _=0,M=p.length;_<M;_++){const E=p[_],T=new ql;T.curves=E.curves,v.push(T)}return v}function n(p,v){const _=v.length;let M=!1;for(let E=_-1,T=0;T<_;E=T++){let C=v[E],O=v[T],S=O.x-C.x,A=O.y-C.y;if(Math.abs(A)>Number.EPSILON){if(A<0&&(C=v[T],S=-S,O=v[E],A=-A),p.y<C.y||p.y>O.y)continue;if(p.y===C.y){if(p.x===C.x)return!0}else{const L=A*(p.x-C.x)-S*(p.y-C.y);if(L===0)return!0;if(L<0)continue;M=!M}}else{if(p.y!==C.y)continue;if(O.x<=p.x&&p.x<=C.x||C.x<=p.x&&p.x<=O.x)return!0}}return M}const i=td.isClockWise,s=this.subPaths;if(s.length===0)return[];let o,l,c;const u=[];if(s.length===1)return l=s[0],c=new ql,c.curves=l.curves,u.push(c),u;let f=!i(s[0].getPoints());f=e?!f:f;const a=[],d=[];let h=[],m=0,x;d[m]=void 0,h[m]=[];for(let p=0,v=s.length;p<v;p++)l=s[p],x=l.getPoints(),o=i(x),o=e?!o:o,o?(!f&&d[m]&&m++,d[m]={s:new ql,p:x},d[m].s.curves=l.curves,f&&m++,h[m]=[]):h[m].push({h:l,p:x[0]});if(!d[0])return t(s);if(d.length>1){let p=!1,v=0;for(let _=0,M=d.length;_<M;_++)a[_]=[];for(let _=0,M=d.length;_<M;_++){const E=h[_];for(let T=0;T<E.length;T++){const C=E[T];let O=!0;for(let S=0;S<d.length;S++)n(C.p,d[S].p)&&(_!==S&&v++,O?(O=!1,a[S].push(C)):p=!0);O&&a[_].push(C)}}v>0&&p===!1&&(h=a)}let g;for(let p=0,v=d.length;p<v;p++){c=d[p].s,u.push(c),g=h[p];for(let _=0,M=g.length;_<M;_++)c.holes.push(g[_].h)}return u}}function Dh(r,e,t,n){const i=dv(n);switch(t){case rp:return r*e;case Bu:return r*e/i.components*i.byteLength;case zu:return r*e/i.components*i.byteLength;case Vu:return r*e*2/i.components*i.byteLength;case Hu:return r*e*2/i.components*i.byteLength;case sp:return r*e*3/i.components*i.byteLength;case Pn:return r*e*4/i.components*i.byteLength;case Gu:return r*e*4/i.components*i.byteLength;case va:case ya:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ba:case Sa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Ec:return Math.max(r,16)*Math.max(e,8)/4;case Mc:case wc:return Math.max(r,8)*Math.max(e,8)/2;case Cc:case Rc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ic:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case kc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Bc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case zc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Hc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Gc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case qc:case Xc:case Yc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case $c:case Kc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case jc:case Zc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dv(r){switch(r){case di:case ep:return{byteLength:1,components:1};case po:case tp:case As:return{byteLength:2,components:1};case Fu:case ku:return{byteLength:2,components:4};case Tr:case Ou:case Wn:return{byteLength:4,components:1};case np:case ip:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uu}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Bp(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function hv(r){const e=new WeakMap;function t(l,c){const u=l.array,f=l.usage,a=u.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,u,f),l.onUploadCallback();let h;if(u instanceof Float32Array)h=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)h=r.HALF_FLOAT;else if(u instanceof Uint16Array)l.isFloat16BufferAttribute?h=r.HALF_FLOAT:h=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=r.SHORT;else if(u instanceof Uint32Array)h=r.UNSIGNED_INT;else if(u instanceof Int32Array)h=r.INT;else if(u instanceof Int8Array)h=r.BYTE;else if(u instanceof Uint8Array)h=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:a}}function n(l,c,u){const f=c.array,a=c.updateRanges;if(r.bindBuffer(u,l),a.length===0)r.bufferSubData(u,0,f);else{a.sort((h,m)=>h.start-m.start);let d=0;for(let h=1;h<a.length;h++){const m=a[d],x=a[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,a[d]=x)}a.length=d+1;for(let h=0,m=a.length;h<m;h++){const x=a[h];r.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(r.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:i,remove:s,update:o}}var fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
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
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bv=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ev=`#ifdef USE_BUMPMAP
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ov=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Fv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kv=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ey=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ry=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,sy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ly=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,dy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hy=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,by=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sy=`#if defined( USE_POINTS_UV )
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
#endif`,Ay=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ry=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uy=`#ifdef USE_NORMALMAP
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
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,By=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$y=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Zy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,e1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,n1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,a1=`#ifdef USE_TRANSMISSION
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`#include <common>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,S1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,T1=`uniform vec3 diffuse;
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
}`,w1=`#include <common>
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
}`,E1=`uniform vec3 diffuse;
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
}`,C1=`#define LAMBERT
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
}`,R1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,P1=`#define MATCAP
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
}`,I1=`#define MATCAP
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
}`,L1=`#define NORMAL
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
}`,D1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N1=`#define PHONG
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
}`,U1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,O1=`#define STANDARD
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
}`,F1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,k1=`#define TOON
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
}`,B1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,z1=`uniform float size;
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
}`,V1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,G1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,W1=`uniform float rotation;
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
}`,q1=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:fv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:xv,alphatest_pars_fragment:_v,aomap_fragment:vv,aomap_pars_fragment:yv,batching_pars_vertex:bv,batching_vertex:Sv,begin_vertex:Av,beginnormal_vertex:Mv,bsdfs:Tv,iridescence_fragment:wv,bumpmap_pars_fragment:Ev,clipping_planes_fragment:Cv,clipping_planes_pars_fragment:Rv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Iv,color_fragment:Lv,color_pars_fragment:Dv,color_pars_vertex:Nv,color_vertex:Uv,common:Ov,cube_uv_reflection_fragment:Fv,defaultnormal_vertex:kv,displacementmap_pars_vertex:Bv,displacementmap_vertex:zv,emissivemap_fragment:Vv,emissivemap_pars_fragment:Hv,colorspace_fragment:Gv,colorspace_pars_fragment:Wv,envmap_fragment:qv,envmap_common_pars_fragment:Xv,envmap_pars_fragment:Yv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:sy,envmap_vertex:Kv,fog_vertex:jv,fog_pars_vertex:Zv,fog_fragment:Jv,fog_pars_fragment:Qv,gradientmap_pars_fragment:ey,lightmap_pars_fragment:ty,lights_lambert_fragment:ny,lights_lambert_pars_fragment:iy,lights_pars_begin:ry,lights_toon_fragment:oy,lights_toon_pars_fragment:ay,lights_phong_fragment:ly,lights_phong_pars_fragment:cy,lights_physical_fragment:uy,lights_physical_pars_fragment:dy,lights_fragment_begin:hy,lights_fragment_maps:fy,lights_fragment_end:py,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:xy,logdepthbuf_vertex:_y,map_fragment:vy,map_pars_fragment:yy,map_particle_fragment:by,map_particle_pars_fragment:Sy,metalnessmap_fragment:Ay,metalnessmap_pars_fragment:My,morphinstance_vertex:Ty,morphcolor_vertex:wy,morphnormal_vertex:Ey,morphtarget_pars_vertex:Cy,morphtarget_vertex:Ry,normal_fragment_begin:Py,normal_fragment_maps:Iy,normal_pars_fragment:Ly,normal_pars_vertex:Dy,normal_vertex:Ny,normalmap_pars_fragment:Uy,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:ky,iridescence_pars_fragment:By,opaque_fragment:zy,packing:Vy,premultiplied_alpha_fragment:Hy,project_vertex:Gy,dithering_fragment:Wy,dithering_pars_fragment:qy,roughnessmap_fragment:Xy,roughnessmap_pars_fragment:Yy,shadowmap_pars_fragment:$y,shadowmap_pars_vertex:Ky,shadowmap_vertex:jy,shadowmask_pars_fragment:Zy,skinbase_vertex:Jy,skinning_pars_vertex:Qy,skinning_vertex:e1,skinnormal_vertex:t1,specularmap_fragment:n1,specularmap_pars_fragment:i1,tonemapping_fragment:r1,tonemapping_pars_fragment:s1,transmission_fragment:o1,transmission_pars_fragment:a1,uv_pars_fragment:l1,uv_pars_vertex:c1,uv_vertex:u1,worldpos_vertex:d1,background_vert:h1,background_frag:f1,backgroundCube_vert:p1,backgroundCube_frag:m1,cube_vert:g1,cube_frag:x1,depth_vert:_1,depth_frag:v1,distanceRGBA_vert:y1,distanceRGBA_frag:b1,equirect_vert:S1,equirect_frag:A1,linedashed_vert:M1,linedashed_frag:T1,meshbasic_vert:w1,meshbasic_frag:E1,meshlambert_vert:C1,meshlambert_frag:R1,meshmatcap_vert:P1,meshmatcap_frag:I1,meshnormal_vert:L1,meshnormal_frag:D1,meshphong_vert:N1,meshphong_frag:U1,meshphysical_vert:O1,meshphysical_frag:F1,meshtoon_vert:k1,meshtoon_frag:B1,points_vert:z1,points_frag:V1,shadow_vert:H1,shadow_frag:G1,sprite_vert:W1,sprite_frag:q1},le={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ti={basic:{uniforms:Zt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Zt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new be(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Zt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Zt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Zt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new be(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Zt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Zt([le.points,le.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Zt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Zt([le.common,le.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Zt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Zt([le.sprite,le.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Zt([le.common,le.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Zt([le.lights,le.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ti.physical={uniforms:Zt([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const la={r:0,b:0,g:0},gr=new Sn,X1=new ke;function Y1(r,e,t,n,i,s,o){const l=new be(0);let c=s===!0?0:1,u,f,a=null,d=0,h=null;function m(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?t:e).get(M)),M}function x(_){let M=!1;const E=m(_);E===null?p(l,c):E&&E.isColor&&(p(E,1),M=!0);const T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function g(_,M){const E=m(M);E&&(E.isCubeTexture||E.mapping===sl)?(f===void 0&&(f=new At(new Co(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:fs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,C,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),gr.copy(M.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),f.material.uniforms.envMap.value=E,f.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(X1.makeRotationFromEuler(gr)),f.material.toneMapped=et.getTransfer(E.colorSpace)!==dt,(a!==E||d!==E.version||h!==r.toneMapping)&&(f.material.needsUpdate=!0,a=E,d=E.version,h=r.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):E&&E.isTexture&&(u===void 0&&(u=new At(new Un(2,2),new ht({name:"BackgroundMaterial",uniforms:fs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=E,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=et.getTransfer(E.colorSpace)!==dt,E.matrixAutoUpdate===!0&&E.updateMatrix(),u.material.uniforms.uvTransform.value.copy(E.matrix),(a!==E||d!==E.version||h!==r.toneMapping)&&(u.material.needsUpdate=!0,a=E,d=E.version,h=r.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function p(_,M){_.getRGB(la,mp(r)),n.buffers.color.setClear(la.r,la.g,la.b,M,o)}function v(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return l},setClearColor:function(_,M=1){l.set(_),c=M,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(l,c)},render:x,addToRenderList:g,dispose:v}}function $1(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function l(A,L,B,V,H){let K=!1;const Y=a(V,B,L);s!==Y&&(s=Y,u(s.object)),K=h(A,V,B,H),K&&m(A,V,B,H),H!==null&&e.update(H,r.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(A,L,B,V),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return r.createVertexArray()}function u(A){return r.bindVertexArray(A)}function f(A){return r.deleteVertexArray(A)}function a(A,L,B){const V=B.wireframe===!0;let H=n[A.id];H===void 0&&(H={},n[A.id]=H);let K=H[L.id];K===void 0&&(K={},H[L.id]=K);let Y=K[V];return Y===void 0&&(Y=d(c()),K[V]=Y),Y}function d(A){const L=[],B=[],V=[];for(let H=0;H<t;H++)L[H]=0,B[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:V,object:A,attributes:{},index:null}}function h(A,L,B,V){const H=s.attributes,K=L.attributes;let Y=0;const re=B.getAttributes();for(const G in re)if(re[G].location>=0){const ae=H[G];let Ce=K[G];if(Ce===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(Ce=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(Ce=A.instanceColor)),ae===void 0||ae.attribute!==Ce||Ce&&ae.data!==Ce.data)return!0;Y++}return s.attributesNum!==Y||s.index!==V}function m(A,L,B,V){const H={},K=L.attributes;let Y=0;const re=B.getAttributes();for(const G in re)if(re[G].location>=0){let ae=K[G];ae===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor));const Ce={};Ce.attribute=ae,ae&&ae.data&&(Ce.data=ae.data),H[G]=Ce,Y++}s.attributes=H,s.attributesNum=Y,s.index=V}function x(){const A=s.newAttributes;for(let L=0,B=A.length;L<B;L++)A[L]=0}function g(A){p(A,0)}function p(A,L){const B=s.newAttributes,V=s.enabledAttributes,H=s.attributeDivisors;B[A]=1,V[A]===0&&(r.enableVertexAttribArray(A),V[A]=1),H[A]!==L&&(r.vertexAttribDivisor(A,L),H[A]=L)}function v(){const A=s.newAttributes,L=s.enabledAttributes;for(let B=0,V=L.length;B<V;B++)L[B]!==A[B]&&(r.disableVertexAttribArray(B),L[B]=0)}function _(A,L,B,V,H,K,Y){Y===!0?r.vertexAttribIPointer(A,L,B,H,K):r.vertexAttribPointer(A,L,B,V,H,K)}function M(A,L,B,V){x();const H=V.attributes,K=B.getAttributes(),Y=L.defaultAttributeValues;for(const re in K){const G=K[re];if(G.location>=0){let ie=H[re];if(ie===void 0&&(re==="instanceMatrix"&&A.instanceMatrix&&(ie=A.instanceMatrix),re==="instanceColor"&&A.instanceColor&&(ie=A.instanceColor)),ie!==void 0){const ae=ie.normalized,Ce=ie.itemSize,Qe=e.get(ie);if(Qe===void 0)continue;const lt=Qe.buffer,pt=Qe.type,mt=Qe.bytesPerElement,X=pt===r.INT||pt===r.UNSIGNED_INT||ie.gpuType===Ou;if(ie.isInterleavedBufferAttribute){const Z=ie.data,me=Z.stride,Be=ie.offset;if(Z.isInstancedInterleavedBuffer){for(let Te=0;Te<G.locationSize;Te++)p(G.location+Te,Z.meshPerAttribute);A.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Te=0;Te<G.locationSize;Te++)g(G.location+Te);r.bindBuffer(r.ARRAY_BUFFER,lt);for(let Te=0;Te<G.locationSize;Te++)_(G.location+Te,Ce/G.locationSize,pt,ae,me*mt,(Be+Ce/G.locationSize*Te)*mt,X)}else{if(ie.isInstancedBufferAttribute){for(let Z=0;Z<G.locationSize;Z++)p(G.location+Z,ie.meshPerAttribute);A.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Z=0;Z<G.locationSize;Z++)g(G.location+Z);r.bindBuffer(r.ARRAY_BUFFER,lt);for(let Z=0;Z<G.locationSize;Z++)_(G.location+Z,Ce/G.locationSize,pt,ae,Ce*mt,Ce/G.locationSize*Z*mt,X)}}else if(Y!==void 0){const ae=Y[re];if(ae!==void 0)switch(ae.length){case 2:r.vertexAttrib2fv(G.location,ae);break;case 3:r.vertexAttrib3fv(G.location,ae);break;case 4:r.vertexAttrib4fv(G.location,ae);break;default:r.vertexAttrib1fv(G.location,ae)}}}}v()}function E(){O();for(const A in n){const L=n[A];for(const B in L){const V=L[B];for(const H in V)f(V[H].object),delete V[H];delete L[B]}delete n[A]}}function T(A){if(n[A.id]===void 0)return;const L=n[A.id];for(const B in L){const V=L[B];for(const H in V)f(V[H].object),delete V[H];delete L[B]}delete n[A.id]}function C(A){for(const L in n){const B=n[L];if(B[A.id]===void 0)continue;const V=B[A.id];for(const H in V)f(V[H].object),delete V[H];delete B[A.id]}}function O(){S(),o=!0,s!==i&&(s=i,u(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:l,reset:O,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function K1(r,e,t){let n;function i(u){n=u}function s(u,f){r.drawArrays(n,u,f),t.update(f,n,1)}function o(u,f,a){a!==0&&(r.drawArraysInstanced(n,u,f,a),t.update(f,n,a))}function l(u,f,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,f,0,a);let h=0;for(let m=0;m<a;m++)h+=f[m];t.update(h,n,1)}function c(u,f,a,d){if(a===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<u.length;m++)o(u[m],f[m],d[m]);else{h.multiDrawArraysInstancedWEBGL(n,u,0,f,0,d,0,a);let m=0;for(let x=0;x<a;x++)m+=f[x]*d[x];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function j1(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Pn&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(C){const O=C===As&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==di&&n.convert(C)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Wn&&!O)}function c(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const f=c(u);f!==u&&(Me("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);const a=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:a,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:E,maxSamples:T}}function Z1(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new vr,l=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(a,d){const h=a.length!==0||d||n!==0||i;return i=d,n=a.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(a,d){t=f(a,d,0)},this.setState=function(a,d,h){const m=a.clippingPlanes,x=a.clipIntersection,g=a.clipShadows,p=r.get(a);if(!i||m===null||m.length===0||s&&!g)s?f(null):u();else{const v=s?0:n,_=v*4;let M=p.clippingState||null;c.value=M,M=f(m,d,_,h);for(let E=0;E!==_;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(a,d,h,m){const x=a!==null?a.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=h+x*4,v=d.matrixWorldInverse;l.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,M=h;_!==x;++_,M+=4)o.copy(a[_]).applyMatrix4(v,l),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function J1(r){let e=new WeakMap;function t(o,l){return l===Sc?o.mapping=us:l===Ac&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){const l=o.mapping;if(l===Sc||l===Ac)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const u=new Gx(c.height);return u.fromEquirectangularTexture(r,o),e.set(o,u),o.addEventListener("dispose",i),t(u.texture,o.mapping)}else return null}}return o}function i(o){const l=o.target;l.removeEventListener("dispose",i);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Qi=4,Nh=[.125,.215,.35,.446,.526,.582],br=20,Q1=512,Fs=new od,Uh=new be;let Kl=null,jl=0,Zl=0,Jl=!1;const eb=new I;class Oh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){const{size:o=256,position:l=eb}=s;Kl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Kl,jl,Zl),this._renderer.xr.enabled=Jl,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kl=this._renderer.getRenderTarget(),jl=this._renderer.getActiveCubeFace(),Zl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:As,format:Pn,colorSpace:St,depthBuffer:!1},i=Fh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=tb(s)),this._blurMaterial=ib(s,e,t)}return i}_compileMaterial(e){const t=new At(new An,e);this._renderer.compile(t,Fs)}_sceneToCubeUV(e,t,n,i,s){const c=new en(90,1,t,n),u=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],a=this._renderer,d=a.autoClear,h=a.toneMapping;a.getClearColor(Uh),a.toneMapping=nr,a.autoClear=!1,a.state.buffers.depth.getReversed()&&(a.setRenderTarget(i),a.clearDepth(),a.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new At(new Co,new In({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,g=x.material;let p=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(Uh),p=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(c.up.set(0,u[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[_],s.y,s.z)):M===1?(c.up.set(0,0,u[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[_],s.z)):(c.up.set(0,u[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[_]));const E=this._cubeSize;Yr(i,M*E,_>2?E:0,E,E),a.setRenderTarget(i),p&&a.render(x,c),a.render(e,c)}a.toneMapping=h,a.autoClear=d,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===us||e.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kh());const s=i?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;Yr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Fs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const i=this._renderer,s=this._pingPongRenderTarget;if(this._ggxMaterial===null){const v=3*Math.max(this._cubeSize,16),_=4*this._cubeSize;this._ggxMaterial=nb(this._lodMax,v,_)}const o=this._ggxMaterial,l=this._lodMeshes[n];l.material=o;const c=o.uniforms,u=n/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),a=Math.sqrt(u*u-f*f),d=.05+u*.95,h=a*d,{_lodMax:m}=this,x=this._sizeLods[n],g=3*x*(n>m-Qi?n-m+Qi:0),p=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=h,c.mipInt.value=m-t,Yr(s,g,p,3*x,2*x),i.setRenderTarget(s),i.render(l,Fs),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=m-n,Yr(e,g,p,3*x,2*x),i.setRenderTarget(e),i.render(l,Fs)}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,l){const c=this._renderer,u=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Xe("blur direction must be either latitudinal or longitudinal!");const f=3,a=this._lodMeshes[i];a.material=u;const d=u.uniforms,h=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*br-1),x=s/m,g=isFinite(s)?1+Math.floor(f*x):br;g>br&&Me(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${br}`);const p=[];let v=0;for(let C=0;C<br;++C){const O=C/x,S=Math.exp(-O*O/2);p.push(S),C===0?v+=S:C<g&&(v+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);const{_lodMax:_}=this;d.dTheta.value=m,d.mipInt.value=_-n;const M=this._sizeLods[i],E=3*M*(i>_-Qi?i-_+Qi:0),T=4*(this._cubeSize-M);Yr(t,E,T,3*M,2*M),c.setRenderTarget(t),c.render(a,Fs)}}function tb(r){const e=[],t=[],n=[];let i=r;const s=r-Qi+1+Nh.length;for(let o=0;o<s;o++){const l=Math.pow(2,i);e.push(l);let c=1/l;o>r-Qi?c=Nh[o-r+Qi-1]:o===0&&(c=0),t.push(c);const u=1/(l-2),f=-u,a=1+u,d=[f,f,a,f,a,a,f,f,a,a,f,a],h=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*h),_=new Float32Array(g*m*h),M=new Float32Array(p*m*h);for(let T=0;T<h;T++){const C=T%3*2/3-1,O=T>2?0:-1,S=[C,O,0,C+2/3,O,0,C+2/3,O+1,0,C,O,0,C+2/3,O+1,0,C,O+1,0];v.set(S,x*m*T),_.set(d,g*m*T);const A=[T,T,T,T,T,T];M.set(A,p*m*T)}const E=new An;E.setAttribute("position",new it(v,x)),E.setAttribute("uv",new it(_,g)),E.setAttribute("faceIndex",new it(M,p)),n.push(new At(E,null)),i>Qi&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Fh(r,e,t){const n=new or(r,e,t);return n.texture.mapping=sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function nb(r,e,t){return new ht({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function ib(r,e,t){const n=new Float32Array(br),i=new I(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function kh(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Bh(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function ol(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function rb(r){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){const c=l.mapping,u=c===Sc||c===Ac,f=c===us||c===ds;if(u||f){let a=e.get(l);const d=a!==void 0?a.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return t===null&&(t=new Oh(r)),a=u?t.fromEquirectangular(l,a):t.fromCubemap(l,a),a.texture.pmremVersion=l.pmremVersion,e.set(l,a),a.texture;if(a!==void 0)return a.texture;{const h=l.image;return u&&h&&h.height>0||f&&h&&i(h)?(t===null&&(t=new Oh(r)),a=u?t.fromEquirectangular(l):t.fromCubemap(l),a.texture.pmremVersion=l.pmremVersion,e.set(l,a),l.addEventListener("dispose",s),a.texture):null}}}return l}function i(l){let c=0;const u=6;for(let f=0;f<u;f++)l[f]!==void 0&&c++;return c===u}function s(l){const c=l.target;c.removeEventListener("dispose",s);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function sb(r){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&bo("WebGLRenderer: "+n+" extension not supported."),i}}}function ob(r,e,t,n){const i={},s=new WeakMap;function o(a){const d=a.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(a,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(a){const d=a.attributes;for(const h in d)e.update(d[h],r.ARRAY_BUFFER)}function u(a){const d=[],h=a.index,m=a.attributes.position;let x=0;if(h!==null){const v=h.array;x=h.version;for(let _=0,M=v.length;_<M;_+=3){const E=v[_+0],T=v[_+1],C=v[_+2];d.push(E,T,T,C,C,E)}}else if(m!==void 0){const v=m.array;x=m.version;for(let _=0,M=v.length/3-1;_<M;_+=3){const E=_+0,T=_+1,C=_+2;d.push(E,T,T,C,C,E)}}else return;const g=new(cp(d)?pp:fp)(d,1);g.version=x;const p=s.get(a);p&&e.remove(p),s.set(a,g)}function f(a){const d=s.get(a);if(d){const h=a.index;h!==null&&d.version<h.version&&u(a)}else u(a);return s.get(a)}return{get:l,update:c,getWireframeAttribute:f}}function ab(r,e,t){let n;function i(d){n=d}let s,o;function l(d){s=d.type,o=d.bytesPerElement}function c(d,h){r.drawElements(n,h,s,d*o),t.update(h,n,1)}function u(d,h,m){m!==0&&(r.drawElementsInstanced(n,h,s,d*o,m),t.update(h,n,m))}function f(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,n,1)}function a(d,h,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)u(d[p]/o,h[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=h[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=a}function lb(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=l*(s/3);break;case r.LINES:t.lines+=l*(s/2);break;case r.LINE_STRIP:t.lines+=l*(s-1);break;case r.LINE_LOOP:t.lines+=l*s;break;case r.POINTS:t.points+=l*s;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function cb(r,e,t){const n=new WeakMap,i=new st;function s(o,l,c){const u=o.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,a=f!==void 0?f.length:0;let d=n.get(l);if(d===void 0||d.count!==a){let S=function(){C.dispose(),n.delete(l),l.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const h=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],v=l.morphAttributes.color||[];let _=0;h===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=l.attributes.position.count*_,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*E*4*a),C=new up(T,M,E,a);C.type=Wn,C.needsUpdate=!0;const O=_*4;for(let A=0;A<a;A++){const L=g[A],B=p[A],V=v[A],H=M*E*4*A;for(let K=0;K<L.count;K++){const Y=K*O;h===!0&&(i.fromBufferAttribute(L,K),T[H+Y+0]=i.x,T[H+Y+1]=i.y,T[H+Y+2]=i.z,T[H+Y+3]=0),m===!0&&(i.fromBufferAttribute(B,K),T[H+Y+4]=i.x,T[H+Y+5]=i.y,T[H+Y+6]=i.z,T[H+Y+7]=0),x===!0&&(i.fromBufferAttribute(V,K),T[H+Y+8]=i.x,T[H+Y+9]=i.y,T[H+Y+10]=i.z,T[H+Y+11]=V.itemSize===4?i.w:1)}}d={count:a,texture:C,size:new ge(M,E)},n.set(l,d),l.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<u.length;x++)h+=u[x];const m=l.morphTargetsRelative?1:1-h;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",u)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function ub(r,e,t,n){let i=new WeakMap;function s(c){const u=n.render.frame,f=c.geometry,a=e.get(c,f);if(i.get(a)!==u&&(e.update(a),i.set(a,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),i.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==u&&(d.update(),i.set(d,u))}return a}function o(){i=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}const zp=new Ht,zh=new Tp(1,1),Vp=new up,Hp=new wx,Gp=new xp,Vh=[],Hh=[],Gh=new Float32Array(16),Wh=new Float32Array(9),qh=new Float32Array(4);function ws(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=Vh[i];if(s===void 0&&(s=new Float32Array(i),Vh[i]=s),e!==0){n.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,r[o].toArray(s,l)}return s}function kt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Bt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function al(r,e){let t=Hh[e];t===void 0&&(t=new Int32Array(e),Hh[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function db(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function hb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2fv(this.addr,e),Bt(t,e)}}function fb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;r.uniform3fv(this.addr,e),Bt(t,e)}}function pb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4fv(this.addr,e),Bt(t,e)}}function mb(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;qh.set(n),r.uniformMatrix2fv(this.addr,!1,qh),Bt(t,n)}}function gb(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Wh.set(n),r.uniformMatrix3fv(this.addr,!1,Wh),Bt(t,n)}}function xb(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(kt(t,n))return;Gh.set(n),r.uniformMatrix4fv(this.addr,!1,Gh),Bt(t,n)}}function _b(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function vb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2iv(this.addr,e),Bt(t,e)}}function yb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;r.uniform3iv(this.addr,e),Bt(t,e)}}function bb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4iv(this.addr,e),Bt(t,e)}}function Sb(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Ab(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;r.uniform2uiv(this.addr,e),Bt(t,e)}}function Mb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;r.uniform3uiv(this.addr,e),Bt(t,e)}}function Tb(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;r.uniform4uiv(this.addr,e),Bt(t,e)}}function wb(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(zh.compareFunction=lp,s=zh):s=zp,t.setTexture2D(e||s,i)}function Eb(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Hp,i)}function Cb(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Gp,i)}function Rb(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Vp,i)}function Pb(r){switch(r){case 5126:return db;case 35664:return hb;case 35665:return fb;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return xb;case 5124:case 35670:return _b;case 35667:case 35671:return vb;case 35668:case 35672:return yb;case 35669:case 35673:return bb;case 5125:return Sb;case 36294:return Ab;case 36295:return Mb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Rb}}function Ib(r,e){r.uniform1fv(this.addr,e)}function Lb(r,e){const t=ws(e,this.size,2);r.uniform2fv(this.addr,t)}function Db(r,e){const t=ws(e,this.size,3);r.uniform3fv(this.addr,t)}function Nb(r,e){const t=ws(e,this.size,4);r.uniform4fv(this.addr,t)}function Ub(r,e){const t=ws(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ob(r,e){const t=ws(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Fb(r,e){const t=ws(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function kb(r,e){r.uniform1iv(this.addr,e)}function Bb(r,e){r.uniform2iv(this.addr,e)}function zb(r,e){r.uniform3iv(this.addr,e)}function Vb(r,e){r.uniform4iv(this.addr,e)}function Hb(r,e){r.uniform1uiv(this.addr,e)}function Gb(r,e){r.uniform2uiv(this.addr,e)}function Wb(r,e){r.uniform3uiv(this.addr,e)}function qb(r,e){r.uniform4uiv(this.addr,e)}function Xb(r,e,t){const n=this.cache,i=e.length,s=al(t,i);kt(n,s)||(r.uniform1iv(this.addr,s),Bt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||zp,s[o])}function Yb(r,e,t){const n=this.cache,i=e.length,s=al(t,i);kt(n,s)||(r.uniform1iv(this.addr,s),Bt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Hp,s[o])}function $b(r,e,t){const n=this.cache,i=e.length,s=al(t,i);kt(n,s)||(r.uniform1iv(this.addr,s),Bt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Gp,s[o])}function Kb(r,e,t){const n=this.cache,i=e.length,s=al(t,i);kt(n,s)||(r.uniform1iv(this.addr,s),Bt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Vp,s[o])}function jb(r){switch(r){case 5126:return Ib;case 35664:return Lb;case 35665:return Db;case 35666:return Nb;case 35674:return Ub;case 35675:return Ob;case 35676:return Fb;case 5124:case 35670:return kb;case 35667:case 35671:return Bb;case 35668:case 35672:return zb;case 35669:case 35673:return Vb;case 5125:return Hb;case 36294:return Gb;case 36295:return Wb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return Yb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Kb}}class Zb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Pb(t.type)}}class Jb{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jb(t.type)}}class Qb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const l=i[s];l.setValue(e,t[l.id],n)}}}const Ql=/(\w+)(\])?(\[|\.)?/g;function Xh(r,e){r.seq.push(e),r.map[e.id]=e}function eS(r,e,t){const n=r.name,i=n.length;for(Ql.lastIndex=0;;){const s=Ql.exec(n),o=Ql.lastIndex;let l=s[1];const c=s[2]==="]",u=s[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===i){Xh(t,u===void 0?new Zb(l,r,e):new Jb(l,r,e));break}else{let a=t.map[l];a===void 0&&(a=new Qb(l),Xh(t,a)),t=a}}}class Aa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);eS(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const l=t[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Yh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const tS=37297;let nS=0;function iS(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}const $h=new ze;function rS(r){et._getMatrix($h,et.workingColorSpace,r);const e=`mat3( ${$h.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(r)){case Na:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Kh(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+iS(r.getShaderSource(e),l)}else return s}function sS(r,e){const t=rS(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function oS(r,e){let t;switch(e){case Ug:t="Linear";break;case Og:t="Reinhard";break;case Fg:t="Cineon";break;case kg:t="ACESFilmic";break;case zg:t="AgX";break;case Vg:t="Neutral";break;case Bg:t="Custom";break;default:Me("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new I;function aS(){et.getLuminanceCoefficients(ca);const r=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function cS(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uS(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let l=1;s.type===r.FLOAT_MAT2&&(l=2),s.type===r.FLOAT_MAT3&&(l=3),s.type===r.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:l}}return t}function Ws(r){return r!==""}function jh(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dS=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(r){return r.replace(dS,fS)}const hS=new Map;function fS(r,e){let t=He[e];if(t===void 0){const n=hS.get(e);if(n!==void 0)t=He[n],Me('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return su(t)}const pS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(r){return r.replace(pS,mS)}function mS(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qh(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gS(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===jf?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===pg?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function xS(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case us:case ds:e="ENVMAP_TYPE_CUBE";break;case sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _S(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function vS(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Zf:e="ENVMAP_BLENDING_MULTIPLY";break;case Dg:e="ENVMAP_BLENDING_MIX";break;case Ng:e="ENVMAP_BLENDING_ADD";break}return e}function yS(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bS(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=gS(t),u=xS(t),f=_S(t),a=vS(t),d=yS(t),h=lS(t),m=cS(s),x=i.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ws).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(g=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+a:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?He.tonemapping_pars_fragment:"",t.toneMapping!==nr?oS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,sS("linearToOutputTexel",t.outputColorSpace),aS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),o=su(o),o=jh(o,t),o=Zh(o,t),l=su(l),l=jh(l,t),l=Zh(l,t),o=Jh(o),l=Jh(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=v+g+o,M=v+p+l,E=Yh(i,i.VERTEX_SHADER,_),T=Yh(i,i.FRAGMENT_SHADER,M);i.attachShader(x,E),i.attachShader(x,T),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(L){if(r.debug.checkShaderErrors){const B=i.getProgramInfoLog(x)||"",V=i.getShaderInfoLog(E)||"",H=i.getShaderInfoLog(T)||"",K=B.trim(),Y=V.trim(),re=H.trim();let G=!0,ie=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,E,T);else{const ae=Kh(i,E,"vertex"),Ce=Kh(i,T,"fragment");Xe("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+K+`
`+ae+`
`+Ce)}else K!==""?Me("WebGLProgram: Program Info Log:",K):(Y===""||re==="")&&(ie=!1);ie&&(L.diagnostics={runnable:G,programLog:K,vertexShader:{log:Y,prefix:g},fragmentShader:{log:re,prefix:p}})}i.deleteShader(E),i.deleteShader(T),O=new Aa(i,x),S=uS(i,x)}let O;this.getUniforms=function(){return O===void 0&&C(this),O};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(x,tS)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}let SS=0;class AS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new MS(e),t.set(e,n)),n}}class MS{constructor(e){this.id=SS++,this.code=e,this.usedTimes=0}}function TS(r,e,t,n,i,s,o){const l=new dp,c=new AS,u=new Set,f=[],a=i.logarithmicDepthBuffer,d=i.vertexTextures;let h=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return u.add(S),S===0?"uv":`uv${S}`}function g(S,A,L,B,V){const H=B.fog,K=V.geometry,Y=S.isMeshStandardMaterial?B.environment:null,re=(S.isMeshStandardMaterial?t:e).get(S.envMap||Y),G=re&&re.mapping===sl?re.image.height:null,ie=m[S.type];S.precision!==null&&(h=i.getMaxPrecision(S.precision),h!==S.precision&&Me("WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const ae=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ce=ae!==void 0?ae.length:0;let Qe=0;K.morphAttributes.position!==void 0&&(Qe=1),K.morphAttributes.normal!==void 0&&(Qe=2),K.morphAttributes.color!==void 0&&(Qe=3);let lt,pt,mt,X;if(ie){const ct=ti[ie];lt=ct.vertexShader,pt=ct.fragmentShader}else lt=S.vertexShader,pt=S.fragmentShader,c.update(S),mt=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);const Z=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),Be=V.isInstancedMesh===!0,Te=V.isBatchedMesh===!0,$e=!!S.map,Gt=!!S.matcap,qe=!!re,vt=!!S.aoMap,R=!!S.lightMap,Ke=!!S.bumpMap,je=!!S.normalMap,gt=!!S.displacementMap,ve=!!S.emissiveMap,Tt=!!S.metalnessMap,Ee=!!S.roughnessMap,Fe=S.anisotropy>0,w=S.clearcoat>0,y=S.dispersion>0,U=S.iridescence>0,q=S.sheen>0,j=S.transmission>0,z=Fe&&!!S.anisotropyMap,Ae=w&&!!S.clearcoatMap,ce=w&&!!S.clearcoatNormalMap,Re=w&&!!S.clearcoatRoughnessMap,ye=U&&!!S.iridescenceMap,J=U&&!!S.iridescenceThicknessMap,ne=q&&!!S.sheenColorMap,De=q&&!!S.sheenRoughnessMap,Ie=!!S.specularMap,he=!!S.specularColorMap,Ue=!!S.specularIntensityMap,P=j&&!!S.transmissionMap,ue=j&&!!S.thicknessMap,se=!!S.gradientMap,oe=!!S.alphaMap,Q=S.alphaTest>0,$=!!S.alphaHash,xe=!!S.extensions;let Oe=nr;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Oe=r.toneMapping);const xt={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:lt,fragmentShader:pt,defines:S.defines,customVertexShaderID:mt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Te,batchingColor:Te&&V._colorsTexture!==null,instancing:Be,instancingColor:Be&&V.instanceColor!==null,instancingMorph:Be&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?r.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:St,alphaToCoverage:!!S.alphaToCoverage,map:$e,matcap:Gt,envMap:qe,envMapMode:qe&&re.mapping,envMapCubeUVHeight:G,aoMap:vt,lightMap:R,bumpMap:Ke,normalMap:je,displacementMap:d&&gt,emissiveMap:ve,normalMapObjectSpace:je&&S.normalMapType===$g,normalMapTangentSpace:je&&S.normalMapType===ap,metalnessMap:Tt,roughnessMap:Ee,anisotropy:Fe,anisotropyMap:z,clearcoat:w,clearcoatMap:Ae,clearcoatNormalMap:ce,clearcoatRoughnessMap:Re,dispersion:y,iridescence:U,iridescenceMap:ye,iridescenceThicknessMap:J,sheen:q,sheenColorMap:ne,sheenRoughnessMap:De,specularMap:Ie,specularColorMap:he,specularIntensityMap:Ue,transmission:j,transmissionMap:P,thicknessMap:ue,gradientMap:se,opaque:S.transparent===!1&&S.blending===is&&S.alphaToCoverage===!1,alphaMap:oe,alphaTest:Q,alphaHash:$,combine:S.combine,mapUv:$e&&x(S.map.channel),aoMapUv:vt&&x(S.aoMap.channel),lightMapUv:R&&x(S.lightMap.channel),bumpMapUv:Ke&&x(S.bumpMap.channel),normalMapUv:je&&x(S.normalMap.channel),displacementMapUv:gt&&x(S.displacementMap.channel),emissiveMapUv:ve&&x(S.emissiveMap.channel),metalnessMapUv:Tt&&x(S.metalnessMap.channel),roughnessMapUv:Ee&&x(S.roughnessMap.channel),anisotropyMapUv:z&&x(S.anisotropyMap.channel),clearcoatMapUv:Ae&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:De&&x(S.sheenRoughnessMap.channel),specularMapUv:Ie&&x(S.specularMap.channel),specularColorMapUv:he&&x(S.specularColorMap.channel),specularIntensityMapUv:Ue&&x(S.specularIntensityMap.channel),transmissionMapUv:P&&x(S.transmissionMap.channel),thicknessMapUv:ue&&x(S.thicknessMap.channel),alphaMapUv:oe&&x(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(je||Fe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!K.attributes.uv&&($e||oe),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:a,reversedDepthBuffer:me,skinning:V.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Qe,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:Oe,decodeVideoTexture:$e&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Rn,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return xt.vertexUv1s=u.has(1),xt.vertexUv2s=u.has(2),xt.vertexUv3s=u.has(3),u.clear(),xt}function p(S){const A=[];if(S.shaderID?A.push(S.shaderID):(A.push(S.customVertexShaderID),A.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)A.push(L),A.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(A,S),_(A,S),A.push(r.outputColorSpace)),A.push(S.customProgramCacheKey),A.join()}function v(S,A){S.push(A.precision),S.push(A.outputColorSpace),S.push(A.envMapMode),S.push(A.envMapCubeUVHeight),S.push(A.mapUv),S.push(A.alphaMapUv),S.push(A.lightMapUv),S.push(A.aoMapUv),S.push(A.bumpMapUv),S.push(A.normalMapUv),S.push(A.displacementMapUv),S.push(A.emissiveMapUv),S.push(A.metalnessMapUv),S.push(A.roughnessMapUv),S.push(A.anisotropyMapUv),S.push(A.clearcoatMapUv),S.push(A.clearcoatNormalMapUv),S.push(A.clearcoatRoughnessMapUv),S.push(A.iridescenceMapUv),S.push(A.iridescenceThicknessMapUv),S.push(A.sheenColorMapUv),S.push(A.sheenRoughnessMapUv),S.push(A.specularMapUv),S.push(A.specularColorMapUv),S.push(A.specularIntensityMapUv),S.push(A.transmissionMapUv),S.push(A.thicknessMapUv),S.push(A.combine),S.push(A.fogExp2),S.push(A.sizeAttenuation),S.push(A.morphTargetsCount),S.push(A.morphAttributeCount),S.push(A.numDirLights),S.push(A.numPointLights),S.push(A.numSpotLights),S.push(A.numSpotLightMaps),S.push(A.numHemiLights),S.push(A.numRectAreaLights),S.push(A.numDirLightShadows),S.push(A.numPointLightShadows),S.push(A.numSpotLightShadows),S.push(A.numSpotLightShadowsWithMaps),S.push(A.numLightProbes),S.push(A.shadowMapType),S.push(A.toneMapping),S.push(A.numClippingPlanes),S.push(A.numClipIntersection),S.push(A.depthPacking)}function _(S,A){l.disableAll(),A.supportsVertexTextures&&l.enable(0),A.instancing&&l.enable(1),A.instancingColor&&l.enable(2),A.instancingMorph&&l.enable(3),A.matcap&&l.enable(4),A.envMap&&l.enable(5),A.normalMapObjectSpace&&l.enable(6),A.normalMapTangentSpace&&l.enable(7),A.clearcoat&&l.enable(8),A.iridescence&&l.enable(9),A.alphaTest&&l.enable(10),A.vertexColors&&l.enable(11),A.vertexAlphas&&l.enable(12),A.vertexUv1s&&l.enable(13),A.vertexUv2s&&l.enable(14),A.vertexUv3s&&l.enable(15),A.vertexTangents&&l.enable(16),A.anisotropy&&l.enable(17),A.alphaHash&&l.enable(18),A.batching&&l.enable(19),A.dispersion&&l.enable(20),A.batchingColor&&l.enable(21),A.gradientMap&&l.enable(22),S.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.reversedDepthBuffer&&l.enable(4),A.skinning&&l.enable(5),A.morphTargets&&l.enable(6),A.morphNormals&&l.enable(7),A.morphColors&&l.enable(8),A.premultipliedAlpha&&l.enable(9),A.shadowMapEnabled&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),A.decodeVideoTextureEmissive&&l.enable(20),A.alphaToCoverage&&l.enable(21),S.push(l.mask)}function M(S){const A=m[S.type];let L;if(A){const B=ti[A];L=Bx.clone(B.uniforms)}else L=S.uniforms;return L}function E(S,A){let L;for(let B=0,V=f.length;B<V;B++){const H=f[B];if(H.cacheKey===A){L=H,++L.usedTimes;break}}return L===void 0&&(L=new bS(r,A,S,s),f.push(L)),L}function T(S){if(--S.usedTimes===0){const A=f.indexOf(S);f[A]=f[f.length-1],f.pop(),S.destroy()}}function C(S){c.remove(S)}function O(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:f,dispose:O}}function wS(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let l=r.get(o);return l===void 0&&(l={},r.set(o,l)),l}function n(o){r.delete(o)}function i(o,l,c){r.get(o)[l]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function ES(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function ef(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function tf(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(a,d,h,m,x,g){let p=r[e];return p===void 0?(p={id:a.id,object:a,geometry:d,material:h,groupOrder:m,renderOrder:a.renderOrder,z:x,group:g},r[e]=p):(p.id=a.id,p.object=a,p.geometry=d,p.material=h,p.groupOrder=m,p.renderOrder=a.renderOrder,p.z=x,p.group=g),e++,p}function l(a,d,h,m,x,g){const p=o(a,d,h,m,x,g);h.transmission>0?n.push(p):h.transparent===!0?i.push(p):t.push(p)}function c(a,d,h,m,x,g){const p=o(a,d,h,m,x,g);h.transmission>0?n.unshift(p):h.transparent===!0?i.unshift(p):t.unshift(p)}function u(a,d){t.length>1&&t.sort(a||ES),n.length>1&&n.sort(d||ef),i.length>1&&i.sort(d||ef)}function f(){for(let a=e,d=r.length;a<d;a++){const h=r[a];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:u}}function CS(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new tf,r.set(n,[o])):i>=s.length?(o=new tf,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function RS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new be};break;case"SpotLight":t={position:new I,direction:new I,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new be,groundColor:new be};break;case"RectAreaLight":t={color:new be,position:new I,halfWidth:new I,halfHeight:new I};break}return r[e.id]=t,t}}}function PS(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let IS=0;function LS(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function DS(r){const e=new RS,t=PS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new I);const i=new I,s=new ke,o=new ke;function l(u){let f=0,a=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,m=0,x=0,g=0,p=0,v=0,_=0,M=0,E=0,T=0,C=0;u.sort(LS);for(let S=0,A=u.length;S<A;S++){const L=u[S],B=L.color,V=L.intensity,H=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=B.r*V,a+=B.g*V,d+=B.b*V;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],V);C++}else if(L.isDirectionalLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const re=L.shadow,G=t.get(L);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,n.directionalShadow[h]=G,n.directionalShadowMap[h]=K,n.directionalShadowMatrix[h]=L.shadow.matrix,v++}n.directional[h]=Y,h++}else if(L.isSpotLight){const Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(B).multiplyScalar(V),Y.distance=H,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[x]=Y;const re=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,re.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[x]=re.matrix,L.castShadow){const G=t.get(L);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=K,M++}x++}else if(L.isRectAreaLight){const Y=e.get(L);Y.color.copy(B).multiplyScalar(V),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=Y,g++}else if(L.isPointLight){const Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const re=L.shadow,G=t.get(L);G.shadowIntensity=re.intensity,G.shadowBias=re.bias,G.shadowNormalBias=re.normalBias,G.shadowRadius=re.radius,G.shadowMapSize=re.mapSize,G.shadowCameraNear=re.camera.near,G.shadowCameraFar=re.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=Y,m++}else if(L.isHemisphereLight){const Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(V),Y.groundColor.copy(L.groundColor).multiplyScalar(V),n.hemi[p]=Y,p++}}g>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=a,n.ambient[2]=d;const O=n.hash;(O.directionalLength!==h||O.pointLength!==m||O.spotLength!==x||O.rectAreaLength!==g||O.hemiLength!==p||O.numDirectionalShadows!==v||O.numPointShadows!==_||O.numSpotShadows!==M||O.numSpotMaps!==E||O.numLightProbes!==C)&&(n.directional.length=h,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,O.directionalLength=h,O.pointLength=m,O.spotLength=x,O.rectAreaLength=g,O.hemiLength=p,O.numDirectionalShadows=v,O.numPointShadows=_,O.numSpotShadows=M,O.numSpotMaps=E,O.numLightProbes=C,n.version=IS++)}function c(u,f){let a=0,d=0,h=0,m=0,x=0;const g=f.matrixWorldInverse;for(let p=0,v=u.length;p<v;p++){const _=u[p];if(_.isDirectionalLight){const M=n.directional[a];M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),a++}else if(_.isSpotLight){const M=n.spot[h];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(g),h++}else if(_.isRectAreaLight){const M=n.rectArea[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:l,setupView:c,state:n}}function nf(r){const e=new DS(r),t=[],n=[];function i(f){u.camera=f,t.length=0,n.length=0}function s(f){t.push(f)}function o(f){n.push(f)}function l(){e.setup(t)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function NS(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let l;return o===void 0?(l=new nf(r),e.set(i,[l])):s>=o.length?(l=new nf(r),o.push(l)):l=o[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const US=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function FS(r,e,t){let n=new Zu;const i=new ge,s=new ge,o=new st,l=new I_({depthPacking:Yg}),c=new L_,u={},f=t.maxTextureSize,a={[Li]:cn,[cn]:Li,[Rn]:Rn},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:US,fragmentShader:OS}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const m=new An;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new At(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jf;let p=this.type;this.render=function(T,C,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),B=r.state;B.setBlending(Ri),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const V=p!==Si&&this.type===Si,H=p===Si&&this.type!==Si;for(let K=0,Y=T.length;K<Y;K++){const re=T[K],G=re.shadow;if(G===void 0){Me("WebGLShadowMap:",re,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const ie=G.getFrameExtents();if(i.multiply(ie),s.copy(G.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(s.x=Math.floor(f/ie.x),i.x=s.x*ie.x,G.mapSize.x=s.x),i.y>f&&(s.y=Math.floor(f/ie.y),i.y=s.y*ie.y,G.mapSize.y=s.y)),G.map===null||V===!0||H===!0){const Ce=this.type!==Si?{minFilter:rn,magFilter:rn}:{};G.map!==null&&G.map.dispose(),G.map=new or(i.x,i.y,Ce),G.map.texture.name=re.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const ae=G.getViewportCount();for(let Ce=0;Ce<ae;Ce++){const Qe=G.getViewport(Ce);o.set(s.x*Qe.x,s.y*Qe.y,s.x*Qe.z,s.y*Qe.w),B.viewport(o),G.updateMatrices(re,Ce),n=G.getFrustum(),M(C,O,G.camera,re,this.type)}G.isPointLightShadow!==!0&&this.type===Si&&v(G,O),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,r.setRenderTarget(S,A,L)};function v(T,C){const O=e.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new or(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,O,d,x,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,O,h,x,null)}function _(T,C,O,S){let A=null;const L=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)A=L;else if(A=O.isPointLight===!0?c:l,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=A.uuid,V=C.uuid;let H=u[B];H===void 0&&(H={},u[B]=H);let K=H[V];K===void 0&&(K=A.clone(),H[V]=K,C.addEventListener("dispose",E)),A=K}if(A.visible=C.visible,A.wireframe=C.wireframe,S===Si?A.side=C.shadowSide!==null?C.shadowSide:C.side:A.side=C.shadowSide!==null?C.shadowSide:a[C.side],A.alphaMap=C.alphaMap,A.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,A.map=C.map,A.clipShadows=C.clipShadows,A.clippingPlanes=C.clippingPlanes,A.clipIntersection=C.clipIntersection,A.displacementMap=C.displacementMap,A.displacementScale=C.displacementScale,A.displacementBias=C.displacementBias,A.wireframeLinewidth=C.wireframeLinewidth,A.linewidth=C.linewidth,O.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const B=r.properties.get(A);B.light=O}return A}function M(T,C,O,S,A){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===Si)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);const V=e.update(T),H=T.material;if(Array.isArray(H)){const K=V.groups;for(let Y=0,re=K.length;Y<re;Y++){const G=K[Y],ie=H[G.materialIndex];if(ie&&ie.visible){const ae=_(T,ie,S,A);T.onBeforeShadow(r,T,C,O,V,ae,G),r.renderBufferDirect(O,null,V,ae,T,G),T.onAfterShadow(r,T,C,O,V,ae,G)}}}else if(H.visible){const K=_(T,H,S,A);T.onBeforeShadow(r,T,C,O,V,K,null),r.renderBufferDirect(O,null,V,K,T,null),T.onAfterShadow(r,T,C,O,V,K,null)}}const B=T.children;for(let V=0,H=B.length;V<H;V++)M(B[V],C,O,S,A)}function E(T){T.target.removeEventListener("dispose",E);for(const O in u){const S=u[O],A=T.target.uuid;A in S&&(S[A].dispose(),delete S[A])}}}const kS={[mc]:gc,[xc]:yc,[_c]:bc,[cs]:vc,[gc]:mc,[yc]:xc,[bc]:_c,[vc]:cs};function BS(r,e){function t(){let P=!1;const ue=new st;let se=null;const oe=new st(0,0,0,0);return{setMask:function(Q){se!==Q&&!P&&(r.colorMask(Q,Q,Q,Q),se=Q)},setLocked:function(Q){P=Q},setClear:function(Q,$,xe,Oe,xt){xt===!0&&(Q*=Oe,$*=Oe,xe*=Oe),ue.set(Q,$,xe,Oe),oe.equals(ue)===!1&&(r.clearColor(Q,$,xe,Oe),oe.copy(ue))},reset:function(){P=!1,se=null,oe.set(-1,0,0,0)}}}function n(){let P=!1,ue=!1,se=null,oe=null,Q=null;return{setReversed:function($){if(ue!==$){const xe=e.get("EXT_clip_control");$?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),ue=$;const Oe=Q;Q=null,this.setClear(Oe)}},getReversed:function(){return ue},setTest:function($){$?Z(r.DEPTH_TEST):me(r.DEPTH_TEST)},setMask:function($){se!==$&&!P&&(r.depthMask($),se=$)},setFunc:function($){if(ue&&($=kS[$]),oe!==$){switch($){case mc:r.depthFunc(r.NEVER);break;case gc:r.depthFunc(r.ALWAYS);break;case xc:r.depthFunc(r.LESS);break;case cs:r.depthFunc(r.LEQUAL);break;case _c:r.depthFunc(r.EQUAL);break;case vc:r.depthFunc(r.GEQUAL);break;case yc:r.depthFunc(r.GREATER);break;case bc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}oe=$}},setLocked:function($){P=$},setClear:function($){Q!==$&&(ue&&($=1-$),r.clearDepth($),Q=$)},reset:function(){P=!1,se=null,oe=null,Q=null,ue=!1}}}function i(){let P=!1,ue=null,se=null,oe=null,Q=null,$=null,xe=null,Oe=null,xt=null;return{setTest:function(ct){P||(ct?Z(r.STENCIL_TEST):me(r.STENCIL_TEST))},setMask:function(ct){ue!==ct&&!P&&(r.stencilMask(ct),ue=ct)},setFunc:function(ct,Zn,On){(se!==ct||oe!==Zn||Q!==On)&&(r.stencilFunc(ct,Zn,On),se=ct,oe=Zn,Q=On)},setOp:function(ct,Zn,On){($!==ct||xe!==Zn||Oe!==On)&&(r.stencilOp(ct,Zn,On),$=ct,xe=Zn,Oe=On)},setLocked:function(ct){P=ct},setClear:function(ct){xt!==ct&&(r.clearStencil(ct),xt=ct)},reset:function(){P=!1,ue=null,se=null,oe=null,Q=null,$=null,xe=null,Oe=null,xt=null}}}const s=new t,o=new n,l=new i,c=new WeakMap,u=new WeakMap;let f={},a={},d=new WeakMap,h=[],m=null,x=!1,g=null,p=null,v=null,_=null,M=null,E=null,T=null,C=new be(0,0,0),O=0,S=!1,A=null,L=null,B=null,V=null,H=null;const K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,re=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(G)[1]),Y=re>=1):G.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),Y=re>=2);let ie=null,ae={};const Ce=r.getParameter(r.SCISSOR_BOX),Qe=r.getParameter(r.VIEWPORT),lt=new st().fromArray(Ce),pt=new st().fromArray(Qe);function mt(P,ue,se,oe){const Q=new Uint8Array(4),$=r.createTexture();r.bindTexture(P,$),r.texParameteri(P,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(P,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let xe=0;xe<se;xe++)P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?r.texImage3D(ue,0,r.RGBA,1,1,oe,0,r.RGBA,r.UNSIGNED_BYTE,Q):r.texImage2D(ue+xe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Q);return $}const X={};X[r.TEXTURE_2D]=mt(r.TEXTURE_2D,r.TEXTURE_2D,1),X[r.TEXTURE_CUBE_MAP]=mt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[r.TEXTURE_2D_ARRAY]=mt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),X[r.TEXTURE_3D]=mt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Z(r.DEPTH_TEST),o.setFunc(cs),Ke(!1),je(Bd),Z(r.CULL_FACE),vt(Ri);function Z(P){f[P]!==!0&&(r.enable(P),f[P]=!0)}function me(P){f[P]!==!1&&(r.disable(P),f[P]=!1)}function Be(P,ue){return a[P]!==ue?(r.bindFramebuffer(P,ue),a[P]=ue,P===r.DRAW_FRAMEBUFFER&&(a[r.FRAMEBUFFER]=ue),P===r.FRAMEBUFFER&&(a[r.DRAW_FRAMEBUFFER]=ue),!0):!1}function Te(P,ue){let se=h,oe=!1;if(P){se=d.get(ue),se===void 0&&(se=[],d.set(ue,se));const Q=P.textures;if(se.length!==Q.length||se[0]!==r.COLOR_ATTACHMENT0){for(let $=0,xe=Q.length;$<xe;$++)se[$]=r.COLOR_ATTACHMENT0+$;se.length=Q.length,oe=!0}}else se[0]!==r.BACK&&(se[0]=r.BACK,oe=!0);oe&&r.drawBuffers(se)}function $e(P){return m!==P?(r.useProgram(P),m=P,!0):!1}const Gt={[yr]:r.FUNC_ADD,[gg]:r.FUNC_SUBTRACT,[xg]:r.FUNC_REVERSE_SUBTRACT};Gt[_g]=r.MIN,Gt[vg]=r.MAX;const qe={[yg]:r.ZERO,[bg]:r.ONE,[Sg]:r.SRC_COLOR,[fc]:r.SRC_ALPHA,[Cg]:r.SRC_ALPHA_SATURATE,[wg]:r.DST_COLOR,[Mg]:r.DST_ALPHA,[Ag]:r.ONE_MINUS_SRC_COLOR,[pc]:r.ONE_MINUS_SRC_ALPHA,[Eg]:r.ONE_MINUS_DST_COLOR,[Tg]:r.ONE_MINUS_DST_ALPHA,[Rg]:r.CONSTANT_COLOR,[Pg]:r.ONE_MINUS_CONSTANT_COLOR,[Ig]:r.CONSTANT_ALPHA,[Lg]:r.ONE_MINUS_CONSTANT_ALPHA};function vt(P,ue,se,oe,Q,$,xe,Oe,xt,ct){if(P===Ri){x===!0&&(me(r.BLEND),x=!1);return}if(x===!1&&(Z(r.BLEND),x=!0),P!==mg){if(P!==g||ct!==S){if((p!==yr||M!==yr)&&(r.blendEquation(r.FUNC_ADD),p=yr,M=yr),ct)switch(P){case is:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hc:r.blendFunc(r.ONE,r.ONE);break;case zd:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vd:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Xe("WebGLState: Invalid blending: ",P);break}else switch(P){case is:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case hc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case zd:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vd:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",P);break}v=null,_=null,E=null,T=null,C.set(0,0,0),O=0,g=P,S=ct}return}Q=Q||ue,$=$||se,xe=xe||oe,(ue!==p||Q!==M)&&(r.blendEquationSeparate(Gt[ue],Gt[Q]),p=ue,M=Q),(se!==v||oe!==_||$!==E||xe!==T)&&(r.blendFuncSeparate(qe[se],qe[oe],qe[$],qe[xe]),v=se,_=oe,E=$,T=xe),(Oe.equals(C)===!1||xt!==O)&&(r.blendColor(Oe.r,Oe.g,Oe.b,xt),C.copy(Oe),O=xt),g=P,S=!1}function R(P,ue){P.side===Rn?me(r.CULL_FACE):Z(r.CULL_FACE);let se=P.side===cn;ue&&(se=!se),Ke(se),P.blending===is&&P.transparent===!1?vt(Ri):vt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);const oe=P.stencilWrite;l.setTest(oe),oe&&(l.setMask(P.stencilWriteMask),l.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),l.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ve(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Z(r.SAMPLE_ALPHA_TO_COVERAGE):me(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(P){A!==P&&(P?r.frontFace(r.CW):r.frontFace(r.CCW),A=P)}function je(P){P!==hg?(Z(r.CULL_FACE),P!==L&&(P===Bd?r.cullFace(r.BACK):P===fg?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):me(r.CULL_FACE),L=P}function gt(P){P!==B&&(Y&&r.lineWidth(P),B=P)}function ve(P,ue,se){P?(Z(r.POLYGON_OFFSET_FILL),(V!==ue||H!==se)&&(r.polygonOffset(ue,se),V=ue,H=se)):me(r.POLYGON_OFFSET_FILL)}function Tt(P){P?Z(r.SCISSOR_TEST):me(r.SCISSOR_TEST)}function Ee(P){P===void 0&&(P=r.TEXTURE0+K-1),ie!==P&&(r.activeTexture(P),ie=P)}function Fe(P,ue,se){se===void 0&&(ie===null?se=r.TEXTURE0+K-1:se=ie);let oe=ae[se];oe===void 0&&(oe={type:void 0,texture:void 0},ae[se]=oe),(oe.type!==P||oe.texture!==ue)&&(ie!==se&&(r.activeTexture(se),ie=se),r.bindTexture(P,ue||X[P]),oe.type=P,oe.texture=ue)}function w(){const P=ae[ie];P!==void 0&&P.type!==void 0&&(r.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function y(){try{r.compressedTexImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function U(){try{r.compressedTexImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function q(){try{r.texSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function j(){try{r.texSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function z(){try{r.compressedTexSubImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function Ae(){try{r.compressedTexSubImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function ce(){try{r.texStorage2D(...arguments)}catch(P){P("WebGLState:",P)}}function Re(){try{r.texStorage3D(...arguments)}catch(P){P("WebGLState:",P)}}function ye(){try{r.texImage2D(...arguments)}catch(P){P("WebGLState:",P)}}function J(){try{r.texImage3D(...arguments)}catch(P){P("WebGLState:",P)}}function ne(P){lt.equals(P)===!1&&(r.scissor(P.x,P.y,P.z,P.w),lt.copy(P))}function De(P){pt.equals(P)===!1&&(r.viewport(P.x,P.y,P.z,P.w),pt.copy(P))}function Ie(P,ue){let se=u.get(ue);se===void 0&&(se=new WeakMap,u.set(ue,se));let oe=se.get(P);oe===void 0&&(oe=r.getUniformBlockIndex(ue,P.name),se.set(P,oe))}function he(P,ue){const oe=u.get(ue).get(P);c.get(ue)!==oe&&(r.uniformBlockBinding(ue,oe,P.__bindingPointIndex),c.set(ue,oe))}function Ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),f={},ie=null,ae={},a={},d=new WeakMap,h=[],m=null,x=!1,g=null,p=null,v=null,_=null,M=null,E=null,T=null,C=new be(0,0,0),O=0,S=!1,A=null,L=null,B=null,V=null,H=null,lt.set(0,0,r.canvas.width,r.canvas.height),pt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Z,disable:me,bindFramebuffer:Be,drawBuffers:Te,useProgram:$e,setBlending:vt,setMaterial:R,setFlipSided:Ke,setCullFace:je,setLineWidth:gt,setPolygonOffset:ve,setScissorTest:Tt,activeTexture:Ee,bindTexture:Fe,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:U,texImage2D:ye,texImage3D:J,updateUBOMapping:Ie,uniformBlockBinding:he,texStorage2D:ce,texStorage3D:Re,texSubImage2D:q,texSubImage3D:j,compressedTexSubImage2D:z,compressedTexSubImage3D:Ae,scissor:ne,viewport:De,reset:Ue}}function zS(r,e,t,n,i,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ge,f=new WeakMap;let a;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return h?new OffscreenCanvas(w,y):yo("canvas")}function x(w,y,U){let q=1;const j=Fe(w);if((j.width>U||j.height>U)&&(q=U/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const z=Math.floor(q*j.width),Ae=Math.floor(q*j.height);a===void 0&&(a=m(z,Ae));const ce=y?m(z,Ae):a;return ce.width=z,ce.height=Ae,ce.getContext("2d").drawImage(w,0,0,z,Ae),Me("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+z+"x"+Ae+")."),ce}else return"data"in w&&Me("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){r.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?r.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(w,y,U,q,j=!1){if(w!==null){if(r[w]!==void 0)return r[w];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let z=y;if(y===r.RED&&(U===r.FLOAT&&(z=r.R32F),U===r.HALF_FLOAT&&(z=r.R16F),U===r.UNSIGNED_BYTE&&(z=r.R8)),y===r.RED_INTEGER&&(U===r.UNSIGNED_BYTE&&(z=r.R8UI),U===r.UNSIGNED_SHORT&&(z=r.R16UI),U===r.UNSIGNED_INT&&(z=r.R32UI),U===r.BYTE&&(z=r.R8I),U===r.SHORT&&(z=r.R16I),U===r.INT&&(z=r.R32I)),y===r.RG&&(U===r.FLOAT&&(z=r.RG32F),U===r.HALF_FLOAT&&(z=r.RG16F),U===r.UNSIGNED_BYTE&&(z=r.RG8)),y===r.RG_INTEGER&&(U===r.UNSIGNED_BYTE&&(z=r.RG8UI),U===r.UNSIGNED_SHORT&&(z=r.RG16UI),U===r.UNSIGNED_INT&&(z=r.RG32UI),U===r.BYTE&&(z=r.RG8I),U===r.SHORT&&(z=r.RG16I),U===r.INT&&(z=r.RG32I)),y===r.RGB_INTEGER&&(U===r.UNSIGNED_BYTE&&(z=r.RGB8UI),U===r.UNSIGNED_SHORT&&(z=r.RGB16UI),U===r.UNSIGNED_INT&&(z=r.RGB32UI),U===r.BYTE&&(z=r.RGB8I),U===r.SHORT&&(z=r.RGB16I),U===r.INT&&(z=r.RGB32I)),y===r.RGBA_INTEGER&&(U===r.UNSIGNED_BYTE&&(z=r.RGBA8UI),U===r.UNSIGNED_SHORT&&(z=r.RGBA16UI),U===r.UNSIGNED_INT&&(z=r.RGBA32UI),U===r.BYTE&&(z=r.RGBA8I),U===r.SHORT&&(z=r.RGBA16I),U===r.INT&&(z=r.RGBA32I)),y===r.RGB&&(U===r.UNSIGNED_INT_5_9_9_9_REV&&(z=r.RGB9_E5),U===r.UNSIGNED_INT_10F_11F_11F_REV&&(z=r.R11F_G11F_B10F)),y===r.RGBA){const Ae=j?Na:et.getTransfer(q);U===r.FLOAT&&(z=r.RGBA32F),U===r.HALF_FLOAT&&(z=r.RGBA16F),U===r.UNSIGNED_BYTE&&(z=Ae===dt?r.SRGB8_ALPHA8:r.RGBA8),U===r.UNSIGNED_SHORT_4_4_4_4&&(z=r.RGBA4),U===r.UNSIGNED_SHORT_5_5_5_1&&(z=r.RGB5_A1)}return(z===r.R16F||z===r.R32F||z===r.RG16F||z===r.RG32F||z===r.RGBA16F||z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function M(w,y){let U;return w?y===null||y===Tr||y===mo?U=r.DEPTH24_STENCIL8:y===Wn?U=r.DEPTH32F_STENCIL8:y===po&&(U=r.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Tr||y===mo?U=r.DEPTH_COMPONENT24:y===Wn?U=r.DEPTH_COMPONENT32F:y===po&&(U=r.DEPTH_COMPONENT16),U}function E(w,y){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==rn&&w.minFilter!==Ut?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function T(w){const y=w.target;y.removeEventListener("dispose",T),O(y),y.isVideoTexture&&f.delete(y)}function C(w){const y=w.target;y.removeEventListener("dispose",C),A(y)}function O(w){const y=n.get(w);if(y.__webglInit===void 0)return;const U=w.source,q=d.get(U);if(q){const j=q[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(w),Object.keys(q).length===0&&d.delete(U)}n.remove(w)}function S(w){const y=n.get(w);r.deleteTexture(y.__webglTexture);const U=w.source,q=d.get(U);delete q[y.__cacheKey],o.memory.textures--}function A(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let j=0;j<y.__webglFramebuffer[q].length;j++)r.deleteFramebuffer(y.__webglFramebuffer[q][j]);else r.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)r.deleteFramebuffer(y.__webglFramebuffer[q]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const U=w.textures;for(let q=0,j=U.length;q<j;q++){const z=n.get(U[q]);z.__webglTexture&&(r.deleteTexture(z.__webglTexture),o.memory.textures--),n.remove(U[q])}n.remove(w)}let L=0;function B(){L=0}function V(){const w=L;return w>=i.maxTextures&&Me("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),L+=1,w}function H(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function K(w,y){const U=n.get(w);if(w.isVideoTexture&&Tt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&U.__version!==w.version){const q=w.image;if(q===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{X(U,w,y);return}}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,U.__webglTexture,r.TEXTURE0+y)}function Y(w,y){const U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){X(U,w,y);return}else w.isExternalTexture&&(U.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,U.__webglTexture,r.TEXTURE0+y)}function re(w,y){const U=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){X(U,w,y);return}t.bindTexture(r.TEXTURE_3D,U.__webglTexture,r.TEXTURE0+y)}function G(w,y){const U=n.get(w);if(w.version>0&&U.__version!==w.version){Z(U,w,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,U.__webglTexture,r.TEXTURE0+y)}const ie={[sr]:r.REPEAT,[ri]:r.CLAMP_TO_EDGE,[La]:r.MIRRORED_REPEAT},ae={[rn]:r.NEAREST,[Qf]:r.NEAREST_MIPMAP_NEAREST,[Hs]:r.NEAREST_MIPMAP_LINEAR,[Ut]:r.LINEAR,[_a]:r.LINEAR_MIPMAP_NEAREST,[wi]:r.LINEAR_MIPMAP_LINEAR},Ce={[Kg]:r.NEVER,[tx]:r.ALWAYS,[jg]:r.LESS,[lp]:r.LEQUAL,[Zg]:r.EQUAL,[ex]:r.GEQUAL,[Jg]:r.GREATER,[Qg]:r.NOTEQUAL};function Qe(w,y){if(y.type===Wn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ut||y.magFilter===_a||y.magFilter===Hs||y.magFilter===wi||y.minFilter===Ut||y.minFilter===_a||y.minFilter===Hs||y.minFilter===wi)&&Me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(w,r.TEXTURE_WRAP_S,ie[y.wrapS]),r.texParameteri(w,r.TEXTURE_WRAP_T,ie[y.wrapT]),(w===r.TEXTURE_3D||w===r.TEXTURE_2D_ARRAY)&&r.texParameteri(w,r.TEXTURE_WRAP_R,ie[y.wrapR]),r.texParameteri(w,r.TEXTURE_MAG_FILTER,ae[y.magFilter]),r.texParameteri(w,r.TEXTURE_MIN_FILTER,ae[y.minFilter]),y.compareFunction&&(r.texParameteri(w,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(w,r.TEXTURE_COMPARE_FUNC,Ce[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===rn||y.minFilter!==Hs&&y.minFilter!==wi||y.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");r.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function lt(w,y){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",T));const q=y.source;let j=d.get(q);j===void 0&&(j={},d.set(q,j));const z=H(y);if(z!==w.__cacheKey){j[z]===void 0&&(j[z]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,U=!0),j[z].usedTimes++;const Ae=j[w.__cacheKey];Ae!==void 0&&(j[w.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(y)),w.__cacheKey=z,w.__webglTexture=j[z].texture}return U}function pt(w,y,U){return Math.floor(Math.floor(w/U)/y)}function mt(w,y,U,q){const z=w.updateRanges;if(z.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,U,q,y.data);else{z.sort((J,ne)=>J.start-ne.start);let Ae=0;for(let J=1;J<z.length;J++){const ne=z[Ae],De=z[J],Ie=ne.start+ne.count,he=pt(De.start,y.width,4),Ue=pt(ne.start,y.width,4);De.start<=Ie+1&&he===Ue&&pt(De.start+De.count-1,y.width,4)===he?ne.count=Math.max(ne.count,De.start+De.count-ne.start):(++Ae,z[Ae]=De)}z.length=Ae+1;const ce=r.getParameter(r.UNPACK_ROW_LENGTH),Re=r.getParameter(r.UNPACK_SKIP_PIXELS),ye=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let J=0,ne=z.length;J<ne;J++){const De=z[J],Ie=Math.floor(De.start/4),he=Math.ceil(De.count/4),Ue=Ie%y.width,P=Math.floor(Ie/y.width),ue=he,se=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ue),r.pixelStorei(r.UNPACK_SKIP_ROWS,P),t.texSubImage2D(r.TEXTURE_2D,0,Ue,P,ue,se,U,q,y.data)}w.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ce),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Re),r.pixelStorei(r.UNPACK_SKIP_ROWS,ye)}}function X(w,y,U){let q=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=r.TEXTURE_3D);const j=lt(w,y),z=y.source;t.bindTexture(q,w.__webglTexture,r.TEXTURE0+U);const Ae=n.get(z);if(z.version!==Ae.__version||j===!0){t.activeTexture(r.TEXTURE0+U);const ce=et.getPrimaries(et.workingColorSpace),Re=y.colorSpace===Yi?null:et.getPrimaries(y.colorSpace),ye=y.colorSpace===Yi||ce===Re?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let J=x(y.image,!1,i.maxTextureSize);J=Ee(y,J);const ne=s.convert(y.format,y.colorSpace),De=s.convert(y.type);let Ie=_(y.internalFormat,ne,De,y.colorSpace,y.isVideoTexture);Qe(q,y);let he;const Ue=y.mipmaps,P=y.isVideoTexture!==!0,ue=Ae.__version===void 0||j===!0,se=z.dataReady,oe=E(y,J);if(y.isDepthTexture)Ie=M(y.format===xo,y.type),ue&&(P?t.texStorage2D(r.TEXTURE_2D,1,Ie,J.width,J.height):t.texImage2D(r.TEXTURE_2D,0,Ie,J.width,J.height,0,ne,De,null));else if(y.isDataTexture)if(Ue.length>0){P&&ue&&t.texStorage2D(r.TEXTURE_2D,oe,Ie,Ue[0].width,Ue[0].height);for(let Q=0,$=Ue.length;Q<$;Q++)he=Ue[Q],P?se&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,he.width,he.height,ne,De,he.data):t.texImage2D(r.TEXTURE_2D,Q,Ie,he.width,he.height,0,ne,De,he.data);y.generateMipmaps=!1}else P?(ue&&t.texStorage2D(r.TEXTURE_2D,oe,Ie,J.width,J.height),se&&mt(y,J,ne,De)):t.texImage2D(r.TEXTURE_2D,0,Ie,J.width,J.height,0,ne,De,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){P&&ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,oe,Ie,Ue[0].width,Ue[0].height,J.depth);for(let Q=0,$=Ue.length;Q<$;Q++)if(he=Ue[Q],y.format!==Pn)if(ne!==null)if(P){if(se)if(y.layerUpdates.size>0){const xe=Dh(he.width,he.height,y.format,y.type);for(const Oe of y.layerUpdates){const xt=he.data.subarray(Oe*xe/he.data.BYTES_PER_ELEMENT,(Oe+1)*xe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,Oe,he.width,he.height,1,ne,xt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,he.width,he.height,J.depth,ne,he.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,Ie,he.width,he.height,J.depth,0,he.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?se&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,he.width,he.height,J.depth,ne,De,he.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Q,Ie,he.width,he.height,J.depth,0,ne,De,he.data)}else{P&&ue&&t.texStorage2D(r.TEXTURE_2D,oe,Ie,Ue[0].width,Ue[0].height);for(let Q=0,$=Ue.length;Q<$;Q++)he=Ue[Q],y.format!==Pn?ne!==null?P?se&&t.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,he.width,he.height,ne,he.data):t.compressedTexImage2D(r.TEXTURE_2D,Q,Ie,he.width,he.height,0,he.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?se&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,he.width,he.height,ne,De,he.data):t.texImage2D(r.TEXTURE_2D,Q,Ie,he.width,he.height,0,ne,De,he.data)}else if(y.isDataArrayTexture)if(P){if(ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,oe,Ie,J.width,J.height,J.depth),se)if(y.layerUpdates.size>0){const Q=Dh(J.width,J.height,y.format,y.type);for(const $ of y.layerUpdates){const xe=J.data.subarray($*Q/J.data.BYTES_PER_ELEMENT,($+1)*Q/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,$,J.width,J.height,1,ne,De,xe)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ne,De,J.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ie,J.width,J.height,J.depth,0,ne,De,J.data);else if(y.isData3DTexture)P?(ue&&t.texStorage3D(r.TEXTURE_3D,oe,Ie,J.width,J.height,J.depth),se&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ne,De,J.data)):t.texImage3D(r.TEXTURE_3D,0,Ie,J.width,J.height,J.depth,0,ne,De,J.data);else if(y.isFramebufferTexture){if(ue)if(P)t.texStorage2D(r.TEXTURE_2D,oe,Ie,J.width,J.height);else{let Q=J.width,$=J.height;for(let xe=0;xe<oe;xe++)t.texImage2D(r.TEXTURE_2D,xe,Ie,Q,$,0,ne,De,null),Q>>=1,$>>=1}}else if(Ue.length>0){if(P&&ue){const Q=Fe(Ue[0]);t.texStorage2D(r.TEXTURE_2D,oe,Ie,Q.width,Q.height)}for(let Q=0,$=Ue.length;Q<$;Q++)he=Ue[Q],P?se&&t.texSubImage2D(r.TEXTURE_2D,Q,0,0,ne,De,he):t.texImage2D(r.TEXTURE_2D,Q,Ie,ne,De,he);y.generateMipmaps=!1}else if(P){if(ue){const Q=Fe(J);t.texStorage2D(r.TEXTURE_2D,oe,Ie,Q.width,Q.height)}se&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ne,De,J)}else t.texImage2D(r.TEXTURE_2D,0,Ie,ne,De,J);g(y)&&p(q),Ae.__version=z.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Z(w,y,U){if(y.image.length!==6)return;const q=lt(w,y),j=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture,r.TEXTURE0+U);const z=n.get(j);if(j.version!==z.__version||q===!0){t.activeTexture(r.TEXTURE0+U);const Ae=et.getPrimaries(et.workingColorSpace),ce=y.colorSpace===Yi?null:et.getPrimaries(y.colorSpace),Re=y.colorSpace===Yi||Ae===ce?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const ye=y.isCompressedTexture||y.image[0].isCompressedTexture,J=y.image[0]&&y.image[0].isDataTexture,ne=[];for(let $=0;$<6;$++)!ye&&!J?ne[$]=x(y.image[$],!0,i.maxCubemapSize):ne[$]=J?y.image[$].image:y.image[$],ne[$]=Ee(y,ne[$]);const De=ne[0],Ie=s.convert(y.format,y.colorSpace),he=s.convert(y.type),Ue=_(y.internalFormat,Ie,he,y.colorSpace),P=y.isVideoTexture!==!0,ue=z.__version===void 0||q===!0,se=j.dataReady;let oe=E(y,De);Qe(r.TEXTURE_CUBE_MAP,y);let Q;if(ye){P&&ue&&t.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Ue,De.width,De.height);for(let $=0;$<6;$++){Q=ne[$].mipmaps;for(let xe=0;xe<Q.length;xe++){const Oe=Q[xe];y.format!==Pn?Ie!==null?P?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe,0,0,Oe.width,Oe.height,Ie,Oe.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe,Ue,Oe.width,Oe.height,0,Oe.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe,0,0,Oe.width,Oe.height,Ie,he,Oe.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe,Ue,Oe.width,Oe.height,0,Ie,he,Oe.data)}}}else{if(Q=y.mipmaps,P&&ue){Q.length>0&&oe++;const $=Fe(ne[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,oe,Ue,$.width,$.height)}for(let $=0;$<6;$++)if(J){P?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,ne[$].width,ne[$].height,Ie,he,ne[$].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ue,ne[$].width,ne[$].height,0,Ie,he,ne[$].data);for(let xe=0;xe<Q.length;xe++){const xt=Q[xe].image[$].image;P?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe+1,0,0,xt.width,xt.height,Ie,he,xt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe+1,Ue,xt.width,xt.height,0,Ie,he,xt.data)}}else{P?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ie,he,ne[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ue,Ie,he,ne[$]);for(let xe=0;xe<Q.length;xe++){const Oe=Q[xe];P?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe+1,0,0,Ie,he,Oe.image[$]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+$,xe+1,Ue,Ie,he,Oe.image[$])}}}g(y)&&p(r.TEXTURE_CUBE_MAP),z.__version=j.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function me(w,y,U,q,j,z){const Ae=s.convert(U.format,U.colorSpace),ce=s.convert(U.type),Re=_(U.internalFormat,Ae,ce,U.colorSpace),ye=n.get(y),J=n.get(U);if(J.__renderTarget=y,!ye.__hasExternalTextures){const ne=Math.max(1,y.width>>z),De=Math.max(1,y.height>>z);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?t.texImage3D(j,z,Re,ne,De,y.depth,0,Ae,ce,null):t.texImage2D(j,z,Re,ne,De,0,Ae,ce,null)}t.bindFramebuffer(r.FRAMEBUFFER,w),ve(y)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,j,J.__webglTexture,0,gt(y)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,j,J.__webglTexture,z),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Be(w,y,U){if(r.bindRenderbuffer(r.RENDERBUFFER,w),y.depthBuffer){const q=y.depthTexture,j=q&&q.isDepthTexture?q.type:null,z=M(y.stencilBuffer,j),Ae=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=gt(y);ve(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,z,y.width,y.height):U?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,z,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,z,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ae,r.RENDERBUFFER,w)}else{const q=y.textures;for(let j=0;j<q.length;j++){const z=q[j],Ae=s.convert(z.format,z.colorSpace),ce=s.convert(z.type),Re=_(z.internalFormat,Ae,ce,z.colorSpace),ye=gt(y);U&&ve(y)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ye,Re,y.width,y.height):ve(y)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ye,Re,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,Re,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Te(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const j=q.__webglTexture,z=gt(y);if(y.depthTexture.format===go)ve(y)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(y.depthTexture.format===xo)ve(y)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,z):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function $e(w){const y=n.get(w),U=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const q=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=q}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");const q=w.texture.mipmaps;q&&q.length>0?Te(y.__webglFramebuffer[0],w):Te(y.__webglFramebuffer,w)}else if(U){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=r.createRenderbuffer(),Be(y.__webglDepthbuffer[q],w,!1);else{const j=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,z=y.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,z),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,z)}}else{const q=w.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Be(y.__webglDepthbuffer,w,!1);else{const j=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,z=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,z),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,z)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Gt(w,y,U){const q=n.get(w);y!==void 0&&me(q.__webglFramebuffer,w,w.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),U!==void 0&&$e(w)}function qe(w){const y=w.texture,U=n.get(w),q=n.get(y);w.addEventListener("dispose",C);const j=w.textures,z=w.isWebGLCubeRenderTarget===!0,Ae=j.length>1;if(Ae||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=y.version,o.memory.textures++),z){U.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[ce]=[];for(let Re=0;Re<y.mipmaps.length;Re++)U.__webglFramebuffer[ce][Re]=r.createFramebuffer()}else U.__webglFramebuffer[ce]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)U.__webglFramebuffer[ce]=r.createFramebuffer()}else U.__webglFramebuffer=r.createFramebuffer();if(Ae)for(let ce=0,Re=j.length;ce<Re;ce++){const ye=n.get(j[ce]);ye.__webglTexture===void 0&&(ye.__webglTexture=r.createTexture(),o.memory.textures++)}if(w.samples>0&&ve(w)===!1){U.__webglMultisampledFramebuffer=r.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ce=0;ce<j.length;ce++){const Re=j[ce];U.__webglColorRenderbuffer[ce]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,U.__webglColorRenderbuffer[ce]);const ye=s.convert(Re.format,Re.colorSpace),J=s.convert(Re.type),ne=_(Re.internalFormat,ye,J,Re.colorSpace,w.isXRRenderTarget===!0),De=gt(w);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,ne,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,U.__webglColorRenderbuffer[ce])}r.bindRenderbuffer(r.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=r.createRenderbuffer(),Be(U.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(z){t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),Qe(r.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)me(U.__webglFramebuffer[ce][Re],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Re);else me(U.__webglFramebuffer[ce],w,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(y)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ce=0,Re=j.length;ce<Re;ce++){const ye=j[ce],J=n.get(ye);let ne=r.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ne,J.__webglTexture),Qe(ne,ye),me(U.__webglFramebuffer,w,ye,r.COLOR_ATTACHMENT0+ce,ne,0),g(ye)&&p(ne)}t.unbindTexture()}else{let ce=r.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ce=w.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ce,q.__webglTexture),Qe(ce,y),y.mipmaps&&y.mipmaps.length>0)for(let Re=0;Re<y.mipmaps.length;Re++)me(U.__webglFramebuffer[Re],w,y,r.COLOR_ATTACHMENT0,ce,Re);else me(U.__webglFramebuffer,w,y,r.COLOR_ATTACHMENT0,ce,0);g(y)&&p(ce),t.unbindTexture()}w.depthBuffer&&$e(w)}function vt(w){const y=w.textures;for(let U=0,q=y.length;U<q;U++){const j=y[U];if(g(j)){const z=v(w),Ae=n.get(j).__webglTexture;t.bindTexture(z,Ae),p(z),t.unbindTexture()}}}const R=[],Ke=[];function je(w){if(w.samples>0){if(ve(w)===!1){const y=w.textures,U=w.width,q=w.height;let j=r.COLOR_BUFFER_BIT;const z=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ae=n.get(w),ce=y.length>1;if(ce)for(let ye=0;ye<y.length;ye++)t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);const Re=w.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ye=0;ye<y.length;ye++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),ce){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);const J=n.get(y[ye]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,J,0)}r.blitFramebuffer(0,0,U,q,0,0,U,q,j,r.NEAREST),c===!0&&(R.length=0,Ke.length=0,R.push(r.COLOR_ATTACHMENT0+ye),w.depthBuffer&&w.resolveDepthBuffer===!1&&(R.push(z),Ke.push(z),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ke)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,R))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ce)for(let ye=0;ye<y.length;ye++){t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);const J=n.get(y[ye]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ae.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ye,r.TEXTURE_2D,J,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const y=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function gt(w){return Math.min(i.maxSamples,w.samples)}function ve(w){const y=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Tt(w){const y=o.render.frame;f.get(w)!==y&&(f.set(w,y),w.update())}function Ee(w,y){const U=w.colorSpace,q=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==St&&U!==Yi&&(et.getTransfer(U)===dt?(q!==Pn||j!==di)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",U)),y}function Fe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(u.width=w.naturalWidth||w.width,u.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(u.width=w.displayWidth,u.height=w.displayHeight):(u.width=w.width,u.height=w.height),u}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=K,this.setTexture2DArray=Y,this.setTexture3D=re,this.setTextureCube=G,this.rebindTextures=Gt,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ve}function VS(r,e){function t(n,i=Yi){let s;const o=et.getTransfer(i);if(n===di)return r.UNSIGNED_BYTE;if(n===Fu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===ku)return r.UNSIGNED_SHORT_5_5_5_1;if(n===np)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ip)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===ep)return r.BYTE;if(n===tp)return r.SHORT;if(n===po)return r.UNSIGNED_SHORT;if(n===Ou)return r.INT;if(n===Tr)return r.UNSIGNED_INT;if(n===Wn)return r.FLOAT;if(n===As)return r.HALF_FLOAT;if(n===rp)return r.ALPHA;if(n===sp)return r.RGB;if(n===Pn)return r.RGBA;if(n===go)return r.DEPTH_COMPONENT;if(n===xo)return r.DEPTH_STENCIL;if(n===Bu)return r.RED;if(n===zu)return r.RED_INTEGER;if(n===Vu)return r.RG;if(n===Hu)return r.RG_INTEGER;if(n===Gu)return r.RGBA_INTEGER;if(n===va||n===ya||n===ba||n===Sa)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Tc||n===wc||n===Ec)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Mc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cc||n===Rc||n===Pc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Cc||n===Rc)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ic||n===Lc||n===Dc||n===Nc||n===Uc||n===Oc||n===Fc||n===kc||n===Bc||n===zc||n===Vc||n===Hc||n===Gc||n===Wc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ic)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Xc||n===Yc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===qc)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Kc||n===jc||n===Zc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===$c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mo?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const HS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GS=`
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

}`;class WS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new wp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ht({vertexShader:HS,fragmentShader:GS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qS extends Rr{constructor(e,t){super();const n=this;let i=null,s=1,o=null,l="local-floor",c=1,u=null,f=null,a=null,d=null,h=null,m=null;const x=typeof XRWebGLBinding<"u",g=new WS,p={},v=t.getContextAttributes();let _=null,M=null;const E=[],T=[],C=new ge;let O=null;const S=new en;S.viewport=new st;const A=new en;A.viewport=new st;const L=[S,A],B=new Z_;let V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Z=E[X];return Z===void 0&&(Z=new Fl,E[X]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(X){let Z=E[X];return Z===void 0&&(Z=new Fl,E[X]=Z),Z.getGripSpace()},this.getHand=function(X){let Z=E[X];return Z===void 0&&(Z=new Fl,E[X]=Z),Z.getHandSpace()};function K(X){const Z=T.indexOf(X.inputSource);if(Z===-1)return;const me=E[Z];me!==void 0&&(me.update(X.inputSource,X.frame,u||o),me.dispatchEvent({type:X.type,data:X.inputSource}))}function Y(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",re);for(let X=0;X<E.length;X++){const Z=T[X];Z!==null&&(T[X]=null,E[X].disconnect(Z))}V=null,H=null,g.reset();for(const X in p)delete p[X];e.setRenderTarget(_),h=null,d=null,a=null,i=null,M=null,mt.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){l=X,n.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(X){u=X},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return a===null&&x&&(a=new XRWebGLBinding(i,t)),a},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Be=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=v.stencil?xo:go,Be=v.stencil?mo:Tr);const $e={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};a=this.getBinding(),d=a.createProjectionLayer($e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new or(d.textureWidth,d.textureHeight,{format:Pn,type:di,depthTexture:new Tp(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const me={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new or(h.framebufferWidth,h.framebufferHeight,{format:Pn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await i.requestReferenceSpace(l),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(X){for(let Z=0;Z<X.removed.length;Z++){const me=X.removed[Z],Be=T.indexOf(me);Be>=0&&(T[Be]=null,E[Be].disconnect(me))}for(let Z=0;Z<X.added.length;Z++){const me=X.added[Z];let Be=T.indexOf(me);if(Be===-1){for(let $e=0;$e<E.length;$e++)if($e>=T.length){T.push(me),Be=$e;break}else if(T[$e]===null){T[$e]=me,Be=$e;break}if(Be===-1)break}const Te=E[Be];Te&&Te.connect(me)}}const G=new I,ie=new I;function ae(X,Z,me){G.setFromMatrixPosition(Z.matrixWorld),ie.setFromMatrixPosition(me.matrixWorld);const Be=G.distanceTo(ie),Te=Z.projectionMatrix.elements,$e=me.projectionMatrix.elements,Gt=Te[14]/(Te[10]-1),qe=Te[14]/(Te[10]+1),vt=(Te[9]+1)/Te[5],R=(Te[9]-1)/Te[5],Ke=(Te[8]-1)/Te[0],je=($e[8]+1)/$e[0],gt=Gt*Ke,ve=Gt*je,Tt=Be/(-Ke+je),Ee=Tt*-Ke;if(Z.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ee),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Te[10]===-1)X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const Fe=Gt+Tt,w=qe+Tt,y=gt-Ee,U=ve+(Be-Ee),q=vt*qe/w*Fe,j=R*qe/w*Fe;X.projectionMatrix.makePerspective(y,U,q,j,Fe,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Ce(X,Z){Z===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Z.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let Z=X.near,me=X.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(me=g.depthFar)),B.near=A.near=S.near=Z,B.far=A.far=S.far=me,(V!==B.near||H!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),V=B.near,H=B.far),B.layers.mask=X.layers.mask|6,S.layers.mask=B.layers.mask&3,A.layers.mask=B.layers.mask&5;const Be=X.parent,Te=B.cameras;Ce(B,Be);for(let $e=0;$e<Te.length;$e++)Ce(Te[$e],Be);Te.length===2?ae(B,S,A):B.projectionMatrix.copy(S.projectionMatrix),Qe(X,B,Be)};function Qe(X,Z,me){me===null?X.matrix.copy(Z.matrixWorld):(X.matrix.copy(me.matrixWorld),X.matrix.invert(),X.matrix.multiply(Z.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Z.projectionMatrix),X.projectionMatrixInverse.copy(Z.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=hs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(X){return p[X]};let lt=null;function pt(X,Z){if(f=Z.getViewerPose(u||o),m=Z,f!==null){const me=f.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Be=!1;me.length!==B.cameras.length&&(B.cameras.length=0,Be=!0);for(let qe=0;qe<me.length;qe++){const vt=me[qe];let R=null;if(h!==null)R=h.getViewport(vt);else{const je=a.getViewSubImage(d,vt);R=je.viewport,qe===0&&(e.setRenderTargetTextures(M,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(M))}let Ke=L[qe];Ke===void 0&&(Ke=new en,Ke.layers.enable(qe),Ke.viewport=new st,L[qe]=Ke),Ke.matrix.fromArray(vt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(vt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(R.x,R.y,R.width,R.height),qe===0&&(B.matrix.copy(Ke.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Be===!0&&B.cameras.push(Ke)}const Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){a=n.getBinding();const qe=a.getDepthInformation(me[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,i.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),a=n.getBinding();for(let qe=0;qe<me.length;qe++){const vt=me[qe].camera;if(vt){let R=p[vt];R||(R=new wp,p[vt]=R);const Ke=a.getCameraImage(vt);R.sourceTexture=Ke}}}}for(let me=0;me<E.length;me++){const Be=T[me],Te=E[me];Be!==null&&Te!==void 0&&Te.update(Be,Z,u||o)}lt&&lt(X,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}const mt=new Bp;mt.setAnimationLoop(pt),this.setAnimationLoop=function(X){lt=X},this.dispose=function(){}}}const xr=new Sn,XS=new ke;function YS(r,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,mp(r)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,_,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),a(g,p)):p.isMeshPhongMaterial?(s(g,p),f(g,p)):p.isMeshStandardMaterial?(s(g,p),d(g,p),p.isMeshPhysicalMaterial&&h(g,p,M)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?c(g,p,v,_):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),_=v.envMap,M=v.envMapRotation;_&&(g.envMap.value=_,xr.copy(M),xr.x*=-1,xr.y*=-1,xr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),g.envMapRotation.value.setFromMatrix4(XS.makeRotationFromEuler(xr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function f(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function a(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $S(r,e,t,n){let i={},s={},o=[];const l=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){const M=_.program;n.uniformBlockBinding(v,M)}function u(v,_){let M=i[v.id];M===void 0&&(m(v),M=f(v),i[v.id]=M,v.addEventListener("dispose",g));const E=_.program;n.updateUBOMapping(v,E);const T=e.render.frame;s[v.id]!==T&&(d(v),s[v.id]=T)}function f(v){const _=a();v.__bindingPointIndex=_;const M=r.createBuffer(),E=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,M),r.bufferData(r.UNIFORM_BUFFER,E,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,M),M}function a(){for(let v=0;v<l;v++)if(o.indexOf(v)===-1)return o.push(v),v;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const _=i[v.id],M=v.uniforms,E=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let T=0,C=M.length;T<C;T++){const O=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,A=O.length;S<A;S++){const L=O[S];if(h(L,T,S,E)===!0){const B=L.__offset,V=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let K=0;K<V.length;K++){const Y=V[K],re=x(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,r.bufferSubData(r.UNIFORM_BUFFER,B+H,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,H),H+=re.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,B,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,_,M,E){const T=v.value,C=_+"_"+M;if(E[C]===void 0)return typeof T=="number"||typeof T=="boolean"?E[C]=T:E[C]=T.clone(),!0;{const O=E[C];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return E[C]=T,!0}else if(O.equals(T)===!1)return O.copy(T),!0}return!1}function m(v){const _=v.uniforms;let M=0;const E=16;for(let C=0,O=_.length;C<O;C++){const S=Array.isArray(_[C])?_[C]:[_[C]];for(let A=0,L=S.length;A<L;A++){const B=S[A],V=Array.isArray(B.value)?B.value:[B.value];for(let H=0,K=V.length;H<K;H++){const Y=V[H],re=x(Y),G=M%E,ie=G%re.boundary,ae=G+ie;M+=ie,ae!==0&&E-ae<re.storage&&(M+=E-ae),B.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=re.storage}}}const T=M%E;return T>0&&(M+=E-T),v.__size=M,v.__cache={},this}function x(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Me("WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){const _=v.target;_.removeEventListener("dispose",g);const M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(const v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:c,update:u,dispose:p}}const KS=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let bi=null;function jS(){return bi===null&&(bi=new Ku(KS,32,32,Vu,As),bi.minFilter=Ut,bi.magFilter=Ut,bi.wrapS=ri,bi.wrapT=ri,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}class ZS{constructor(e={}){const{canvas:t=nx(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:a=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const m=new Set([Gu,Hu,zu]),x=new Set([di,Tr,po,mo,Fu,ku]),g=new Uint32Array(4),p=new Int32Array(4);let v=null,_=null;const M=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1;this._outputColorSpace=Vt;let O=0,S=0,A=null,L=-1,B=null;const V=new st,H=new st;let K=null;const Y=new be(0);let re=0,G=t.width,ie=t.height,ae=1,Ce=null,Qe=null;const lt=new st(0,0,G,ie),pt=new st(0,0,G,ie);let mt=!1;const X=new Zu;let Z=!1,me=!1;const Be=new ke,Te=new I,$e=new st,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function vt(){return A===null?ae:1}let R=n;function Ke(b,D){return t.getContext(b,D)}try{const b={alpha:!0,depth:i,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:a};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Uu}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",xe,!1),R===null){const D="webgl2";if(R=Ke(D,b),R===null)throw Ke(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw b("WebGLRenderer: "+b.message),b}let je,gt,ve,Tt,Ee,Fe,w,y,U,q,j,z,Ae,ce,Re,ye,J,ne,De,Ie,he,Ue,P,ue;function se(){je=new sb(R),je.init(),Ue=new VS(R,je),gt=new j1(R,je,e,Ue),ve=new BS(R,je),gt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),Tt=new lb(R),Ee=new wS,Fe=new zS(R,je,ve,Ee,gt,Ue,Tt),w=new J1(T),y=new rb(T),U=new hv(R),P=new $1(R,U),q=new ob(R,U,Tt,P),j=new ub(R,q,U,Tt),De=new cb(R,gt,Fe),ye=new Z1(Ee),z=new TS(T,w,y,je,gt,P,ye),Ae=new YS(T,Ee),ce=new CS,Re=new NS(je),ne=new Y1(T,w,y,ve,j,h,c),J=new FS(T,j,gt),ue=new $S(R,Tt,gt,ve),Ie=new K1(R,je,Tt),he=new ab(R,je,Tt),Tt.programs=z.programs,T.capabilities=gt,T.extensions=je,T.properties=Ee,T.renderLists=ce,T.shadowMap=J,T.state=ve,T.info=Tt}se();const oe=new qS(T,R);this.xr=oe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const b=je.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=je.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b!==void 0&&(ae=b,this.setSize(G,ie,!1))},this.getSize=function(b){return b.set(G,ie)},this.setSize=function(b,D,F=!0){if(oe.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,ie=D,t.width=Math.floor(b*ae),t.height=Math.floor(D*ae),F===!0&&(t.style.width=b+"px",t.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(G*ae,ie*ae).floor()},this.setDrawingBufferSize=function(b,D,F){G=b,ie=D,ae=F,t.width=Math.floor(b*F),t.height=Math.floor(D*F),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(V)},this.getViewport=function(b){return b.copy(lt)},this.setViewport=function(b,D,F,k){b.isVector4?lt.set(b.x,b.y,b.z,b.w):lt.set(b,D,F,k),ve.viewport(V.copy(lt).multiplyScalar(ae).round())},this.getScissor=function(b){return b.copy(pt)},this.setScissor=function(b,D,F,k){b.isVector4?pt.set(b.x,b.y,b.z,b.w):pt.set(b,D,F,k),ve.scissor(H.copy(pt).multiplyScalar(ae).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){ve.setScissorTest(mt=b)},this.setOpaqueSort=function(b){Ce=b},this.setTransparentSort=function(b){Qe=b},this.getClearColor=function(b){return b.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,F=!0){let k=0;if(b){let N=!1;if(A!==null){const te=A.texture.format;N=m.has(te)}if(N){const te=A.texture.type,de=x.has(te),_e=ne.getClearColor(),fe=ne.getClearAlpha(),Le=_e.r,Ne=_e.g,we=_e.b;de?(g[0]=Le,g[1]=Ne,g[2]=we,g[3]=fe,R.clearBufferuiv(R.COLOR,0,g)):(p[0]=Le,p[1]=Ne,p[2]=we,p[3]=fe,R.clearBufferiv(R.COLOR,0,p))}else k|=R.COLOR_BUFFER_BIT}D&&(k|=R.DEPTH_BUFFER_BIT),F&&(k|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ne.dispose(),ce.dispose(),Re.dispose(),Ee.dispose(),w.dispose(),y.dispose(),j.dispose(),P.dispose(),ue.dispose(),z.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Ad),oe.removeEventListener("sessionend",Md),cr.stop()};function Q(b){b.preventDefault(),Oa("WebGLRenderer: Context Lost."),C=!0}function $(){Oa("WebGLRenderer: Context Restored."),C=!1;const b=Tt.autoReset,D=J.enabled,F=J.autoUpdate,k=J.needsUpdate,N=J.type;se(),Tt.autoReset=b,J.enabled=D,J.autoUpdate=F,J.needsUpdate=k,J.type=N}function xe(b){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Oe(b){const D=b.target;D.removeEventListener("dispose",Oe),xt(D)}function xt(b){ct(b),Ee.remove(b)}function ct(b){const D=Ee.get(b).programs;D!==void 0&&(D.forEach(function(F){z.releaseProgram(F)}),b.isShaderMaterial&&z.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,F,k,N,te){D===null&&(D=Gt);const de=N.isMesh&&N.matrixWorld.determinant()<0,_e=jm(b,D,F,k,N);ve.setMaterial(k,de);let fe=F.index,Le=1;if(k.wireframe===!0){if(fe=q.getWireframeAttribute(F),fe===void 0)return;Le=2}const Ne=F.drawRange,we=F.attributes.position;let Ze=Ne.start*Le,ut=(Ne.start+Ne.count)*Le;te!==null&&(Ze=Math.max(Ze,te.start*Le),ut=Math.min(ut,(te.start+te.count)*Le)),fe!==null?(Ze=Math.max(Ze,0),ut=Math.min(ut,fe.count)):we!=null&&(Ze=Math.max(Ze,0),ut=Math.min(ut,we.count));const It=ut-Ze;if(It<0||It===1/0)return;P.setup(N,k,_e,F,fe);let Lt,ft=Ie;if(fe!==null&&(Lt=U.get(fe),ft=he,ft.setIndex(Lt)),N.isMesh)k.wireframe===!0?(ve.setLineWidth(k.wireframeLinewidth*vt()),ft.setMode(R.LINES)):ft.setMode(R.TRIANGLES);else if(N.isLine){let Pe=k.linewidth;Pe===void 0&&(Pe=1),ve.setLineWidth(Pe*vt()),N.isLineSegments?ft.setMode(R.LINES):N.isLineLoop?ft.setMode(R.LINE_LOOP):ft.setMode(R.LINE_STRIP)}else N.isPoints?ft.setMode(R.POINTS):N.isSprite&&ft.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)bo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))ft.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Pe=N._multiDrawStarts,wt=N._multiDrawCounts,nt=N._multiDrawCount,dn=fe?U.get(fe).bytesPerElement:1,Ir=Ee.get(k).currentProgram.getUniforms();for(let hn=0;hn<nt;hn++)Ir.setValue(R,"_gl_DrawID",hn),ft.render(Pe[hn]/dn,wt[hn])}else if(N.isInstancedMesh)ft.renderInstances(Ze,It,N.count);else if(F.isInstancedBufferGeometry){const Pe=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,wt=Math.min(F.instanceCount,Pe);ft.renderInstances(Ze,It,wt)}else ft.render(Ze,It)};function Zn(b,D,F){b.transparent===!0&&b.side===Rn&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,No(b,D,F),b.side=Li,b.needsUpdate=!0,No(b,D,F),b.side=Rn):No(b,D,F)}this.compile=function(b,D,F=null){F===null&&(F=b),_=Re.get(F),_.init(D),E.push(_),F.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(_.pushLight(N),N.castShadow&&_.pushShadow(N))}),b!==F&&b.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(_.pushLight(N),N.castShadow&&_.pushShadow(N))}),_.setupLights();const k=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){const _e=te[de];Zn(_e,F,N),k.add(_e)}else Zn(te,F,N),k.add(te)}),_=E.pop(),k},this.compileAsync=function(b,D,F=null){const k=this.compile(b,D,F);return new Promise(N=>{function te(){if(k.forEach(function(de){Ee.get(de).currentProgram.isReady()&&k.delete(de)}),k.size===0){N(b);return}setTimeout(te,10)}je.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let On=null;function Km(b){On&&On(b)}function Ad(){cr.stop()}function Md(){cr.start()}const cr=new Bp;cr.setAnimationLoop(Km),typeof self<"u"&&cr.setContext(self),this.setAnimationLoop=function(b){On=b,oe.setAnimationLoop(b),b===null?cr.stop():cr.start()},oe.addEventListener("sessionstart",Ad),oe.addEventListener("sessionend",Md),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(D),D=oe.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,D,A),_=Re.get(b,E.length),_.init(D),E.push(_),Be.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),X.setFromProjectionMatrix(Be,si,D.reversedDepth),me=this.localClippingEnabled,Z=ye.init(this.clippingPlanes,me),v=ce.get(b,M.length),v.init(),M.push(v),oe.enabled===!0&&oe.isPresenting===!0){const te=T.xr.getDepthSensingMesh();te!==null&&dl(te,D,-1/0,T.sortObjects)}dl(b,D,0,T.sortObjects),v.finish(),T.sortObjects===!0&&v.sort(Ce,Qe),qe=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,qe&&ne.addToRenderList(v,b),this.info.render.frame++,Z===!0&&ye.beginShadows();const F=_.state.shadowsArray;J.render(F,b,D),Z===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=v.opaque,N=v.transmissive;if(_.setupLights(),D.isArrayCamera){const te=D.cameras;if(N.length>0)for(let de=0,_e=te.length;de<_e;de++){const fe=te[de];wd(k,N,b,fe)}qe&&ne.render(b);for(let de=0,_e=te.length;de<_e;de++){const fe=te[de];Td(v,b,fe,fe.viewport)}}else N.length>0&&wd(k,N,b,D),qe&&ne.render(b),Td(v,b,D);A!==null&&S===0&&(Fe.updateMultisampleRenderTarget(A),Fe.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(T,b,D),P.resetDefaultState(),L=-1,B=null,E.pop(),E.length>0?(_=E[E.length-1],Z===!0&&ye.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,M.pop(),M.length>0?v=M[M.length-1]:v=null};function dl(b,D,F,k){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)F=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)_.pushLight(b),b.castShadow&&_.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){k&&$e.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Be);const de=j.update(b),_e=b.material;_e.visible&&v.push(b,de,_e,F,$e.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){const de=j.update(b),_e=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),$e.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),$e.copy(de.boundingSphere.center)),$e.applyMatrix4(b.matrixWorld).applyMatrix4(Be)),Array.isArray(_e)){const fe=de.groups;for(let Le=0,Ne=fe.length;Le<Ne;Le++){const we=fe[Le],Ze=_e[we.materialIndex];Ze&&Ze.visible&&v.push(b,de,Ze,F,$e.z,we)}}else _e.visible&&v.push(b,de,_e,F,$e.z,null)}}const te=b.children;for(let de=0,_e=te.length;de<_e;de++)dl(te[de],D,F,k)}function Td(b,D,F,k){const{opaque:N,transmissive:te,transparent:de}=b;_.setupLightsView(F),Z===!0&&ye.setGlobalState(T.clippingPlanes,F),k&&ve.viewport(V.copy(k)),N.length>0&&Do(N,D,F),te.length>0&&Do(te,D,F),de.length>0&&Do(de,D,F),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function wd(b,D,F,k){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[k.id]===void 0&&(_.state.transmissionRenderTarget[k.id]=new or(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?As:di,minFilter:wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const te=_.state.transmissionRenderTarget[k.id],de=k.viewport||V;te.setSize(de.z*T.transmissionResolutionScale,de.w*T.transmissionResolutionScale);const _e=T.getRenderTarget(),fe=T.getActiveCubeFace(),Le=T.getActiveMipmapLevel();T.setRenderTarget(te),T.getClearColor(Y),re=T.getClearAlpha(),re<1&&T.setClearColor(16777215,.5),T.clear(),qe&&ne.render(F);const Ne=T.toneMapping;T.toneMapping=nr;const we=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),_.setupLightsView(k),Z===!0&&ye.setGlobalState(T.clippingPlanes,k),Do(b,F,k),Fe.updateMultisampleRenderTarget(te),Fe.updateRenderTargetMipmap(te),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ut=0,It=D.length;ut<It;ut++){const Lt=D[ut],{object:ft,geometry:Pe,material:wt,group:nt}=Lt;if(wt.side===Rn&&ft.layers.test(k.layers)){const dn=wt.side;wt.side=cn,wt.needsUpdate=!0,Ed(ft,F,k,Pe,wt,nt),wt.side=dn,wt.needsUpdate=!0,Ze=!0}}Ze===!0&&(Fe.updateMultisampleRenderTarget(te),Fe.updateRenderTargetMipmap(te))}T.setRenderTarget(_e,fe,Le),T.setClearColor(Y,re),we!==void 0&&(k.viewport=we),T.toneMapping=Ne}function Do(b,D,F){const k=D.isScene===!0?D.overrideMaterial:null;for(let N=0,te=b.length;N<te;N++){const de=b[N],{object:_e,geometry:fe,group:Le}=de;let Ne=de.material;Ne.allowOverride===!0&&k!==null&&(Ne=k),_e.layers.test(F.layers)&&Ed(_e,D,F,fe,Ne,Le)}}function Ed(b,D,F,k,N,te){b.onBeforeRender(T,D,F,k,N,te),b.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(T,D,F,k,b,te),N.transparent===!0&&N.side===Rn&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,T.renderBufferDirect(F,D,k,N,b,te),N.side=Li,N.needsUpdate=!0,T.renderBufferDirect(F,D,k,N,b,te),N.side=Rn):T.renderBufferDirect(F,D,k,N,b,te),b.onAfterRender(T,D,F,k,N,te)}function No(b,D,F){D.isScene!==!0&&(D=Gt);const k=Ee.get(b),N=_.state.lights,te=_.state.shadowsArray,de=N.state.version,_e=z.getParameters(b,N.state,te,D,F),fe=z.getProgramCacheKey(_e);let Le=k.programs;k.environment=b.isMeshStandardMaterial?D.environment:null,k.fog=D.fog,k.envMap=(b.isMeshStandardMaterial?y:w).get(b.envMap||k.environment),k.envMapRotation=k.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",Oe),Le=new Map,k.programs=Le);let Ne=Le.get(fe);if(Ne!==void 0){if(k.currentProgram===Ne&&k.lightsStateVersion===de)return Rd(b,_e),Ne}else _e.uniforms=z.getUniforms(b),b.onBeforeCompile(_e,T),Ne=z.acquireProgram(_e,fe),Le.set(fe,Ne),k.uniforms=_e.uniforms;const we=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(we.clippingPlanes=ye.uniform),Rd(b,_e),k.needsLights=Jm(b),k.lightsStateVersion=de,k.needsLights&&(we.ambientLightColor.value=N.state.ambient,we.lightProbe.value=N.state.probe,we.directionalLights.value=N.state.directional,we.directionalLightShadows.value=N.state.directionalShadow,we.spotLights.value=N.state.spot,we.spotLightShadows.value=N.state.spotShadow,we.rectAreaLights.value=N.state.rectArea,we.ltc_1.value=N.state.rectAreaLTC1,we.ltc_2.value=N.state.rectAreaLTC2,we.pointLights.value=N.state.point,we.pointLightShadows.value=N.state.pointShadow,we.hemisphereLights.value=N.state.hemi,we.directionalShadowMap.value=N.state.directionalShadowMap,we.directionalShadowMatrix.value=N.state.directionalShadowMatrix,we.spotShadowMap.value=N.state.spotShadowMap,we.spotLightMatrix.value=N.state.spotLightMatrix,we.spotLightMap.value=N.state.spotLightMap,we.pointShadowMap.value=N.state.pointShadowMap,we.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Ne,k.uniformsList=null,Ne}function Cd(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=Aa.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Rd(b,D){const F=Ee.get(b);F.outputColorSpace=D.outputColorSpace,F.batching=D.batching,F.batchingColor=D.batchingColor,F.instancing=D.instancing,F.instancingColor=D.instancingColor,F.instancingMorph=D.instancingMorph,F.skinning=D.skinning,F.morphTargets=D.morphTargets,F.morphNormals=D.morphNormals,F.morphColors=D.morphColors,F.morphTargetsCount=D.morphTargetsCount,F.numClippingPlanes=D.numClippingPlanes,F.numIntersection=D.numClipIntersection,F.vertexAlphas=D.vertexAlphas,F.vertexTangents=D.vertexTangents,F.toneMapping=D.toneMapping}function jm(b,D,F,k,N){D.isScene!==!0&&(D=Gt),Fe.resetTextureUnits();const te=D.fog,de=k.isMeshStandardMaterial?D.environment:null,_e=A===null?T.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:St,fe=(k.isMeshStandardMaterial?y:w).get(k.envMap||de),Le=k.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Ne=!!F.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),we=!!F.morphAttributes.position,Ze=!!F.morphAttributes.normal,ut=!!F.morphAttributes.color;let It=nr;k.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(It=T.toneMapping);const Lt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ft=Lt!==void 0?Lt.length:0,Pe=Ee.get(k),wt=_.state.lights;if(Z===!0&&(me===!0||b!==B)){const Kt=b===B&&k.id===L;ye.setState(k,b,Kt)}let nt=!1;k.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==wt.state.version||Pe.outputColorSpace!==_e||N.isBatchedMesh&&Pe.batching===!1||!N.isBatchedMesh&&Pe.batching===!0||N.isBatchedMesh&&Pe.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pe.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pe.instancing===!1||!N.isInstancedMesh&&Pe.instancing===!0||N.isSkinnedMesh&&Pe.skinning===!1||!N.isSkinnedMesh&&Pe.skinning===!0||N.isInstancedMesh&&Pe.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pe.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pe.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pe.instancingMorph===!1&&N.morphTexture!==null||Pe.envMap!==fe||k.fog===!0&&Pe.fog!==te||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ye.numPlanes||Pe.numIntersection!==ye.numIntersection)||Pe.vertexAlphas!==Le||Pe.vertexTangents!==Ne||Pe.morphTargets!==we||Pe.morphNormals!==Ze||Pe.morphColors!==ut||Pe.toneMapping!==It||Pe.morphTargetsCount!==ft)&&(nt=!0):(nt=!0,Pe.__version=k.version);let dn=Pe.currentProgram;nt===!0&&(dn=No(k,D,N));let Ir=!1,hn=!1,Es=!1;const Et=dn.getUniforms(),sn=Pe.uniforms;if(ve.useProgram(dn.program)&&(Ir=!0,hn=!0,Es=!0),k.id!==L&&(L=k.id,hn=!0),Ir||B!==b){ve.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Et.setValue(R,"projectionMatrix",b.projectionMatrix),Et.setValue(R,"viewMatrix",b.matrixWorldInverse);const on=Et.map.cameraPosition;on!==void 0&&on.setValue(R,Te.setFromMatrixPosition(b.matrixWorld)),gt.logarithmicDepthBuffer&&Et.setValue(R,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Et.setValue(R,"isOrthographic",b.isOrthographicCamera===!0),B!==b&&(B=b,hn=!0,Es=!0)}if(N.isSkinnedMesh){Et.setOptional(R,N,"bindMatrix"),Et.setOptional(R,N,"bindMatrixInverse");const Kt=N.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Et.setValue(R,"boneTexture",Kt.boneTexture,Fe))}N.isBatchedMesh&&(Et.setOptional(R,N,"batchingTexture"),Et.setValue(R,"batchingTexture",N._matricesTexture,Fe),Et.setOptional(R,N,"batchingIdTexture"),Et.setValue(R,"batchingIdTexture",N._indirectTexture,Fe),Et.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&Et.setValue(R,"batchingColorTexture",N._colorsTexture,Fe));const Mn=F.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&De.update(N,F,dn),(hn||Pe.receiveShadow!==N.receiveShadow)&&(Pe.receiveShadow=N.receiveShadow,Et.setValue(R,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(sn.envMap.value=fe,sn.flipEnvMap.value=fe.isCubeTexture&&fe.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&D.environment!==null&&(sn.envMapIntensity.value=D.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=jS()),hn&&(Et.setValue(R,"toneMappingExposure",T.toneMappingExposure),Pe.needsLights&&Zm(sn,Es),te&&k.fog===!0&&Ae.refreshFogUniforms(sn,te),Ae.refreshMaterialUniforms(sn,k,ae,ie,_.state.transmissionRenderTarget[b.id]),Aa.upload(R,Cd(Pe),sn,Fe)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Aa.upload(R,Cd(Pe),sn,Fe),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Et.setValue(R,"center",N.center),Et.setValue(R,"modelViewMatrix",N.modelViewMatrix),Et.setValue(R,"normalMatrix",N.normalMatrix),Et.setValue(R,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Kt=k.uniformsGroups;for(let on=0,hl=Kt.length;on<hl;on++){const ur=Kt[on];ue.update(ur,dn),ue.bind(ur,dn)}}return dn}function Zm(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Jm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,D,F){const k=Ee.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ee.get(b.texture).__webglTexture=D,Ee.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:F,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){const F=Ee.get(b);F.__webglFramebuffer=D,F.__useDefaultFramebuffer=D===void 0};const Qm=R.createFramebuffer();this.setRenderTarget=function(b,D=0,F=0){A=b,O=D,S=F;let k=!0,N=null,te=!1,de=!1;if(b){const fe=Ee.get(b);if(fe.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(R.FRAMEBUFFER,null),k=!1;else if(fe.__webglFramebuffer===void 0)Fe.setupRenderTarget(b);else if(fe.__hasExternalTextures)Fe.rebindTextures(b,Ee.get(b.texture).__webglTexture,Ee.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const we=b.depthTexture;if(fe.__boundDepthTexture!==we){if(we!==null&&Ee.has(we)&&(b.width!==we.image.width||b.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(b)}}const Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(de=!0);const Ne=Ee.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[D])?N=Ne[D][F]:N=Ne[D],te=!0):b.samples>0&&Fe.useMultisampledRTT(b)===!1?N=Ee.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?N=Ne[F]:N=Ne,V.copy(b.viewport),H.copy(b.scissor),K=b.scissorTest}else V.copy(lt).multiplyScalar(ae).floor(),H.copy(pt).multiplyScalar(ae).floor(),K=mt;if(F!==0&&(N=Qm),ve.bindFramebuffer(R.FRAMEBUFFER,N)&&k&&ve.drawBuffers(b,N),ve.viewport(V),ve.scissor(H),ve.setScissorTest(K),te){const fe=Ee.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,F)}else if(de){const fe=D;for(let Le=0;Le<b.textures.length;Le++){const Ne=Ee.get(b.textures[Le]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Le,Ne.__webglTexture,F,fe)}}else if(b!==null&&F!==0){const fe=Ee.get(b.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fe.__webglTexture,F)}L=-1},this.readRenderTargetPixels=function(b,D,F,k,N,te,de,_e=0){if(!(b&&b.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(fe=fe[de]),fe){ve.bindFramebuffer(R.FRAMEBUFFER,fe);try{const Le=b.textures[_e],Ne=Le.format,we=Le.type;if(!gt.textureFormatReadable(Ne)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(we)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-k&&F>=0&&F<=b.height-N&&(b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+_e),R.readPixels(D,F,k,N,Ue.convert(Ne),Ue.convert(we),te))}finally{const Le=A!==null?Ee.get(A).__webglFramebuffer:null;ve.bindFramebuffer(R.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(b,D,F,k,N,te,de,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=Ee.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(fe=fe[de]),fe)if(D>=0&&D<=b.width-k&&F>=0&&F<=b.height-N){ve.bindFramebuffer(R.FRAMEBUFFER,fe);const Le=b.textures[_e],Ne=Le.format,we=Le.type;if(!gt.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ze=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ze),R.bufferData(R.PIXEL_PACK_BUFFER,te.byteLength,R.STREAM_READ),b.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+_e),R.readPixels(D,F,k,N,Ue.convert(Ne),Ue.convert(we),0);const ut=A!==null?Ee.get(A).__webglFramebuffer:null;ve.bindFramebuffer(R.FRAMEBUFFER,ut);const It=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ix(R,It,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ze),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,te),R.deleteBuffer(Ze),R.deleteSync(It),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,F=0){const k=Math.pow(2,-F),N=Math.floor(b.image.width*k),te=Math.floor(b.image.height*k),de=D!==null?D.x:0,_e=D!==null?D.y:0;Fe.setTexture2D(b,0),R.copyTexSubImage2D(R.TEXTURE_2D,F,0,0,de,_e,N,te),ve.unbindTexture()};const e0=R.createFramebuffer(),t0=R.createFramebuffer();this.copyTextureToTexture=function(b,D,F=null,k=null,N=0,te=null){te===null&&(N!==0?(bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let de,_e,fe,Le,Ne,we,Ze,ut,It;const Lt=b.isCompressedTexture?b.mipmaps[te]:b.image;if(F!==null)de=F.max.x-F.min.x,_e=F.max.y-F.min.y,fe=F.isBox3?F.max.z-F.min.z:1,Le=F.min.x,Ne=F.min.y,we=F.isBox3?F.min.z:0;else{const Mn=Math.pow(2,-N);de=Math.floor(Lt.width*Mn),_e=Math.floor(Lt.height*Mn),b.isDataArrayTexture?fe=Lt.depth:b.isData3DTexture?fe=Math.floor(Lt.depth*Mn):fe=1,Le=0,Ne=0,we=0}k!==null?(Ze=k.x,ut=k.y,It=k.z):(Ze=0,ut=0,It=0);const ft=Ue.convert(D.format),Pe=Ue.convert(D.type);let wt;D.isData3DTexture?(Fe.setTexture3D(D,0),wt=R.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Fe.setTexture2DArray(D,0),wt=R.TEXTURE_2D_ARRAY):(Fe.setTexture2D(D,0),wt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,D.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,D.unpackAlignment);const nt=R.getParameter(R.UNPACK_ROW_LENGTH),dn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ir=R.getParameter(R.UNPACK_SKIP_PIXELS),hn=R.getParameter(R.UNPACK_SKIP_ROWS),Es=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Lt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Lt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Le),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ne),R.pixelStorei(R.UNPACK_SKIP_IMAGES,we);const Et=b.isDataArrayTexture||b.isData3DTexture,sn=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){const Mn=Ee.get(b),Kt=Ee.get(D),on=Ee.get(Mn.__renderTarget),hl=Ee.get(Kt.__renderTarget);ve.bindFramebuffer(R.READ_FRAMEBUFFER,on.__webglFramebuffer),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,hl.__webglFramebuffer);for(let ur=0;ur<fe;ur++)Et&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ee.get(b).__webglTexture,N,we+ur),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ee.get(D).__webglTexture,te,It+ur)),R.blitFramebuffer(Le,Ne,de,_e,Ze,ut,de,_e,R.DEPTH_BUFFER_BIT,R.NEAREST);ve.bindFramebuffer(R.READ_FRAMEBUFFER,null),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||b.isRenderTargetTexture||Ee.has(b)){const Mn=Ee.get(b),Kt=Ee.get(D);ve.bindFramebuffer(R.READ_FRAMEBUFFER,e0),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,t0);for(let on=0;on<fe;on++)Et?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mn.__webglTexture,N,we+on):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Mn.__webglTexture,N),sn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Kt.__webglTexture,te,It+on):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Kt.__webglTexture,te),N!==0?R.blitFramebuffer(Le,Ne,de,_e,Ze,ut,de,_e,R.COLOR_BUFFER_BIT,R.NEAREST):sn?R.copyTexSubImage3D(wt,te,Ze,ut,It+on,Le,Ne,de,_e):R.copyTexSubImage2D(wt,te,Ze,ut,Le,Ne,de,_e);ve.bindFramebuffer(R.READ_FRAMEBUFFER,null),ve.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else sn?b.isDataTexture||b.isData3DTexture?R.texSubImage3D(wt,te,Ze,ut,It,de,_e,fe,ft,Pe,Lt.data):D.isCompressedArrayTexture?R.compressedTexSubImage3D(wt,te,Ze,ut,It,de,_e,fe,ft,Lt.data):R.texSubImage3D(wt,te,Ze,ut,It,de,_e,fe,ft,Pe,Lt):b.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,te,Ze,ut,de,_e,ft,Pe,Lt.data):b.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,te,Ze,ut,Lt.width,Lt.height,ft,Lt.data):R.texSubImage2D(R.TEXTURE_2D,te,Ze,ut,de,_e,ft,Pe,Lt);R.pixelStorei(R.UNPACK_ROW_LENGTH,nt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ir),R.pixelStorei(R.UNPACK_SKIP_ROWS,hn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Es),te===0&&D.generateMipmaps&&R.generateMipmap(wt),ve.unbindTexture()},this.initRenderTarget=function(b){Ee.get(b).__webglFramebuffer===void 0&&Fe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Fe.setTextureCube(b,0):b.isData3DTexture?Fe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Fe.setTexture2DArray(b,0):Fe.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){O=0,S=0,A=null,ve.reset(),P.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class JS extends Pr{constructor(e){super(e)}load(e,t,n,i){const s=this,o=new id(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){const c=s.parse(JSON.parse(l));t&&t(c)},n,i)}parse(e){return new QS(e)}}class QS{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,n="ltr"){const i=[],s=eA(e,t,this.data,n);for(let o=0,l=s.length;o<l;o++)i.push(...s[o].toShapes());return i}}function eA(r,e,t,n){const i=Array.from(r),s=e/t.resolution,o=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*s,l=[];let c=0,u=0;(n=="rtl"||n=="tb")&&i.reverse();for(let f=0;f<i.length;f++){const a=i[f];if(a===`
`)c=0,u-=o;else{const d=tA(a,s,c,u,t);n=="tb"?(c=0,u+=t.ascender*s):c+=d.offsetX,l.push(d.path)}}return l}function tA(r,e,t,n,i){const s=i.glyphs[r]||i.glyphs["?"];if(!s){console.error('THREE.Font: character "'+r+'" does not exists in font family '+i.familyName+".");return}const o=new uv;let l,c,u,f,a,d,h,m;if(s.o){const x=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let g=0,p=x.length;g<p;)switch(x[g++]){case"m":l=x[g++]*e+t,c=x[g++]*e+n,o.moveTo(l,c);break;case"l":l=x[g++]*e+t,c=x[g++]*e+n,o.lineTo(l,c);break;case"q":u=x[g++]*e+t,f=x[g++]*e+n,a=x[g++]*e+t,d=x[g++]*e+n,o.quadraticCurveTo(a,d,u,f);break;case"b":u=x[g++]*e+t,f=x[g++]*e+n,a=x[g++]*e+t,d=x[g++]*e+n,h=x[g++]*e+t,m=x[g++]*e+n,o.bezierCurveTo(a,d,h,m,u,f);break}}return{offsetX:s.ha*e,path:o}}function ll(r,e=!1){const t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},l=r[0].morphTargetsRelative,c=new An;let u=0;for(let f=0;f<r.length;++f){const a=r[f];let d=0;if(t!==(a.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in a.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(a.attributes[h]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(l!==a.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in a.morphAttributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(a.morphAttributes[h])}if(e){let h;if(t)h=a.index.count;else if(a.attributes.position!==void 0)h=a.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,h,f),u+=h}}if(t){let f=0;const a=[];for(let d=0;d<r.length;++d){const h=r[d].index;for(let m=0;m<h.count;++m)a.push(h.getX(m)+f);f+=r[d].attributes.position.count}c.setIndex(a)}for(const f in s){const a=rf(s[f]);if(!a)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,a)}for(const f in o){const a=o[f][0].length;if(a===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<a;++d){const h=[];for(let x=0;x<o[f].length;++x)h.push(o[f][x][d]);const m=rf(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(m)}}return c}function rf(r){let e,t,n,i=-1,s=0;for(let u=0;u<r.length;++u){const f=r[u];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=f.gpuType),i!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}const o=new e(s),l=new it(o,t,n);let c=0;for(let u=0;u<r.length;++u){const f=r[u];if(f.isInterleavedBufferAttribute){const a=c/t;for(let d=0,h=f.count;d<h;d++)for(let m=0;m<t;m++){const x=f.getComponent(d,m);l.setComponent(d+a,m,x)}}else o.set(f.array,c);c+=f.count*t}return i!==void 0&&(l.gpuType=i),l}function sf(r,e){if(e===qg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Jc||e===op){let t=r.getIndex();if(t===null){const o=[],l=r.getAttribute("position");if(l!==void 0){for(let c=0;c<l.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}const n=t.count-2,i=[];if(e===Jc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}class nA extends Pr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new aA(t)}),this.register(function(t){return new lA(t)}),this.register(function(t){return new xA(t)}),this.register(function(t){return new _A(t)}),this.register(function(t){return new vA(t)}),this.register(function(t){return new uA(t)}),this.register(function(t){return new dA(t)}),this.register(function(t){return new hA(t)}),this.register(function(t){return new fA(t)}),this.register(function(t){return new oA(t)}),this.register(function(t){return new pA(t)}),this.register(function(t){return new cA(t)}),this.register(function(t){return new gA(t)}),this.register(function(t){return new mA(t)}),this.register(function(t){return new rA(t)}),this.register(function(t){return new yA(t)}),this.register(function(t){return new bA(t)})}load(e,t,n,i){const s=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const u=eo.extractUrlBase(e);o=eo.resolveURL(u,this.path)}else o=eo.extractUrlBase(e);this.manager.itemStart(e);const l=function(u){i?i(u):console.error(u),s.manager.itemError(e),s.manager.itemEnd(e)},c=new id(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(u){try{s.parse(u,o,function(f){t(f),s.manager.itemEnd(e)},l)}catch(f){l(f)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s;const o={},l={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Wp){try{o[Ye.KHR_BINARY_GLTF]=new SA(e)}catch(a){i&&i(a);return}s=JSON.parse(o[Ye.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const u=new UA(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});u.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){const a=this.pluginCallbacks[f](u);a.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[a.name]=a,o[a.name]=!0}if(s.extensionsUsed)for(let f=0;f<s.extensionsUsed.length;++f){const a=s.extensionsUsed[f],d=s.extensionsRequired||[];switch(a){case Ye.KHR_MATERIALS_UNLIT:o[a]=new sA;break;case Ye.KHR_DRACO_MESH_COMPRESSION:o[a]=new AA(s,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:o[a]=new MA;break;case Ye.KHR_MESH_QUANTIZATION:o[a]=new TA;break;default:d.indexOf(a)>=0&&l[a]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+a+'".')}}u.setExtensions(o),u.setPlugins(l),u.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function iA(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}const Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rA{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e];let u;const f=new be(16777215);c.color!==void 0&&f.setRGB(c.color[0],c.color[1],c.color[2],St);const a=c.range!==void 0?c.range:0;switch(c.type){case"directional":u=new K_(f),u.target.position.set(0,0,-1),u.add(u.target);break;case"point":u=new Y_(f),u.distance=a;break;case"spot":u=new q_(f),u.distance=a,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,u.angle=c.spot.outerConeAngle,u.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,u.target.position.set(0,0,-1),u.add(u.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return u.position.set(0,0,0),ei(u,c),c.intensity!==void 0&&(u.intensity=c.intensity),u.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(u),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(c){return n._getNodeRef(t.cache,l,c)})}}class sA{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return In}extendParams(e,t,n){const i=[];e.color=new be(1,1,1),e.opacity=1;const s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){const o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],St),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Vt))}return Promise.all(i)}}class oA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}}class aA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const l=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(l,l)}return Promise.all(s)}}class lA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}}class cA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}}class uA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[];t.sheenColor=new be(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const l=o.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],St)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Vt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}}class dA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}}class hA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const l=o.attenuationColor||[1,1,1];return t.attenuationColor=new be().setRGB(l[0],l[1],l[2],St),Promise.all(s)}}class fA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}}class pA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const l=o.specularColorFactor||[1,1,1];return t.specularColor=new be().setRGB(l[0],l[1],l[2],St),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Vt)),Promise.all(s)}}class mA{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}}class gA{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pi}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}}class xA{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}}class _A{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=i.images[o.source];let c=n.textureLoader;if(l.uri){const u=n.options.manager.getHandler(l.uri);u!==null&&(c=u)}return n.loadTextureImage(e,o.source,c)}}class vA{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;const o=s.extensions[t],l=i.images[o.source];let c=n.textureLoader;if(l.uri){const u=n.options.manager.getHandler(l.uri);u!==null&&(c=u)}return n.loadTextureImage(e,o.source,c)}}class yA{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){const c=i.byteOffset||0,u=i.byteLength||0,f=i.count,a=i.byteStride,d=new Uint8Array(l,c,u);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(f,a,d,i.mode,i.filter).then(function(h){return h.buffer}):o.ready.then(function(){const h=new ArrayBuffer(f*a);return o.decodeGltfBuffer(new Uint8Array(h),f,a,d,i.mode,i.filter),h})})}else return null}}class bA{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const u of i.primitives)if(u.mode!==wn.TRIANGLES&&u.mode!==wn.TRIANGLE_STRIP&&u.mode!==wn.TRIANGLE_FAN&&u.mode!==void 0)return null;const o=n.extensions[this.name].attributes,l=[],c={};for(const u in o)l.push(this.parser.getDependency("accessor",o[u]).then(f=>(c[u]=f,c[u])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(u=>{const f=u.pop(),a=f.isGroup?f.children:[f],d=u[0].count,h=[];for(const m of a){const x=new ke,g=new I,p=new qn,v=new I(1,1,1),_=new bp(m.geometry,m.material,d);for(let M=0;M<d;M++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,M),c.SCALE&&v.fromBufferAttribute(c.SCALE,M),_.setMatrixAt(M,x.compose(g,p,v));for(const M in c)if(M==="_COLOR_0"){const E=c[M];_.instanceColor=new Fa(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&m.geometry.setAttribute(M,c[M]);Pt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),h.push(_)}return f.isGroup?(f.clear(),f.add(...h),f):h[0]}))}}const Wp="glTF",ks=12,of={JSON:1313821514,BIN:5130562};class SA{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,ks),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ks,s=new DataView(e,ks);let o=0;for(;o<i;){const l=s.getUint32(o,!0);o+=4;const c=s.getUint32(o,!0);if(o+=4,c===of.JSON){const u=new Uint8Array(e,ks+o,l);this.content=n.decode(u)}else if(c===of.BIN){const u=ks+o;this.body=e.slice(u,u+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class AA{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},c={},u={};for(const f in o){const a=ou[f]||f.toLowerCase();l[a]=o[f]}for(const f in e.attributes){const a=ou[f]||f.toLowerCase();if(o[f]!==void 0){const d=n.accessors[e.attributes[f]],h=ss[d.componentType];u[a]=h.name,c[a]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(f){return new Promise(function(a,d){i.decodeDracoFile(f,function(h){for(const m in h.attributes){const x=h.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}a(h)},l,u,St,d)})})}}class MA{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class TA{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}}class qp extends Ro{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){const s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=l*2,u=l*3,f=i-t,a=(n-t)/f,d=a*a,h=d*a,m=e*u,x=m-u,g=-2*h+3*d,p=h-d,v=1-g,_=p-d+a;for(let M=0;M!==l;M++){const E=o[x+M+l],T=o[x+M+c]*f,C=o[m+M+l],O=o[m+M]*f;s[M]=v*E+_*T+g*C+p*O}return s}}const wA=new qn;class EA extends qp{interpolate_(e,t,n,i){const s=super.interpolate_(e,t,n,i);return wA.fromArray(s).normalize().toArray(s),s}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},af={9728:rn,9729:Ut,9984:Qf,9985:_a,9986:Hs,9987:wi},lf={33071:ri,33648:La,10497:sr},ec={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ou={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},CA={CUBICSPLINE:void 0,LINEAR:vo,STEP:_o},tc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RA(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new nd({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),r.DefaultMaterial}function _r(r,e,t){for(const n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ei(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function PA(r,e,t){let n=!1,i=!1,s=!1;for(let u=0,f=e.length;u<f;u++){const a=e[u];if(a.POSITION!==void 0&&(n=!0),a.NORMAL!==void 0&&(i=!0),a.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);const o=[],l=[],c=[];for(let u=0,f=e.length;u<f;u++){const a=e[u];if(n){const d=a.POSITION!==void 0?t.getDependency("accessor",a.POSITION):r.attributes.position;o.push(d)}if(i){const d=a.NORMAL!==void 0?t.getDependency("accessor",a.NORMAL):r.attributes.normal;l.push(d)}if(s){const d=a.COLOR_0!==void 0?t.getDependency("accessor",a.COLOR_0):r.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(u){const f=u[0],a=u[1],d=u[2];return n&&(r.morphAttributes.position=f),i&&(r.morphAttributes.normal=a),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function IA(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LA(r){let e;const t=r.extensions&&r.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nc(t.attributes):e=r.indices+":"+nc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+nc(r.targets[n]);return e}function nc(r){let e="";const t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function au(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function DA(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const NA=new ke;class UA{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iA,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){const l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;const c=l.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=l.indexOf("Firefox")>-1,o=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new kp(this.options.manager):this.textureLoader=new j_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new id(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const l={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return _r(s,l,i),ei(l,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(l)})).then(function(){for(const c of l.scenes)c.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){const o=t[i].joints;for(let l=0,c=o.length;l<c;l++)e[o[l]].isBone=!0}for(let i=0,s=e.length;i<s;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),s=(o,l)=>{const c=this.associations.get(o);c!=null&&this.associations.set(l,c);for(const[u,f]of o.children.entries())s(f,l.children[u])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(s,o){n.load(eo.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=ec[i.type],l=ss[i.componentType],c=i.normalized===!0,u=new l(i.count*o);return Promise.resolve(new it(u,o,c))}const s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){const l=o[0],c=ec[i.type],u=ss[i.componentType],f=u.BYTES_PER_ELEMENT,a=f*c,d=i.byteOffset||0,h=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,g;if(h&&h!==a){const p=Math.floor(d/h),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let _=t.cache.get(v);_||(x=new u(l,p*h,i.count*h/f),_=new qx(x,h/f),t.cache.add(v,_)),g=new $u(_,c,d%h/f,m)}else l===null?x=new u(i.count*c):x=new u(l,d,i.count*c),g=new it(x,c,m);if(i.sparse!==void 0){const p=ec.SCALAR,v=ss[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,E=new v(o[1],_,i.sparse.count*p),T=new u(o[2],M,i.sparse.count*c);l!==null&&(g=new it(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,O=E.length;C<O;C++){const S=E[C];if(g.setX(S,T[C*c]),c>=2&&g.setY(S,T[C*c+1]),c>=3&&g.setZ(S,T[C*c+2]),c>=4&&g.setW(S,T[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s];let l=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(l=c)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){const i=this,s=this.json,o=s.textures[e],l=s.images[t],c=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const u=this.loadImageSource(t,n).then(function(f){f.flipY=!1,f.name=o.name||l.name||"",f.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(f.name=l.uri);const d=(s.samplers||{})[o.sampler]||{};return f.magFilter=af[d.magFilter]||Ut,f.minFilter=af[d.minFilter]||wi,f.wrapS=lf[d.wrapS]||sr,f.wrapT=lf[d.wrapT]||sr,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==rn&&f.minFilter!==Ut,i.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[c]=u,u}loadImageSource(e,t){const n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(a=>a.clone());const o=i.images[e],l=self.URL||self.webkitURL;let c=o.uri||"",u=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(a){u=!0;const d=new Blob([a],{type:o.mimeType});return c=l.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const f=Promise.resolve(c).then(function(a){return new Promise(function(d,h){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){const g=new Ht(x);g.needsUpdate=!0,d(g)}),t.load(eo.resolveURL(a,s.path),m,void 0,h)})}).then(function(a){return u===!0&&l.revokeObjectURL(c),ei(a,o),a.userData.mimeType=o.mimeType||DA(o.uri),a}).catch(function(a){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),a});return this.sourceCache[e]=f,f}assignTexture(e,t,n,i){const s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ye.KHR_TEXTURE_TRANSFORM]){const l=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(l){const c=s.associations.get(o);o=s.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const l="PointsMaterial:"+n.uuid;let c=this.cache.get(l);c||(c=new Ap,ci.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(l,c)),n=c}else if(e.isLine){const l="LineBasicMaterial:"+n.uuid;let c=this.cache.get(l);c||(c=new Sp,ci.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(l,c)),n=c}if(i||s||o){let l="ClonedMaterial:"+n.uuid+":";i&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let c=this.cache.get(l);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(l,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return nd}loadMaterial(e){const t=this,n=this.json,i=this.extensions,s=n.materials[e];let o;const l={},c=s.extensions||{},u=[];if(c[Ye.KHR_MATERIALS_UNLIT]){const a=i[Ye.KHR_MATERIALS_UNLIT];o=a.getMaterialType(),u.push(a.extendParams(l,s,t))}else{const a=s.pbrMetallicRoughness||{};if(l.color=new be(1,1,1),l.opacity=1,Array.isArray(a.baseColorFactor)){const d=a.baseColorFactor;l.color.setRGB(d[0],d[1],d[2],St),l.opacity=d[3]}a.baseColorTexture!==void 0&&u.push(t.assignTexture(l,"map",a.baseColorTexture,Vt)),l.metalness=a.metallicFactor!==void 0?a.metallicFactor:1,l.roughness=a.roughnessFactor!==void 0?a.roughnessFactor:1,a.metallicRoughnessTexture!==void 0&&(u.push(t.assignTexture(l,"metalnessMap",a.metallicRoughnessTexture)),u.push(t.assignTexture(l,"roughnessMap",a.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),u.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=Rn);const f=s.alphaMode||tc.OPAQUE;if(f===tc.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,f===tc.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==In&&(u.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new ge(1,1),s.normalTexture.scale!==void 0)){const a=s.normalTexture.scale;l.normalScale.set(a,a)}if(s.occlusionTexture!==void 0&&o!==In&&(u.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==In){const a=s.emissiveFactor;l.emissive=new be().setRGB(a[0],a[1],a[2],St)}return s.emissiveTexture!==void 0&&o!==In&&u.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,Vt)),Promise.all(u).then(function(){const a=new o(l);return s.name&&(a.name=s.name),ei(a,s),t.associations.set(a,{materials:e}),s.extensions&&_r(i,a,s),a})}createUniqueName(e){const t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function s(l){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(c){return cf(c,l,t)})}const o=[];for(let l=0,c=e.length;l<c;l++){const u=e[l],f=LA(u),a=i[f];if(a)o.push(a.promise);else{let d;u.extensions&&u.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?d=s(u):d=cf(new An,u,t),i[f]={primitive:u,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,l=[];for(let c=0,u=o.length;c<u;c++){const f=o[c].material===void 0?RA(this.cache):this.getDependency("material",o[c].material);l.push(f)}return l.push(t.loadGeometries(o)),Promise.all(l).then(function(c){const u=c.slice(0,c.length-1),f=c[c.length-1],a=[];for(let h=0,m=f.length;h<m;h++){const x=f[h],g=o[h];let p;const v=u[h];if(g.mode===wn.TRIANGLES||g.mode===wn.TRIANGLE_STRIP||g.mode===wn.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new vp(x,v):new At(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===wn.TRIANGLE_STRIP?p.geometry=sf(p.geometry,op):g.mode===wn.TRIANGLE_FAN&&(p.geometry=sf(p.geometry,Jc));else if(g.mode===wn.LINES)p=new Jx(x,v);else if(g.mode===wn.LINE_STRIP)p=new Ju(x,v);else if(g.mode===wn.LINE_LOOP)p=new Qx(x,v);else if(g.mode===wn.POINTS)p=new Mp(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&IA(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),ei(p,s),g.extensions&&_r(i,p,g),t.assignFinalMaterial(p),a.push(p)}for(let h=0,m=a.length;h<m;h++)t.associations.set(a[h],{meshes:e,primitives:h});if(a.length===1)return s.extensions&&_r(i,a[0],s),a[0];const d=new _n;s.extensions&&_r(i,d,s),t.associations.set(d,{meshes:e});for(let h=0,m=a.length;h<m;h++)d.add(a[h]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(yx.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new od(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ei(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const s=i.pop(),o=i,l=[],c=[];for(let u=0,f=o.length;u<f;u++){const a=o[u];if(a){l.push(a);const d=new ke;s!==null&&d.fromArray(s.array,u*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[u])}return new ju(l,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],l=[],c=[],u=[],f=[];for(let a=0,d=i.channels.length;a<d;a++){const h=i.channels[a],m=i.samplers[h.sampler],x=h.target,g=x.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),l.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),u.push(m),f.push(x))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u),Promise.all(f)]).then(function(a){const d=a[0],h=a[1],m=a[2],x=a[3],g=a[4],p=[];for(let _=0,M=d.length;_<M;_++){const E=d[_],T=h[_],C=m[_],O=x[_],S=g[_];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const A=n._createAnimationTracks(E,T,C,O,S);if(A)for(let L=0;L<A.length;L++)p.push(A[L])}const v=new ru(s,void 0,p);return ei(v,i),v})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){const o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let c=0,u=i.weights.length;c<u;c++)l.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],l=i.children||[];for(let u=0,f=l.length;u<f;u++)o.push(n.getDependency("node",l[u]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(u){const f=u[0],a=u[1],d=u[2];d!==null&&f.traverse(function(h){h.isSkinnedMesh&&h.bind(d,NA)});for(let h=0,m=a.length;h<m;h++)f.add(a[h]);return f})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",l=[],c=i._invokeOne(function(u){return u.createNodeMesh&&u.createNodeMesh(e)});return c&&l.push(c),s.camera!==void 0&&l.push(i.getDependency("camera",s.camera).then(function(u){return i._getNodeRef(i.cameraCache,s.camera,u)})),i._invokeAll(function(u){return u.createNodeAttachment&&u.createNodeAttachment(e)}).forEach(function(u){l.push(u)}),this.nodeCache[e]=Promise.all(l).then(function(u){let f;if(s.isBone===!0?f=new yp:u.length>1?f=new _n:u.length===1?f=u[0]:f=new Pt,f!==u[0])for(let a=0,d=u.length;a<d;a++)f.add(u[a]);if(s.name&&(f.userData.name=s.name,f.name=o),ei(f,s),s.extensions&&_r(n,f,s),s.matrix!==void 0){const a=new ke;a.fromArray(s.matrix),f.applyMatrix4(a)}else s.translation!==void 0&&f.position.fromArray(s.translation),s.rotation!==void 0&&f.quaternion.fromArray(s.rotation),s.scale!==void 0&&f.scale.fromArray(s.scale);if(!i.associations.has(f))i.associations.set(f,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){const a=i.associations.get(f);i.associations.set(f,{...a})}return i.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,s=new _n;n.name&&(s.name=i.createUniqueName(n.name)),ei(s,n),n.extensions&&_r(t,s,n);const o=n.nodes||[],l=[];for(let c=0,u=o.length;c<u;c++)l.push(i.getDependency("node",o[c]));return Promise.all(l).then(function(c){for(let f=0,a=c.length;f<a;f++)s.add(c[f]);const u=f=>{const a=new Map;for(const[d,h]of i.associations)(d instanceof ci||d instanceof Ht)&&a.set(d,h);return f.traverse(d=>{const h=i.associations.get(d);h!=null&&a.set(d,h)}),a};return i.associations=u(s),s})}_createAnimationTracks(e,t,n,i,s){const o=[],l=e.name?e.name:e.uuid,c=[];Wi[s.path]===Wi.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(l);let u;switch(Wi[s.path]){case Wi.weights:u=ms;break;case Wi.rotation:u=gs;break;case Wi.translation:case Wi.scale:u=xs;break;default:switch(n.itemSize){case 1:u=ms;break;case 2:case 3:default:u=xs;break}break}const f=i.interpolation!==void 0?CA[i.interpolation]:vo,a=this._getArrayFromAccessor(n);for(let d=0,h=c.length;d<h;d++){const m=new u(c[d]+"."+Wi[s.path],t.array,a,f);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=au(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof gs?EA:qp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function OA(r,e,t){const n=e.attributes,i=new Kn;if(n.POSITION!==void 0){const l=t.json.accessors[n.POSITION],c=l.min,u=l.max;if(c!==void 0&&u!==void 0){if(i.set(new I(c[0],c[1],c[2]),new I(u[0],u[1],u[2])),l.normalized){const f=au(ss[l.componentType]);i.min.multiplyScalar(f),i.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const s=e.targets;if(s!==void 0){const l=new I,c=new I;for(let u=0,f=s.length;u<f;u++){const a=s[u];if(a.POSITION!==void 0){const d=t.json.accessors[a.POSITION],h=d.min,m=d.max;if(h!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(h[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(h[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(h[2]),Math.abs(m[2]))),d.normalized){const x=au(ss[d.componentType]);c.multiplyScalar(x)}l.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(l)}r.boundingBox=i;const o=new hi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function cf(r,e,t){const n=e.attributes,i=[];function s(o,l){return t.getDependency("accessor",o).then(function(c){r.setAttribute(l,c)})}for(const o in n){const l=ou[o]||o.toLowerCase();l in r.attributes||i.push(s(n[o],l))}if(e.indices!==void 0&&!r.index){const o=t.getDependency("accessor",e.indices).then(function(l){r.setIndex(l)});i.push(o)}return et.workingColorSpace!==St&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),ei(r,e),OA(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?PA(r,e.targets,t):r})}const FA=""+new URL("../assets/Dor3YHhe.glb",import.meta.url).href,kA=""+new URL("../assets/QCGZKkrU.glb",import.meta.url).href,BA=""+new URL("../assets/DQ1nW9Gy.glb",import.meta.url).href,zA=""+new URL("../assets/I618W__A.glb",import.meta.url).href,VA=""+new URL("../assets/MXrUvpsz.webp",import.meta.url).href,HA="data:image/webp;base64,UklGRlYLAABXRUJQVlA4IEoLAADQjwCdASpSAQACPlEokEWjpqelp1MZIPAKCWlu8B60eCeC8C8Nsp+Urvf+D67Lm997gX+dXG/4f1AD9CesV/meYf6y4Doe1ZBXFBx3VqaUBpl9L0VWGzKUgiVkk/6RAy2jPGjiTVvbWxBeiqw2ZSkESskn/SIGW0Z40cSat7a2IL0VWGzKUgiVkk/+ORizF463eQlciIiIiIiIiIh/7U+jGZ/d3d3d3d3d3dlirhQbTqNVVVVVVTvs12TrmZmdKElFzRzrhsYiIfaJ/q7czLgw9nni4sb5a6ZWFldelqqmKzsEur6XFY0M0rUcsaJOsWnRUWuQeHws6gDw2Ez0gMdjT7gfbbQjvvqxxUayzJR3C9/ztIo8MNSGEJBoFmXybLlohFDPyrhxVKpKGX/v9qDZhp5X9vcQgxd58wM5mU6ZjTsCBo+g/88cL943xe+D+p1Xw3n6fAM4w25/BZQtSR+IBIOdeHaOU5U5fChTIjZhAUTRmzJxgi34Bww32A4UEEMiq44HQTAC5rDIQnt1X+Ht8BF9DqSIzxOUrfAkf8QQ0MCaISOWYzOAwYFb4kgdbYWlhtJtJiQysNwbcEhE0Y8UkWRb5rHEoBc+CXocuN1GO0zoFa77zRkFmZP1uSYazEueFwZEgvyUb+EgmraYVCIAa4W4boXw0F2CXabE7aSgvcuhQrWUisATVgW4MPBvQfs5P67P5JEhTDqP4eBDOchFVMcJgY6lDkqEQQ5TUNuK/140P9kgRZkWgEcF6FfBbT8BpRlj7HRwes+VfDV+xVIe5MIuvaRPsgqlJ4I9syCpbgaF60XXYzwx6I0BBWUPsY+affVtahkZSh0HmNWEU3TdZE1dJLI4NSwPUXekZgBLqQrP/VqH3ozLhNm2qRXXLGvJkVPTL3J5LfcZnScJt9scFkOkjjwhC3sZwUuj7rbpOEFeIkmLBLrFxn50c9PSIZJEfC8csiIdfLCur8sgf7DtJleI+hb3Gj7aWlh0D8qqqhRbJcIrhrDzMgN13j55estLDoH5VVVJG4r3CcKR/gexWE8rJUpD5v15fyoREREREREGaVSjCG9c14ayDdn7xp8T6ZDrL8RpbONaolQrRQoG2ydczManjhItTFDkdI/RzoiR1gZEhmN7q+QrBUh1NaqhNdk6ufrTB6IUyiZEnd3amhr/eluOD/+n6HlRnUg+yflY17u7AgbdseYy8f0x4sFMP8y7JxgsezR5qpUl5WNe7ttuCWYTLEUlwYSB1WjZk6vyIgFocuP+ZLCgbHo/lXafMuIxRmJEBDUkwJJxozTqNVVTvs12To4aEZAtvPddLIo52hjW+XzjMe06jVTvs12Tq5KHaVcV9HkamE9ef2gSToy176TDbJ1zMf8yWFBlwsi0vhJJ83qpL03EbA9FeguHqNVVVU77Ndk6xAXq3EtPuuT6w79Tr6O45GJMKNVVVU77Ndk600Pzfom9DcU9rdCjwetp/Q089mZmZmP+ZLCg2i2qbOLc4OFD6fOyOzMzMx/r/IbZ+NVVUPfqg5ZEREQ8kEYYadSAAP7/z5JKUDYWC9qhu+ysm0m/7Q46D/20Eb4bsH1hsFy/3AAAXAABbL0TZH4vpm7cXsCI2L9xf77ej3pSJ0OIRbghtRaSFI8BXv3s45nAnO0/N6CptUlG/355gCKF9lggynO/s2gp1M38rpCWKrXgqa3LOQn50zxvIPL0OCAKf5js/swp4+ES1n+ok2vEZE+EIMMhJd1Ytx39j09WGREQIcH3w/NHI32YnFTABSrq2cC/4bk0C1vnJauV3AL0ibqOQBvLsam2lMQ3MUW/VMoF8y5CATuGEUh4P+gkkqVXK/N+y+CNFduC+sm/t0oFUoO86lkyvlrHrCLBCg7Xk7N6V+F33ns53u15OdytjQQpA54uxc7kWwijeNYvSVWZt5N1IaahQVcLQraTKqecCNkJWC/nOnGcAk3WTn/eTnfruD1vNZhxzK1IyFzeu87Xj3DRghoG0+M2bfJ1kKa3J1Yzpdh4nHW4rQdk9CZnjycD3uCNH7FY8C35yNZIC+GaHbcNZpgFr+eczhoHl9+UP1S6OpnzpNnJnI/HpsIqahf1x1fLXJv3zbAZsPRXi+/eosCOLuwM+MTrGI4gPnR5QASeUEJ4+afFCBhs8/TljI42DoTlOo62oZ8gawRUxtjdGlbg7k0PF2kc3X00fHkixF7TXfpWhuvoCW6sm5PkqEyDfxcsR4mLYDo2Uea218CgbYgZmzW4ckobB/suJKQ0dJKby2JbrfNBUxF3WuH3M4t+00EUfRQEs22vMDicXbYPnfi0kpZj2kW//UNipk8cdX2/rf/QqUWh9nyqZ/MCvuR9bFq+xpNFocG9RLghmpL402vKl5juMgG+eydKsIe9ro8+2sGxoN3eYv5VLkhCWuLQlMD88jO0S09gK+IB4EdJCFHTaenG+BToyvgmSWtmSNiPF+29kMdTeTeDnUyQVKllz0JmKkRAC9ipZTFdAcxIUn5jxiD1QJs8hNxHB+fb627lkwApXwB5aKxcyc3yM+dnOMwt7AYXqBQAYGvonBUghmY9e4faSx4O5eQovOhirfck39qAHuQ/Sexsy31axP2EVj/SqAq/cZSH0oE/BmUaJD+Ib2Bn04dCXwXOujEW4yNYKQWy3HFxm6v38D1vrryYnDYVoAOHPRUMhRgQUZTwirStp3Xr9zJ4PDn0VhwNbUwLeLTIatDUx2geKo8slMcdj/k6SRKHP7uv+lyZ7Eb7xAbOs+n9O9uldw5EDunr9/CVMsoZMQUomkez7fqoK4joDUGcoSDSi6cdF7XPSfBRzYE8jy4wGF0GkjmLRlx34fpq3gG1HXzprLLylr6fL19t668f71v1Dubb8GjRho1DVRg82nwdFPj2u4pXMyuVyg5lAKzdni9gkqqg5md3rcumP0soUFFuNAS/schUiaQs74ooNRlnZfOx0t5w/Qjglxwa7dbX7REPgWcO9MHF8EyB/T6OijJ3KDKom6LdbPcF0raUUX8XgLZAyllHUvqVj9Y7cLD1l8+r91K73PjwZobniOnXyeiqjgwnSbNFJgBkGRI65i7bmIV2DU9OjwyA03u4l1uHb72ig1jlfFq5fE04veF/TkuBJlkPydYmj+5oNKXvsPjItqJcXVuAXDLmv+SZDort63WdVTs7dcyrChgaF4TAJaB0Su4CIHI6CTp0c0/IrbMlKDm8hA3Evugj0pejZoqs20DzLmxxnE+PBpSHv9+AyeLuvymBYABGEM7PjM26HXRggHtLl/NE+2RW18R+eMu32BIyIKvlyrvJfqSUdBjDgnjlbY9sxGPZrKWa5VyAGEBvXYR+ZhisEj2PftXve9Y/KRJ9+dOPn7SRkt0wFzwqCZfe/5C4pgAAvAWv8VTPwcCXp2zVxH6tSQbzUpuTQksNhZJoiwORzFnTog+w6iST2XBCkTCC0V1yGWrBU0WqMHOH61W8l8sXGSqW1bohM871peAS2dfkp99eaRS+6PGuwR3yJ5l7pCBwvzRWECwdU71SX7CJq40iEQBSTu9927XxLcHVe0sNlo84CJw+GqP2TyEtt5qgOrH6sHK09m4X3HoPJ9cbpY/aP7JLSPKTxieDSfWrXvpFXhVqI9/LoEUgaj56qUnq9ZX0KjEF0T/qYXqkbx0wuEXlPduFYlwleSh6f5IanvCck9JLli6Uk0PlFJWblut5GkJwmo9HthpG87LkUn09Y9c5Y/ZDLJTZ77ySi+FKEGvJQj3MGs5nZiUigR7knMCRKwwZxxc4nR+NLiJfK8XPmy6h2CnFMsi29LOJotUdPV//jAAr7H/yH3IxMayBDnHlM61HEoYuH7QVsAAA",GA=""+new URL("../assets/DuW8eH_6.webp",import.meta.url).href,WA="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACTSURBVHgB7dMxDcNAEAXRuTAJtkALgRBIEyIBYJfuz0ZwtaWZJ231u5F2jNdnsjCPbTXz3H/L/f99c2cP5AqAXAGQKwBy47qJWC+AXAGQKwByBUCuAMgVALkCIFcA5AqAXAGQKwByBUCuAMgVALkCIFcA5AqAXAGQKwByBUCuAMgVALkCIFcA5AqAXAGQKwBy+gAnfXAKfcShuv8AAAAASUVORK5CYII=",qA=""+new URL("../assets/av_iUPQk.png",import.meta.url).href,XA=""+new URL("../assets/Bn1uEi_X.webp",import.meta.url).href,YA=""+new URL("../assets/BG-AROpH.webp",import.meta.url).href,$A=""+new URL("../assets/C96NpsPT.webp",import.meta.url).href,KA=""+new URL("../assets/Cq9OAfTr.webp",import.meta.url).href,jA=""+new URL("../assets/BdaaHT-w.webp",import.meta.url).href,ZA="data:image/webp;base64,UklGRtQNAABXRUJQVlA4IMgNAACwcQCdASoAAQABAAAAJaWys+Fff+b/+u6JspGNU91W+udZkL1p8n+Yc3vHsKfpovkMJ3Zg7bfil7Th+wHvr9EB1UXPp/t51qOceed9qt1d/wfJjsQ/+2DwkB+FAkF817eSj0zppSN1d1srnXsj6o7ZiA0BSCkFV3f1lkXjv42T8q/nJzamv2QlLBn2fHPZX0R3UEnIggz0JXa2YV5HjbnLKhicnMr6i6lNXnkZfvb3WiQRHvD5Y+r+2lB8FuHuUtiyzXvHzoNnuBnGpc0Pwvpcazvfum6wsjvm36hcRJ023d7KkLTEvbqaKxzlqo1i/HVINhslS2wjxiyY6fcDR5EdT2//K4z//gObcD79wWwhZt++EPpeO1cGEMALAgQM057VcT+pme+giJDM4plMPSj+VUlZpRCZ6qBp3A+O+XkwipqRArBVf9mgH9SpOhvfYHTe4Eelo5uCy87v3tYEDMPl9kw4kpp79IM2B6WKmdiQRRG6zYAxApelLmaFHyX3Dfr2TgvKQcpZQD2Tdyzn3WsKnaroY8vwBO8ie6nGwOrljld22qVcUaPdEYpNPTTf46OXiIYi4JdX1DoT5Tjd2HQWnqbEvVAci4n6aW7nguDMqScbuyiGV2Z5Aur7hs/1ewhgXOEM+/k9B4qjATYvvDSGg1NzwfPYiBKJCSo8boD80j+/GNAS7RAhsYWcqUW2mlfdbFymHv4LpXQ+yQ/m5Y9tSvAoDXMlazD6vsgnuQSK32inuPu0qqvLYAHtzBS4euCzXeHEA2/U/TT0Uy4x+8FMUi4JtojOgq60Y9pFzcASelLc1qgf9DiDUUulsots4ZBE/5ih1FTFPKdLZpTQAelYdnLFB8UqdaUXJDmSm3GJGImkBbt+m5/N0JE7KoY/rPPdsezEoI8ZbKiQB/56lUZlkLzyJaqIGXcDzp1Hg8lbjgsBt9XCZ0o9JQK64Y33HiyxqTVTktPcj8yiZVqEhbh9UhuA4ewYnCicDA88df6Pz0sgTuYHR5/o5+WL2ocEQwZs+cbnzM2imccmkhNlnL3oTrV8qM0Q+XrYdkO7zftSWQQgoomqIQOhIo5cUxbdi1wSfJuQngjNW0DPptqGN4NVYyjnqNUQeDOzhmcbSv0LcKLacBoMHcTTbnokxMhjUIAVB+caV9agt3OuZ7JKUu1T6VlmrbnLMsNp5lbO7H1VZLe/LL3i7mGOS1Kg8RgmtiknVZmqAoAA/v/cPKGhoJPbteRCP5gaDQMLANCLzou5eZx2yyJwQxjeudb+4tVKTKQPJ4StDlk/pyIoWOvYkXDYNUhPUhf3D8l8hvmVcjgWjwAy7s3mrSPW01E5psWxECfYblmO3Xei5+Pk0hMx8LmTheol/yak0qNa0W9QBywBR9bKUJRoKPEydz2UoKY6Ol3dwYSPt20VxQwp2OVwQtOhFcIAAAJdl6hVevWKYmHtPSM/hrk1gDh1UacVGpSBcRQNn3aioG2kNVFDOKHFCHJh0s8MPFh9hoiNMf8TNxC45ZsTJisKSzQb1S/Sb4K/q42r1u9KAWdxskAAZMg3lGcjsJq6ZdaYNMcKgXHKxpEtf4dnUwqegBA0z+ABU+btuse6TiKuKgnj+7hHVA0xKLD+Gu+5cEPs85VR3IGrzzjZZs+fHwgMdCXvtOXdrwFp8xP4bCFWF1ZP1aJgGFFevde54SYPj57QAdvXaVmaoMWxOHxxV06Rp2mT9MJduUYAaekuEI1oJ15j2R7PskfvZ3oRaKU5X/SYSkRprPc6IBaKrL8IkukfcId4ykX/45Eq+ABnDSPGJxLOHw0Wyb+VQ95cg+E+CAFk95NZEkQWjUCLjBj82b6k05XiEYVUoof3bPlz6f/mhei5AyeVK3OWa9Aw2Q4zhAGCjVxGf8h80Rs+2+qRM3oZnH0QJW/PtXRHfmGg/W81E0Y1MpgCns4P6UpAObDkqn8PbchPe+ND/Fc9as74evNBDoxgEg5/+kAkSMVYUvK6uXIdjwRacXglLvz25Th1zS8oMhdWEsr23pZJjdziTxf3y0Iho7ucmYfM65DoJERpijmkYVsvnyK72CgqG4GOdXs35u/Kz6kCugdFwKpEE6kdzjHhmFaC1XwVzIJZsUOXAVsINs+KCbXmerHPavL6i1raKCsDMhmy8+PSpiUsy0E0TGbAdmw4RjKgpZ4vTwV6OXU1JF14b8jc0Of1q7XP2OhEZlqj2u+wzGgUpuyCWdXNBf9YojQxtPF5dweGwADUtOKne/gBAOXySkQDRwDZ0gQ5IHvGjgfuq2FJB/jA8UZlAQJzZHJTsTM6R+dE2aK2QJlQSyNiedcwoxHGkf0R1KlfEyZiIaNUD5IwJ9y0pG3xLy6W001HrHu1gCiegaC61mM/tgSuenZQwkFzf0c8CwqFxIGOgU86+iFmgv/jjiiPVc/I1xWEhTdXpM9PnfTdYDQA5EXJL/xKptmGokc6+hF7DaI41fWdVF3C6XiwIGVIzbuoSrSAsEhuq8TOly6LvJ0WKZNbm3L0A5bOGaCab1CQdgjrnDPCcLRYqv2v/yJNUxzTP/R5k3LcXvhMw5UQNg/xC+RAPuTFZfOqRy4VJVTY4HWr1Oi7a/rWjocl1h2/5zQ5FCEXkdwRqZA3bL82s3/7GcUf6w08OPu4rxGxRuGFDkjqkPoAwPBYPvpl68yAKxwXsQKy1wwSFj6sIY3DiC3F+mWSA5KgHx6LbabRz8ENLncwlrdXp6ntqxN4mo7zRt4JvmYFcmQdzQp1sLrOHA+QrgPkWx5PzvXcup260gOmqaUa5z55m+la/jEy7+WVU2Mzd8fPBos8kLMmVmr11buyFfmKlnIYXsqdTcnAJ3QhcdXjbQraNotM+1+Ju1deJBX1SVSsYb7ExihSIaJD4QnfZJI88q0Ed9nygXcQr1qqWLefmJjBT4B/pJBN3YXkR7N2tCEZ1ffDHFOL7YZBgg8JKxgcuDI3jc2rgVcrgxZ3iJ1aG9U3jmisAQsGjoaRxSy64u75ocAcoj356MTQItovRAUlyDtq3HrEqrRUxkzCaNRlnW3su7LdVIpEFoLN+pBO5TJ+er1F1swBbnXHBOkBN4f//XtCSz6O4pHw28nQ9g+fD/FB8YpmsaAzXyjVlxTo6ZKUMYfVu+rFtNDS1DfwoQM1X0hK6l3Yaqx/2bVZeTfPq/20e4OPYxwgtTO8TRNGPZm/4BkjGRdMGfHsRf172VXNW3wix95wkfNipNqciE7kkFJAjNkis53mjrUO/gX7ZK96PWGEha6EL8fQuS6al0WTeCpMtzU4PpXByJQzTtGXhKP4Dk0P21nIkYIWvfTAEigVXGrisdd2EcottHFBWPNtFmVkO68snuCsabP4Ndn5qLL7CnVbytZevkrJQtFyqL56M72KuyW8LU4aQbG3Qw49ntH+cbUh9+FSFpmf0lfafXSuJvzD41TjpmcVzNbGWjE41w4FWQpcv3V+e4HcyruWPhZcf2lrR1drJlb9xxdySpWinyKLpFHO7KN8kcDsu1ZhIWfK3GT9zUlBt1Fu2RgXrG+Ot3fJwxRVZ8KK0pkEtCfxm4vNYrI6HzxCpXwHqP03Ip/JjT5esNfp6uR4uLCAQDd/ZEPCLbUjlSvNwVXrbx1ijYDjxSlqDe3tgYv+E0rt4qpyCiAaDgml4U2irdzWvDLbIZ9b8FunPYqYWNumD4Prk7DK/lruddz9tjsMn7LJGlq0oPcEoGLs9FaT/StSh0Im6G6Va3ciBThIJvPuRa5dGavlj/E/Y/uPAeVt+yK+QDywrNKTDsCq+3l0aolCSdPy+m+pB8x776aJEqcSiq2GaVKIXpdi7Gu74zCJ8FiJJtSLIEgrttF4hc1qQCbaqLPSwcZ7/R4q+3GYsK5ad5Ua439zfT4z3ZsfyWXZ3vqpZlugHGcHRgeuV7P/nQd7u1rwmS2JX1VNXd9/0uOKPuRb2xztOn9wXzeLPOBdvPEsmukAooHaPAd852Nlyh1MUxRe2DmfXUYtOg7hnjyQVkpddx/HoxpsmyEAbMAUVNNUIje+r+r2AWEMw1aE/+GKIqA6b2nE3deE3/imGRQTD+Hj0d+F1HO/RASB6L/DGu2K83EXEU8yT5qRO/4+yWXebULyKjRYb2Jl38QbBwi5Xk1CqsoA8BUODX8psQyjik1dsxTAfmgks9QPDP9TWvsETgfHNaKLzu9x/U+qIWiIJn34uUNT0VjEe9rzesuwPoVUfb2aFYCPJOW2ZpSuPogM10LwMTkm2jzShEdDRP4pX/hUMLIEJsnzLIgIttZtuSzwXYy98sBVHa9X3YDDAPszb/6P+z/IXME/4v/CGvaIR6+7d3jwk2KxrkeT+0cuX07DeDESqloRAD8euW8GanKyBZ3Fvi2NqWcMr01ZZ+I2P8xXQGay5r1r7/14uVfw04AkhNS9Af2zAKDC086hjXw3eN7vdDSIGBz4gdOCIKvksK6ZauRe2gpG0zJ/SEk6OeI0waLvGtWUM/zdYK7YWK5jJf0bLqwMyx16hfs8srhKXQfddZ1pW/Rdrbc694AkUwwPnoBgaa9JfoZXgkB8mG+iatrhkP0P7ufsd63Bp52uIZfsYs87j7vKVor6d+YC7PDmRGYQxnPu+u8Z7d4SmQ6YoHAfLjlbmVXTU16tJVxsCoeaMfxougHk0tbrjLOHflD8qQqEMkaOnsNcXqXE9ROgTkLYCBr2CyHG5h3dAAA=",JA=""+new URL("../assets/CNS-tD6Q.webp",import.meta.url).href,QA=""+new URL("../assets/Bvih8FRy.webp",import.meta.url).href,eM=""+new URL("../assets/W17wYYlF.webp",import.meta.url).href,tM="data:image/webp;base64,UklGRuILAABXRUJQVlA4INYLAABwgwCdASoAAgACPlEokEYjpKmkpLZIcTAKCWlu3Mm8KcZc4a6LZeoj/DIe+vIivYz2wxY/H5RHWux+nAuoXFehe4L3Be4L3Be4L3Be4L3Be4L3Be4L3Be4L3Be4L3Be4L3Be4L3Be4L3Be4L3BeFq9HanGMH6WdskHvJRLhhQNQvodFP3pJe4L3Be4L2/PHC4wzozgu/NokICHy5hfn3Be4L3BWVQIq5wSv39TIu30+H8knyz083uC9wXuC9wcaV6b1BbJEYCDzm/CSaNkIEsuwCi6Ovj5QTiYpt94Qtq39Y+w8CEyBfYPRsy67/52H5As21X8IriGxNa+C5r1thzMok1T+Kl3Gx3LKZUAiFEcAnlsVR89xWmDF1NeGiJirakMZgHseoblZoKCv/nYfkAGeSi6GJj6d9Q6ewh+WteIFPlayTxTFZfci2jpX/zsP20OQ4fPuC9wXgV9zje3ux3bFV65f3I5L3Be4L3Be4L3Be4L3Be4L3Be4L3G1cgtlWAoSFqZoVTsr0L3Be4MC/MXEwDV0Dbz5ikSv0rePmg6F/ytyohmME+FiLLvV+vD8tC4r0ObLKc1Hv1xtUBp6cLvCLuinyzMqA7mMdekdpYx3igQxXoXuC8k/akNgNrZUYOkDI+vpbzflhTsY+iXAYrOEAIV8iVkSYCouMcAMOrgPeYhcV6F7jomUmWm9IJlmeCifHQNyzCnIC7ge83qHQMU+HnPHHCO24ftWpzxaY1n+V6hYgfloXFZjuFnvr1X68Hk/XnEs+FxpaXm7H3Xz6d7ahylsKICQdqcTNzfCjOxcFGRdZRXRuTZh6rEUQ4tC5Fy5lwxWRMLIp3dzzJZCNgEmF/3mgFIKNs7m3bOGto91p7aVAVIrrNTbKE4JcsDQslWGx/t2EGXntowhcV6GBnR+TASIFi/Jp+pxfQsYXawpKoA1MkWsx+FtEQQt58yVTgOIal0+BR2nmmmRRDi0LiTVXRPfDqzbk0dOlX+G96NgosRusAiK/4CH9EheFCSWzqRz+UEFCfNRDi0LivQvHxB/S8S/gcgA5MSQJ1At4yEBeJTxMIZqBaFxXoXuCs0z59dkbNGqM1PkFsHrLSBHAAPloXFehe36W3qdPpmTQwJKUNdtimz/QM+4JYtC4r0L3BVI35sfC7gvZn+psS5G7pX/zsPy0J3EzrlcSkRz1tQBDCNaQ8kLfGehaFxXoXuC8NBnJw3zGuvwfeosln1huz7gvcF7gvE+Qgr/4LW6ck1Few/LQuK9CqWQtHZLa1lV7eDZPGiO5XkzsPy0LivQvE5YGWeliHqPQeU+KEg+9Wglf/Ow/LQtk6iGsCTtEr9RJhf95oGtSsndC5Q7CEL6o6foJX/zsPy0LjAOXuC9wXuC9wXuC9wXuC9wXuC9wXuC9wXt+AAAP7/XQAAAAAADJzmv8EXDJ3I1tclf2y3sJ7bNj1eaC0Zu7z+27MbSzkXbzERtw86meD4inW+FYDZWJoB0NV0tvDvuXbvDDm/k5hlahv0XNHdZ4UVzGzXULjj2yPw/MhIcNe8NSB0hSFldL/4QZcxGq1yo+xnjg/lWJWJX/JqDyFfOudpLDY270H+5gUmNeWaFd+d8z26XNZ1uK+3YswKERBmjQd3WIdHNcemTu0BR5eDwpHBDoUKFnR9/Qgvdk0Pob/xT9gueU59fYl0ttkaJAFzczWNWvb2v7ft1iMCa+5HnRxvsOjVi0OUNsTFs91UMrpfNf++6a14yMRtoe8IgQXb9RgWShtRQPO77fe1ssektbyLeVjf/iFJWG7/IJHBRCw/n8cDbycFVVS5d7yckLWAb8uOf6yEv35QlKxDPya47O4Fv77pk7u2GNK+d+xh1z3YM63Rxcl+xEA/uDEQBgJYDHKnd2WUsNfuwCcZL7tvIStAzx60cdXZUz/xtOjR+ik3BilE//HJq3uSIhhXqm6IRTFCeehNjvw74mBA4DppomdxiQf5eD8dNN3S3klP5DyLPnXN8baUevKdHMaWEhRoOOhUYbfgglviwIkTh0Z44GC1zmBbn9uZH1TO0BeTP4xfmQBTorpq2eIIKmOBzHvk78cKcJeLl9t90Gb3tecas8Nj3/KPLTcoRPSYjDzV9QWBEVA0CCxgRyNg/Uag5H0rnCc4G0T30Cuf+yr9WiT8PLWvZGM9hNol7pwVGJmZcVH5d/dqBF2m8y+FMeqr10Uo06hFE5ahbh4Jm1JHPeAACJb3d/MP1BqXMxGSxOmAIHqenV2ptiVxuXcKzJIQhPIR8vZhRMdn9diNPp6mRO5XqupZtuFxD06aShZSqFIyUqYs7RsfA2N6efin9wqhiVDE+qkIEu/LL+4K1+S1yQYRsSqmM6s+hzaGEjidUOOqcEXdhibaANcWtwADh4oYo/PLdPXUmrfNHbexaZwArrBAtR0oCfwOTgt1yCGjo48eG3yh9cCHoCzvXzdFnKtU9NZhJG//XTzHfz2ffWjpzWqEWIGqgwJwa4omRzkhzfaYWmzFagSRFxYZpXvms6N37GxYW32CnYpb8iYysgw2GhApybLYeVCF1IdRnjUjmgMfj/XEa3Go/VUFMaDva81AFd0/rQJc+XCa0Cdsq9p4569cnAf+eoKkBxlW+dhmZgbd6TIotgverDT98iiIreaWWcegu9xFU1J4w59eLfmhP5PMjrrXNKf5rWNw4mAzdaHHlgCqJtc1MZ11uIdQQiilUgA7tiJl+Q+9idkcYqQakGLzTvkkSLAY2mGAXoNw0I1nJSaofB3ao6AtiCWZ1T+MFr3NfgSrE4l7gIlmo2OeqI1teJntwalDSBdkl2Ion57xIukEUBGjGH9p9V2OEVOpPJRQj3mMQiXSfWRNs1jFzinS+KVCOBXV2ubg1/hN49LTuhMqeGyn5dxhQWjNDKwmB302CZqJDMNacFPitPJUfqx1k9I7kd6iRbTrGDopfnAAqVOBZatJgT7O1yFcBbIUOQpHG3UV/AR/N6FmGPoG87slWOVihIAP+PP6OGD7RfDvdNr0sPBpQQIXueeh0EL0/C9FMomIyUPHaJLqJ5b6/9ZsFQPPuuu3Sg3i1CeL5ufy2EmQVUAsZCnRqUza408UOPDgUFVdiVLdK/uh41ZV93+r+7XHzbmLbVKaJrlbK5Zt6TXBOlm6QspeEfG161JfFMVv1Sl+2H8kJU+IRzMhN89oy3+lfNQuiCnL30l08mZ9TbKofv7slkwV/OvHv3xlKXNgImkABCnOtMWr5+ydyF3UcupCkRiM8e3gSzTXnncevQyr8vX3dLRuKrQUZEW5UNnGRAz9THsxSKrMnOGBrkr40O8enYrOzTTlsDtCl6sHh3w+RIlhhIlXZoiKaeTQmOM56Ff3/ryvUjW4DN63mDM+V002Ep1NXf4EpH59Az//POe0/2l3PdEeWU0jle38HYhJG6IbRiFJISzHk8AqZdoS1BwN6f8s2jtfWA43uA8mJCxTgZIjRlkic3g7YRoBaqPc7Jd6KCV1WBk+RWoWgC74Xl6d6oBz1yCTWbMFis2/DCbTiptyMmc/oAWWHFrJtbTW/5NTU24Htwokz/QVhBpJJhaTQxKDnfem28tERaDX6469LxL5eTO9ph8MxsQhoKETdFJgEVGXQp3iaa6zD7irzyMCe0roZQ5esYjSqNx1h9ZI7KYA+zoPAbKP3ppINzKMxOBFadsy+P7Fj2Mi9DN6EHnVhIwHmm+5Hp8OMMtQbBa98JlqCd9x42PQ8SVnCDfrlMqh2WoHUBSziJKpgVCFBlAAN0XARGB0ZF/OPuOhNmhnMpyXeIwVBf3HppHlDNHh/ILn1d8kaWQ+wgexjBQt+fz0sBK4TC+Zrfyx2OAa/PVIU9zBU/f3EK/nHZMWs4jKRXLaCpc4BBJfx1yOlxUKc5EnQ/AsvoAitX7LLn/m/T/AJMlp8XybhVdrpvDp2Hf6gezDpYcfeynZ8+YCJrY/TDqsmD2YdTQpH0g4e1/Sj14vGdePXn4Vhwavbba7K70h6p2k2oNZjCk6Mu8j+bylCwgTOrpQPRegAAAAAAAAAAA=",nM="data:image/webp;base64,UklGRqgCAABXRUJQVlA4WAoAAAAQAAAA/wAAqgAAQUxQSEgAAAABFyAQSHEC0x4RocEgkqRGW3jABHqCHkzggVqf5PT5I/o/ARigY1y1EhgXR5E1nfqvCIDuRSL6++/1wdH24im+IsQVGg2MH0JWUDggOgIAAHAbAJ0BKgABqwA+USKQRaOiIZNPVEA4BQSxt3C2/wTwB+gH8ARs/VfxD8Ztuz41+HP5JVh3yBfQPyV/yXuA/gHOAf4DdAfwD+Af43+u+7X/Jf8B/AOwA/wH8A9Tn+k9YB/AP416Gf/A/1XwbeRh/7AGyqMuCK5q4IrmrgiuR7zazNMi4UqL5I7fUdRAQIvkj9mxa709ADcciLhQq13xOyLhSovZAZAkj9nG45Dumq+txyIuFKgnbIxFociLhSgKPuhzouORFwa79nL+zjcciKHFVHGXdHCQ4UVworhRWfe/qrlHAAD++86/HdxwyCr7EeuSUiY9yoEjPxydGVVptdDYMAZLjHvuLxHI+Lr4qqqATKp74CJg/ER8l8P+hHVBwGExMTExMzMfDLnqMC5ad2JtRneQqWvsoWghLs3+Q37UhcSXZ49aeSEJC0r7eoFBPgsLW7d2ANpBa/u17KvwuJUOqs1Rmh+aWzYl/vCc0Eg0hA114ORPQipKG7zdAjYviC6VFN/7CyYUAcf+XBlMKoUqDoB9FwRoAAAAAAAcf8c42smHJLRBGS++Tjtr3qjs07fAuGnC1aLG2gLNgAKdP/+cCOT96aUmPh6hC2kWFHiZ23Jtqzax6sSAAp0NAA8vsETa/+lSFAMvhZznW3gPXqGP89Xfsv0ZOqGmofSbYck4ulTbJ2sMvfH/zFN9+w0KvVkjQq9WSNCr1ZIz5dRfIdkY8alq70L2K4NuG7hC1K7W3arha4ZYm44AAA==",uf=[{name:"avatar-model",type:"gltfModel",path:FA},{name:"lab-model",type:"gltfModel",path:kA},{name:"room-model",type:"gltfModel",path:BA},{name:"contact-model",type:"gltfModel",path:zA},{name:"contact-texture",type:"texture",path:VA},{name:"contact-shadow-texture",type:"texture",path:HA},{name:"desktops-texture",type:"texture",path:GA},{name:"diffuse-map",type:"texture",path:WA},{name:"face-texture",type:"texture",path:qA},{name:"head-texture",type:"texture",path:XA},{name:"hologram-plane-texture",type:"texture",path:nM},{name:"icon-spritesheet",type:"texture",path:YA},{name:"matcap-black",type:"texture",path:$A},{name:"matcap-gray",type:"texture",path:KA},{name:"matcap-skin",type:"texture",path:jA},{name:"matcap-white",type:"texture",path:ZA},{name:"numbers-bitmap",type:"texture",path:JA},{name:"room-texture",type:"texture",path:QA},{name:"frame-portrait",type:"texture",path:eM},{name:"room-shadow-texture",type:"texture",path:tM}];class iM extends Lu{toLoad=uf.length;isReady=!1;loaded=0;items={};loaders;constructor(){super(),this.loaders={gltfLoader:new nA,textureLoader:new kp,fontLoader:new JS}}startLoading(){if(!this.isReady)for(const e of uf){const t=()=>{this.log(`Could not load ${e.name}`),Ru.value=!0};e.type==="gltfModel"?this.loaders.gltfLoader.load(e.path,n=>{this.sourceLoaded(e,n)},void 0,t):e.type==="texture"&&this.loaders.textureLoader.load(e.path,n=>{n.colorSpace=Vt,this.sourceLoaded(e,n)},void 0,t)}}sourceLoaded(e,t){this.items[e.name]=t,this.loaded++,this.emit("progress",this.loaded/this.toLoad),this.loaded===this.toLoad&&(this.isReady=!0,this.emit("ready"),this.log("All resources loaded"))}log(e){}}const Ge=new iM;Ge.startLoading();const to=pe(!0),rM=()=>{const r=pe(0),e=pe(0),t=n=>{e.value=n};un(()=>{if(Ge.isReady){e.value=1;return}Ge.on("progress",t)}),Er(()=>Ge.off("progress",t)),yn(e,n=>{r.value=.25+n*.75},{immediate:!0}),yn(r,(n,i,s)=>{const o=document.querySelector(".preloader-fill"),l=document.querySelector(".preloader");if(n===1){const c=W.delayedCall(.2,()=>{document.body.classList.remove("is-loading"),l?.classList.add("preloader-hidden"),l?.setAttribute("aria-hidden","true"),to.value=!1});s(()=>c.kill())}o&&(o.style.transform=`scaleX(${n})`)},{immediate:!0})},sM={},oM={overflow:"visible",viewBox:"0 0 256 256",fill:"none",xmlns:"http://www.w3.org/2000/svg"};function aM(r,e){return Se(),Je("svg",oM,[...e[0]||(e[0]=[ee("path",{d:"M164 48L244 126.709M244 126.709L164 207M244 126.709H12",stroke:"var(--icon-color)","stroke-width":"var(--stroke-lg)","vector-effect":"non-scaling-stroke","stroke-linecap":"round","stroke-linejoin":"round"},null,-1)])])}const lu=tt(sM,[["render",aM]]);class lM extends Lu{width=0;height=0;pixelRatio=1;canvas=null;observer=null;init(e){this.canvas=e,this.observer=new ResizeObserver(this.resize.bind(this)),this.observer.observe(this.canvas)}resize(){const e=this.canvas?.getBoundingClientRect();!e||!e.width||!e.height||(this.width=e?.width??0,this.height=e?.height??0,this.pixelRatio=Math.min(window.devicePixelRatio,2),this.emit("resize",{width:this.width,height:this.height,pixelRatio:this.pixelRatio}))}destroy(){this.observer?.disconnect(),this.observer=null,this.canvas=null}}const Ft=new lM,cM=()=>"ontouchstart"in window,uM=new _p,ar={instance:uM},za={landscape:{hero:{position:{x:0,y:6.15,z:11.1},focus:{x:0,y:3,z:0}},"about-1":{position:{x:0,y:4.5,z:15.5},focus:{x:0,y:2.2,z:6}},"about-2":{position:{x:0,y:4.5,z:15.5},focus:{x:0,y:2.2,z:6}}},portrait:{hero:{position:{x:1.1,y:8.2,z:21},focus:{x:1.1,y:5.2,z:0}},"about-1":{position:{x:0,y:4.75,z:19.5},focus:{x:0,y:.8,z:6}},"about-2":{position:{x:0,y:4.75,z:19.5},focus:{x:0,y:.8,z:6}}}},Xp=new I,Yp=new I,dM=()=>{cd(),W.ticker.add(jp)};function df(r,e){let t=0,n=0,i=0,s=0;for(let o=0;o<r.length;o++){const l=e[o]??0;t+=l,n+=r[o].x*l,i+=r[o].y*l,s+=r[o].z*l}return t===0&&(t=1),{x:n/t,y:i/t,z:s/t}}let $p=[],Kp=[],cu=[],ua=za.landscape;function cd(){ua=bt.isLandscape?za.landscape:za.portrait;const e=Object.entries(_t).filter(([t,n])=>n>0&&t in ua);$p=e.map(([t])=>ua[t].position),Kp=e.map(([t])=>ua[t].focus),cu=e.map(([,t])=>t)}const jp=()=>{cd();const r=df($p,cu),e=df(Kp,cu);Xp.set(r.x,r.y,r.z),Yp.set(e.x,e.y,e.z)},hM=()=>{W.ticker.remove(jp)},Va={init:dM,points:za,updateReferences:cd,position:Xp,focus:Yp,destroy:hM},hf=1,ff=.6,fM={portrait:new I(0,-8,12),landscape:new I(0,-8.5,9)},pM={portrait:new I(0,-9.4,0),landscape:new I(0,-10.5,0)},Ln=new en(38,window.innerWidth/window.innerHeight,.01,100),cl=new _n;ar.instance.add(cl);cl.add(Ln);const _s={x:0,y:0},mM=()=>{Ft.on("resize",du),du(),cM()||window.addEventListener("mousemove",Zp),W.ticker.add(uu),uu()},Zp=r=>{_s.x=r.clientX/Ft.width-.5,_s.y=r.clientY/Ft.height-.5},Jp=r=>{const e=W.ticker.deltaRatio(),t=_s.x*hf,n=-_s.y*hf,i=(t-r.position.x)*ff*.1*e,s=(n-r.position.y)*ff*.1*e;i<.05&&i>-.05&&(r.position.x+=i),s<.05&&s>-.05&&(r.position.y+=s)},gM=()=>{const r=bt.isLandscape,e=r?"landscape":"portrait",t=bt.matchMedia("md"),n=1-Ot.contact.in,i=Ot.contact.out;Ln.position.copy(fM[e]),r&&t&&(Ln.position.y+=n*4,Ln.position.y-=i*4),Ln.lookAt(pM[e])},uu=()=>{const r=_t.contact>.001;r===!1&&(Ln.position.copy(Va.position),bt.matchMedia("md")&&(Ln.position.y-=Ot.about.out*2.75)),Jp(cl),r?gM():Ln.lookAt(Va.focus)},du=()=>{Ln.aspect=Ft.width/Ft.height,Ln.updateProjectionMatrix()},xM=r=>{const e=r.clone();e.project(Ln);const t=e.x*Ft.width*.5,n=-e.y*Ft.height*.5;return{x:t,y:n}},_M=()=>{Ft.off("resize",du),W.ticker.remove(uu),window.removeEventListener("mousemove",Zp),_s.x=0,_s.y=0},Nn={init:mM,destroy:_M,instance:Ln,parallaxGroup:cl,updateParallax:Jp,project:xM};let Gn=null,ic=null;const hu=[],Ha=new ge,pf=new I,Bs=new Eo,mf=new I,ud="ontouchstart"in window||navigator.maxTouchPoints>0,Qp=(r,e)=>{Ha.x=r/Ft.width*2-1,Ha.y=-(e/Ft.height)*2+1},em=()=>{if(!hu.length)return;Nn.instance.updateWorldMatrix(!0,!1),Nn.instance.getWorldPosition(Bs.origin),pf.set(Ha.x,Ha.y,.5).unproject(Nn.instance),Bs.direction.copy(pf).sub(Bs.origin).normalize(),Gn=null;let r=null,e=1/0;for(const t of hu){if(!Bs.intersectBox(t,mf))continue;const n=Bs.origin.distanceTo(mf);n<e&&(e=n,r=t)}r&&(Gn=r)},tm=r=>{Qp(r.clientX,r.clientY),em(),!(!Gn||!Gn.onClick)&&Gn.onClick()},nm=r=>{Qp(r.clientX,r.clientY)},im=()=>{ud||(em(),Gn!==ic&&(Gn&&Gn.hoverSound&&!ic&&$n(Gn.hoverSound),ic=Gn))},vM=()=>{ud||W.ticker.add(im),window.addEventListener("mousemove",nm),window.addEventListener("click",tm)},yM=()=>{ud||W.ticker.remove(im),window.removeEventListener("mousemove",nm),window.removeEventListener("click",tm)},Di={init:vM,destroy:yM,boxesToCheck:hu,getHoveringBox:()=>Gn},gf=.1,bM=Mt({__name:"Cursor",setup(r){const e=pe(null),t=pe(null),n=pe(0),i=pe(0),s=pe(0),o=pe(0),l=pe(!1),c=pe(null),u=pe(null),f=()=>{if(s.value=ls(s.value,n.value,gf),o.value=ls(o.value,i.value,gf),Di.getHoveringBox()?(l.value||(l.value=!0,s.value=n.value,o.value=i.value),c.value="circle-black"):u.value?(l.value||(l.value=!0,s.value=n.value,o.value=i.value),c.value=u.value):(l.value=!1,c.value=null),e.value&&(e.value.style.transform=`translate(${s.value}px, ${o.value}px)`),t.value){const m=l.value?1:0;t.value.style.transform=`scale(${m})`}},a=h=>{if(!h)return null;if(h instanceof HTMLElement){const m=h.dataset.cursor;if(m==="circle-black"||m==="arrow"||m==="arrow-external"||m==="circle-white")return m}return a(h.parentElement)},d=h=>{n.value=h.clientX,i.value=h.clientY,u.value=a(h.target)};return un(()=>{n.value=window.innerWidth/2,i.value=window.innerHeight/2,s.value=n.value,o.value=i.value,window.addEventListener("mousemove",d),W.ticker.add(f)}),yn(()=>ts.value,()=>{l.value=!1,c.value=null}),Er(()=>{window.removeEventListener("mousemove",d),W.ticker.remove(f)}),(h,m)=>(Se(),Je("div",{ref_key:"cursorWrapperRef",ref:e,class:yt(["cursor-wrapper",{[`project-${Ve(nn)}`]:Ve(nn)!==null}])},[ee("div",{ref_key:"cursorScaleRef",ref:t,class:"cursor-scale"},[ee("div",{class:yt(["cursor cursor-circle-black",{"cursor-active":c.value==="circle-black"}])},null,2),ee("div",{class:yt(["cursor cursor-circle-white",{"cursor-active":c.value==="circle-white"}])},null,2),ee("div",{class:yt(["cursor cursor-arrow",{"cursor-active":c.value==="arrow"}])},[rt(lu,{class:"cursor-arrow-icon"})],2),ee("div",{class:yt(["cursor cursor-arrow-external",{"cursor-active":c.value==="arrow-external"}])},[rt(lu,{class:"cursor-arrow-external-icon"})],2)],512)],2))}}),SM=tt(bM,[["__scopeId","data-v-f7210900"]]),AM={},MM={class:"layout"};function TM(r,e){return Se(),Je("div",MM,[rr(r.$slots,"default",{},void 0,!0)])}const wM=tt(AM,[["render",TM],["__scopeId","data-v-1d5c965f"]]),EM={class:"appearing-text"},CM=["innerHTML"],RM=["innerHTML"],xf="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",PM=Mt({__name:"AppearingText",props:{text:{},steps:{},duration:{}},emits:["timeline:created"],setup(r,{emit:e}){const t=r,n=e,i=pe("");let s=null,o=null;const l=()=>xf[Math.floor(Math.random()*xf.length)];return yn(()=>[t.text,t.steps,t.duration],()=>{if(!t.text||typeof window>"u")return;if(s&&(s.kill(),s=null),o&&(o.revert(),o=null),i.value="",window.matchMedia("(prefers-reduced-motion: reduce)").matches){i.value=t.text;return}o=W.matchMedia(),o.add({isMobile:`(max-width: ${Yn.md-1}px)`,isDesktop:`(min-width: ${Yn.md}px)`},u=>{const{conditions:f}=u,{isMobile:a}=f,d=t.text.length,h=Math.ceil(d/t.steps),m=t.duration/h,x=W.timeline({paused:!0});if(a)i.value=t.text;else for(let g=0;g<h;g++){const p=g*t.steps,v={value:0};x.to(v,{value:1,duration:m,onUpdate:()=>{const _=t.text.slice(0,p),M=d-p,E=Math.min(t.steps,M),T=Array(E).fill(0).map(()=>l()).join("");i.value=_+T},onComplete:()=>{i.value=t.text}})}return s=x,n("timeline:created",x),()=>{x&&x.kill()}})},{immediate:!0}),Cr(()=>{s&&s.kill(),o&&o.revert()}),(c,u)=>(Se(),Je("div",EM,[ee("p",{class:"appearing-text-value",innerHTML:i.value},null,8,CM),ee("p",{class:"appearing-text-clone","aria-hidden":"true",innerHTML:t.text},null,8,RM)]))}}),vs=tt(PM,[["__scopeId","data-v-541b11c7"]]),IM={key:1,class:"banner-copy-value"},_f=.6,LM=Mt({__name:"Banner",props:{copy:{},size:{},animated:{type:Boolean}},setup(r){const e=r,t=Ni(()=>e.size??"md"),n=pe(null),i=pe(null),s=pe(null),o=pe(null),l=c=>{n.value=c};return Ii(c=>{if(!n.value||!i.value||!s.value||!e.animated||!e.copy)return;const u=W.timeline({onStart:()=>{n.value?.play()},scrollTrigger:{trigger:i.value,start:"top bottom",end:"bottom top"}}),f={value:0};u.to(f,{value:1,duration:_f},0);const a=n.value.duration();W.set(s.value,{scaleX:0}),u.fromTo(s.value,{scaleX:0},{scaleX:1,duration:a,ease:"power2.out"},0),o.value&&u.fromTo(o.value,{autoAlpha:0},{autoAlpha:1,duration:a*.35},a*.5),c(()=>{u.kill()})}),(c,u)=>(Se(),Je("div",{ref_key:"bannerRef",ref:i,class:yt(["banner",`banner-size-${t.value}`])},[ee("div",{ref_key:"backgroundRef",ref:s,class:"banner-background"},null,512),ee("div",{class:yt(["banner-copy",`banner-copy-size-${t.value}`])},[e.animated?(Se(),Dt(vs,{key:0,text:e.copy,steps:2,duration:_f,"onTimeline:created":l},null,8,["text"])):(Se(),Je("p",IM,tl(e.copy),1)),c.$slots.default?(Se(),Je("div",{key:2,ref_key:"extraCopyRef",ref:o,class:yt({"banner-extra-animated":e.animated})},[rr(c.$slots,"default",{},void 0,!0)],2)):Xn("",!0)],2)],2))}}),DM=tt(LM,[["__scopeId","data-v-1bd5230a"]]),NM={class:"hero"},UM={class:"hero-content grid"},OM={class:"hero-content-inner",id:"hero-content-inner"},FM={class:"hero-content-copys"},kM={__name:"Hero",setup(r){return(e,t)=>(Se(),Je("div",NM,[ee("div",UM,[ee("div",OM,[ee("div",FM,[t[1]||(t[1]=ee("h1",{class:"hero-title"},[Ys("Adarsh"),ee("br"),Ys("Srivastav")],-1)),Ve(to)?Xn("",!0):(Se(),Dt(DM,{key:0,class:"hero-banner",copy:Ve(bn)("job-title"),animated:""},{default:$t(()=>[...t[0]||(t[0]=[ee("p",{class:"hero-tenure"},[ee("span",{"aria-hidden":"true"}),Ys("5+ years of experience")],-1)])]),_:1},8,["copy"]))])])])]))}},BM=tt(kM,[["__scopeId","data-v-efad801d"]]);function rm(r){const e=new Map,t=new Map,n=r.clone();return sm(r,n,function(i,s){e.set(s,i),t.set(i,s)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const s=i,o=e.get(i),l=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=l.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function sm(r,e,t){t(r,e);for(let n=0;n<r.children.length;n++)sm(r.children[n],e.children[n],t)}var zM=`#include <skinning_pars_vertex>
varying float vModelProgress;

float getModelProgress(vec3 position) {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    float modelProgress = (worldPosition.y + 0.2) / 4.7;
    return modelProgress;
}

varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vPosition;

uniform float uTime;
uniform float uProgress;

float random2D(vec2 value) {
    return fract(sin(dot(value.xy, vec2(12.9898,78.233))) * 43758.5453123);
}

void main() {
    #include <skinbase_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>

    #include <project_vertex>

    vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);

    
    vec4 skinnedNormal = vec4(0.0);
    skinnedNormal += boneMatX * vec4(normal, 0.0) * skinWeight.x;
    skinnedNormal += boneMatY * vec4(normal, 0.0) * skinWeight.y;
    skinnedNormal += boneMatZ * vec4(normal, 0.0) * skinWeight.z;
    skinnedNormal += boneMatW * vec4(normal, 0.0) * skinWeight.w;
    vNormal = skinnedNormal.xyz;

    vWorldPos = worldPosition.xyz;
    vPosition = transformed;

    vModelProgress = getModelProgress(transformed);
}`,VM=`varying float vModelProgress;

uniform float uProgress;

#define SMOOTH_WIDTH 0.002

float getProgress() {
    float s = smoothstep(uProgress, uProgress + SMOOTH_WIDTH, vModelProgress);
    
    return mix(s, 1.0, step(uProgress, 0.0));
}

varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vPosition;

uniform vec3 uColor;
uniform float uTime;

#define LINE_WIDTH 0.003
#define FADE_WIDTH 0.02

void main() {
    vec3 normal = normalize(vNormal);

    if(!gl_FrontFacing)
        normal *= -1.0;

    float progress = 1. - getProgress();

    float stripes = mod((vWorldPos.y - uTime * 0.1) * 25.0, 1.0);
    stripes = pow(stripes, 3.0);

    vec3 viewDir = normalize(cameraPosition - vWorldPos);

    float fresnel = pow(1.0 - dot(viewDir, normal), 2.);
    float falloff = smoothstep(.8, 0.4, fresnel);

    float holographic = stripes * fresnel;
    holographic += fresnel;
    holographic += stripes * 0.05;
    holographic *= falloff;
    
    float dist = abs(vModelProgress - uProgress);
    float lineStrength = 1.0 - smoothstep(LINE_WIDTH - FADE_WIDTH, LINE_WIDTH + FADE_WIDTH, dist);

    holographic += lineStrength * 2.;

    if(!gl_FrontFacing)
        holographic *= 0.4;

    gl_FragColor = vec4(uColor, min(holographic * progress, 1.0));
}`;let da;const Ga={uTime:{value:0},uColor:{value:new be("rgb(0, 234, 255)")},uProgress:{value:0}},HM=()=>da||(da=new ht({vertexShader:zM,fragmentShader:VM,transparent:!0,depthWrite:!1,blending:hc,side:Rn,uniforms:Ga}),da),GM=["black","gray","skin","white","head","brain"];let mn=null,fu=null,$r=null,Wa=null;const WM={value:0},pu=new _n,qM=()=>{XM(),YM(),$M(),W.ticker.add(om)},XM=()=>{if(Wa)return;const r=Ge.items["avatar-model"];Wa=rm(r.scene.children[0]).getObjectByName("black").skeleton},YM=()=>{if($r)return;const r=Ge.items["avatar-model"],e=[];r.scene.children[0].traverse(s=>{if(s instanceof At&&GM.includes(s.name)){const o=s.geometry.clone();e.push(o)}}),$r=ll(e),$r.toNonIndexed();const t=[new I(1,0,0),new I(0,1,0),new I(0,0,1)],n=$r.attributes.position,i=new Float32Array(n.count*3);for(let s=0,o=n.count;s<o;s++)t[s%3].toArray(i,s*3);$r.setAttribute("center",new it(i,3))},$M=()=>{if(mn)return;fu=HM(),mn=new vp($r,fu),mn.bind(Wa,new ke),mn.add(Wa.bones[0]);const r=Ge.items["avatar-model"];mn.rotation.copy(r.scene.children[0].rotation),mn.scale.copy(r.scene.children[0].scale),mn.rotation.z=0,mn.frustumCulled=!1,mn.renderOrder=23,vn.transform.add(pu),pu.add(mn)},om=()=>{Ga.uTime.value=W.ticker.time,Ga.uProgress.value=Ui.value*1.1-.1,mn&&(mn.visible=_t.about>.001)},KM=()=>{W.ticker.remove(om)},dd={init:qM,destroy:KM,getMesh:()=>mn,getMaterial:()=>fu,currentProgress:WM,transform:pu};var jM=`varying float vModelProgress;

uniform float uProgress;

#define SMOOTH_WIDTH 0.002

float getProgress() {
    float s = smoothstep(uProgress, uProgress + SMOOTH_WIDTH, vModelProgress);
    
    return mix(s, 1.0, step(uProgress, 0.0));
}

varying vec2 vUv;\r
uniform sampler2D uTexture;\r
uniform float uFrame;

#define ROWS 4.\r
#define COLUMNS 4.

float frameEdge(vec2 position, vec2 halfSize, float radius) {\r
  vec2 edge = abs(position) - halfSize + radius;\r
  return length(max(edge, 0.0)) + min(max(edge.x, edge.y), 0.0) - radius;\r
}

void main() {\r
  
  float column = mod(uFrame, COLUMNS);\r
  float row = floor(uFrame / COLUMNS);

  
  row = (ROWS - 1.0) - row;

  
  vec2 uv = vUv;\r
  vec2 eyeCenter = vec2(vUv.x < 0.5 ? 0.30 : 0.70, 0.60);\r
  vec2 eyeOffset = vUv - eyeCenter;\r
  float eyeArea = 1.0 - smoothstep(0.095, 0.15, length(eyeOffset));\r
  uv += eyeOffset * vec2(0.08, 0.31) * eyeArea;\r
  uv.x = (uv.x + column) / COLUMNS;\r
  uv.y = (uv.y + row) / ROWS;

  vec4 textureColor = texture2D(uTexture, uv);

  
  vec2 glassesUv = vec2(abs(vUv.x - 0.5), vUv.y - 0.594);\r
  vec2 lens = glassesUv - vec2(0.201, 0.0);\r
  lens.y -= lens.x * 0.10;\r
  float edge = frameEdge(lens, vec2(0.151, 0.112), 0.070);\r
  float rim = 1.0 - smoothstep(0.005, 0.011, abs(edge));\r
  float bridge = (1.0 - smoothstep(0.004, 0.010, abs(glassesUv.y - 0.029))) *\r
                 (1.0 - smoothstep(0.050, 0.060, glassesUv.x));\r
  float arms = (1.0 - smoothstep(0.004, 0.011, abs(glassesUv.y - 0.052))) *\r
    smoothstep(0.340, 0.350, glassesUv.x) * (1.0 - smoothstep(0.395, 0.408, glassesUv.x));\r
  float frames = max(max(rim, bridge), arms) * 0.88;\r
  vec3 frameColor = mix(vec3(0.37, 0.25, 0.19), vec3(0.76, 0.60, 0.48), smoothstep(-0.09, 0.10, lens.y));

  
  float smileX = vUv.x - 0.5;\r
  float smileY = 0.291 + 3.2 * smileX * smileX;\r
  float smile = (1.0 - smoothstep(0.004, 0.009, abs(vUv.y - smileY))) *\r
    (1.0 - smoothstep(0.07, 0.099, abs(smileX))) * (1.0 - step(4.0, uFrame));\r
  textureColor = mix(textureColor, vec4(0.30, 0.14, 0.12, 1.0), smile * 0.73);\r
  float frameAlpha = frames + textureColor.a * (1.0 - frames);\r
  textureColor.rgb = (frameColor * frames + textureColor.rgb * textureColor.a * (1.0 - frames)) /\r
    max(frameAlpha, 0.0001);\r
  textureColor.a = frameAlpha;\r
  float progress = getProgress();

  gl_FragColor = vec4(textureColor.rgb, progress * textureColor.a);\r
}`,ZM=`#include <skinning_pars_vertex>
varying float vModelProgress;

float getModelProgress(vec3 position) {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    float modelProgress = (worldPosition.y + 0.2) / 4.7;
    return modelProgress;
}

varying vec2 vUv;

void main() {
    #include <skinbase_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>

    #include <project_vertex>

    vModelProgress = getModelProgress(transformed);
    vUv = uv;
}`;let vf=null;const Ma={"default-0":0,"default-1":1,"default-2":2,"default-3":3,sleeping:4,"proud-0":12,"proud-1":13,"proud-2":14,"proud-3":15,"contact-transition-0":8,"contact-transition-1":9,"contact-transition-2":10},qa={value:0},Ta={uFrame:{value:0}},xn={intro:"default-0",contact:"sleeping"},JM=()=>{W.ticker.add(lm),am()},am=()=>{W.delayedCall(3+Math.random()*3,()=>{am(),QM()})},QM=()=>{if(!tT())return;const r=W.timeline();r.to(qa,{value:3,duration:.12,ease:"power2.out"}),r.to(qa,{value:0,duration:.2,ease:"power2.out"})},eT=()=>{const r=Ge.items["face-texture"];return r.colorSpace=St,r.generateMipmaps=!1,vf=new ht({transparent:!0,depthTest:!1,depthWrite:!1,fragmentShader:jM,vertexShader:ZM,uniforms:{uTexture:{value:r},...Ta,...vn.uniforms}}),vf},tT=()=>{if(_t.contact>.001){if(xn.contact.startsWith("proud"))return!0}else if(xn.intro.startsWith("default"))return!0;return!1},nT=()=>{xn.contact="proud-0";const r=W.timeline();r.set(xn,{contact:"contact-transition-0"},0),r.set(xn,{contact:"contact-transition-1"},.4),r.set(xn,{contact:"contact-transition-2"},.43),r.set(xn,{contact:"proud-0"},.46)},iT=()=>{const r=W.timeline(),e=3;return r.set(xn,{intro:"proud-0"},0),r.set(xn,{intro:"default-0"},e),r},lm=()=>{if(_t.contact>.001){const e=xn.contact.startsWith("proud")?`proud-${Math.round(qa.value)}`:xn.contact;Ta.uFrame.value=Ma[e]}else if(_t.about>.1)Ta.uFrame.value=Ma["default-0"];else{const t=xn.intro.startsWith("default")?`default-${Math.round(qa.value)}`:xn.intro;Ta.uFrame.value=Ma[t]}},rT=()=>{W.ticker.remove(lm)},Po={init:JM,destroy:rT,getMaterial:eT,FRAME_INDEXES:Ma,wakeUp:nT,wave:iT};var sT=`varying vec2 vUv;
varying float vAlpha;

uniform sampler2D uTexture;
uniform float uOpacity;

void main() {
    vec4 textureColor = texture2D(uTexture, vUv);
    float alpha = vAlpha * textureColor.a * uOpacity;

    gl_FragColor = vec4(textureColor.rgb, alpha);
}`,oT=`attribute float aIndex;

varying vec2 vUv;
varying float vAlpha;

uniform sampler2D uTexture;
uniform float uTime;

#define TOTAL_COLS 4.
#define TOTAL_ROWS 4.
#define FRAME_X 1.
#define FRAME_Y 0.
#define SCALE 0.35
#define PI 3.14159

vec2 rotate2D(vec2 pos, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(c * pos.x - s * pos.y, s * pos.x + c * pos.y);
}

void main() {
    mat4 spriteViewMatrix = modelViewMatrix;

    float progress = fract(uTime * 0.2 + aIndex);

    float scale = SCALE * (1.0 - progress * 0.4);

    spriteViewMatrix[0][0] = 1.0 * scale;
    spriteViewMatrix[0][1] = 0.0;
    spriteViewMatrix[0][2] = 0.0;

    spriteViewMatrix[1][0] = 0.0;
    spriteViewMatrix[1][1] = 1.0 * scale;
    spriteViewMatrix[1][2] = 0.0;

    vec3 transformed = position;

    vec2 pos = position.xy;
    pos = rotate2D(pos, progress * PI * 0.4);
    transformed.xy = pos;

    transformed.x += progress * 3.5;
    transformed.y += progress * 4.5;

    gl_Position = projectionMatrix * spriteViewMatrix * vec4(transformed, 1.0);

    
    vUv = uv;
    vUv.x = (uv.x + FRAME_X) / TOTAL_COLS;
    vUv.y = (uv.y + (TOTAL_ROWS - 1.0 - FRAME_Y)) / TOTAL_ROWS;

    
    float fadeIn = smoothstep(0.0, 0.3, progress);   
    float fadeOut = smoothstep(1.0, 0.7, progress);  
    vAlpha = fadeIn * fadeOut;
}`,aT=`varying vec2 vUv;

void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

    vUv = uv;
}`,lT=`varying vec2 vUv;

uniform sampler2D uTexture;
uniform vec3 uColorBackground;
uniform vec3 uColorShadow;

void main() {
    vec4 shadow = texture2D(uTexture, vUv);

    float intensity = shadow.r;

    vec3 color = mix(uColorShadow.rgb, uColorBackground.rgb, intensity);

    gl_FragColor = vec4(color, 1.);
}`;let ha=null,fa=null,pa=null;const cT=()=>{if(ha)return ha;const r=Ge.items["room-texture"];return r.flipY=!1,ha=new In({map:r}),ha},uT=()=>{if(fa)return fa;const r=Ge.items["contact-texture"];return r.flipY=!1,fa=new In({map:r}),fa},cm=()=>pa||(pa=new ht({vertexShader:aT,fragmentShader:lT,depthWrite:!1,depthTest:!1,uniforms:{uTexture:{value:null},uColorBackground:{value:null},uColorShadow:{value:null}}}),pa),Xa={beigeDark:new be("rgb(233, 222, 208)"),beigeLight:new be("#f5efe6")},dT=Xa.beigeDark.clone().convertLinearToSRGB(),hT=new be("rgb(208, 185, 156)"),fT=()=>{pT()},pT=()=>{const r=Ge.items["contact-model"],e=Ge.items["contact-shadow-texture"];e.flipY=!1;const t=r.scene.children.find(n=>n.name==="shadow-catcher");t&&(t.material=cm(),t.onBeforeRender=()=>{t.material.uniforms.uTexture.value=e,t.material.uniforms.uColorBackground.value=dT,t.material.uniforms.uColorShadow.value=hT},t.renderOrder=-1e3,ul.group.add(t))},mT=()=>{},gT={init:fT,destroy:mT},ys=new _n;ys.position.set(1,-13,0);ys.rotation.set(0,-.8,0);let rc=null;const xT=()=>{_T(),gT.init(),W.ticker.add(hd)},_T=()=>{if(rc)return;rc={base:Ge.items["contact-model"].scene.children.find(e=>e.name==="base")},Object.values(rc).forEach(e=>{const t=uT();e.material=t,ys.add(e)}),ar.instance.add(ys)},hd=()=>{ys.visible=_t.contact>.001},vT=()=>{W.ticker.remove(hd)},ul={init:xT,tick:hd,destroy:vT,group:ys};let Mi=null,yf=null,bf=null,um=1;const Sf=3,qs={uTime:{value:0},uOpacity:{value:1}},yT=()=>{W.ticker.add(dm),bT()},bT=()=>{if(Mi)return;const r=Ge.items["icon-spritesheet"],e=[];for(let t=0;t<Sf;t++){const n=new Un(1,1),i=t/Sf,s=n.getAttribute("position").count,o=new Float32Array(s).fill(i);n.setAttribute("aIndex",new it(o,1)),e.push(n)}yf=ll(e,!1),bf=new ht({vertexShader:oT,fragmentShader:sT,depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{uTexture:{value:r},...qs}}),Mi=new At(yf,bf),Mi.renderOrder=-1,Mi.position.set(-.3,3.5,0),ul.group.add(Mi)},ST=()=>{um=0},dm=()=>{if(!Mi)return;if(_t.contact<.001){Mi.visible=!1;return}else Mi.visible=!0;const e=W.ticker.deltaRatio(60),t=.1;qs.uOpacity.value=ls(qs.uOpacity.value,um,t*e),qs.uOpacity.value<.01&&(Mi.visible=!1),qs.uTime.value+=e/60},AT=()=>{W.ticker.remove(dm)},fd={init:yT,destroy:AT,hide:ST};let Ai,zs=null;const Qt=new Map;let mu=!1;const wa={value:Ci("introWave")?1:0};let Jr;const er=new Map,MT=()=>{Ai=new Lh(vn.getMesh()),Jr=new Lh(dd.getMesh()),TT(),wT(),hm("desktop-idle"),fm()},zn=r=>{const t=Ge.items["avatar-model"].animations.find(n=>n.name===r);if(!t)throw new Error("[AvatarAnimations] Action not found");return t},TT=()=>{const r=Ai.clipAction(zn("idle"));r.loop=Sr,Qt.set("desktop-idle",r),r.weight=1;const e=Ai.clipAction(zn("t-idle"));e.loop=Sr,Qt.set("t-idle",e),e.weight=0,e.play();const t=Ai.clipAction(zn("left-desktop"));t.repetitions=1,t.clampWhenFinished=!0,Qt.set("left-desktop",t),t.weight=0;const n=Ai.clipAction(zn("sleeping"));n.loop=Sr,Qt.set("sleeping",n),n.weight=1,n.play();const i=Ai.clipAction(zn("wake-up"));i.repetitions=1,i.clampWhenFinished=!0,Qt.set("wake-up",i);const s=Ai.clipAction(zn("contact-idle"));s.loop=Sr,Qt.set("contact-idle",s);const o=Ai.clipAction(zn("wave"));o.clampWhenFinished=!0,o.loop=Wu,Qt.set("wave",o)},wT=()=>{const r=Jr.clipAction(zn("idle"));r.loop=Sr,er.set("desktop-idle",r),r.weight=1,r.play();const e=Jr.clipAction(zn("t-idle"));e.loop=Sr,er.set("t-idle",e),e.weight=0,e.play();const t=Jr.clipAction(zn("left-desktop"));t.repetitions=1,t.clampWhenFinished=!0,er.set("left-desktop",t),t.weight=0;const n=Jr.clipAction(zn("wave"));n.clampWhenFinished=!0,n.loop=Wu,er.set("wave",n)},hm=(r,e=.5)=>{if(zs===r)return;const t=Qt.get(r),n=er.get(r);if(!t||!n)throw new Error("[AvatarAnimations] Action not found");if(t.reset().play(),n.reset().play(),zs){const i=Qt.get(zs);i&&i.crossFadeTo(t,e);const s=er.get(zs);s&&s.crossFadeTo(n,e)}zs=r},ln=(r,e)=>{const t=Qt.get(r);t&&(t.weight=e);const n=er.get(r);n&&(n.weight=e)},ET=()=>{ln("desktop-idle",(1-vn.tIdleIntensity.value)*(1-wa.value)),ln("left-desktop",(1-vn.tIdleIntensity.value)*(1-wa.value)),ln("t-idle",vn.tIdleIntensity.value),ln("sleeping",0),ln("contact-idle",0),ln("wake-up",0),ln("wave",wa.value*(1-vn.tIdleIntensity.value))},fm=()=>{const r=Qt.get("wave"),e=er.get("wave");if(!r)return;const t=W.timeline(),n=r.getClip().duration;return r.play(),e?.play(),t.add(Po.wave()),t.fromTo(wa,{value:1},{value:0},n-.2),t},CT=()=>{if(mu)return;mu=!0;const r=Qt.get("sleeping"),e=Qt.get("wake-up"),t=Qt.get("contact-idle");if(!r||!e||!t)return;$f(),$n("gasp"),r.crossFadeTo(e,.2),e.play();const n=e.getClip().duration;setTimeout(()=>{e.crossFadeTo(t,.5),t.play()},n*1e3),Po.wakeUp(),fd.hide()},RT=()=>{ln("desktop-idle",0),ln("left-desktop",0),ln("t-idle",0),ln("sleeping",1),ln("contact-idle",1),ln("wake-up",1),ln("wave",0)},PT=()=>{_t.contact>.001?RT():ET();const e=W.ticker.deltaRatio(60);Ai.update(e/60),Jr.update(e/60)},Mr={init:MT,play:hm,actions:Qt,update:PT,wakeUp:CT,getIsAwake:()=>mu,wave:fm},IT=Xa.beigeLight.clone().convertLinearToSRGB(),LT=new be("rgb(215, 194, 169)"),DT=()=>{NT()},NT=()=>{const r=Ge.items["room-model"],e=Ge.items["room-shadow-texture"];e.flipY=!1;const t=r.scene.children.find(n=>n.name==="shadow-catcher");t&&(t.material=cm(),t.onBeforeRender=()=>{t.material.uniforms.uTexture.value=e,t.material.uniforms.uColorBackground.value=IT,t.material.uniforms.uColorShadow.value=LT},t.renderOrder=-1e3,Xt.group.add(t))},UT=()=>{},OT={init:DT,destroy:UT},FT=1.8,pm={value:!Ci("introWave")},ma={x:{max:-.7,min:-.9},z:{max:-.28,min:-.6}},mm=new I(0,0,0),qi=new I(0,0,0);let Qr=null;const kT=r=>{Qr=r,mm.copy(Qr.position),W.ticker.add(gm)},gm=()=>{if(!Qr||!pm.value||_t.hero<.95)return;const r=vn.getRightHandBone();r&&(r.getWorldPosition(qi),Xt.group.worldToLocal(qi),!(qi.y>FT)&&(qi.x<ma.x.min||qi.x>ma.x.max||qi.z<ma.z.min||qi.z>ma.z.max||(Qr.position.copy(qi),Qr.position.y=mm.y,Qr.position.z-=.15)))},BT=()=>{W.ticker.remove(gm)},pd={init:kT,destroy:BT,enabled:pm},xm=new Un(1,1);var zT=`varying vec2 vUv;
varying float vAlpha;

uniform float uProgress;

#define TOTAL_COLS 4.
#define TOTAL_ROWS 4.
#define FRAME_X 0.
#define FRAME_Y 0.
#define SCALE 0.5

void main() {
    mat4 spriteViewMatrix = modelViewMatrix;

    spriteViewMatrix[0][0] = 1.0 * SCALE;
    spriteViewMatrix[0][1] = 0.0;
    spriteViewMatrix[0][2] = 0.0;

    spriteViewMatrix[1][0] = 0.0;
    spriteViewMatrix[1][1] = 1.0 * SCALE;
    spriteViewMatrix[1][2] = 0.0;

    vec3 transformed = position;

    transformed.y += .75 * uProgress;
    transformed.z += .75 * uProgress;

    gl_Position = projectionMatrix * spriteViewMatrix * vec4(transformed, 1.0);

    
    vUv = uv;
    vUv.x = (uv.x + FRAME_X) / TOTAL_COLS;
    vUv.y = (uv.y + (TOTAL_ROWS - 1.0 - FRAME_Y)) / TOTAL_ROWS;

    
    float fadeIn = smoothstep(0.0, 0.25, uProgress);   
    float fadeOut = smoothstep(1.0, 0.99, uProgress);  
    vAlpha = fadeIn * fadeOut;
}`,VT=`varying vec2 vUv;
varying float vAlpha;

uniform sampler2D uTexture;

void main() {
    vec4 color = texture2D(uTexture, vUv);

    gl_FragColor = vec4(color.rgb, vAlpha * color.a);
}`;let $i=null,ir=null;const HT=()=>{GT()},GT=()=>{if($i)return;const r=Ge.items["icon-spritesheet"];r.colorSpace=St,r.generateMipmaps=!1,r.minFilter=Ut,r.magFilter=Ut,ir=new ht({vertexShader:zT,fragmentShader:VT,transparent:!0,uniforms:{uTexture:{value:r},uProgress:{value:0}}}),$i=new At(xm,ir),$i.visible=!1,$i.position.set(-1,3.25,2.5),Xt.group.add($i)},WT=()=>{if(!ir||!ir.uniforms.uProgress)return;const r=W.timeline();r.set($i,{visible:!0},0),r.fromTo(ir.uniforms.uProgress,{value:0},{value:1,duration:2,ease:"power4.out"},0),r.set($i,{visible:!1}),$n("notification")},qT=()=>{!ir||!ir.uniforms.uProgress||(W.killTweensOf(ir.uniforms.uProgress),W.killTweensOf($i))},_m={init:HT,destroy:qT,show:WT};var XT=`varying vec2 vUv;
varying float vAlpha;

uniform float uProgress;

#define TOTAL_COLS 4.
#define TOTAL_ROWS 4.
#define FRAME_X 2.
#define FRAME_Y 0.
#define SCALE 0.35

void main() {
    mat4 spriteViewMatrix = modelViewMatrix;

    float scale = SCALE * (0.6 + uProgress * 0.4);

    spriteViewMatrix[0][0] = 1.0 * scale;
    spriteViewMatrix[0][1] = 0.0;
    spriteViewMatrix[0][2] = 0.0;

    spriteViewMatrix[1][0] = 0.0;
    spriteViewMatrix[1][1] = 1.0 * scale;
    spriteViewMatrix[1][2] = 0.0;

    vec3 transformed = position;

    transformed.x += .2 * uProgress;
    transformed.y += 1.5 * uProgress;
    transformed.z += .3 * uProgress;
    
    gl_Position = projectionMatrix * spriteViewMatrix * vec4(transformed, 1.0);

    
    vUv = uv;
    vUv.x = (uv.x + FRAME_X) / TOTAL_COLS;
    vUv.y = (uv.y + (TOTAL_ROWS - 1.0 - FRAME_Y)) / TOTAL_ROWS;

    
    float fadeIn = smoothstep(0.0, 0.25, uProgress);   
    float fadeOut = smoothstep(1.0, 0.99, uProgress);  
    vAlpha = fadeIn * fadeOut;
}`,YT=`varying vec2 vUv;
varying float vAlpha;

uniform sampler2D uTexture;

void main() {
    vec4 color = texture2D(uTexture, vUv);
    
    gl_FragColor = vec4(color.rgb, vAlpha * color.a);
}`;let oi=null,ai=null,sc=!1,Ki=null,En=null,ii=null,Af=!1;const $T=(r,e)=>{oi=r,Ki=e,!Af&&(Af=!0,oi.add(Ki.left),oi.add(Ki.right),KT(),ai=new Kn().setFromObject(oi),ai.onClick=jT,ai.hoverSound="hover",Di.boxesToCheck.push(ai))},KT=()=>{if(!oi)return;const r=Ge.items["icon-spritesheet"];r.colorSpace=St,r.generateMipmaps=!1,r.minFilter=Ut,r.magFilter=Ut,ii=new ht({vertexShader:XT,fragmentShader:YT,transparent:!0,uniforms:{uTexture:{value:r},uProgress:{value:0}}}),En=new At(xm,ii),En.position.copy(oi.position),En.position.x+=.1,En.position.y+=.4,En.position.z+=.1,En.visible=!1,Xt.group.add(En)},jT=()=>{if(sc||!oi||!Ki)return;sc=!0;const r=W.timeline();$n("bird"),r.add(()=>{sc=!1},.8),r.to(oi.position,{y:2,duration:.4,ease:"power2.out",yoyo:!0,repeat:1},0),r.to(Ki.left.rotation,{x:.4,duration:.1,repeat:7,ease:"power2.out",yoyo:!0},0),r.to(Ki.left.position,{y:.05,duration:.1,repeat:7,ease:"power2.out",yoyo:!0},0),r.to(Ki.right.rotation,{x:-.4,duration:.1,repeat:7,ease:"power2.out",yoyo:!0},0),r.to(Ki.right.position,{y:.05,duration:.1,repeat:7,ease:"power2.out",yoyo:!0},0),En&&ii&&ii.uniforms.uProgress&&(r.set(ii.uniforms.uProgress,{value:0},0),r.set(En,{visible:!0},0),r.to(ii.uniforms.uProgress,{value:1,duration:.8,ease:"power2.out"},0),r.set(ii.uniforms.uProgress,{value:1}))},ZT=()=>{if(!(!oi||!ai)&&(ai.setFromObject(oi),ai.expandByScalar(.15),En&&ii&&ii.uniforms.uProgress)){const r=ii.uniforms.uProgress.value;r<=.001||r>=.999?En.visible=!1:En.visible=!0}},JT=()=>{ai&&Di.boxesToCheck.splice(Di.boxesToCheck.indexOf(ai),1),ai=null},md={init:$T,tick:ZT,destroy:JT};var QT=`varying vec2 vUv;
varying float vAlpha;

uniform sampler2D uTexture;
uniform float uOpacity;

void main() {
    vec4 textureColor = texture2D(uTexture, vUv);
    float alpha = vAlpha * textureColor.a * uOpacity;

    gl_FragColor = vec4(textureColor.rgb, alpha);
}`,e3=`attribute float aIndex;

varying vec2 vUv;
varying float vAlpha;

uniform sampler2D uTexture;
uniform float uTime;

#define TOTAL_COLS 4.
#define TOTAL_ROWS 4.
#define FRAME_X 0.
#define FRAME_Y 3.
#define SCALE 0.4
#define PI 3.14159

vec2 rotate2D(vec2 pos, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(c * pos.x - s * pos.y, s * pos.x + c * pos.y);
}

void main() {
    mat4 spriteViewMatrix = modelViewMatrix;

    float progress = fract(uTime * 0.15 + aIndex);

    float scale = SCALE * (1.0 - progress * 0.4);

    spriteViewMatrix[0][0] = 1.0 * scale;
    spriteViewMatrix[0][1] = 0.0;
    spriteViewMatrix[0][2] = 0.0;

    spriteViewMatrix[1][0] = 0.0;
    spriteViewMatrix[1][1] = 1.0 * scale;
    spriteViewMatrix[1][2] = 0.0;

    vec3 transformed = position;

    vec2 pos = position.xy;
    float rotationAngle = sin(progress * PI * 6.0) * PI * 0.1;
    pos = rotate2D(pos, rotationAngle);
    transformed.xy = pos;

    transformed.x += progress * 2.5;
    transformed.y += progress * 6.;

    gl_Position = projectionMatrix * spriteViewMatrix * vec4(transformed, 1.0);

    
    vUv = uv;
    vUv.x = (uv.x + FRAME_X) / TOTAL_COLS;
    vUv.x += 0.25 * (aIndex * 3.);
    vUv.y = (uv.y + (TOTAL_ROWS - 1.0 - FRAME_Y)) / TOTAL_ROWS;

    
    float fadeIn = smoothstep(0.0, 0.15, progress);   
    float fadeOut = smoothstep(1.0, 0.7, progress);  
    vAlpha = fadeIn * fadeOut;
}`;let Ti=null,Mf=null,Tf=null;const wf=3,Xs={uTime:{value:0},uOpacity:{value:0}},t3=r=>{W.ticker.add(vm),n3(r)},n3=r=>{if(Ti)return;const e=Ge.items["icon-spritesheet"],t=[];for(let n=0;n<wf;n++){const i=new Un(1,1),s=n/wf,o=i.getAttribute("position").count,l=new Float32Array(o).fill(s);i.setAttribute("aIndex",new it(l,1)),t.push(i)}Mf=ll(t,!1),Tf=new ht({vertexShader:e3,fragmentShader:QT,depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{uTexture:{value:e},...Xs}}),Ti=new At(Mf,Tf),Ti.renderOrder=-1,Ti.position.set(r.x-.4,r.y+.4,r.z+.2),Xt.group.add(Ti)},vm=()=>{if(!Ti)return;if(_t.hero<.001){Ti.visible=!1;return}else Ti.visible=!0;const e=W.ticker.deltaRatio(60),t=an.value?1:0,n=t===1?.02:.1;Xs.uOpacity.value=ls(Xs.uOpacity.value,t,n*e),Xs.uOpacity.value<.01&&(Ti.visible=!1),Xs.uTime.value+=e/60},i3=()=>{W.ticker.remove(vm)},ym={init:t3,destroy:i3};let Xi=null,li=null;const r3=()=>{an.value=!an.value,$n("click")},s3=r=>{Xi=r,Xt.group.add(Xi),Ci("sounds")&&(li=new Kn().setFromObject(Xi),li.onClick=r3,li.hoverSound="hover",Di.boxesToCheck.push(li)),ym.init({x:Xi.position.x,y:Xi.position.y,z:Xi.position.z})},o3=()=>{!Xi||!li||(li.setFromObject(Xi),li.expandByScalar(.15))},a3=()=>{li&&Di.boxesToCheck.splice(Di.boxesToCheck.indexOf(li),1),li=null,ym.destroy()},gd={init:s3,tick:o3,destroy:a3};function l3(r){const n=new ht({uniforms:{uPortrait:{value:Ge.items["frame-portrait"]},uCrop:{value:new ge(.59,.5098641765704583)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uPortrait;
      uniform vec2 uCrop;
      varying vec2 vUv;
      void main() {
        vec2 corner = abs(vUv - 0.5) - vec2(0.431, 0.420);
        float insetDistance = length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0);
        if (insetDistance > 0.069) discard;
        vec3 photo = texture2D(uPortrait, (vUv - 0.5) * uCrop + vec2(0.50, 0.60)).rgb;
        float edgeShade = mix(0.68, 1.0, 1.0 - smoothstep(0.027, 0.069, insetDistance));
        gl_FragColor = vec4(photo * vec3(0.94, 0.93, 0.92) * edgeShade, 1.0);
        #include <colorspace_fragment>
      }
    `}),i=new At(new Un(1.178,1.018),n);i.name="framed-portrait",i.position.set(-2.599,3.265,-.66),i.rotation.y=Math.PI/2,r.add(i)}const Ya=new _n,bm=new Sn;let Jt=null;const c3=()=>{W.ticker.add(Sm),u3(),OT.init(),_d.init(),_m.init(),Jt?.mouse&&pd.init(Jt.mouse),Jt?.penguin&&md.init(Jt.penguin,{left:Jt["penguin-wing-left"],right:Jt["penguin-wing-right"]}),Jt?.music&&gd.init(Jt.music)},u3=()=>{if(Jt)return;const r=Ge.items["room-model"],e=r.scene.children.find(t=>t.name==="penguin");Jt={blackboard:r.scene.children.find(t=>t.name==="blackboard"),carpet:r.scene.children.find(t=>t.name==="carpet"),chair:r.scene.children.find(t=>t.name==="chair"),frame:r.scene.children.find(t=>t.name==="frame"),mouse:r.scene.children.find(t=>t.name==="mouse"),music:r.scene.children.find(t=>t.name==="music"),plant:r.scene.children.find(t=>t.name==="plant"),room:r.scene.children.find(t=>t.name==="room"),shelf:r.scene.children.find(t=>t.name==="shelf"),penguin:e,"penguin-wing-left":e.children.find(t=>t.name==="penguin-wing-left"),"penguin-wing-right":e.children.find(t=>t.name==="penguin-wing-right")},Object.values(Jt).forEach(t=>{if(!t)return;const n=cT();t.material=n,Ya.add(t),t.name==="carpet"&&(t.renderOrder=-10,t.onBeforeRender=()=>{n.depthWrite=!1},t.onAfterRender=()=>{n.depthWrite=!0})}),Jt.frame&&l3(Jt.frame),ar.instance.add(Ya)},Sm=()=>{Ya.visible=_t.hero>.001,Jt?.chair&&Jt.chair.rotation.copy(bm),md.tick(),gd.tick()},d3=()=>{W.ticker.remove(Sm),_d.destroy(),pd.destroy(),md.destroy(),gd.destroy()},Xt={init:c3,destroy:d3,group:Ya,chairScrollRotation:bm};var h3=`uniform sampler2D uTexture;
uniform float uScrollDepth;
uniform float uMessageIntensity;

varying vec2 vUv;
varying float vScrollIntensity;
varying float vMessageIntensity;

void main() {
    vec2 scrollUv = vec2(vUv.x, vUv.y + uScrollDepth * vScrollIntensity);
    vec4 color = texture2D(uTexture, scrollUv);

    vec2 messageUv = vec2(vUv.x, vUv.y + 0.5);
    vec4 messageColor = texture2D(uTexture, messageUv);

    color = mix(color, messageColor, vMessageIntensity * messageColor.a * uMessageIntensity);

    gl_FragColor = vec4(color.rgb, 1.0);
}`,f3=`attribute float scrollIntensity;
attribute float messageIntensity;

varying vec2 vUv;
varying float vScrollIntensity;
varying float vMessageIntensity;

void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

    vUv = uv;
    vScrollIntensity = scrollIntensity;
    vMessageIntensity = messageIntensity;
}`;let gu=null,$a=null,Ka=null,no=null,io=null;const xd={uScrollDepth:{value:0},uMessageIntensity:{value:0}},p3=()=>{m3(),Am()},m3=()=>{const r=Ge.items["room-model"],e=r.scene.children.find(c=>c.name==="desktop-plane-0"),t=r.scene.children.find(c=>c.name==="desktop-plane-1");e.geometry.translate(e.position),t.geometry.translate(t.position);const n=new Float32Array(e.geometry.attributes.position.count).fill(1),i=new Float32Array(t.geometry.attributes.position.count).fill(0);e.geometry.setAttribute("scrollIntensity",new it(n,1)),t.geometry.setAttribute("scrollIntensity",new it(i,1));const s=new Float32Array(e.geometry.attributes.position.count).fill(0),o=new Float32Array(t.geometry.attributes.position.count).fill(1);e.geometry.setAttribute("messageIntensity",new it(s,1)),t.geometry.setAttribute("messageIntensity",new it(o,1)),Ka=ll([e.geometry,t.geometry]);const l=Ge.items["desktops-texture"];l.colorSpace=St,l.flipY=!1,l.wrapS=sr,l.wrapT=sr,$a=new ht({fragmentShader:h3,vertexShader:f3,uniforms:{uTexture:{value:l},...xd}}),gu=new At(Ka,$a),Xt.group.add(gu)},Am=()=>{io&&io.kill(),io=W.delayedCall(Math.random()*2+3,()=>{if(Am(),_t.hero<.95)return;const r=Mr.actions.get("desktop-idle");!r||r.weight<.95||vd.getIsActive()||(xu(),Math.random()<=.33&&W.delayedCall(.6,()=>{_t.hero<.2||!r||r.weight<.95||xu()}))})},xu=()=>{const r=Math.random()*-.5+.25;W.to(xd.uScrollDepth,{value:r,duration:1}),$n("mouseWheel")},g3=()=>{no&&no.kill(),no=W.fromTo(xd.uMessageIntensity,{value:1},{value:0,duration:1,delay:2})},x3=()=>{$a?.dispose(),$a=null,Ka?.dispose(),Ka=null,gu=null,io?.kill(),io=null,no?.kill(),no=null},_d={init:p3,destroy:x3,scroll:xu,showMessage:g3};let ro=null,Ea;const _u={value:!1},_3=7,v3=()=>{y3(),bt.on("show",To),W.ticker.add(Mm)},To=()=>{Ea!==void 0&&(Nu("keyboard").stop(Ea),Ea=void 0)},Mm=()=>{_t.hero<.95&&To()},y3=()=>{const{actions:r}=Mr,e=r.get("left-desktop"),t=r.get("desktop-idle");if(!e||!t)return;const n=e.getClip();ro&&ro.kill();const i=()=>Math.floor(_3+Math.random()*6+n.duration),s=()=>{const o=i();if(W.delayedCall(o,s),_t.hero<.95||!bt.visible)return;const l=W.timeline({duration:n.duration+.2,onComplete:()=>{Mr.play("desktop-idle",.3),_u.value=!1}});_u.value=!0,l.add(()=>{Mr.play("left-desktop",.3)},.2),To(),l.add(()=>{_t.hero>=.95&&bt.visible&&(Ea=$n("keyboard"))},1.6),_d.showMessage(),_m.show()};ro=W.context(()=>{const o=i();W.delayedCall(o,s)})},b3=()=>{ro?.kill(),ro=null,To(),W.ticker.remove(Mm),bt.off("show",To)},vd={init:v3,destroy:b3,getIsActive:()=>_u.value};var S3=`#include <skinning_pars_vertex>
varying float vModelProgress;

float getModelProgress(vec3 position) {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    float modelProgress = (worldPosition.y + 0.2) / 4.7;
    return modelProgress;
}

varying vec3 vNormal;
varying vec3 vViewPosition;

void main() {
    #include <skinbase_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>

    #include <project_vertex>

    vec4 worldPosition = modelMatrix * vec4(transformed, 1.0);

    vec4 skinnedNormal = vec4(0.0);
    skinnedNormal += boneMatX * vec4(normal, 0.0) * skinWeight.x;
    skinnedNormal += boneMatY * vec4(normal, 0.0) * skinWeight.y;
    skinnedNormal += boneMatZ * vec4(normal, 0.0) * skinWeight.z;
    skinnedNormal += boneMatW * vec4(normal, 0.0) * skinWeight.w;

    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = viewPosition.xyz;
    vNormal = skinnedNormal.xyz;

    vModelProgress = getModelProgress(transformed);
}`,A3=`varying float vModelProgress;

uniform float uProgress;

#define SMOOTH_WIDTH 0.002

float getProgress() {
    float s = smoothstep(uProgress, uProgress + SMOOTH_WIDTH, vModelProgress);
    
    return mix(s, 1.0, step(uProgress, 0.0));
}
uniform float uAmbientStrength;

#define AMBIENT_COLOR vec3(0.,0.016,0.063)

vec3 applyAmbient(vec3 color) {
    return color + AMBIENT_COLOR * uAmbientStrength;
}

uniform sampler2D uMatcap;
uniform float uSkinTone;

varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vNormal;

void main() {
    vec3 viewDir = normalize(vViewPosition);

    vec3 x = normalize(vec3(viewDir.z, 0.0, -viewDir.x));
    vec3 y = cross(viewDir, x);
    vec2 uv = vec2(dot(x, vNormal), dot(y, vNormal)) * 0.495 + 0.5;

    vec3 matcapColor = texture2D(uMatcap, uv).rgb;
    matcapColor *= mix(vec3(1.0), vec3(0.89, 0.77, 0.70), uSkinTone);

    float progress = getProgress();

    matcapColor = applyAmbient(matcapColor);

    gl_FragColor = vec4(matcapColor, progress);
}`,M3=`#include <skinning_pars_vertex>
varying float vModelProgress;

float getModelProgress(vec3 position) {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    float modelProgress = (worldPosition.y + 0.2) / 4.7;
    return modelProgress;
}

varying vec2 vUv;

void main() {
    #include <skinbase_vertex>
    #include <begin_vertex>
    #include <skinning_vertex>

    #include <project_vertex>

    vModelProgress = getModelProgress(transformed);
    vUv = uv;
}`,T3=`varying float vModelProgress;

uniform float uProgress;

#define SMOOTH_WIDTH 0.002

float getProgress() {
    float s = smoothstep(uProgress, uProgress + SMOOTH_WIDTH, vModelProgress);
    
    return mix(s, 1.0, step(uProgress, 0.0));
}\r
uniform float uAmbientStrength;

#define AMBIENT_COLOR vec3(0.,0.016,0.063)

vec3 applyAmbient(vec3 color) {
    return color + AMBIENT_COLOR * uAmbientStrength;
}

uniform sampler2D uHeadTexture;\r
uniform vec2 uHeadTextureSize;

varying vec2 vUv;

void main() {\r
    vec4 tex = texture2D(uHeadTexture, vUv);

    float progress = getProgress();

    float skin = smoothstep(0.57, 0.79, tex.r) * smoothstep(0.34, 0.58, tex.g);\r
    float hairLight = dot(tex.rgb, vec3(0.299, 0.587, 0.114));\r
    vec3 darkHair = hairLight * vec3(0.34, 0.37, 0.41);\r
    vec3 warmSkin = tex.rgb * vec3(0.89, 0.77, 0.70);\r
    gl_FragColor = vec4(applyAmbient(mix(darkHair, warmSkin, skin)), progress);\r
}`;let gn=null,Tm=null;const w3={value:0},wm=new I,Em=new Sn,ji=new _n,Zi={uProgress:{value:0},uAmbientStrength:{value:0}},E3=new I(0,-13,0),C3=new Sn(0,-Math.PI,0),R3=()=>{L3(),Mr.init(),Po.init(),vd.init(),W.ticker.add(Cm)},P3=r=>{if(r==="face")return Po.getMaterial();if(r==="head"){const t=Ge.items["head-texture"];return t.flipY=!1,t.colorSpace=St,t.generateMipmaps=!1,new ht({vertexShader:M3,fragmentShader:T3,transparent:!0,uniforms:{uHeadTexture:{value:t},...Zi}})}const e=Ge.items["matcap-black"];return e.colorSpace=St,e.generateMipmaps=!1,new ht({vertexShader:S3,fragmentShader:A3,transparent:!0,uniforms:{uMatcap:{value:e},uSkinTone:{value:r==="skin"?1:0},...Zi}})},I3=r=>{let e=null;return r.name==="black"?e=Ge.items["matcap-black"]:r.name==="gray"?e=Ge.items["matcap-gray"]:r.name==="skin"?e=Ge.items["matcap-skin"]:r.name==="white"&&(e=Ge.items["matcap-white"]),e?(e.colorSpace=St,r.userData.matcap=e,!0):!1},L3=()=>{if(gn)return;const r=Ge.items["avatar-model"];gn=rm(r.scene.children[0]),gn.frustumCulled=!1,gn.traverse(t=>{if(t instanceof At){const n=P3(t.name);if(!n)return;t.material=n,t.frustumCulled=!1,t.renderOrder=t.name==="face"?25:24,I3(t)&&(t.onBeforeRender=()=>{t.material.uniforms.uMatcap.value=t.userData.matcap})}});const e=gn.getObjectByName("brain");e&&gn.remove(e),gn.rotation.z=0,ji.add(gn),Tm=gn.getObjectByName("bone-right-hand"),ar.instance.add(ji)},Cm=()=>{if(Mr.update(),_t.contact>.001){ji.position.copy(E3),ji.rotation.copy(C3),Zi.uProgress.value=0,Zi.uAmbientStrength.value=0,ji.visible=!0;return}ji.position.copy(wm),ji.rotation.copy(Em),Zi.uProgress.value=Ui.value*1.1-.1,Zi.uAmbientStrength.value=Ot.about.in,gn&&(Zi.uProgress.value>.999&&_t.contact>.99?gn.visible=!1:gn.visible=!0)},D3=()=>{Po.destroy(),vd.destroy(),W.ticker.remove(Cm)},vn={init:R3,destroy:D3,getMesh:()=>gn,getRightHandBone:()=>Tm,tIdleIntensity:w3,waypointsPosition:wm,waypointsRotation:Em,uniforms:Zi,transform:ji},Io=r=>{const e=W.matchMedia();return e.add({isMobile:`(max-width: ${Yn.md-1}px)`,isDesktop:`(min-width: ${Yn.md}px)`,isLandscape:"(min-aspect-ratio: 1)"},t=>{const{conditions:n}=t;return r(t,n)}),e};var N3=`varying float vLightY;
varying float vWave;

uniform float uTime;
uniform float uProgress;

void main() {

  vec3 transformed = position;
  

  gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);

  
  float waveX = sin(position.x * 10.0 + uTime * 2.0);
  float waveZ = sin(position.z * 10.0 + uTime * 2.5);
  float wave = (waveX + waveZ) * 0.5 * .2;
  vWave = wave * -1.;
  vLightY = position.y * (2. - uProgress) * 0.5 - wave;
}`,U3=`varying float vLightY;
varying float vWave;

uniform float uProgress;

#define COLOR vec3(0.1,0.808,1.)

void main() {
  
  float waveOpacity = 1.0 - smoothstep(0.0, 0.25, vWave);
  gl_FragColor = vec4(COLOR, (1. - vLightY) * 0.3 * waveOpacity * uProgress);
}`;let os=null;const O3={uTime:{value:0},uProgress:{value:0}},F3=r=>{os||(os=new ht({transparent:!0,side:Rn,depthWrite:!1,depthTest:!1,vertexShader:N3,fragmentShader:U3,uniforms:O3}),r.material=os,W.ticker.add(Rm))},Rm=()=>{os&&(os.uniforms.uTime.value=W.ticker.time,os.uniforms.uProgress.value=Ui.value)},k3=()=>{W.ticker.remove(Rm)},Pm={init:F3,destroy:k3};var B3=`varying vec2 vUv;
varying vec3 vPosition;

uniform float uProgress;

void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    
    vPosition = position;
    vUv = uv;
}`,z3=`varying vec2 vUv;
varying vec3 vPosition;

uniform sampler2D uDiffuseMap;
uniform float uProgress;

#define COLOR_TOP vec3(0.,0.38,0.69)
#define COLOR_CYAN vec3(0.27, 1.0, 1.0)

#define SHADOW_START -0.4
#define SHADOW_END 0.
#define SHADOW_COLOR vec3(.0, 0., 0.1)
#define SHADOW_OPACITY 0.5

#define RADIUS 2.11

#define INNER_RADIUS 0.435
#define OUTER_RADIUS 0.455
#define RING_WIDTH 0.005
#define RIGHT_BLOOM_WIDTH 0.045

void main() {

    vec4 diffuse = texture2D(uDiffuseMap, vUv);

    
    float dist = length(vPosition.xz) / RADIUS;

    
    float ring = smoothstep(INNER_RADIUS, INNER_RADIUS + RING_WIDTH, dist) * 
                smoothstep(OUTER_RADIUS + RING_WIDTH, OUTER_RADIUS, dist);
    float ringBloom = smoothstep(INNER_RADIUS, INNER_RADIUS + RIGHT_BLOOM_WIDTH, dist) *
                smoothstep(OUTER_RADIUS + RIGHT_BLOOM_WIDTH, OUTER_RADIUS, dist);
    ring += ringBloom * 0.5;

    float centerCircle = smoothstep(0.4, 0.1, dist);
    ring += centerCircle * 0.5;
    ring = min(1., ring);

    float shadow = smoothstep(SHADOW_END, SHADOW_START, vPosition.y);

    
    vec3 color = mix(diffuse.rgb, COLOR_CYAN, ring * (0.1 + 0.9 * uProgress));
    color = mix(color, SHADOW_COLOR, shadow * SHADOW_OPACITY);

    gl_FragColor = vec4(color, 1.0);
}`;let so=null,ja=null;const Ef={uDiffuseMap:{value:null},uProgress:{value:0}},V3=(r,e)=>{ja=e;const t=Ge.items["diffuse-map"];t.colorSpace=St,t.generateMipmaps=!1,t.flipY=!1,Ef.uDiffuseMap.value=t,so=new ht({transparent:!0,vertexShader:B3,fragmentShader:z3,uniforms:Ef}),r.material=so,ja.material=so,W.ticker.add(Im)},Im=()=>{so&&(so.uniforms.uProgress.value=Ui.value,ja&&(ja.visible=bt.isLandscape))},H3=()=>{W.ticker.remove(Im)},Lm={init:V3,destroy:H3};var G3=`attribute float offset;
attribute float angle;
attribute float radius;
attribute float speed;
attribute vec2 drift;
attribute vec3 noiseOffset;
attribute float size;

varying vec3 vColor;
varying float vAlpha;

uniform float uTime;
uniform float uScaleMultiplier;

#define BOTTOM_RADIUS .4
#define TOP_RADIUS 2.0
#define CONE_HEIGHT 5.0
#define SPEED 0.1

float noise(float x) {
  return sin(x) * 0.5 + sin(x * 2.3) * 0.3 + sin(x * 4.7) * 0.2;
}

void main() {
  
  float t = mod((uTime * SPEED * speed + offset), 4.0) / 4.0;
  
  
  float yNoise = noise(uTime * 0.5 + noiseOffset.y) * 0.1;
  float y = t * CONE_HEIGHT + yNoise;
  
  
  float currentRadius = mix(BOTTOM_RADIUS, TOP_RADIUS, t);
  
  
  float radiusNoise = noise(uTime * 0.3 + noiseOffset.y * 0.5) * 0.08;
  currentRadius += radiusNoise;
  
  
  float currentDist = (radius / BOTTOM_RADIUS) * currentRadius;
  
  
  float angleVariation = noise(uTime * 0.4 + noiseOffset.x) * 0.25;
  float organicAngle = angle + angleVariation;
  
  
  float xNoise = noise(uTime * 0.6 + noiseOffset.x) * 0.2;
  float zNoise = noise(uTime * 0.7 + noiseOffset.z) * 0.2;
  
  
  vec3 pos;
  pos.x = cos(organicAngle) * currentDist + drift.x * t + xNoise;
  pos.y = y;
  pos.z = sin(organicAngle) * currentDist + drift.y * t + zNoise;
  
  float baseSize = 0.2;
  float particleSize = baseSize * size;
  
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = particleSize * uScaleMultiplier * (300.0 / -mvPosition.z);
  gl_Position = projectionMatrix * mvPosition;
  
  
  
  
  
  float fadeIn = smoothstep(0.0, 0.1, t);
  float fadeOut = 1.0 - smoothstep(0.9, 1.0, t);
  float alpha = fadeIn * fadeOut;
  
  vColor = color;
  vAlpha = alpha * 0.3;
}`,W3=`varying vec3 vColor;
varying float vAlpha;

void main() {
  
  vec2 center = gl_PointCoord - vec2(0.5);
  float dist = length(center);
  
  if (dist > 0.5) {
    discard;
  }
  
  
  float alpha = (1.0 - smoothstep(0.0, 0.5, dist)) * vAlpha;
  
  gl_FragColor = vec4(vColor, alpha);
}`;let Yt=null,Za=null,vu=!0,Dm=!1;const q3=new I,X3=r=>{Yt||(Za=r,Yt=new ZS({canvas:Za,antialias:!0,alpha:!1}),W.ticker.add(Nm),Ft.on("resize",Cf),Cf())},Y3=()=>{if(!Yt)throw new Error("Renderer not initialized");return Yt},Cf=()=>{Yt&&(Yt.setSize(Ft.width,Ft.height,!1),Yt.setPixelRatio(Ft.pixelRatio))},Nm=()=>{const r=!Nn.instance.position.equals(q3)&&Dm;if(Za&&r!==vu&&(Za.style.visibility=r?"visible":"hidden",vu=r),!Yt||!r)return;_t.about>.001&&lr.render();const e=_t.contact>.001?Xa.beigeDark:Xa.beigeLight;Yt.setClearColor(e),Yt.render(ar.instance,Nn.instance)},$3=async()=>{await Promise.all([Rf(Nn.instance,ar.instance),Rf(Nn.instance,lr.scene)])},K3=r=>{Dm=r},Rf=async(r,e)=>{if(!Yt){console.error("Renderer not initialized");return}return new Promise(async t=>{if(!Yt)return;const n=[],i=[];e.traverse(s=>{s.visible===!1&&(n.push(s),s.visible=!0),s.frustumCulled===!0&&(i.push([s,s.frustumCulled]),s.frustumCulled=!1)}),Yt.compile(e,r),n.forEach(s=>s.visible=!1),i.forEach(([s,o])=>{s.frustumCulled=o}),lr.render(),t()})},j3=()=>{Yt&&(Yt.dispose(),W.ticker.remove(Nm),Yt=null,vu=!0)},Lo={init:X3,destroy:j3,getInstance:Y3,compile:$3,setIsActive:K3},yd=new or(window.innerWidth,window.innerHeight,{samples:0,depthBuffer:!1,stencilBuffer:!1}),bd=new _p;bd.add(Nn.parallaxGroup);const Z3=()=>{Ft.on("resize",yu),yu()},J3=()=>{const r=Lo.getInstance();r.setRenderTarget(yd),r.setClearColor("#0169b4"),r.render(bd,Nn.instance),r.setRenderTarget(null)},Q3=()=>{Ft.off("resize",yu)},yu=()=>{const{width:r,height:e,pixelRatio:t}=Ft;yd.setSize(r*t,e*t)},lr={render:J3,scene:bd,init:Z3,instance:yd,destroy:Q3};let Kr=null,oo=null;const ew={uTime:{value:0},uScaleMultiplier:{value:1}},Jn=50,tw=()=>{if(Kr)return;const r=new An,e=new Float32Array(Jn*3),t=new Float32Array(Jn*3),n=new Float32Array(Jn),i=new Float32Array(Jn),s=new Float32Array(Jn),o=new Float32Array(Jn),l=new Float32Array(Jn*2),c=new Float32Array(Jn*3),u=new Float32Array(Jn),f=new be(.1,.808,1),a=1;for(let d=0;d<Jn;d++){const h=d*3,m=Math.random()*Math.PI*2,x=Math.random()*a;i[d]=m,s[d]=x,e[h]=Math.cos(m)*x,e[h+1]=0,e[h+2]=Math.sin(m)*x,n[d]=Math.random()*4,o[d]=.7+Math.random()*.6;const g=.3;l[d*2]=(Math.random()-.5)*g,l[d*2+1]=(Math.random()-.5)*g,c[d*3]=Math.random()*100,c[d*3+1]=Math.random()*100,c[d*3+2]=Math.random()*100,u[d]=.6+Math.random()*.8;const p=.5+Math.random()*.5,v=f.clone().multiplyScalar(p),_=.05;v.r+=(Math.random()-.5)*_,v.g+=(Math.random()-.5)*_,v.b+=(Math.random()-.5)*_,v.r=Math.max(0,Math.min(1,v.r)),v.g=Math.max(0,Math.min(1,v.g)),v.b=Math.max(0,Math.min(1,v.b)),t[h]=v.r,t[h+1]=v.g,t[h+2]=v.b}r.setAttribute("position",new it(e,3)),r.setAttribute("color",new it(t,3)),r.setAttribute("offset",new it(n,1)),r.setAttribute("angle",new it(i,1)),r.setAttribute("radius",new it(s,1)),r.setAttribute("speed",new it(o,1)),r.setAttribute("drift",new it(l,2)),r.setAttribute("noiseOffset",new it(c,3)),r.setAttribute("size",new it(u,1)),oo=new ht({vertexShader:G3,fragmentShader:W3,uniforms:ew,transparent:!0,depthWrite:!1,vertexColors:!0}),Kr=new Mp(r,oo),Kr.renderOrder=22,Kr.frustumCulled=!1,lr.scene.add(Kr),W.ticker.add(Um)},Um=()=>{oo&&(oo.uniforms.uTime.value=W.ticker.time,oo.uniforms.uScaleMultiplier.value=.75+.25*Ui.value,Kr?.position.copy(Ss.group.position))},nw=()=>{W.ticker.remove(Um)},Om={init:tw,destroy:nw};var iw=`varying vec2 vUv;

uniform float uTime;

void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    
    vUv = uv;
}`,rw=`varying vec2 vUv;
uniform float uTime;
uniform float uOpacity;

#define LINE_WIDTH 0.05
#define WAVE_COUNT 50.0
#define PI 3.14159265359
#define MIN_LINE_STRENGTH 0.1
#define LINE_STRENGTH_SPEED 6.0

#define COLOR vec3(0.3, 1., 1.)

void main() {
    
    float baseStrength1 = smoothstep(LINE_WIDTH, 0.0, abs(vUv.y - 0.25));
    float baseStrength2 = smoothstep(LINE_WIDTH, 0.0, abs(vUv.y - 0.5));
    float baseStrength3 = smoothstep(LINE_WIDTH, 0.0, abs(vUv.y - 0.75));
    
    
    float strengthPattern1 = sin(vUv.x * WAVE_COUNT * 0.5 + uTime * LINE_STRENGTH_SPEED) * 0.5 + 0.5;
    float strengthPattern2 = sin(vUv.x * WAVE_COUNT * 0.5 + uTime * LINE_STRENGTH_SPEED + PI * 0.33) * 0.5 + 0.5;
    float strengthPattern3 = sin(vUv.x * WAVE_COUNT * 0.5 + uTime * LINE_STRENGTH_SPEED + PI * 0.66) * 0.5 + 0.5;
    
    strengthPattern1 = smoothstep(0.0, 0.5, strengthPattern1);
    strengthPattern2 = smoothstep(0.0, 0.5, strengthPattern2);
    strengthPattern3 = smoothstep(0.0, 0.5, strengthPattern3);
    
    
    
    float animatedPart1 = (1.0 - MIN_LINE_STRENGTH) * strengthPattern1;
    float animatedPart2 = (1.0 - MIN_LINE_STRENGTH) * strengthPattern2;
    float animatedPart3 = (1.0 - MIN_LINE_STRENGTH) * strengthPattern3;
    
    
    float multiplier1 = MIN_LINE_STRENGTH + animatedPart1 * uOpacity;
    float multiplier2 = MIN_LINE_STRENGTH + animatedPart2 * uOpacity;
    float multiplier3 = MIN_LINE_STRENGTH + animatedPart3 * uOpacity;
    
    
    float strength = baseStrength1 * multiplier1 + baseStrength2 * multiplier2 + baseStrength3 * multiplier3;
    
    gl_FragColor = vec4(COLOR, strength);
}`;let ao=null,Pf=null,bu=0,oc=0,Su=0,Ar=null;const sw={uTime:{value:0},uOpacity:{value:0}},ow=r=>{Pf=r,ao=new ht({transparent:!0,vertexShader:iw,fragmentShader:rw,uniforms:sw}),Pf.material=ao,bu=window.scrollY,Ia.value&&window.addEventListener("scroll",Fm,{passive:!0}),W.ticker.add(km)},Fm=()=>{const r=window.scrollY,e=Math.abs(r-bu);bu=r,e>0&&(Su=1,Ar&&clearTimeout(Ar),Ar=window.setTimeout(()=>{Su=0,Ar=null},150))},km=()=>{if(!ao)return;ao.uniforms.uTime.value=W.ticker.time,oc=ls(oc,Su,.06);const e=(dc.value>0?dc.value:oc)*.75;ao.uniforms.uOpacity.value=e},aw=()=>{W.ticker.remove(km),Ia.value&&window.removeEventListener("scroll",Fm),Ar&&(clearTimeout(Ar),Ar=null)},Bm={init:ow,destroy:aw};let tn=null;const If=-.2,lw=4.5,ac=.2,Lf=.3,lc=.7,Df=.9,cw=()=>{if(tn)return;const r=new Un(1.5,1);r.rotateX(-Math.PI/2);const e=Ge.items["hologram-plane-texture"];e.colorSpace=St,e.generateMipmaps=!1,e.flipY=!1;const t=new In({map:e,transparent:!0,opacity:1});tn=new At(r,t),tn.renderOrder=24,W.ticker.add(zm)},zm=()=>{if(!tn)return;const r=Ga.uProgress.value,e=If+r*(lw-If);tn.position.y=e+.01;let t=0;r<=ac?t=0:r<=Lf?t=(r-ac)/(Lf-ac):r<=lc?t=1:r<=Df?t=1-(r-lc)/(Df-lc):t=0;let n=1;r<=.5?n=1+r/.5*.5:n=1.5-(r-.5)/.5*.5,tn.scale.x=n,tn.material instanceof In&&(tn.material.opacity=t),tn.visible=t>0},uw=()=>{W.ticker.remove(zm),tn&&(tn.geometry.dispose(),tn.material instanceof In&&tn.material.dispose(),tn=null)},Ca={init:cw,destroy:uw,get mesh(){return tn}};var dw=`attribute float frame;

varying vec2 vUv;
varying vec2 vFrameUv;
varying vec3 vPosition;

#define TOTAL_COLS 4.0
#define TOTAL_ROWS 3.0
#define UV_PADDING 0.01

void main() {
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
    
    vPosition = position;
    vUv = uv;
    
    
    float column = mod(frame, TOTAL_COLS);
    float row = floor(frame / TOTAL_COLS);
    
    
    row = (TOTAL_ROWS - 1.0) - row;
    
    
    float frameWidth = 1.0 / TOTAL_COLS;
    float frameHeight = 1.0 / TOTAL_ROWS;
    float frameLeft = column * frameWidth;
    float frameBottom = row * frameHeight;
    
    
    vec2 paddedUv = uv * (1.0 - UV_PADDING * 2.0) + UV_PADDING;
    
    
    vFrameUv.x = frameLeft + paddedUv.x * frameWidth;
    vFrameUv.y = frameBottom + paddedUv.y * frameHeight;
}`,hw=`varying vec2 vUv;
varying vec2 vFrameUv;
varying vec3 vPosition;

uniform sampler2D uTexture;
uniform vec3 uColor;

void main() {
    vec4 textureColor = texture2D(uTexture, vFrameUv);
    gl_FragColor = vec4(textureColor.rgb * uColor, textureColor.a);
}`;class fw{count;scene;position;scale;renderOrder;color;mesh=null;geometry=null;material=null;frameAttribute=null;currentNumber=0;uniforms={uTexture:{value:null},uColor:{value:new be(1,1,1)}};constructor(e){this.count=e.count,this.scene=e.scene,this.position=e.position,this.scale=e.scale,this.renderOrder=e.renderOrder||22,this.color=e.color||new be(1,1,1),this.uniforms.uColor.value=this.color,this.init(),W.ticker.add(this.tick.bind(this))}init(){this.geometry=new Un(1,1);const e=Ge.items["numbers-bitmap"];e.generateMipmaps=!1,this.uniforms.uTexture.value=e,this.material=new ht({transparent:!0,uniforms:this.uniforms,vertexShader:dw,fragmentShader:hw}),this.mesh=new bp(this.geometry,this.material,this.count),this.mesh.renderOrder=this.renderOrder,this.mesh.scale.set(this.scale,this.scale,this.scale);const t=Math.floor(this.count/2),n=.92,i=new ke;for(let o=0;o<this.count;o++){const l=(o-t)*n;i.makeTranslation(l,0,0),this.mesh.setMatrixAt(o,i)}this.mesh.instanceMatrix.needsUpdate=!0;const s=new Float32Array(this.count);this.frameAttribute=new Fa(s,1),this.geometry.setAttribute("frame",this.frameAttribute),this.mesh.renderOrder=22,this.mesh.position.copy(this.position),this.scene.add(this.mesh)}updateFrames(e){if(!this.frameAttribute||e===this.currentNumber)return;this.currentNumber=e;const n=e.toString().split("").map(Number),i=[];for(let s=0;s<this.count;s++){const o=s-(this.count-n.length);i[s]=o>=0?n[o]:0}for(let s=0;s<this.count;s++)this.frameAttribute.setX(s,i[s]);this.frameAttribute.needsUpdate=!0}tick(){this.mesh&&(this.mesh.visible=bt.isLandscape)}destroy(){W.ticker.remove(this.tick)}}const es=new _n;let Qn=null,bs=null;const pw=()=>{if(Qn)return;const r=Ge.items["lab-model"];Qn={base:r.scene.children.find(e=>e.name==="base"),shine:r.scene.children.find(e=>e.name==="shine"),display:r.scene.children.find(e=>e.name==="display"),electric:r.scene.children.find(e=>e.name==="electric")},Object.values(Qn).forEach(e=>{e.name==="shine"&&(e.renderOrder=30),e.name==="electric"&&(e.renderOrder=25),e.name==="base"&&(e.renderOrder=20),e.name==="display"&&(e.renderOrder=21),es.add(e)}),ar.instance.add(es),Qn?.shine&&Pm.init(Qn.shine),Qn?.base&&Lm.init(Qn.base,Qn.display),Qn?.electric&&Bm.init(Qn.electric),Om.init(),Ca.init(),Ca.mesh&&es.add(Ca.mesh),bs=new fw({count:3,scene:es,position:new I(0,-.23,1.07),scale:.17,renderOrder:22,color:new be("#bae9ff")}),bs.updateFrames(0),W.ticker.add(Vm)},Vm=()=>{if(!bs)return;const r=Math.floor(Ui.value*100);bs.updateFrames(r)},mw=()=>{W.ticker.remove(Vm),Pm.destroy(),Lm.destroy(),Bm.destroy(),Om.destroy(),Ca.destroy(),bs?.destroy(),bs=null,es.clear()},Ss={init:pw,destroy:mw,group:es};let Au=null,lo=null,Mu=null,Tu=null,wu=null;const Ui={value:0},gw=({about:r,tlDescription:e,contentDescription:t,tlServices:n,contentServices:i,tlDetails:s,contentDetails:o,contentProgressCount:l})=>{_w(r),xw(r),bw({about:r,tlDescription:e,contentDescription:t,tlServices:n,contentServices:i,tlDetails:s,contentDetails:o,contentProgressCount:l}),vw(r),yw(r)},xw=r=>{Mu=Io((e,{isLandscape:t})=>{const n=W.timeline({duration:1,scrollTrigger:{trigger:r,start:t?"top bottom":"top 75%",end:"bottom bottom",scrub:!0}}),i={value:!1};n.to(i,{value:!0,duration:0},1),n.fromTo(Ui,{value:0},{value:1,duration:.95,ease:"none"},0)})},_w=r=>{Au=Io((e,{isMobile:t,isLandscape:n})=>{const i=W.timeline({duration:1,scrollTrigger:{trigger:r,start:t?"top bottom":"-=200px bottom",end:"top top",scrub:!0}});i.fromTo(Ot.hero,{out:0},{out:1,ease:"none",duration:1},0),i.fromTo(Xt.chairScrollRotation,{x:0,y:0,z:0},{y:-1.1,duration:.6,ease:"power4.out"},0),i.fromTo(Xt.chairScrollRotation,{x:0,y:0,z:0},{x:-.9,z:-1.3,duration:.6},0),i.fromTo(vn.tIdleIntensity,{value:0},{value:1,duration:.75,ease:"power1.out"},0),i.fromTo(Ot.about,{in:0},{in:1,ease:"none",duration:1},0),i.fromTo(Ot["about-1"],{in:0},{in:1,ease:"none",duration:1},0),i.fromTo(Xt.group.scale,{x:1,y:1,z:1},{x:.85,y:.85,z:.85,duration:1,ease:"none"},0),n?(i.fromTo(Xt.group.position,{x:2,y:0,z:0},{x:4.5,y:5.7,z:0,duration:1,ease:"none"},0),i.fromTo(Xt.group.rotation,{x:0,y:-2.3,z:0},{x:.1,y:-2.3,z:.09,duration:1,ease:"none"},0)):(i.fromTo(Xt.group.position,{x:0,y:0,z:0},{x:0,y:5.4,z:0,duration:1,ease:"none"},0),i.fromTo(Xt.group.rotation,{x:0,y:-2.1,z:0},{x:0,y:-2.1,z:0,duration:1,ease:"none"},0));const{waypointsPosition:s,waypointsRotation:o}=vn;n?(i.fromTo(Ss.group.position,{x:0,y:0,z:6},{x:0,y:0,z:6,duration:1,ease:"power.1out"},0),i.fromTo(s,{x:2,y:0,z:0},{x:0,y:0,z:6,duration:1,ease:"power1.out"},0),i.fromTo(o,{x:0,y:-2.3+Math.PI/2,z:0},{x:0,y:-Math.PI,z:0,duration:1,ease:"power1.out"},0),i.to("#hero-content-inner",{x:"27vw",rotate:4,y:t?"-5vh":"10vh",duration:1,ease:"none"},0)):(i.fromTo(Ss.group.position,{x:0,y:0,z:6},{x:0,y:0,z:6,duration:1,ease:"none"},0),i.fromTo(s,{x:0,y:0,z:0},{x:0,y:0,z:6,duration:1,ease:"power1.out"},0),i.fromTo(o,{x:0,y:-2.1+Math.PI/2,z:0},{x:0,y:-Math.PI,z:0,duration:1,ease:"power1.out"},0))})},vw=r=>{lo=W.timeline({scrollTrigger:{trigger:r,start:"bottom bottom",end:"bottom top",scrub:!0}}),lo.fromTo(Ot.about,{out:0},{out:1,ease:"none",duration:1},0),lo.fromTo(Ot["about-2"],{out:0},{out:1,ease:"none",duration:1},0)},yw=r=>{wu=Io(e=>{const t=W.timeline({duration:1,scrollTrigger:{trigger:r,start:"top top",end:"bottom bottom",scrub:!0}}),n={value:!1};t.to(n,{value:!0,duration:1},0);const i=0,o=(1-i*2)*.95,{waypointsRotation:l}=vn;t.to(l,{x:0,y:-Math.PI,z:0,duration:o,ease:"power1.inOut"},i),t.to(Ot["about-2"],{in:1,duration:o,ease:"power1.inOut"},i),t.to(Ot["about-1"],{out:1,duration:o,ease:"power1.inOut"},i)})},bw=({about:r,tlDescription:e,contentDescription:t,tlServices:n,contentServices:i,tlDetails:s,contentDetails:o,contentProgressCount:l})=>{Tu=Io((c,{isLandscape:u})=>{const f=W.timeline({duration:1,scrollTrigger:{trigger:r,start:u?"top 35%":"top 25%",end:"bottom bottom",scrub:!0}}),a={value:!1};f.to(a,{value:!0,duration:0},1),u?(f.fromTo(o,{opacity:0},{opacity:1,duration:.15,ease:"power1.out"},0),f.add(()=>{s?.play()},0),f.fromTo(t,{opacity:0},{opacity:1,duration:.15,ease:"power1.out"},.4),f.add(()=>{e?.play()},.4),f.fromTo(i,{opacity:0},{opacity:1,duration:.15,ease:"power1.out"},.8),f.add(()=>{n?.play()},.8)):(f.fromTo(t,{opacity:0,y:"10vh"},{opacity:1,y:"0vh",duration:.15,ease:"power1.out"},0),f.to(t,{opacity:0,y:"-10vh",duration:.15,ease:"power1.out"},.6-.075),f.add(()=>{e?.play()},0),f.fromTo(i,{opacity:0,y:"10vh"},{opacity:1,y:"0vh",duration:.15,ease:"power1.out"},.6),f.add(()=>{n?.play()},.6),f.fromTo(l,{opacity:0,y:"10vh"},{opacity:1,y:"0vh",duration:.15,ease:"power1.out"},0))})},Sw=()=>{Au&&Au.revert(),Mu&&Mu.revert(),lo&&lo.revert(),Tu&&Tu.revert(),wu&&wu.revert()},Aw={setup:gw,destroy:Sw};let co=null,uo=null,Ra=null;const Mw=r=>{co=W.timeline({scrollTrigger:{trigger:r,start:"top bottom",end:"bottom bottom",scrub:!0}}),co.fromTo(Ot.contact,{in:0},{in:1,duration:1,ease:"none"},0),uo=W.timeline({scrollTrigger:{trigger:r,start:"bottom bottom",end:"bottom top",scrub:!0}}),uo.fromTo(Ot.contact,{out:0},{out:1,duration:1,ease:"none"},0),Ra=Io((e,{isMobile:t})=>{W.timeline({scrollTrigger:{trigger:r,start:t?"top 10%":"top 15%"}}).call(Mr.wakeUp,[.25])})},Tw=()=>{co&&(co.kill(),co=null),uo&&(uo.kill(),uo=null),Ra&&(Ra.kill(),Ra=null)},ww={setup:Mw,destroy:Tw},Ew=()=>{if(!Ci("introWave"))return;W.timeline().set(pd.enabled,{value:!0},.3)},Cw={play:Ew},Ja={about:Aw,contact:ww};let Qa=!1;const Rw=()=>{Qa||(Xf.init(),Va.init(),Cw.play(),Qa=!0)},Pw=()=>{Qa&&(Xf.destroy(),Va.destroy(),Qa=!1)},cc={init:Rw,destroy:Pw},Iw=Mt({__name:"ProjectedElement",props:{point:{}},setup(r){const e=r,t=pe(null);let n="";const i=()=>{if(!t.value||Ot.about.in===0||Ot.about.out===1)return;const s=bt.isLandscape,{point:o}=e,l=s?Nn.project(o):{x:0,y:0},c=s?`translate(${l.x}px, ${l.y}px)`:"translate(0px, 0px)";c!==n&&(t.value.style.transform=c,n=c)};return un(()=>{W.ticker.add(i)}),Cr(()=>{W.ticker.remove(i)}),(s,o)=>(Se(),Je("div",{ref_key:"wrapperRef",ref:t,class:"projected-element"},[rr(s.$slots,"default",{},void 0,!0)],512))}}),Sd=tt(Iw,[["__scopeId","data-v-39d7536c"]]),Lw={},Dw={width:"256",height:"256",viewBox:"0 0 256 256",fill:"none",xmlns:"http://www.w3.org/2000/svg",overflow:"visible"};function Nw(r,e){return Se(),Je("svg",Dw,[...e[0]||(e[0]=[ee("path",{d:"M127.501 11C77.519 11 37 51.4749 37 101.403C37 123.692 45.1125 144.063 58.5003 159.825L127.501 241L196.5 159.823C209.888 144.063 218 123.69 218 101.4C218.003 51.4749 177.484 11 127.501 11Z",stroke:"var(--icon-color)","stroke-width":"var(--stroke-sm)","vector-effect":"non-scaling-stroke"},null,-1),ee("circle",{cx:"128",cy:"101",r:"15",fill:"var(--icon-color)",stroke:"var(--icon-color)","stroke-width":"var(--stroke-md)","vector-effect":"non-scaling-stroke"},null,-1)])])}const Hm=tt(Lw,[["render",Nw]]),Uw={class:"box-description-content"},Ow={class:"box-description-details"},Fw={class:"box-description-details-location"},kw={class:"box-description-details-location-copy"},Bw={class:"box-description-copy"},zw=Mt({__name:"BoxDescription",emits:["timeline:created"],setup(r,{emit:e}){const t=new I(-.9,2,6.75),n=pe(null),i=pe([]);let s=null;const o=e;Ii(c=>{const u=n.value;u&&(s&&(s.revert(),s=null),s=W.matchMedia(),s.add({isMobile:`(max-width: ${Yn.md-1}px)`,isDesktop:`(min-width: ${Yn.md}px)`},f=>{const{conditions:a}=f,{isMobile:d}=a,h=W.timeline({paused:!0});d?W.set(u,{clipPath:"inset(0% 0% 0% 0%)"}):h.fromTo(u,{clipPath:"inset(0% 0% 0% 100%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:.3,ease:"none"},0);for(let m=0;m<i.value.length;m++){const x=i.value[m];x&&h.add(()=>{x.timeline.restart(!0)},x.delay+.15)}return o("timeline:created",h),()=>{h.kill()}}),c(()=>{s&&(s.revert(),s=null)}))}),Cr(()=>{s&&s.revert()});const l=(c,u)=>{const f=[...i.value,{timeline:c,delay:u}];i.value=f};return(c,u)=>(Se(),Dt(Sd,{point:Ve(t)},{default:$t(()=>[ee("div",{ref_key:"wrapperRef",ref:n,class:"box-description"},[ee("div",Uw,[ee("div",Ow,[u[1]||(u[1]=ee("p",{class:"box-description-details-name"},"Adarsh",-1)),ee("div",Fw,[rt(Hm,{class:"box-description-details-location-icon"}),ee("p",kw,tl(Ve(bn)("germany")),1)])]),u[2]||(u[2]=ee("div",{class:"box-description-line"},null,-1)),ee("div",Bw,[rt(vs,{text:Ve(bn)("about-tagline"),steps:3,duration:.7,"onTimeline:created":u[0]||(u[0]=f=>l(f,0))},null,8,["text"])])])],512)]),_:1},8,["point"]))}}),Vw=tt(zw,[["__scopeId","data-v-f6642f71"]]),Hw={class:"box-services-content"},Gw={class:"box-services-title"},Ww={class:"box-services-list"},qw={class:"box-services-list-item-name"},Xw=Mt({__name:"BoxServices",emits:["timeline:created"],setup(r,{emit:e}){const t=new I(.75,2.75,6.75),n=pe(null),i=pe([]),s=pe([]);let o=null;const l=e;Ii(f=>{const a=n.value;a&&(o&&(o.revert(),o=null),o=W.matchMedia(),o.add({isMobile:`(max-width: ${Yn.md-1}px)`,isDesktop:`(min-width: ${Yn.md}px)`},d=>{const{conditions:h}=d,{isMobile:m}=h,x=W.timeline({paused:!0});m?W.set(a,{clipPath:"inset(0% 0% 0% 0%)"}):x.fromTo(a,{clipPath:"inset(0% 100% 0% 0%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:.4,ease:"none"},0);for(let g=0;g<i.value.length;g++){const p=i.value[g];p&&x.add(()=>{p.timeline.restart(!0)},p.delay+.25)}if(!m&&s.value.length>0){const g=s.value.filter(p=>p!=null);g.length>0&&x.fromTo(g,{opacity:0},{opacity:1,duration:.2,stagger:.1},.3)}else if(m&&s.value.length>0){const g=s.value.filter(p=>p!=null);g.length>0&&W.set(g,{opacity:1})}return l("timeline:created",x),()=>{x.kill()}}),f(()=>{o&&(o.revert(),o=null)}))}),Cr(()=>{o&&o.revert()});const c=(f,a)=>{const d=[...i.value,{timeline:f,delay:a}];i.value=d},u=[{name:"Product-facing APIs"},{name:"Analytics at 26M+ rows"},{name:"Model review and approvals"}];return(f,a)=>(Se(),Dt(Sd,{point:Ve(t)},{default:$t(()=>[ee("div",{ref_key:"wrapperRef",ref:n,class:"box-services"},[ee("div",Hw,[ee("div",Gw,[rt(vs,{text:Ve(bn)("services"),steps:1,duration:.35,"onTimeline:created":a[0]||(a[0]=d=>c(d,0))},null,8,["text"])]),ee("div",Ww,[(Se(),Je(wo,null,Pu(u,(d,h)=>ee("div",{class:"box-services-list-item",key:d.name},[ee("p",qw,[rt(vs,{text:d.name,steps:1,duration:.35,"onTimeline:created":m=>c(m,.15+h*.1)},null,8,["text","onTimeline:created"])])])),64))])])],512)]),_:1},8,["point"]))}}),Yw=tt(Xw,[["__scopeId","data-v-7d4c0841"]]),$w={class:"box-details-content"},Kw={class:"box-details-title"},jw={class:"box-details-items"},Zw={class:"box-details-item"},Jw=Mt({__name:"BoxDetails",emits:["timeline:created"],setup(r,{emit:e}){const t=new I(-.76,3.6,6.75),n=pe(null),i=pe([]);let s=null;const o=e;Ii(c=>{const u=n.value;u&&(s&&(s.revert(),s=null),s=W.matchMedia(),s.add({isMobile:`(max-width: ${Yn.md-1}px)`,isDesktop:`(min-width: ${Yn.md}px)`,isLandscape:"(min-aspect-ratio: 1)"},f=>{const{conditions:a}=f,{isLandscape:d}=a,h=W.timeline({paused:!0});if(d?h.fromTo(u,{clipPath:"inset(0% 0% 0% 100%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:.3,ease:"none"},0):W.set(u,{clipPath:"inset(0% 0% 0% 0%)"}),d)for(let m=0;m<i.value.length;m++){const x=i.value[m];x&&h.add(()=>{x.timeline.restart(!0)},x.delay+.25)}return o("timeline:created",h),()=>{h.kill()}}),c(()=>{s&&(s.revert(),s=null)}))}),Cr(()=>{s&&s.revert()});const l=(c,u)=>{const f=[...i.value,{timeline:c,delay:u}];i.value=f};return(c,u)=>(Se(),Dt(Sd,{point:Ve(t)},{default:$t(()=>[ee("div",{ref_key:"wrapperRef",ref:n,class:"box-details"},[ee("div",$w,[ee("div",Kw,[rt(vs,{text:"Adarsh",steps:1,duration:.35,"onTimeline:created":u[0]||(u[0]=f=>l(f,0))})]),ee("div",jw,[ee("div",Zw,[rt(Hm,{class:"box-details-icon"}),Ve(bn)("germany")?(Se(),Dt(vs,{key:0,class:"box-details-content-copy",text:Ve(bn)("germany"),steps:3,duration:.35,"onTimeline:created":u[1]||(u[1]=f=>l(f,.1))},null,8,["text"])):Xn("",!0)])])])],512)]),_:1},8,["point"]))}}),Qw=tt(Jw,[["__scopeId","data-v-d97ebddf"]]),eE={class:"progress-count grid"},tE={class:"progress-count-bar"},nE={class:"progress-count-percentage"},iE=Mt({__name:"ProgressCount",setup(r){const e=pe(0),t=()=>{const n=Math.round(Ui.value*1e3)/10;n!==e.value&&(e.value=n)};return un(()=>{W.ticker.add(t)}),Cr(()=>{W.ticker.remove(t)}),(n,i)=>(Se(),Je("div",eE,[ee("div",tE,[ee("div",{class:"progress-count-bar-fill",style:Iu({width:`${e.value}%`})},null,4)]),ee("p",nE,tl(Math.round(e.value))+"%",1)]))}}),rE=tt(iE,[["__scopeId","data-v-f1049d86"]]),sE={class:"about-content"},oE=Mt({__name:"About",props:{spacerRef:{}},setup(r){const e=pe(null),t=pe(null),n=pe(null),i=pe(null),s=pe(null),o=pe(null),l=pe(null),c=r;return Ii(u=>{c.spacerRef&&s.value&&e.value&&o.value&&t.value&&n.value&&l.value&&i.value&&Ja.about.setup({about:c.spacerRef,contentDescription:e.value,tlDescription:s.value,contentServices:t.value,tlServices:o.value,contentDetails:n.value,tlDetails:l.value,contentProgressCount:i.value}),u(()=>{Ja.about.destroy()})}),(u,f)=>(Se(),Je("div",sE,[ee("div",{ref_key:"contentDetailsRef",ref:n,class:"about-details"},[rt(Qw,{"onTimeline:created":f[0]||(f[0]=a=>l.value=a)})],512),ee("div",{ref_key:"contentDescriptionRef",ref:e,class:"about-description"},[rt(Vw,{"onTimeline:created":f[1]||(f[1]=a=>s.value=a)})],512),ee("div",{ref_key:"contentServicesRef",ref:t,class:"about-services"},[rt(Yw,{"onTimeline:created":f[2]||(f[2]=a=>o.value=a)})],512),ee("div",{ref_key:"contentProgressCountRef",ref:i,class:"about-progress-count"},[rt(rE)],512)]))}}),aE=tt(oE,[["__scopeId","data-v-1d8f724d"]]),lE={class:"contact-content"},cE=["innerHTML"],uE=Mt({__name:"Contact",setup(r){const e=pe(null);return un(()=>{e.value&&Ja.contact.setup(e.value)}),Er(()=>{Ja.contact.destroy()}),(t,n)=>(Se(),Je("div",{class:"contact grid",ref_key:"contactElement",ref:e},[ee("div",lE,[ee("h2",{class:"contact-title",innerHTML:Ve(bn)("lets-work-together")},null,8,cE),rt(n0)])],512))}}),dE=tt(uE,[["__scopeId","data-v-01217ab1"]]),hE={},fE={viewBox:"0 0 256 256",xmlns:"http://www.w3.org/2000/svg"};function pE(r,e){return Se(),Je("svg",fE,[...e[0]||(e[0]=[ee("path",{"fill-rule":"evenodd","clip-rule":"evenodd",d:"M127.619 0C57.0488 0 0 58.6667 0 131.245C0 189.261 36.5531 238.371 87.262 255.752C93.602 257.059 95.9243 252.928 95.9243 249.453C95.9243 246.411 95.7153 235.981 95.7153 225.115C60.2149 232.939 52.8222 209.469 52.8222 209.469C47.1171 194.259 38.6638 190.349 38.6638 190.349C27.0446 182.309 39.5102 182.309 39.5102 182.309C52.399 183.179 59.1621 195.781 59.1621 195.781C70.5698 215.771 88.9522 210.123 96.3474 206.645C97.4028 198.171 100.786 192.304 104.377 189.045C76.0634 186.003 46.2733 174.704 46.2733 124.291C46.2733 109.949 51.3411 98.216 59.3711 89.0907C58.1042 85.832 53.666 72.3573 60.6407 54.3227C60.6407 54.3227 71.4162 50.8453 95.7127 67.7947C106.115 64.9218 116.842 63.4603 127.619 63.448C138.394 63.448 149.379 64.9707 159.522 67.7947C183.821 50.8453 194.597 54.3227 194.597 54.3227C201.571 72.3573 197.13 85.832 195.864 89.0907C204.105 98.216 208.964 109.949 208.964 124.291C208.964 174.704 179.174 185.784 150.648 189.045C155.298 193.173 159.31 200.995 159.31 213.381C159.31 230.981 159.101 245.107 159.101 249.451C159.101 252.928 161.426 257.059 167.764 255.755C218.473 238.368 255.026 189.261 255.026 131.245C255.235 58.6667 197.977 0 127.619 0Z",fill:"var(--icon-color)"},null,-1)])])}const mE=tt(hE,[["render",pE]]),gE={},xE={viewBox:"0 0 256 256",xmlns:"http://www.w3.org/2000/svg"};function _E(r,e){return Se(),Je("svg",xE,[...e[0]||(e[0]=[ee("path",{d:"M43.6555 13C26.7646 13 13.0124 26.7496 13 43.6538C13 60.5579 26.7523 74.3102 43.6555 74.3102C60.5526 74.3102 74.2978 60.5579 74.2978 43.6538C74.2978 26.7514 60.5517 13 43.6555 13Z",fill:"var(--icon-color)"},null,-1),ee("path",{d:"M66.6629 86.627H20.6447C18.4557 86.627 16.6801 88.4017 16.6801 90.5925V238.711C16.6801 240.901 18.4557 242.676 20.6447 242.676H66.662C68.8519 242.676 70.6274 240.9 70.6274 238.711V90.5925C70.6283 88.4008 68.8527 86.627 66.6629 86.627Z",fill:"var(--icon-color)"},null,-1),ee("path",{d:"M184.306 84.8832C167.466 84.8832 152.667 90.0112 143.636 98.3732V90.5924C143.636 88.4017 141.86 86.627 139.671 86.627H95.5278C93.338 86.627 91.5624 88.4017 91.5624 90.5924V238.711C91.5624 240.901 93.338 242.676 95.5278 242.676H141.502C143.692 242.676 145.467 240.9 145.467 238.711V165.43C145.467 144.404 149.335 131.371 168.635 131.371C187.651 131.394 189.074 145.369 189.074 166.686V238.711C189.074 240.901 190.849 242.676 193.04 242.676H239.035C241.224 242.676 243 240.9 243 238.711V157.462C242.999 123.67 236.328 84.8832 184.306 84.8832Z",fill:"var(--icon-color)"},null,-1)])])}const vE=tt(gE,[["render",_E]]),yE={},bE={viewBox:"0 0 256 256",fill:"none",xmlns:"http://www.w3.org/2000/svg"};function SE(r,e){return Se(),Je("svg",bE,[...e[0]||(e[0]=[ee("path",{d:"M128 61.4195C91.871 61.4195 61.9355 90.8388 61.9355 127.484C61.9355 164.129 91.3549 193.549 128 193.549C164.645 193.549 194.065 163.613 194.065 127.484C194.065 91.355 164.129 61.4195 128 61.4195ZM128 169.807C104.774 169.807 85.6774 150.71 85.6774 127.484C85.6774 104.258 104.774 85.1614 128 85.1614C151.226 85.1614 170.323 104.258 170.323 127.484C170.323 150.71 151.226 169.807 128 169.807Z",fill:"var(--icon-color)"},null,-1),ee("path",{d:"M196.645 74.8388C204.911 74.8388 211.613 68.1375 211.613 59.871C211.613 51.6046 204.911 44.9033 196.645 44.9033C188.378 44.9033 181.677 51.6046 181.677 59.871C181.677 68.1375 188.378 74.8388 196.645 74.8388Z",fill:"var(--icon-color)"},null,-1),ee("path",{d:"M235.355 21.1613C221.935 7.2258 202.839 0 181.161 0H74.8387C29.9355 0 0 29.9355 0 74.8387V180.645C0 202.839 7.22581 221.936 21.6774 235.871C35.6129 249.29 54.1936 256 75.3548 256H180.645C202.839 256 221.419 248.774 234.839 235.871C248.774 222.452 256 203.355 256 181.161V74.8387C256 53.1613 248.774 34.5806 235.355 21.1613ZM233.29 181.161C233.29 197.161 227.613 210.065 218.323 218.839C209.032 227.613 196.129 232.258 180.645 232.258H75.3548C59.871 232.258 46.9677 227.613 37.6774 218.839C28.3871 209.548 23.7419 196.645 23.7419 180.645V74.8387C23.7419 59.3548 28.3871 46.4516 37.6774 37.1613C46.4516 28.3871 59.871 23.7419 75.3548 23.7419H181.677C197.161 23.7419 210.065 28.3871 219.355 37.6774C228.129 46.9677 233.29 59.871 233.29 74.8387V181.161Z",fill:"var(--icon-color)"},null,-1)])])}const AE=tt(yE,[["render",SE]]),ME={},TE={viewBox:"0 0 256 256",xmlns:"http://www.w3.org/2000/svg",overflow:"visible"};function wE(r,e){return Se(),Je("svg",TE,[...e[0]||(e[0]=[ee("rect",{x:"10",y:"41",width:"236",height:"174",rx:"20",stroke:"var(--icon-color)","stroke-width":"var(--stroke-md)","vector-effect":"non-scaling-stroke",fill:"none"},null,-1),ee("path",{d:"M16.5 46.5L114.918 126.742C122.25 132.72 132.768 132.743 140.126 126.797L239.5 46.5",stroke:"var(--icon-color)","stroke-width":"var(--stroke-md)","vector-effect":"non-scaling-stroke","stroke-linecap":"round","stroke-linejoin":"round",fill:"none"},null,-1)])])}const EE=tt(ME,[["render",wE]]),CE={},RE={viewBox:"0 0 256 256",xmlns:"http://www.w3.org/2000/svg"};function PE(r,e){return Se(),Je("svg",RE,[...e[0]||(e[0]=[ee("path",{d:"M199.87 14.6936C201.389 12.9806 203.568 12 205.857 12H223.816C230.697 12 234.368 20.1125 229.825 25.2814L159.651 105.122C157.142 107.976 156.987 112.202 159.281 115.232L246.289 230.172C250.278 235.441 246.519 243 239.91 243H180.959C178.468 243 176.12 241.84 174.606 239.862L121.096 169.947C118.027 165.936 112.055 165.738 108.726 169.537L46.7487 240.272C45.2297 242.006 43.0367 243 40.7317 243H22.6899C15.8261 243 12.1492 234.924 16.6561 229.747L92.1084 143.078C94.6033 140.213 94.7382 135.987 92.4313 132.968L9.8241 24.8572C5.80151 19.5926 9.5554 12 16.1808 12H76.9764C79.482 12 81.8429 13.1739 83.3552 15.1718L130.938 78.0349C133.985 82.0608 139.954 82.2917 143.304 78.5131L199.87 14.6936ZM186.122 216.851C187.636 218.827 189.983 219.985 192.473 219.985H194.181C200.791 219.985 204.549 212.424 200.558 207.155L71.9243 37.332C70.412 35.3354 68.0519 34.1624 65.5472 34.1624H62.3576C55.7273 34.1624 51.9748 41.7648 56.0072 47.0279L186.122 216.851Z",fill:"var(--icon-color)"},null,-1)])])}const IE=tt(CE,[["render",PE]]),LE=Mt({__name:"Link",props:{external:{type:Boolean},renderAs:{},href:{},to:{},replace:{type:Boolean}},setup(r){const e=i0(),t=Kf(),n=r,i=Ni(()=>{let l=n.href||n.to||"/";return l.length>1&&l.endsWith("/")&&(l=l.slice(0,-1)),l}),s=o=>{n.external||o.ctrlKey||o.metaKey||o.shiftKey||o.altKey||(o.preventDefault(),n.replace?t.replace(i.value):t.push(i.value))};return(o,l)=>n.external?(Se(),Dt(Pa(n.renderAs||"a"),uc({key:0,href:n.href||n.to,target:"_blank",rel:"noopener noreferrer"},Ve(e)),{default:$t(()=>[rr(o.$slots,"default")]),_:3},16,["href"])):(Se(),Dt(Pa(n.renderAs||"a"),uc({key:1,href:i.value,onClick:s},Ve(e)),{default:$t(()=>[rr(o.$slots,"default")]),_:3},16,["href"]))}}),DE={class:"social"},NE=Mt({__name:"Social",props:{variant:{}},setup(r){const e=r,t={mail:EE,github:mE,linkedin:vE,x:IE,instagram:AE},n=i=>`${bn("go-to")} ${i.charAt(0).toUpperCase()+i.slice(1)}`;return(i,s)=>(Se(),Je("div",DE,[(Se(!0),Je(wo,null,Pu(Ve(r0),o=>(Se(),Dt(LE,{key:o.name,external:"",href:o.url,"aria-label":n(o.name),class:"social-link","data-cursor":"circle-white"},{default:$t(()=>[rt(nl,{renderAs:"div",variant:e.variant??"theme",class:"children-unclickable","data-hoversound":"hover"},{default:$t(()=>[(Se(),Dt(Pa(t[o.name]),{"aria-label":n(o.name),external:""},null,8,["aria-label"]))]),_:2},1032,["variant"])]),_:2},1032,["href","aria-label"]))),128))]))}}),UE=tt(NE,[["__scopeId","data-v-b193213a"]]),OE={},FE={class:"notch"};function kE(r,e){return Se(),Je("div",FE,[...e[0]||(e[0]=[ee("svg",{viewBox:"0 0 256 256",fill:"none",xmlns:"http://www.w3.org/2000/svg","shape-rendering":"crispEdges"},[ee("path",{d:"M0 256H256C114.616 256 0 141.385 0 0V256Z",fill:"var(--icon-color)"})],-1)])])}const Nf=tt(OE,[["render",kE],["__scopeId","data-v-23b2a809"]]),BE={class:"notch-section"},zE=Mt({__name:"NotchSection",setup(r){return(e,t)=>(Se(),Je("div",BE,[rt(Nf,{class:"notch-element notch-element-left"}),rt(Nf,{class:"notch-element notch-element-right"})]))}}),VE=tt(zE,[["__scopeId","data-v-ad05fe3a"]]),HE={class:"footer"},GE={class:"footer-content"},WE={class:"footer-top"},qE=Mt({__name:"Footer",props:{withSocial:{type:Boolean,default:!0}},setup(r){const e=()=>{Ct.value&&Ct.value.scrollTo(0)};return(t,n)=>(Se(),Je("footer",HE,[rt(VE,{class:"footer-notch"}),ee("div",GE,[ee("div",{class:"footer-back-to-top",tabindex:"0",onClick:e,onKeydown:s0(e,["enter"]),"data-cursor":"circle-white","data-sound":"click"},[rt(nl,{renderAs:"div",variant:"border",class:"children-unclickable","data-hoversound":"hover"},{default:$t(()=>[rt(lu,{class:"footer-back-to-top-icon"})]),_:1})],32),ee("div",WE,[r.withSocial?(Se(),Dt(UE,{key:0})):Xn("",!0)]),n[0]||(n[0]=ee("div",{class:"footer-credits"},[ee("p",null,[Ys("3D scene by "),ee("a",{href:"https://david-hckh.com/"},"David Heckhoff")])],-1))])]))}}),XE=tt(qE,[["__scopeId","data-v-aa68f96b"]]);var YE=`uniform vec2 uRectCenter;
uniform float uAspectRatio;
uniform float uAngle;

varying vec2 vUv;
varying vec2 vRectUv;

vec2 rotate(vec2 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

void main()
{
    gl_Position = vec4(position.x, position.y, position.z, 1.0);

    vRectUv = uv - uRectCenter;
    vRectUv.x *= uAspectRatio;
    vRectUv = rotate(vRectUv, uAngle);

    vUv = uv;
}`,$E=`varying vec2 vUv;
varying vec2 vRectUv;

uniform sampler2D uTexture;
uniform vec3 uVignetteColor;
uniform vec2 uRectSize;
uniform float uRadius;

float roundedRect(vec2 p, vec2 size, float radius) {
    vec2 d = abs(p) - size + vec2(radius);
    float outsideDist = length(max(d, 0.0));
    float insideDist = min(max(d.x, d.y), 0.0);
    return outsideDist + insideDist - radius;
}

void main() {
    vec4 color = texture2D(uTexture, vUv);

    
    float distToCenter = distance(vUv, vec2(0.5));
    distToCenter = smoothstep(0.3, 0.8, distToCenter * 0.8);
    color.rgb = mix(color.rgb, uVignetteColor, distToCenter);

    
    float dist = roundedRect(vRectUv, uRectSize, uRadius);
    float alpha = 1.0 - smoothstep(-0.002, 0.0, -dist);

    gl_FragColor = vec4(color.rgb, alpha);
}`;let Vs=null,el=null,Ji=null;const as={uAngle:{value:0},uRectSize:{value:new ge},uRectCenter:{value:new ge},uRadius:{value:.05},uAspectRatio:{value:bt.width/bt.height},uBloomStrength:{value:.5},uBloomRadius:{value:.002}},KE=()=>{jE(),W.ticker.add(Gm),bt.on("resize",Eu),Eu()},jE=()=>{if(Vs)return;Vs=new Un(2,2);const e=Vs.attributes.position.array,t=new Float32Array(e.length);for(let n=0;n<e.length;n+=3){const i=e[n],s=e[n+1],o=e[n+2];t[n]=i,t[n+1]=s,t[n+2]=o}Vs.setAttribute("activePosition",new ui(t,3)),el=new ht({vertexShader:YE,fragmentShader:$E,depthTest:!1,depthWrite:!1,transparent:!0,uniforms:{uTexture:{value:lr.instance.texture},uVignetteColor:{value:new be("rgb(0, 15, 61)")},...as}}),Ji=new At(Vs,el),Ji.renderOrder=10,Ji.frustumCulled=!1,Ji.visible=!1,ar.instance.add(Ji)},Eu=()=>{if(!el)return;const r=bt.width/bt.height;as.uAspectRatio.value=r;const e=bt.matchMedia("md");as.uRadius.value=(e?48:24)/bt.height},Gm=()=>{if(!el||!Ji)return;const r={in:Ot.about.in,out:Ot.about.out};if(r.in<.001||r.in===1&&r.out>=.999||r.out===1){Ji.visible=!1;return}else Ji.visible=!0;const e=bt.isLandscape,t=bt.width/bt.height,n=U0(.55,e?.5:.35,r.in);as.uRectSize.value.set(n*t,.5),as.uRectCenter.value.set(.5+(e?.2:0)*r.in,.5+r.in*(e?1.1:1.02)),as.uAngle.value=(e?.075:0)*r.in},ZE=()=>{W.ticker.remove(Gm),bt.off("resize",Eu)},Wm={init:KE,destroy:ZE};var JE=`varying vec2 vUv;
varying vec3 vNormal;

uniform float uTime;
uniform float uProgress;

#define CURVE 0.04
#define CURVE_MIN 0.04

void main() {
  vUv = uv;
  vec3 pos = position;

  
  float uvXCenter = 0.5;
  float distToUXCenter = abs(uv.x - uvXCenter);
  float xWeight = distToUXCenter * 2.0; 
  
  
  float dist = sqrt(pos.x * pos.x * xWeight + pos.z * pos.z);
  float curve = pow(dist, 2.0);

  
  vec2 bottomCenter = vec2(0.5, 0.0);
  float distToBottomCenter = distance(uv, bottomCenter);
  float bottomCenterMask = distToBottomCenter;
  curve *= bottomCenterMask;

  
  pos.y += (curve * CURVE_MIN) + (curve * CURVE * uProgress);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);

  vNormal = normal;
}`,QE=`varying vec2 vUv;
varying vec3 vNormal;

uniform vec3 uColor;
uniform vec3 uLineColor;
uniform float uOpacity;
uniform float uTime;
uniform float uProgress;

#define CELLS 18.0
#define LINE_WIDTH 0.01
#define FOG_START 0.25
#define SHADOW_COLOR vec3(0.0, 0.0, 0.075)

void main() {
    vec2 coord = vUv * CELLS;
    coord.y += uTime * 0.35;
    vec2 grid = abs(fract(coord) - 0.5);

    
    float lineX = smoothstep(0.0, 0.5, grid.x);
    float lineY = smoothstep(0.0, 0.5, grid.y);
    float dots = lineX * lineY;
    dots = smoothstep(LINE_WIDTH - 0.005, LINE_WIDTH, 1. - dots);
    dots = 1. - dots;

    float halfLineWidth = LINE_WIDTH * 0.5;
    float lines = max(lineX, lineY);
    lines = smoothstep(halfLineWidth - 0.005, halfLineWidth, 1. - lines);
    lines = 1. - lines;
    lines *= 0.1;

    float pattern = max(dots, lines);
    
    
    float distToCenter = distance(vUv, vec2(0.5));
    float fadeProgress = mix(0.25, 0.5, uProgress);
    float alpha = 1.0 - smoothstep(FOG_START * 0.5, fadeProgress, distToCenter);

    
    vec2 center = vec2(0.5);
    float centerDist = distance(vUv, center);
    float centerAlpha = smoothstep(0.075, 0.059, centerDist);
    centerAlpha *= 0.4;

    vec3 finalColor = mix(uColor, uLineColor, pattern);
    finalColor = mix(finalColor, SHADOW_COLOR, centerAlpha);

    gl_FragColor = vec4(finalColor, alpha * uOpacity);
}`;let Cn=null,ga=null,Uf=null;const qm={uColor:{value:new be("#0157A0").convertLinearToSRGB()},uLineColor:{value:new be("#34BCFD").convertLinearToSRGB()},uOpacity:{value:0},uTime:{value:0},uProgress:{value:0}},e2=()=>{ga||(ga=new Un(18,18,18,18),ga.rotateX(-Math.PI/2),Uf=new ht({vertexShader:JE,fragmentShader:QE,transparent:!0,depthWrite:!1,depthTest:!0,uniforms:qm}),Cn=new At(ga,Uf),Cn.frustumCulled=!1,Cn.renderOrder=-100,lr.scene.add(Cn),W.ticker.add(Xm))},Xm=()=>{!Cn||!(Cn.material instanceof ht)||(Cn.material.uniforms.uOpacity.value=.2+.8*Ot.about.in,Cn.material.uniforms.uTime.value=W.ticker.time,Cn.material.uniforms.uProgress.value=Ui.value,Cn.position.copy(Ss.group.position),Cn.position.y=-.4)},t2=()=>{W.ticker.remove(Xm)},Ym={init:e2,destroy:t2,getMesh:()=>Cn,uniforms:qm},Of=new WeakSet;function n2(r){r.traverse(e=>{if(!(e instanceof At)||e.name!=="head"&&e.name!=="face"||Of.has(e))return;const t=e.geometry.clone();t.translate(-.507,-5.05,0),t.scale(.91,1.06,1),t.translate(.507,5.05,0),t.computeBoundingBox(),t.computeBoundingSphere(),e.geometry=t,Of.add(e)})}const i2=()=>{n2(Ge.items["avatar-model"].scene),dd.init(),vn.init(),ul.init(),Wm.init(),Ym.init(),Ss.init(),Xt.init(),fd.init(),Lo.compile()},r2=()=>{dd.destroy(),vn.destroy(),ul.destroy(),Wm.destroy(),Ym.destroy(),Ss.destroy(),Xt.destroy(),fd.destroy()},$m={init:i2,destroy:r2};let Cu=!1,ho=null;const s2=r=>{const e=()=>{Ge.off("ready",e),ho=null;try{Ft.init(r),Nn.init(),lr.init(),Lo.init(r),$m.init(),Di.init(),Cu=!0}catch(t){console.error("Could not start the 3D scene",t),Ru.value=!0}};Ge.isReady?e():(ho=e,Ge.on("ready",e))},o2=()=>{ho&&Ge.off("ready",ho),ho=null,Cu&&(Ft.destroy(),lr.destroy(),Lo.destroy(),$m.destroy(),Nn.destroy(),Cu=!1)},Ff={init:s2,destroy:o2},a2=Mt({__name:"HeaderLink",props:{isActive:{type:Boolean},isDarkTheme:{type:Boolean}},setup(r){const e=r;return(t,n)=>(Se(),Je("button",{class:yt(["header-link",{"header-link-active":e.isActive,"header-link-dark":e.isDarkTheme}]),"data-cursor":"circle-white"},[rr(t.$slots,"default",{},void 0,!0)],2))}}),l2=tt(a2,[["__scopeId","data-v-7da04cd0"]]),c2=112,u2=Mt({__name:"HeaderHome",setup(r){const e=u=>{Ct.value&&Ct.value.scrollTo(u)},t=pe(null),n=["about","experience","projects","contact"],i=pe(!1),s=pe({transform:""}),{isDarkTheme:o,hasScrolledIntoView:l}=Vf(),c=()=>{const f=n.indexOf(t.value)*c2;s.value={transform:`translateX(${f}px)`}};return un(()=>{n.forEach(u=>{fo.create({trigger:`#${u}`,start:u==="about"?"top 22.5%":"top center",end:"bottom center",onEnter:()=>{t.value=u,c()},onEnterBack:()=>{t.value=u,c()},onLeave:()=>t.value=null,onLeaveBack:()=>t.value=null})}),fo.refresh(),i.value=!0}),(u,f)=>(Se(),Je("div",{class:yt(["header-home",{"header-home-mounted":i.value,"header-home-isProjectPage":Ve(nn)!==null}])},[ee("div",{class:yt(["header-home-links",{"header-home-links-dark":Ve(o)}])},[ee("div",{class:yt(["header-home-bar",{"header-home-bar-active":t.value!==null&&Ve(l),"header-home-bar-dark":Ve(o)}]),style:Iu(s.value)},null,6),(Se(),Je(wo,null,Pu(n,a=>rt(l2,{key:a,"is-active":t.value===a,class:yt(["header-home-link",{"header-home-link-active":t.value===a&&Ve(l)},"children-unclickable"]),onClick:d=>e("#"+a),"is-dark-theme":Ve(o),"aria-label":Ve(bn)(a),"data-sound":"click","data-hoversound":"hover"},{default:$t(()=>[Ys(tl(Ve(bn)(a)),1)]),_:2},1032,["is-active","class","onClick","is-dark-theme","aria-label"])),64))],2)],2))}}),d2=tt(u2,[["__scopeId","data-v-a2f3073e"]]),h2={},f2={width:"256",height:"256",viewBox:"0 0 256 256",fill:"none",xmlns:"http://www.w3.org/2000/svg",overflow:"visible"};function p2(r,e){return Se(),Je("svg",f2,[...e[0]||(e[0]=[ee("path",{d:"M152.391 254.525C182.842 252.958 192.927 249.531 206.341 236.019C221.91 220.255 246.486 186.964 252.948 172.767C259.313 158.863 253.046 139.868 240.317 134.776C234.54 132.426 225.141 132.622 219.462 135.168C213.685 137.714 211.041 139.868 205.166 146.624L200.368 152.009V145.351C200.368 134.678 198.508 88.1691 197.431 71.328C196.256 53.0181 194.592 47.5349 188.423 41.6601C182.94 36.3727 179.121 35.0998 170.113 35.0019C156.503 34.904 149.355 38.5268 144.166 48.0245C141.131 53.7035 140.347 59.2846 138.389 90.1274L137.214 108.241L123.114 110.004C99.4193 112.941 74.6471 118.718 64.6599 123.614C58.9809 126.356 53.3019 131.937 50.4624 137.811C45.8604 147.211 47.7208 167.773 55.9455 199.399C62.0162 222.996 67.4015 235.138 74.745 242.481C81.3052 249.042 89.3342 252.664 100.105 253.741C113.519 255.014 135.647 255.406 152.391 254.525Z",stroke:"var(--icon-color)","stroke-width":"var(--stroke-width, var(--stroke-lg))","stroke-linecap":"round","stroke-linejoin":"round","vector-effect":"non-scaling-stroke"},null,-1),ee("path",{d:"M20.4814 39.5389L47.1369 11.4832M47.1369 11.4832L75.3007 38.582M47.1369 11.4832L48.5331 91.471",stroke:"var(--icon-color)","stroke-width":"var(--stroke-width, var(--stroke-lg))","stroke-linecap":"round","stroke-linejoin":"round","vector-effect":"non-scaling-stroke"},null,-1)])])}const m2=tt(h2,[["render",p2]]),g2={key:0,class:"scroll-icon"},x2={key:1,class:"scroll-icon-pointer"},_2=Mt({__name:"ScrollIcon",setup(r){const e=pe(!1),t=pe(!1);un(()=>{t.value="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches});const n=()=>{nn.value===null&&Ct.value?.isScrolling&&(e.value=!0)};return Ii(i=>{e.value||(W.ticker.add(n),i(()=>{W.ticker.remove(n)}))}),(i,s)=>(Se(),Dt(o0,{name:"scroll-icon"},{default:$t(()=>[e.value?Xn("",!0):(Se(),Je("div",g2,[t.value?(Se(),Dt(m2,{key:0,class:"scroll-icon-swipe-up"})):(Se(),Je("div",x2,[s[0]||(s[0]=ee("div",{class:"scroll-icon-mouse"},[ee("div",{class:"scroll-icon-mouse-dot"})],-1)),rt(Hf,{class:"scroll-icon-arrow"})]))]))]),_:1}))}}),v2=tt(_2,[["__scopeId","data-v-a5f92c3d"]]),y2=Mt({__name:"Home",setup(r){const e=pe(null),t=pe(null),n=pe(!1),i=pe(!1),s=pe(null),o=pe(0),l=pe(null),c=pe(!1),u=pe(null),f=pe(!1),{isTouch:a}=rl(),d=p=>{n.value=p[0]?.isIntersecting??!1},h=Ni(()=>n.value||!i.value),m=()=>{if(!s.value)return;const p=s.value.getBoundingClientRect(),v=document.documentElement.scrollHeight,_=p.bottom+window.scrollY;o.value=v-_};yn([$s,tr],()=>{$s.value||m()}),Ii(p=>{if(!s.value||to.value)return;const v=new ResizeObserver(m);v.observe(s.value),p(()=>{v.disconnect()})});const x=()=>{if(a.value)return;const v=!!Di.getHoveringBox();v!==c.value&&(c.value=v,document.documentElement.style.cursor=v?"pointer":"")};un(()=>{t.value=new IntersectionObserver(d),t.value.observe(e.value),u.value&&!f.value&&(Ff.init(u.value),f.value=!0),W.ticker.add(x)}),Er(()=>{t.value?.disconnect(),t.value=null,Ff.destroy(),document.documentElement.style.cursor="",W.ticker.remove(x),cc.destroy()});const g=()=>{i.value=!0};return yn([to,i],async([p,v])=>{p||!v||!location.hash||(await a0(),await document.fonts.ready,requestAnimationFrame(()=>{const _=document.getElementById(location.hash.slice(1));_&&(Ct.value?.resize(),Ct.value?Ct.value.scrollTo(_,{immediate:!0,force:!0,offset:-64}):_.scrollIntoView())}))}),Ii(p=>{i&&f&&!to.value&&cc.init(),p(()=>{cc.destroy()})}),yn($s,p=>{Lo.setIsActive(!p)},{immediate:!0}),(p,v)=>(Se(),Je(wo,null,[ee("div",{class:yt(["home-wrapper",typeof Ve(nn)=="string"&&Ve(tr)&&"home-wrapper-out",typeof Ve(nn)!="string"&&Ve(tr)&&"home-wrapper-in"])},[rt(v2),rt(wM,null,{default:$t(()=>[ee("div",{class:"intro-wrapper",ref_key:"introRef",ref:e},[ee("div",{class:yt(["intro-sticky",{"intro-sticky-visible":h.value}]),style:Iu({"--contact-bottom":`${o.value}px`})},[ee("canvas",{class:yt(["three-canvas",{"three-canvas-contact":!h.value}]),ref_key:"threeCanvasRef",ref:u,onWebglcontextlost:v[0]||(v[0]=_=>Ru.value=!0)},null,34),ee("div",{class:yt({"intro-about-hidden":!h.value})},[rt(aE,{"spacer-ref":l.value},null,8,["spacer-ref"])],2)],6),rt(BM,{class:"intro-hero",id:"hero"}),v[1]||(v[1]=ee("div",{class:"intro-wrapper-spacer"},null,-1)),ee("div",{class:"about-spacer",ref_key:"aboutSpacerRef",ref:l,id:"about"},null,512)],512),rt(l0,{onLoaded:g}),ee("div",{ref_key:"contactRef",ref:s,class:"home-contact"},[i.value?(Se(),Dt(dE,{key:0,id:"contact"})):Xn("",!0)],512),rt(XE,{withSocial:!1})]),_:1})],2),i.value?(Se(),Dt(d2,{key:0})):Xn("",!0)],64))}}),b2=tt(y2,[["__scopeId","data-v-0b760120"]]),S2="[data-sound]";function A2(){const r=s=>s?s.closest(S2):null,e=s=>{if(!s)return;const o=s.dataset.sound;o&&$n(o)},t=s=>{const o=r(s.target);e(o)},n=()=>{document.body.addEventListener("click",t,{capture:!1})},i=()=>{document.body.removeEventListener("click",t,{capture:!1})};un(()=>{n()}),Cr(()=>{i()})}const T2=Mt({__name:"ImmersivePortfolio",setup(r){M0(),dg(),rM(),K0(),T0(),S0(),A2();const{isTouch:e}=rl();return(t,n)=>(Se(),Je(wo,null,[rt(sg),rt(b2),Ve(e)?Xn("",!0):(Se(),Dt(SM,{key:0}))],64))}});export{T2 as default};
