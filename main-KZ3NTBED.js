var $x=Object.defineProperty,qx=Object.defineProperties;var Xx=Object.getOwnPropertyDescriptors;var Jm=Object.getOwnPropertySymbols;var Yx=Object.prototype.hasOwnProperty,Zx=Object.prototype.propertyIsEnumerable;var Km=(n,e,t)=>e in n?$x(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,vt=(n,e)=>{for(var t in e||={})Yx.call(e,t)&&Km(n,t,e[t]);if(Jm)for(var t of Jm(e))Zx.call(e,t)&&Km(n,t,e[t]);return n},Vt=(n,e)=>qx(n,Xx(e));function Ld(n,e){return Object.is(n,e)}var Zt=null,ll=!1,Fd=1,wi=Symbol("SIGNAL");function Ye(n){let e=Zt;return Zt=n,e}function Od(){return Zt}var ps={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function ul(n){if(ll)throw new Error("");if(Zt===null)return;Zt.consumerOnSignalRead(n);let e=Zt.nextProducerIndex++;if(pl(Zt),e<Zt.producerNode.length&&Zt.producerNode[e]!==n&&Eo(Zt)){let t=Zt.producerNode[e];fl(t,Zt.producerIndexOfThis[e])}Zt.producerNode[e]!==n&&(Zt.producerNode[e]=n,Zt.producerIndexOfThis[e]=Eo(Zt)?eg(n,Zt,e):0),Zt.producerLastReadVersion[e]=n.version}function Qm(){Fd++}function kd(n){if(!(Eo(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===Fd)){if(!n.producerMustRecompute(n)&&!hl(n)){Pd(n);return}n.producerRecomputeValue(n),Pd(n)}}function Ud(n){if(n.liveConsumerNode===void 0)return;let e=ll;ll=!0;try{for(let t of n.liveConsumerNode)t.dirty||Jx(t)}finally{ll=e}}function Bd(){return Zt?.consumerAllowSignalWrites!==!1}function Jx(n){n.dirty=!0,Ud(n),n.consumerMarkedDirty?.(n)}function Pd(n){n.dirty=!1,n.lastCleanEpoch=Fd}function wo(n){return n&&(n.nextProducerIndex=0),Ye(n)}function dl(n,e){if(Ye(e),!(!n||n.producerNode===void 0||n.producerIndexOfThis===void 0||n.producerLastReadVersion===void 0)){if(Eo(n))for(let t=n.nextProducerIndex;t<n.producerNode.length;t++)fl(n.producerNode[t],n.producerIndexOfThis[t]);for(;n.producerNode.length>n.nextProducerIndex;)n.producerNode.pop(),n.producerLastReadVersion.pop(),n.producerIndexOfThis.pop()}}function hl(n){pl(n);for(let e=0;e<n.producerNode.length;e++){let t=n.producerNode[e],i=n.producerLastReadVersion[e];if(i!==t.version||(kd(t),i!==t.version))return!0}return!1}function To(n){if(pl(n),Eo(n))for(let e=0;e<n.producerNode.length;e++)fl(n.producerNode[e],n.producerIndexOfThis[e]);n.producerNode.length=n.producerLastReadVersion.length=n.producerIndexOfThis.length=0,n.liveConsumerNode&&(n.liveConsumerNode.length=n.liveConsumerIndexOfThis.length=0)}function eg(n,e,t){if(tg(n),n.liveConsumerNode.length===0&&ng(n))for(let i=0;i<n.producerNode.length;i++)n.producerIndexOfThis[i]=eg(n.producerNode[i],n,i);return n.liveConsumerIndexOfThis.push(t),n.liveConsumerNode.push(e)-1}function fl(n,e){if(tg(n),n.liveConsumerNode.length===1&&ng(n))for(let i=0;i<n.producerNode.length;i++)fl(n.producerNode[i],n.producerIndexOfThis[i]);let t=n.liveConsumerNode.length-1;if(n.liveConsumerNode[e]=n.liveConsumerNode[t],n.liveConsumerIndexOfThis[e]=n.liveConsumerIndexOfThis[t],n.liveConsumerNode.length--,n.liveConsumerIndexOfThis.length--,e<n.liveConsumerNode.length){let i=n.liveConsumerIndexOfThis[e],r=n.liveConsumerNode[e];pl(r),r.producerIndexOfThis[i]=e}}function Eo(n){return n.consumerIsAlwaysLive||(n?.liveConsumerNode?.length??0)>0}function pl(n){n.producerNode??=[],n.producerIndexOfThis??=[],n.producerLastReadVersion??=[]}function tg(n){n.liveConsumerNode??=[],n.liveConsumerIndexOfThis??=[]}function ng(n){return n.producerNode!==void 0}function Vd(n,e){let t=Object.create(Kx);t.computation=n,e!==void 0&&(t.equal=e);let i=()=>{if(kd(t),ul(t),t.value===cl)throw t.error;return t.value};return i[wi]=t,i}var Rd=Symbol("UNSET"),Nd=Symbol("COMPUTING"),cl=Symbol("ERRORED"),Kx=Vt(vt({},ps),{value:Rd,dirty:!0,error:null,equal:Ld,kind:"computed",producerMustRecompute(n){return n.value===Rd||n.value===Nd},producerRecomputeValue(n){if(n.value===Nd)throw new Error("Detected cycle in computations.");let e=n.value;n.value=Nd;let t=wo(n),i,r=!1;try{i=n.computation(),Ye(null),r=e!==Rd&&e!==cl&&i!==cl&&n.equal(e,i)}catch(s){i=cl,n.error=s}finally{dl(n,t)}if(r){n.value=e;return}n.value=i,n.version++}});function Qx(){throw new Error}var ig=Qx;function rg(n){ig(n)}function Hd(n){ig=n}var eb=null;function zd(n,e){let t=Object.create(Wd);t.value=n,e!==void 0&&(t.equal=e);let i=()=>(ul(t),t.value);return i[wi]=t,i}function ml(n,e){Bd()||rg(n),n.equal(n.value,e)||(n.value=e,tb(n))}function Gd(n,e){Bd()||rg(n),ml(n,e(n.value))}var Wd=Vt(vt({},ps),{equal:Ld,value:void 0,kind:"signal"});function tb(n){n.version++,Qm(),Ud(n),eb?.()}var jd;function Co(){return jd}function Gi(n){let e=jd;return jd=n,e}var gl=Symbol("NotFound");function Pn(n){return typeof n=="function"}function yl(n){let t=n(i=>{Error.call(i),i.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var _l=yl(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function Do(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var En=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let s of t)s.remove(this);else t.remove(this);let{initialTeardown:i}=this;if(Pn(i))try{i()}catch(s){e=s instanceof _l?s.errors:[s]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let s of r)try{sg(s)}catch(o){e=e??[],o instanceof _l?e=[...e,...o.errors]:e.push(o)}}if(e)throw new _l(e)}}add(e){var t;if(e&&e!==this)if(this.closed)sg(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&Do(t,e)}remove(e){let{_finalizers:t}=this;t&&Do(t,e),e instanceof n&&e._removeParent(this)}};En.EMPTY=(()=>{let n=new En;return n.closed=!0,n})();var $d=En.EMPTY;function vl(n){return n instanceof En||n&&"closed"in n&&Pn(n.remove)&&Pn(n.add)&&Pn(n.unsubscribe)}function sg(n){Pn(n)?n():n.unsubscribe()}var ai={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var ms={setTimeout(n,e,...t){let{delegate:i}=ms;return i?.setTimeout?i.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=ms;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function og(n){ms.setTimeout(()=>{let{onUnhandledError:e}=ai;if(e)e(n);else throw n})}function qd(){}var ag=Xd("C",void 0,void 0);function lg(n){return Xd("E",void 0,n)}function cg(n){return Xd("N",n,void 0)}function Xd(n,e,t){return{kind:n,value:e,error:t}}var Hr=null;function gs(n){if(ai.useDeprecatedSynchronousErrorHandling){let e=!Hr;if(e&&(Hr={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:i}=Hr;if(Hr=null,t)throw i}}else n()}function ug(n){ai.useDeprecatedSynchronousErrorHandling&&Hr&&(Hr.errorThrown=!0,Hr.error=n)}var zr=class extends En{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,vl(e)&&e.add(this)):this.destination=lb}static create(e,t,i){return new ys(e,t,i)}next(e){this.isStopped?Zd(cg(e),this):this._next(e)}error(e){this.isStopped?Zd(lg(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?Zd(ag,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},ob=Function.prototype.bind;function Yd(n,e){return ob.call(n,e)}var Jd=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(i){xl(i)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(i){xl(i)}else xl(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){xl(t)}}},ys=class extends zr{constructor(e,t,i){super();let r;if(Pn(e)||!e)r={next:e??void 0,error:t??void 0,complete:i??void 0};else{let s;this&&ai.useDeprecatedNextContext?(s=Object.create(e),s.unsubscribe=()=>this.unsubscribe(),r={next:e.next&&Yd(e.next,s),error:e.error&&Yd(e.error,s),complete:e.complete&&Yd(e.complete,s)}):r=e}this.destination=new Jd(r)}};function xl(n){ai.useDeprecatedSynchronousErrorHandling?ug(n):og(n)}function ab(n){throw n}function Zd(n,e){let{onStoppedNotification:t}=ai;t&&ms.setTimeout(()=>t(n,e))}var lb={closed:!0,next:qd,error:ab,complete:qd};var dg=typeof Symbol=="function"&&Symbol.observable||"@@observable";function hg(n){return n}function fg(n){return n.length===0?hg:n.length===1?n[0]:function(t){return n.reduce((i,r)=>r(i),t)}}var Kd=(()=>{class n{constructor(t){t&&(this._subscribe=t)}lift(t){let i=new n;return i.source=this,i.operator=t,i}subscribe(t,i,r){let s=ub(t)?t:new ys(t,i,r);return gs(()=>{let{operator:o,source:a}=this;s.add(o?o.call(s,a):a?this._subscribe(s):this._trySubscribe(s))}),s}_trySubscribe(t){try{return this._subscribe(t)}catch(i){t.error(i)}}forEach(t,i){return i=pg(i),new i((r,s)=>{let o=new ys({next:a=>{try{t(a)}catch(l){s(l),o.unsubscribe()}},error:s,complete:r});this.subscribe(o)})}_subscribe(t){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(t)}[dg](){return this}pipe(...t){return fg(t)(this)}toPromise(t){return t=pg(t),new t((i,r)=>{let s;this.subscribe(o=>s=o,o=>r(o),()=>i(s))})}}return n.create=e=>new n(e),n})();function pg(n){var e;return(e=n??ai.Promise)!==null&&e!==void 0?e:Promise}function cb(n){return n&&Pn(n.next)&&Pn(n.error)&&Pn(n.complete)}function ub(n){return n&&n instanceof zr||cb(n)&&vl(n)}function db(n){return Pn(n?.lift)}function mg(n){return e=>{if(db(e))return e.lift(function(t){try{return n(t,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function gg(n,e,t,i,r){return new Qd(n,e,t,i,r)}var Qd=class extends zr{constructor(e,t,i,r,s,o){super(e),this.onFinalize=s,this.shouldUnsubscribe=o,this._next=t?function(a){try{t(a)}catch(l){e.error(l)}}:super._next,this._error=r?function(a){try{r(a)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(a){e.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var yg=yl(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var fr=(()=>{class n extends Kd{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let i=new bl(this,this);return i.operator=t,i}_throwIfClosed(){if(this.closed)throw new yg}next(t){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(t)}})}error(t){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:i}=this;for(;i.length;)i.shift().error(t)}})}complete(){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:i,isStopped:r,observers:s}=this;return i||r?$d:(this.currentObservers=null,s.push(t),new En(()=>{this.currentObservers=null,Do(s,t)}))}_checkFinalizedStatuses(t){let{hasError:i,thrownError:r,isStopped:s}=this;i?t.error(r):s&&t.complete()}asObservable(){let t=new Kd;return t.source=this,t}}return n.create=(e,t)=>new bl(e,t),n})(),bl=class extends fr{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.next)===null||i===void 0||i.call(t,e)}error(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.error)===null||i===void 0||i.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,i;return(i=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&i!==void 0?i:$d}};var Io=class extends fr{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:i}=this;if(e)throw t;return this._throwIfClosed(),i}next(e){super.next(this._value=e)}};function eh(n,e){return mg((t,i)=>{let r=0;t.subscribe(gg(i,s=>{i.next(n.call(e,s,r++))}))})}var e0="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",at=class extends Error{code;constructor(e,t){super(t0(e,t)),this.code=e}};function hb(n){return`NG0${Math.abs(n)}`}function t0(n,e){return`${hb(n)}${e?": "+e:""}`}function n0(n){return{toString:n}.toString()}function Dt(n){for(let e in n)if(n[e]===Dt)return e;throw Error("Could not find renamed property on target object.")}function Qn(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(Qn).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let i=t.indexOf(`
`);return i>=0?t.slice(0,i):t}function fh(n,e){return n?e?`${n} ${e}`:n:e||""}var fb=Dt({__forward_ref__:Dt});function i0(n){return n.__forward_ref__=i0,n.toString=function(){return Qn(this())},n}function ui(n){return pb(n)?n():n}function pb(n){return typeof n=="function"&&n.hasOwnProperty(fb)&&n.__forward_ref__===i0}function Bt(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function of(n){return{providers:n.providers||[],imports:n.imports||[]}}function af(n){return _g(n,r0)||_g(n,s0)}function _g(n,e){return n.hasOwnProperty(e)?n[e]:null}function mb(n){let e=n&&(n[r0]||n[s0]);return e||null}function vg(n){return n&&(n.hasOwnProperty(xg)||n.hasOwnProperty(gb))?n[xg]:null}var r0=Dt({\u0275prov:Dt}),xg=Dt({\u0275inj:Dt}),s0=Dt({ngInjectableDef:Dt}),gb=Dt({ngInjectorDef:Dt}),ht=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=Bt({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function o0(n){return n&&!!n.\u0275providers}var yb=Dt({\u0275cmp:Dt}),_b=Dt({\u0275dir:Dt}),vb=Dt({\u0275pipe:Dt});var bg=Dt({\u0275fac:Dt}),Po=Dt({__NG_ELEMENT_ID__:Dt}),Sg=Dt({__NG_ENV_ID__:Dt});function Lo(n){return typeof n=="string"?n:n==null?"":String(n)}function xb(n){return typeof n=="function"?n.name||n.toString():typeof n=="object"&&n!=null&&typeof n.type=="function"?n.type.name||n.type.toString():Lo(n)}function a0(n,e){throw new at(-200,n)}function lf(n,e){throw new at(-201,!1)}var tt=(function(n){return n[n.Default=0]="Default",n[n.Host=1]="Host",n[n.Self=2]="Self",n[n.SkipSelf=4]="SkipSelf",n[n.Optional=8]="Optional",n})(tt||{}),ph;function l0(){return ph}function Kn(n){let e=ph;return ph=n,e}function c0(n,e,t){let i=af(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(t&tt.Optional)return null;if(e!==void 0)return e;lf(n,"Injector")}var bb={},Gr=bb,Sb="__NG_DI_FLAG__",Il=class{injector;constructor(e){this.injector=e}retrieve(e,t){let i=t;return this.injector.get(e,i.optional?gl:Gr,i)}},Al="ngTempTokenPath",Mb="ngTokenPath",Eb=/\n/gm,wb="\u0275",Mg="__source";function Tb(n,e=tt.Default){if(Co()===void 0)throw new at(-203,!1);if(Co()===null)return c0(n,void 0,e);{let t=Co(),i;return t instanceof Il?i=t.injector:i=t,i.get(n,e&tt.Optional?null:void 0,e)}}function xt(n,e=tt.Default){return(l0()||Tb)(ui(n),e)}function it(n,e=tt.Default){return xt(n,Ql(e))}function Ql(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function mh(n){let e=[];for(let t=0;t<n.length;t++){let i=ui(n[t]);if(Array.isArray(i)){if(i.length===0)throw new at(900,!1);let r,s=tt.Default;for(let o=0;o<i.length;o++){let a=i[o],l=Cb(a);typeof l=="number"?l===-1?r=a.token:s|=l:r=a}e.push(xt(r,s))}else e.push(xt(i))}return e}function Cb(n){return n[Sb]}function Db(n,e,t,i){let r=n[Al];throw e[Mg]&&r.unshift(e[Mg]),n.message=Ib(`
`+n.message,r,t,i),n[Mb]=r,n[Al]=null,n}function Ib(n,e,t,i=null){n=n&&n.charAt(0)===`
`&&n.charAt(1)==wb?n.slice(2):n;let r=Qn(e);if(Array.isArray(e))r=e.map(Qn).join(" -> ");else if(typeof e=="object"){let s=[];for(let o in e)if(e.hasOwnProperty(o)){let a=e[o];s.push(o+":"+(typeof a=="string"?JSON.stringify(a):Qn(a)))}r=`{${s.join(", ")}}`}return`${t}${i?"("+i+")":""}[${r}]: ${n.replace(Eb,`
  `)}`}function Fo(n,e){let t=n.hasOwnProperty(bg);return t?n[bg]:null}function Ab(n,e,t){if(n.length!==e.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],s=e[i];if(t&&(r=t(r),s=t(s)),s!==r)return!1}return!0}function Rb(n){return n.flat(Number.POSITIVE_INFINITY)}function cf(n,e){n.forEach(t=>Array.isArray(t)?cf(t,e):e(t))}function u0(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function Rl(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function Nb(n,e,t,i){let r=n.length;if(r==e)n.push(t,i);else if(r===1)n.push(i,n[0]),n[0]=t;else{for(r--,n.push(n[r-1],n[r]);r>e;){let s=r-2;n[r]=n[s],r--}n[e]=t,n[e+1]=i}}function uf(n,e,t){let i=Xo(n,e);return i>=0?n[i|1]=t:(i=~i,Nb(n,i,e,t)),i}function th(n,e){let t=Xo(n,e);if(t>=0)return n[t|1]}function Xo(n,e){return Pb(n,e,1)}function Pb(n,e,t){let i=0,r=n.length>>t;for(;r!==i;){let s=i+(r-i>>1),o=n[s<<t];if(e===o)return s<<t;o>e?r=s:i=s+1}return~(r<<t)}var Ss={},Vn=[],Nl=new ht(""),d0=new ht("",-1),h0=new ht(""),Pl=class{get(e,t=Gr){if(t===Gr){let i=new Error(`NullInjectorError: No provider for ${Qn(e)}!`);throw i.name="NullInjectorError",i}return t}};function Oo(n){return n[yb]||null}function Lb(n){return n[_b]||null}function Fb(n){return n[vb]||null}function Ob(n){return{\u0275providers:n}}function kb(...n){return{\u0275providers:f0(!0,n),\u0275fromNgModule:!0}}function f0(n,...e){let t=[],i=new Set,r,s=o=>{t.push(o)};return cf(e,o=>{let a=o;gh(a,s,[],i)&&(r||=[],r.push(a))}),r!==void 0&&p0(r,s),t}function p0(n,e){for(let t=0;t<n.length;t++){let{ngModule:i,providers:r}=n[t];df(r,s=>{e(s,i)})}}function gh(n,e,t,i){if(n=ui(n),!n)return!1;let r=null,s=vg(n),o=!s&&Oo(n);if(!s&&!o){let l=n.ngModule;if(s=vg(l),s)r=l;else return!1}else{if(o&&!o.standalone)return!1;r=n}let a=i.has(r);if(o){if(a)return!1;if(i.add(r),o.dependencies){let l=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let c of l)gh(c,e,t,i)}}else if(s){if(s.imports!=null&&!a){i.add(r);let c;cf(s.imports,u=>{gh(u,e,t,i)&&(c||=[],c.push(u))}),c!==void 0&&p0(c,e)}if(!a){let c=Fo(r)||(()=>new r);e({provide:r,useFactory:c,deps:Vn},r),e({provide:h0,useValue:r,multi:!0},r),e({provide:Nl,useValue:()=>xt(r),multi:!0},r)}let l=s.providers;if(l!=null&&!a){let c=n;df(l,u=>{e(u,c)})}}else return!1;return r!==n&&n.providers!==void 0}function df(n,e){for(let t of n)o0(t)&&(t=t.\u0275providers),Array.isArray(t)?df(t,e):e(t)}var Ub=Dt({provide:String,useValue:Dt});function m0(n){return n!==null&&typeof n=="object"&&Ub in n}function Bb(n){return!!(n&&n.useExisting)}function Vb(n){return!!(n&&n.useFactory)}function yh(n){return typeof n=="function"}var ec=new ht(""),Ml={},Eg={},nh;function hf(){return nh===void 0&&(nh=new Pl),nh}var gr=class{},ko=class extends gr{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,i,r){super(),this.parent=t,this.source=i,this.scopes=r,vh(e,o=>this.processProvider(o)),this.records.set(d0,_s(void 0,this)),r.has("environment")&&this.records.set(gr,_s(void 0,this));let s=this.records.get(ec);s!=null&&typeof s.value=="string"&&this.scopes.add(s.value),this.injectorDefTypes=new Set(this.get(h0,Vn,tt.Self))}retrieve(e,t){let i=t;return this.get(e,i.optional?gl:Gr,i)}destroy(){Ro(this),this._destroyed=!0;let e=Ye(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of t)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),Ye(e)}}onDestroy(e){return Ro(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){Ro(this);let t=Gi(this),i=Kn(void 0),r;try{return e()}finally{Gi(t),Kn(i)}}get(e,t=Gr,i=tt.Default){if(Ro(this),e.hasOwnProperty(Sg))return e[Sg](this);i=Ql(i);let r,s=Gi(this),o=Kn(void 0);try{if(!(i&tt.SkipSelf)){let l=this.records.get(e);if(l===void 0){let c=$b(e)&&af(e);c&&this.injectableDefInScope(c)?l=_s(_h(e),Ml):l=null,this.records.set(e,l)}if(l!=null)return this.hydrate(e,l,i)}let a=i&tt.Self?hf():this.parent;return t=i&tt.Optional&&t===Gr?null:t,a.get(e,t)}catch(a){if(a.name==="NullInjectorError"){if((a[Al]=a[Al]||[]).unshift(Qn(e)),s)throw a;return Db(a,e,"R3InjectorError",this.source)}else throw a}finally{Kn(o),Gi(s)}}resolveInjectorInitializers(){let e=Ye(null),t=Gi(this),i=Kn(void 0),r;try{let s=this.get(Nl,Vn,tt.Self);for(let o of s)o()}finally{Gi(t),Kn(i),Ye(e)}}toString(){let e=[],t=this.records;for(let i of t.keys())e.push(Qn(i));return`R3Injector[${e.join(", ")}]`}processProvider(e){e=ui(e);let t=yh(e)?e:ui(e&&e.provide),i=zb(e);if(!yh(e)&&e.multi===!0){let r=this.records.get(t);r||(r=_s(void 0,Ml,!0),r.factory=()=>mh(r.multi),this.records.set(t,r)),t=e,r.multi.push(e)}this.records.set(t,i)}hydrate(e,t,i){let r=Ye(null);try{return t.value===Eg?a0(Qn(e)):t.value===Ml&&(t.value=Eg,t.value=t.factory(void 0,i)),typeof t.value=="object"&&t.value&&jb(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{Ye(r)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=ui(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function _h(n){let e=af(n),t=e!==null?e.factory:Fo(n);if(t!==null)return t;if(n instanceof ht)throw new at(204,!1);if(n instanceof Function)return Hb(n);throw new at(204,!1)}function Hb(n){if(n.length>0)throw new at(204,!1);let t=mb(n);return t!==null?()=>t.factory(n):()=>new n}function zb(n){if(m0(n))return _s(void 0,n.useValue);{let e=Gb(n);return _s(e,Ml)}}function Gb(n,e,t){let i;if(yh(n)){let r=ui(n);return Fo(r)||_h(r)}else if(m0(n))i=()=>ui(n.useValue);else if(Vb(n))i=()=>n.useFactory(...mh(n.deps||[]));else if(Bb(n))i=(r,s)=>xt(ui(n.useExisting),s!==void 0&&s&tt.Optional?tt.Optional:void 0);else{let r=ui(n&&(n.useClass||n.provide));if(Wb(n))i=()=>new r(...mh(n.deps));else return Fo(r)||_h(r)}return i}function Ro(n){if(n.destroyed)throw new at(205,!1)}function _s(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function Wb(n){return!!n.deps}function jb(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function $b(n){return typeof n=="function"||typeof n=="object"&&n instanceof ht}function vh(n,e){for(let t of n)Array.isArray(t)?vh(t,e):t&&o0(t)?vh(t.\u0275providers,e):e(t)}function g0(n,e){let t;n instanceof ko?(Ro(n),t=n):t=new Il(n);let i,r=Gi(t),s=Kn(void 0);try{return e()}finally{Gi(r),Kn(s)}}function y0(){return l0()!==void 0||Co()!=null}function qb(n){if(!y0())throw new at(-203,!1)}function Xb(n){return typeof n=="function"}var $i=0,$e=1,Ge=2,yn=3,di=4,hi=5,Uo=6,Ll=7,Jt=8,Ms=9,Wi=10,_n=11,Bo=12,wg=13,Is=14,Ci=15,$r=16,vs=17,ji=18,tc=19,_0=20,mr=21,ih=22,qr=23,ei=24,rh=25,wn=26,v0=1;var Xr=7,Fl=8,Es=9,mn=10;function Wr(n){return Array.isArray(n)&&typeof n[v0]=="object"}function qi(n){return Array.isArray(n)&&n[v0]===!0}function x0(n){return(n.flags&4)!==0}function Yo(n){return n.componentOffset>-1}function ff(n){return(n.flags&1)===1}function Qr(n){return!!n.template}function Ol(n){return(n[Ge]&512)!==0}function As(n){return(n[Ge]&256)===256}var xh=class{previousValue;currentValue;firstChange;constructor(e,t,i){this.previousValue=e,this.currentValue=t,this.firstChange=i}isFirstChange(){return this.firstChange}};function b0(n,e,t,i){e!==null?e.applyValueToInputSignal(e,i):n[t]=i}function Yb(n){return n.type.prototype.ngOnChanges&&(n.setInput=Jb),Zb}function Zb(){let n=M0(this),e=n?.current;if(e){let t=n.previous;if(t===Ss)n.previous=e;else for(let i in e)t[i]=e[i];n.current=null,this.ngOnChanges(e)}}function Jb(n,e,t,i,r){let s=this.declaredInputs[i],o=M0(n)||Kb(n,{previous:Ss,current:null}),a=o.current||(o.current={}),l=o.previous,c=l[s];a[s]=new xh(c&&c.currentValue,t,l===Ss),b0(n,e,r,t)}var S0="__ngSimpleChanges__";function M0(n){return n[S0]||null}function Kb(n,e){return n[S0]=e}var Tg=null;var Ct=function(n,e=null,t){Tg?.(n,e,t)},Qb="svg",eS="math";function Di(n){for(;Array.isArray(n);)n=n[$i];return n}function E0(n,e){return Di(e[n])}function Xi(n,e){return Di(e[n.index])}function pf(n,e){return n.data[e]}function w0(n,e){return n[e]}function T0(n,e,t,i){t>=n.data.length&&(n.data[t]=null,n.blueprint[t]=null),e[t]=i}function yr(n,e){let t=e[n];return Wr(t)?t:t[$i]}function tS(n){return(n[Ge]&4)===4}function mf(n){return(n[Ge]&128)===128}function nS(n){return qi(n[yn])}function ws(n,e){return e==null?null:n[e]}function C0(n){n[vs]=0}function D0(n){n[Ge]&1024||(n[Ge]|=1024,mf(n)&&Zo(n))}function iS(n,e){for(;n>0;)e=e[Is],n--;return e}function nc(n){return!!(n[Ge]&9216||n[ei]?.dirty)}function bh(n){n[Wi].changeDetectionScheduler?.notify(8),n[Ge]&64&&(n[Ge]|=1024),nc(n)&&Zo(n)}function Zo(n){n[Wi].changeDetectionScheduler?.notify(0);let e=Yr(n);for(;e!==null&&!(e[Ge]&8192||(e[Ge]|=8192,!mf(e)));)e=Yr(e)}function I0(n,e){if(As(n))throw new at(911,!1);n[mr]===null&&(n[mr]=[]),n[mr].push(e)}function rS(n,e){if(n[mr]===null)return;let t=n[mr].indexOf(e);t!==-1&&n[mr].splice(t,1)}function Yr(n){let e=n[yn];return qi(e)?e[yn]:e}function gf(n){return n[Ll]??=[]}function yf(n){return n.cleanup??=[]}function sS(n,e,t,i){let r=gf(e);r.push(t),n.firstCreatePass&&yf(n).push(i,r.length-1)}var Qe={lFrame:U0(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Sh=!1;function oS(){return Qe.lFrame.elementDepthCount}function aS(){Qe.lFrame.elementDepthCount++}function lS(){Qe.lFrame.elementDepthCount--}function A0(){return Qe.bindingsEnabled}function cS(){return Qe.skipHydrationRootTNode!==null}function uS(n){return Qe.skipHydrationRootTNode===n}function dS(){Qe.skipHydrationRootTNode=null}function pt(){return Qe.lFrame.lView}function Ln(){return Qe.lFrame.tView}function Ae(n){return Qe.lFrame.contextLView=n,n[Jt]}function Re(n){return Qe.lFrame.contextLView=null,n}function Yi(){let n=R0();for(;n!==null&&n.type===64;)n=n.parent;return n}function R0(){return Qe.lFrame.currentTNode}function hS(){let n=Qe.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function Rs(n,e){let t=Qe.lFrame;t.currentTNode=n,t.isParent=e}function N0(){return Qe.lFrame.isParent}function fS(){Qe.lFrame.isParent=!1}function P0(){return Qe.lFrame.contextLView}function L0(){return Sh}function kl(n){let e=Sh;return Sh=n,e}function pS(){return Qe.lFrame.bindingIndex}function mS(n){return Qe.lFrame.bindingIndex=n}function ic(){return Qe.lFrame.bindingIndex++}function _f(n){let e=Qe.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function gS(){return Qe.lFrame.inI18n}function yS(n,e){let t=Qe.lFrame;t.bindingIndex=t.bindingRootIndex=n,Mh(e)}function _S(){return Qe.lFrame.currentDirectiveIndex}function Mh(n){Qe.lFrame.currentDirectiveIndex=n}function vS(n){let e=Qe.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function F0(){return Qe.lFrame.currentQueryIndex}function vf(n){Qe.lFrame.currentQueryIndex=n}function xS(n){let e=n[$e];return e.type===2?e.declTNode:e.type===1?n[hi]:null}function O0(n,e,t){if(t&tt.SkipSelf){let r=e,s=n;for(;r=r.parent,r===null&&!(t&tt.Host);)if(r=xS(s),r===null||(s=s[Is],r.type&10))break;if(r===null)return!1;e=r,n=s}let i=Qe.lFrame=k0();return i.currentTNode=e,i.lView=n,!0}function xf(n){let e=k0(),t=n[$e];Qe.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function k0(){let n=Qe.lFrame,e=n===null?null:n.child;return e===null?U0(n):e}function U0(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function B0(){let n=Qe.lFrame;return Qe.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var V0=B0;function bf(){let n=B0();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function bS(n){return(Qe.lFrame.contextLView=iS(n,Qe.lFrame.contextLView))[Jt]}function Ri(){return Qe.lFrame.selectedIndex}function Zr(n){Qe.lFrame.selectedIndex=n}function SS(){let n=Qe.lFrame;return pf(n.tView,n.selectedIndex)}function H0(){return Qe.lFrame.currentNamespace}var z0=!0;function Sf(){return z0}function Mf(n){z0=n}function MS(n,e,t){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:s}=e.type.prototype;if(i){let o=Yb(e);(t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o)}r&&(t.preOrderHooks??=[]).push(0-n,r),s&&((t.preOrderHooks??=[]).push(n,s),(t.preOrderCheckHooks??=[]).push(n,s))}function G0(n,e){for(let t=e.directiveStart,i=e.directiveEnd;t<i;t++){let s=n.data[t].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:u}=s;o&&(n.contentHooks??=[]).push(-t,o),a&&((n.contentHooks??=[]).push(t,a),(n.contentCheckHooks??=[]).push(t,a)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),u!=null&&(n.destroyHooks??=[]).push(t,u)}}function El(n,e,t){W0(n,e,3,t)}function wl(n,e,t,i){(n[Ge]&3)===t&&W0(n,e,t,i)}function sh(n,e){let t=n[Ge];(t&3)===e&&(t&=16383,t+=1,n[Ge]=t)}function W0(n,e,t,i){let r=i!==void 0?n[vs]&65535:0,s=i??-1,o=e.length-1,a=0;for(let l=r;l<o;l++)if(typeof e[l+1]=="number"){if(a=e[l],i!=null&&a>=i)break}else e[l]<0&&(n[vs]+=65536),(a<s||s==-1)&&(ES(n,t,e,l),n[vs]=(n[vs]&4294901760)+l+2),l++}function Cg(n,e){Ct(4,n,e);let t=Ye(null);try{e.call(n)}finally{Ye(t),Ct(5,n,e)}}function ES(n,e,t,i){let r=t[i]<0,s=t[i+1],o=r?-t[i]:t[i],a=n[o];r?n[Ge]>>14<n[vs]>>16&&(n[Ge]&3)===e&&(n[Ge]+=16384,Cg(a,s)):Cg(a,s)}var bs=-1,Vo=class{factory;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,i){this.factory=e,this.canSeeViewProviders=t,this.injectImpl=i}};function wS(n){return(n.flags&8)!==0}function TS(n){return(n.flags&16)!==0}function CS(n,e,t){let i=0;for(;i<t.length;){let r=t[i];if(typeof r=="number"){if(r!==0)break;i++;let s=t[i++],o=t[i++],a=t[i++];n.setAttribute(e,o,a,s)}else{let s=r,o=t[++i];IS(s)?n.setProperty(e,s,o):n.setAttribute(e,s,o),i++}}return i}function DS(n){return n===3||n===4||n===6}function IS(n){return n.charCodeAt(0)===64}function Ef(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let i=0;i<e.length;i++){let r=e[i];typeof r=="number"?t=r:t===0||(t===-1||t===2?Dg(n,t,r,null,e[++i]):Dg(n,t,r,null,null))}}return n}function Dg(n,e,t,i,r){let s=0,o=n.length;if(e===-1)o=-1;else for(;s<n.length;){let a=n[s++];if(typeof a=="number"){if(a===e){o=-1;break}else if(a>e){o=s-1;break}}}for(;s<n.length;){let a=n[s];if(typeof a=="number")break;if(a===t){r!==null&&(n[s+1]=r);return}s++,r!==null&&s++}o!==-1&&(n.splice(o,0,e),s=o+1),n.splice(s++,0,t),r!==null&&n.splice(s++,0,r)}function j0(n){return n!==bs}function Ul(n){return n&32767}function AS(n){return n>>16}function Bl(n,e){let t=AS(n),i=e;for(;t>0;)i=i[Is],t--;return i}var Eh=!0;function Ig(n){let e=Eh;return Eh=n,e}var RS=256,$0=RS-1,q0=5,NS=0,Ti={};function PS(n,e,t){let i;typeof t=="string"?i=t.charCodeAt(0)||0:t.hasOwnProperty(Po)&&(i=t[Po]),i==null&&(i=t[Po]=NS++);let r=i&$0,s=1<<r;e.data[n+(r>>q0)]|=s}function X0(n,e){let t=Y0(n,e);if(t!==-1)return t;let i=e[$e];i.firstCreatePass&&(n.injectorIndex=e.length,oh(i.data,n),oh(e,null),oh(i.blueprint,null));let r=wf(n,e),s=n.injectorIndex;if(j0(r)){let o=Ul(r),a=Bl(r,e),l=a[$e].data;for(let c=0;c<8;c++)e[s+c]=a[o+c]|l[o+c]}return e[s+8]=r,s}function oh(n,e){n.push(0,0,0,0,0,0,0,0,e)}function Y0(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function wf(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,i=null,r=e;for(;r!==null;){if(i=ey(r),i===null)return bs;if(t++,r=r[Is],i.injectorIndex!==-1)return i.injectorIndex|t<<16}return bs}function LS(n,e,t){PS(n,e,t)}function Z0(n,e,t){if(t&tt.Optional||n!==void 0)return n;lf(e,"NodeInjector")}function J0(n,e,t,i){if(t&tt.Optional&&i===void 0&&(i=null),(t&(tt.Self|tt.Host))===0){let r=n[Ms],s=Kn(void 0);try{return r?r.get(e,i,t&tt.Optional):c0(e,i,t&tt.Optional)}finally{Kn(s)}}return Z0(i,e,t)}function K0(n,e,t,i=tt.Default,r){if(n!==null){if(e[Ge]&2048&&!(i&tt.Self)){let o=US(n,e,t,i,Ti);if(o!==Ti)return o}let s=Q0(n,e,t,i,Ti);if(s!==Ti)return s}return J0(e,t,i,r)}function Q0(n,e,t,i,r){let s=OS(t);if(typeof s=="function"){if(!O0(e,n,i))return i&tt.Host?Z0(r,t,i):J0(e,t,i,r);try{let o;if(o=s(i),o==null&&!(i&tt.Optional))lf(t);else return o}finally{V0()}}else if(typeof s=="number"){let o=null,a=Y0(n,e),l=bs,c=i&tt.Host?e[Ci][hi]:null;for((a===-1||i&tt.SkipSelf)&&(l=a===-1?wf(n,e):e[a+8],l===bs||!Rg(i,!1)?a=-1:(o=e[$e],a=Ul(l),e=Bl(l,e)));a!==-1;){let u=e[$e];if(Ag(s,a,u.data)){let d=FS(a,e,t,o,i,c);if(d!==Ti)return d}l=e[a+8],l!==bs&&Rg(i,e[$e].data[a+8]===c)&&Ag(s,a,e)?(o=u,a=Ul(l),e=Bl(l,e)):a=-1}}return r}function FS(n,e,t,i,r,s){let o=e[$e],a=o.data[n+8],l=i==null?Yo(a)&&Eh:i!=o&&(a.type&3)!==0,c=r&tt.Host&&s===a,u=Tl(a,o,t,l,c);return u!==null?Vl(e,o,u,a,r):Ti}function Tl(n,e,t,i,r){let s=n.providerIndexes,o=e.data,a=s&1048575,l=n.directiveStart,c=n.directiveEnd,u=s>>20,d=i?a:a+u,h=r?a+u:c;for(let f=d;f<h;f++){let m=o[f];if(f<l&&t===m||f>=l&&m.type===t)return f}if(r){let f=o[l];if(f&&Qr(f)&&f.type===t)return l}return null}function Vl(n,e,t,i,r){let s=n[t],o=e.data;if(s instanceof Vo){let a=s;a.resolving&&a0(xb(o[t]));let l=Ig(a.canSeeViewProviders);a.resolving=!0;let c,u=a.injectImpl?Kn(a.injectImpl):null,d=O0(n,i,tt.Default);try{s=n[t]=a.factory(void 0,r,o,n,i),e.firstCreatePass&&t>=i.directiveStart&&MS(t,o[t],e)}finally{u!==null&&Kn(u),Ig(l),a.resolving=!1,V0()}}return s}function OS(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=n.hasOwnProperty(Po)?n[Po]:void 0;return typeof e=="number"?e>=0?e&$0:kS:e}function Ag(n,e,t){let i=1<<n;return!!(t[e+(n>>q0)]&i)}function Rg(n,e){return!(n&tt.Self)&&!(n&tt.Host&&e)}var jr=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,i){return K0(this._tNode,this._lView,e,Ql(i),t)}};function kS(){return new jr(Yi(),pt())}function US(n,e,t,i,r){let s=n,o=e;for(;s!==null&&o!==null&&o[Ge]&2048&&!Ol(o);){let a=Q0(s,o,t,i|tt.Self,Ti);if(a!==Ti)return a;let l=s.parent;if(!l){let c=o[_0];if(c){let u=c.get(t,Ti,i);if(u!==Ti)return u}l=ey(o),o=o[Is]}s=l}return r}function ey(n){let e=n[$e],t=e.type;return t===2?e.declTNode:t===1?n[hi]:null}function Ng(n,e=null,t=null,i){let r=BS(n,e,t,i);return r.resolveInjectorInitializers(),r}function BS(n,e=null,t=null,i,r=new Set){let s=[t||Vn,kb(n)];return i=i||(typeof n=="object"?void 0:Qn(n)),new ko(s,e||hf(),i||null,r)}var Ts=class n{static THROW_IF_NOT_FOUND=Gr;static NULL=new Pl;static create(e,t){if(Array.isArray(e))return Ng({name:""},t,e,"");{let i=e.name??"";return Ng({name:i},e.parent,e.providers,i)}}static \u0275prov=Bt({token:n,providedIn:"any",factory:()=>xt(d0)});static __NG_ELEMENT_ID__=-1};var VS=new ht("");VS.__NG_ELEMENT_ID__=n=>{let e=Yi();if(e===null)throw new at(204,!1);if(e.type&2)return e.value;if(n&tt.Optional)return null;throw new at(204,!1)};var ty=!1,rc=(()=>{class n{static __NG_ELEMENT_ID__=HS;static __NG_ENV_ID__=t=>t}return n})(),Hl=class extends rc{_lView;constructor(e){super(),this._lView=e}onDestroy(e){let t=this._lView;return As(t)?(e(),()=>{}):(I0(t,e),()=>rS(t,e))}};function HS(){return new Hl(pt())}var Jr=class{},Tf=new ht("",{providedIn:"root",factory:()=>!1});var ny=new ht(""),Cf=new ht(""),sc=(()=>{class n{taskId=0;pendingTasks=new Set;get _hasPendingTasks(){return this.hasPendingTasks.value}hasPendingTasks=new Io(!1);add(){this._hasPendingTasks||this.hasPendingTasks.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.pendingTasks.size===0&&this._hasPendingTasks&&this.hasPendingTasks.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this._hasPendingTasks&&this.hasPendingTasks.next(!1)}static \u0275prov=Bt({token:n,providedIn:"root",factory:()=>new n})}return n})();var wh=class extends fr{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,y0()&&(this.destroyRef=it(rc,{optional:!0})??void 0,this.pendingTasks=it(sc,{optional:!0})??void 0)}emit(e){let t=Ye(null);try{super.next(e)}finally{Ye(t)}}subscribe(e,t,i){let r=e,s=t||(()=>null),o=i;if(e&&typeof e=="object"){let l=e;r=l.next?.bind(l),s=l.error?.bind(l),o=l.complete?.bind(l)}this.__isAsync&&(s=this.wrapInTimeout(s),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let a=super.subscribe({next:r,error:s,complete:o});return e instanceof En&&e.add(a),a}wrapInTimeout(e){return t=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},pr=wh;function Ho(...n){}function iy(n){let e,t;function i(){n=Ho;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),i()})),()=>i()}function Pg(n){return queueMicrotask(()=>n()),()=>{n=Ho}}var Df="isAngularZone",zl=Df+"_ID",zS=0,gn=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new pr(!1);onMicrotaskEmpty=new pr(!1);onStable=new pr(!1);onError=new pr(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:s=ty}=e;if(typeof Zone>"u")throw new at(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=s,jS(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Df)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new at(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new at(909,!1)}run(e,t,i){return this._inner.run(e,t,i)}runTask(e,t,i,r){let s=this._inner,o=s.scheduleEventTask("NgZoneEvent: "+r,e,GS,Ho,Ho);try{return s.runTask(o,t,i)}finally{s.cancelTask(o)}}runGuarded(e,t,i){return this._inner.runGuarded(e,t,i)}runOutsideAngular(e){return this._outer.run(e)}},GS={};function If(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function WS(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){iy(()=>{n.callbackScheduled=!1,Th(n),n.isCheckStableRunning=!0,If(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),Th(n)}function jS(n){let e=()=>{WS(n)},t=zS++;n._inner=n._inner.fork({name:"angular",properties:{[Df]:!0,[zl]:t,[zl+t]:!0},onInvokeTask:(i,r,s,o,a,l)=>{if($S(l))return i.invokeTask(s,o,a,l);try{return Lg(n),i.invokeTask(s,o,a,l)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),Fg(n)}},onInvoke:(i,r,s,o,a,l,c)=>{try{return Lg(n),i.invoke(s,o,a,l,c)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!qS(l)&&e(),Fg(n)}},onHasTask:(i,r,s,o)=>{i.hasTask(s,o),r===s&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,Th(n),If(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(i,r,s,o)=>(i.handleError(s,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function Th(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function Lg(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function Fg(n){n._nesting--,If(n)}var Gl=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new pr;onMicrotaskEmpty=new pr;onStable=new pr;onError=new pr;run(e,t,i){return e.apply(t,i)}runGuarded(e,t,i){return e.apply(t,i)}runOutsideAngular(e){return e()}runTask(e,t,i,r){return e.apply(t,i)}};function $S(n){return ry(n,"__ignore_ng_zone__")}function qS(n){return ry(n,"__scheduler_tick__")}function ry(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Ii=class{_console=console;handleError(e){this._console.error("ERROR",e)}},XS=new ht("",{providedIn:"root",factory:()=>{let n=it(gn),e=it(Ii);return t=>n.runOutsideAngular(()=>e.handleError(t))}}),Ch=class{destroyed=!1;listeners=null;errorHandler=it(Ii,{optional:!0});destroyRef=it(rc);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(e){if(this.destroyed)throw new at(953,!1);return(this.listeners??=[]).push(e),{unsubscribe:()=>{let t=this.listeners?.indexOf(e);t!==void 0&&t!==-1&&this.listeners?.splice(t,1)}}}emit(e){if(this.destroyed){console.warn(t0(953,!1));return}if(this.listeners===null)return;let t=Ye(null);try{for(let i of this.listeners)try{i(e)}catch(r){this.errorHandler?.handleError(r)}}finally{Ye(t)}}};function oc(n){return new Ch}function YS(){return Ns(Yi(),pt())}function Ns(n,e){return new Jo(Xi(n,e))}var Jo=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=YS}return n})();function ZS(n){return n instanceof Jo?n.nativeElement:n}function nt(n,e){let t=zd(n,e?.equal),i=t[wi];return t.set=r=>ml(i,r),t.update=r=>Gd(i,r),t.asReadonly=JS.bind(t),t}function JS(){let n=this[wi];if(n.readonlyFn===void 0){let e=()=>this();e[wi]=n,n.readonlyFn=e}return n.readonlyFn}function KS(){return this._results[Symbol.iterator]()}var Dh=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new fr}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let i=Rb(e);(this._changesDetected=!Ab(this._results,i,t))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=KS};function sy(n){return(n.flags&128)===128}var oy=(function(n){return n[n.OnPush=0]="OnPush",n[n.Default=1]="Default",n})(oy||{}),ay=new Map,QS=0;function eM(){return QS++}function tM(n){ay.set(n[tc],n)}function Ih(n){ay.delete(n[tc])}var Og="__ngContext__";function Ko(n,e){Wr(e)?(n[Og]=e[tc],tM(e)):n[Og]=e}function ly(n){return uy(n[Bo])}function cy(n){return uy(n[di])}function uy(n){for(;n!==null&&!qi(n);)n=n[di];return n}var Ah;function dy(n){Ah=n}function nM(){if(Ah!==void 0)return Ah;if(typeof document<"u")return document;throw new at(210,!1)}var Af=new ht("",{providedIn:"root",factory:()=>iM}),iM="ng",Rf=new ht(""),Qo=new ht("",{providedIn:"platform",factory:()=>"unknown"});var Nf=new ht("",{providedIn:"root",factory:()=>nM().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var rM="h",sM="b";var hy=!1,oM=new ht("",{providedIn:"root",factory:()=>hy});var fy=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(fy||{}),ac=new ht(""),kg=new Set;function ea(n){kg.has(n)||(kg.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var py=(()=>{class n{view;node;constructor(t,i){this.view=t,this.node=i}static __NG_ELEMENT_ID__=aM}return n})();function aM(){return new py(pt(),Yi())}var lM=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=Bt({token:n,providedIn:"root",factory:()=>new n})}return n})();var cM=(n,e,t,i)=>{};function uM(n,e,t,i){cM(n,e,t,i)}var dM=()=>null;function my(n,e,t=!1){return dM(n,e,t)}function gy(n,e){let t=n.contentQueries;if(t!==null){let i=Ye(null);try{for(let r=0;r<t.length;r+=2){let s=t[r],o=t[r+1];if(o!==-1){let a=n.data[o];vf(s),a.contentQueries(2,e[o],o)}}}finally{Ye(i)}}}function Rh(n,e,t){vf(0);let i=Ye(null);try{e(n,t)}finally{Ye(i)}}function yy(n,e,t){if(x0(e)){let i=Ye(null);try{let r=e.directiveStart,s=e.directiveEnd;for(let o=r;o<s;o++){let a=n.data[o];if(a.contentQueries){let l=t[o];a.contentQueries(1,l,o)}}}finally{Ye(i)}}}var Ai=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n})(Ai||{});var Wl=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${e0})`}};function Pf(n){return n instanceof Wl?n.changingThisBreaksApplicationSecurity:n}function hM(n,e){let t=fM(n);if(t!=null&&t!==e){if(t==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${t} (see ${e0})`)}return t===e}function fM(n){return n instanceof Wl&&n.getTypeName()||null}var pM=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function mM(n){return n=String(n),n.match(pM)?n:"unsafe:"+n}function gM(n,e){return n.createText(e)}function yM(n,e,t){n.setValue(e,t)}function _y(n,e,t){return n.createElement(e,t)}function jl(n,e,t,i,r){n.insertBefore(e,t,i,r)}function vy(n,e,t){n.appendChild(e,t)}function Ug(n,e,t,i,r){i!==null?jl(n,e,t,i,r):vy(n,e,t)}function _M(n,e,t){n.removeChild(null,e,t)}function vM(n,e,t){n.setAttribute(e,"style",t)}function xM(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function xy(n,e,t){let{mergedAttrs:i,classes:r,styles:s}=t;i!==null&&CS(n,e,i),r!==null&&xM(n,e,r),s!==null&&vM(n,e,s)}var by=(function(n){return n[n.NONE=0]="NONE",n[n.HTML=1]="HTML",n[n.STYLE=2]="STYLE",n[n.SCRIPT=3]="SCRIPT",n[n.URL=4]="URL",n[n.RESOURCE_URL=5]="RESOURCE_URL",n[n.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",n})(by||{});function Ni(n){let e=bM();return e?e.sanitize(by.URL,n)||"":hM(n,"URL")?Pf(n):mM(Lo(n))}function bM(){let n=pt();return n&&n[Wi].sanitizer}function ta(n){return n.ownerDocument.defaultView}function SM(n,e,t){let i=n.length;for(;;){let r=n.indexOf(e,t);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let s=e.length;if(r+s===i||n.charCodeAt(r+s)<=32)return r}t=r+1}}var Sy="ng-template";function MM(n,e,t,i){let r=0;if(i){for(;r<e.length&&typeof e[r]=="string";r+=2)if(e[r]==="class"&&SM(e[r+1].toLowerCase(),t,0)!==-1)return!0}else if(Lf(n))return!1;if(r=e.indexOf(1,r),r>-1){let s;for(;++r<e.length&&typeof(s=e[r])=="string";)if(s.toLowerCase()===t)return!0}return!1}function Lf(n){return n.type===4&&n.value!==Sy}function EM(n,e,t){let i=n.type===4&&!t?Sy:n.value;return e===i}function wM(n,e,t){let i=4,r=n.attrs,s=r!==null?DM(r):0,o=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!o&&!li(i)&&!li(l))return!1;if(o&&li(l))continue;o=!1,i=l|i&1;continue}if(!o)if(i&4){if(i=2|i&1,l!==""&&!EM(n,l,t)||l===""&&e.length===1){if(li(i))return!1;o=!0}}else if(i&8){if(r===null||!MM(n,r,l,t)){if(li(i))return!1;o=!0}}else{let c=e[++a],u=TM(l,r,Lf(n),t);if(u===-1){if(li(i))return!1;o=!0;continue}if(c!==""){let d;if(u>s?d="":d=r[u+1].toLowerCase(),i&2&&c!==d){if(li(i))return!1;o=!0}}}}return li(i)||o}function li(n){return(n&1)===0}function TM(n,e,t,i){if(e===null)return-1;let r=0;if(i||!t){let s=!1;for(;r<e.length;){let o=e[r];if(o===n)return r;if(o===3||o===6)s=!0;else if(o===1||o===2){let a=e[++r];for(;typeof a=="string";)a=e[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=s?1:2}return-1}else return IM(e,n)}function CM(n,e,t=!1){for(let i=0;i<e.length;i++)if(wM(n,e[i],t))return!0;return!1}function DM(n){for(let e=0;e<n.length;e++){let t=n[e];if(DS(t))return e}return n.length}function IM(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let i=n[t];if(typeof i=="number")return-1;if(i===e)return t;t++}return-1}function Bg(n,e){return n?":not("+e.trim()+")":e}function AM(n){let e=n[0],t=1,i=2,r="",s=!1;for(;t<n.length;){let o=n[t];if(typeof o=="string")if(i&2){let a=n[++t];r+="["+o+(a.length>0?'="'+a+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!li(o)&&(e+=Bg(s,r),r=""),i=o,s=s||!li(i);t++}return r!==""&&(e+=Bg(s,r)),e}function RM(n){return n.map(AM).join(",")}function NM(n){let e=[],t=[],i=1,r=2;for(;i<n.length;){let s=n[i];if(typeof s=="string")r===2?s!==""&&e.push(s,n[++i]):r===8&&t.push(s);else{if(!li(r))break;r=s}i++}return t.length&&e.push(1,...t),e}var fi={};function Ff(n,e,t,i,r,s,o,a,l,c,u){let d=wn+i,h=d+r,f=PM(d,h),m=typeof c=="function"?c():c;return f[$e]={type:n,blueprint:f,template:t,queries:null,viewQuery:a,declTNode:e,data:f.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:h,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof s=="function"?s():s,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:l,consts:m,incompleteFirstPass:!1,ssrId:u}}function PM(n,e){let t=[];for(let i=0;i<e;i++)t.push(i<n?null:fi);return t}function LM(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=Ff(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function Of(n,e,t,i,r,s,o,a,l,c,u){let d=e.blueprint.slice();return d[$i]=r,d[Ge]=i|4|128|8|64|1024,(c!==null||n&&n[Ge]&2048)&&(d[Ge]|=2048),C0(d),d[yn]=d[Is]=n,d[Jt]=t,d[Wi]=o||n&&n[Wi],d[_n]=a||n&&n[_n],d[Ms]=l||n&&n[Ms]||null,d[hi]=s,d[tc]=eM(),d[Uo]=u,d[_0]=c,d[Ci]=e.type==2?n[Ci]:d,d}function FM(n,e,t){let i=Xi(e,n),r=LM(t),s=n[Wi].rendererFactory,o=kf(n,Of(n,r,null,My(t),i,e,null,s.createRenderer(i,t),null,null,null));return n[e.index]=o}function My(n){let e=16;return n.signals?e=4096:n.onPush&&(e=64),e}function Ey(n,e,t,i){if(t===0)return-1;let r=e.length;for(let s=0;s<t;s++)e.push(i),n.blueprint.push(i),n.data.push(null);return r}function kf(n,e){return n[Bo]?n[wg][di]=e:n[Bo]=e,n[wg]=e,e}function H(n=1){wy(Ln(),pt(),Ri()+n,!1)}function wy(n,e,t,i){if(!i)if((e[Ge]&3)===3){let s=n.preOrderCheckHooks;s!==null&&El(e,s,t)}else{let s=n.preOrderHooks;s!==null&&wl(e,s,0,t)}Zr(t)}var lc=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(lc||{});function Nh(n,e,t,i){let r=Ye(null);try{let[s,o,a]=n.inputs[t],l=null;(o&lc.SignalBased)!==0&&(l=e[s][wi]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):a!==null&&(i=a.call(e,i)),n.setInput!==null?n.setInput(e,l,i,t,s):b0(e,l,s,i)}finally{Ye(r)}}function Ty(n,e,t,i,r){let s=Ri(),o=i&2;try{Zr(-1),o&&e.length>wn&&wy(n,e,wn,!1),Ct(o?2:0,r),t(i,r)}finally{Zr(s),Ct(o?3:1,r)}}function Uf(n,e,t){zM(n,e,t),(t.flags&64)===64&&GM(n,e,t)}function Cy(n,e,t=Xi){let i=e.localNames;if(i!==null){let r=e.index+1;for(let s=0;s<i.length;s+=2){let o=i[s+1],a=o===-1?t(e,n):n[o];n[r++]=a}}}function OM(n,e,t,i){let s=i.get(oM,hy)||t===Ai.ShadowDom,o=n.selectRootElement(e,s);if(o?.tagName?.toLowerCase()==="script")throw new at(905,!1);return kM(o),o}function kM(n){UM(n)}var UM=()=>null;function BM(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function VM(n,e,t,i,r,s,o,a){if(!a&&Bf(e,n,t,i,r)){Yo(e)&&HM(t,e.index);return}if(e.type&3){let l=Xi(e,t);i=BM(i),r=o!=null?o(r,e.value||"",i):r,s.setProperty(l,i,r)}else e.type&12}function HM(n,e){let t=yr(e,n);t[Ge]&16||(t[Ge]|=64)}function zM(n,e,t){let i=t.directiveStart,r=t.directiveEnd;Yo(t)&&FM(e,t,n.data[i+t.componentOffset]),n.firstCreatePass||X0(t,e);let s=t.initialInputs;for(let o=i;o<r;o++){let a=n.data[o],l=Vl(e,n,o,t);if(Ko(l,e),s!==null&&jM(e,o-i,l,a,t,s),Qr(a)){let c=yr(t.index,e);c[Jt]=Vl(e,n,o,t)}}}function GM(n,e,t){let i=t.directiveStart,r=t.directiveEnd,s=t.index,o=_S();try{Zr(s);for(let a=i;a<r;a++){let l=n.data[a],c=e[a];Mh(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&WM(l,c)}}finally{Zr(-1),Mh(o)}}function WM(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function Dy(n,e){let t=n.directiveRegistry,i=null;if(t)for(let r=0;r<t.length;r++){let s=t[r];CM(e,s.selectors,!1)&&(i??=[],Qr(s)?i.unshift(s):i.push(s))}return i}function jM(n,e,t,i,r,s){let o=s[e];if(o!==null)for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];Nh(i,t,l,c)}}function $M(n,e){let t=n[Ms],i=t?t.get(Ii,null):null;i&&i.handleError(e)}function Bf(n,e,t,i,r){let s=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],a=!1;if(o)for(let l=0;l<o.length;l+=2){let c=o[l],u=o[l+1],d=e.data[c];Nh(d,t[c],u,r),a=!0}if(s)for(let l of s){let c=t[l],u=e.data[l];Nh(u,c,i,r),a=!0}return a}function qM(n,e){let t=yr(e,n),i=t[$e];XM(i,t);let r=t[$i];r!==null&&t[Uo]===null&&(t[Uo]=my(r,t[Ms])),Ct(18),Vf(i,t,t[Jt]),Ct(19,t[Jt])}function XM(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function Vf(n,e,t){xf(e);try{let i=n.viewQuery;i!==null&&Rh(1,i,t);let r=n.template;r!==null&&Ty(n,e,r,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[ji]?.finishViewCreation(n),n.staticContentQueries&&gy(n,e),n.staticViewQueries&&Rh(2,n.viewQuery,t);let s=n.components;s!==null&&YM(e,s)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{e[Ge]&=-5,bf()}}function YM(n,e){for(let t=0;t<e.length;t++)qM(n,e[t])}function cc(n,e,t,i){let r=Ye(null);try{let s=e.tView,a=n[Ge]&4096?4096:16,l=Of(n,s,t,a,null,e,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=n[e.index];l[$r]=c;let u=n[ji];return u!==null&&(l[ji]=u.createEmbeddedView(s)),Vf(s,l,t),l}finally{Ye(r)}}function zo(n,e){return!e||e.firstChild===null||sy(n)}var ZM;function Hf(n,e){return ZM(n,e)}var _r=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(_r||{});function Iy(n){return(n.flags&32)===32}function xs(n,e,t,i,r){if(i!=null){let s,o=!1;qi(i)?s=i:Wr(i)&&(o=!0,i=i[$i]);let a=Di(i);n===0&&t!==null?r==null?vy(e,t,a):jl(e,t,a,r||null,!0):n===1&&t!==null?jl(e,t,a,r||null,!0):n===2?_M(e,a,o):n===3&&e.destroyNode(a),s!=null&&lE(e,n,s,t,r)}}function JM(n,e){Ay(n,e),e[$i]=null,e[hi]=null}function KM(n,e,t,i,r,s){i[$i]=r,i[hi]=e,dc(n,i,t,1,r,s)}function Ay(n,e){e[Wi].changeDetectionScheduler?.notify(9),dc(n,e,e[_n],2,null,null)}function QM(n){let e=n[Bo];if(!e)return ah(n[$e],n);for(;e;){let t=null;if(Wr(e))t=e[Bo];else{let i=e[mn];i&&(t=i)}if(!t){for(;e&&!e[di]&&e!==n;)Wr(e)&&ah(e[$e],e),e=e[yn];e===null&&(e=n),Wr(e)&&ah(e[$e],e),t=e&&e[di]}e=t}}function zf(n,e){let t=n[Es],i=t.indexOf(e);t.splice(i,1)}function uc(n,e){if(As(e))return;let t=e[_n];t.destroyNode&&dc(n,e,t,3,null,null),QM(e)}function ah(n,e){if(As(e))return;let t=Ye(null);try{e[Ge]&=-129,e[Ge]|=256,e[ei]&&To(e[ei]),tE(n,e),eE(n,e),e[$e].type===1&&e[_n].destroy();let i=e[$r];if(i!==null&&qi(e[yn])){i!==e[yn]&&zf(i,e);let r=e[ji];r!==null&&r.detachView(n)}Ih(e)}finally{Ye(t)}}function eE(n,e){let t=n.cleanup,i=e[Ll];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]=="string"){let a=t[o+3];a>=0?i[a]():i[-a].unsubscribe(),o+=2}else{let a=i[t[o+1]];t[o].call(a)}i!==null&&(e[Ll]=null);let r=e[mr];if(r!==null){e[mr]=null;for(let o=0;o<r.length;o++){let a=r[o];a()}}let s=e[qr];if(s!==null){e[qr]=null;for(let o of s)o.destroy()}}function tE(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let i=0;i<t.length;i+=2){let r=e[t[i]];if(!(r instanceof Vo)){let s=t[i+1];if(Array.isArray(s))for(let o=0;o<s.length;o+=2){let a=r[s[o]],l=s[o+1];Ct(4,a,l);try{l.call(a)}finally{Ct(5,a,l)}}else{Ct(4,r,s);try{s.call(r)}finally{Ct(5,r,s)}}}}}function nE(n,e,t){return iE(n,e.parent,t)}function iE(n,e,t){let i=e;for(;i!==null&&i.type&168;)e=i,i=e.parent;if(i===null)return t[$i];if(Yo(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===Ai.None||r===Ai.Emulated)return null}return Xi(i,t)}function rE(n,e,t){return oE(n,e,t)}function sE(n,e,t){return n.type&40?Xi(n,t):null}var oE=sE,Vg;function Gf(n,e,t,i){let r=nE(n,i,e),s=e[_n],o=i.parent||e[hi],a=rE(o,i,e);if(r!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)Ug(s,r,t[l],a,!1);else Ug(s,r,t,a,!1);Vg!==void 0&&Vg(s,i,e,t,r)}function No(n,e){if(e!==null){let t=e.type;if(t&3)return Xi(e,n);if(t&4)return Ph(-1,n[e.index]);if(t&8){let i=e.child;if(i!==null)return No(n,i);{let r=n[e.index];return qi(r)?Ph(-1,r):Di(r)}}else{if(t&128)return No(n,e.next);if(t&32)return Hf(e,n)()||Di(n[e.index]);{let i=Ry(n,e);if(i!==null){if(Array.isArray(i))return i[0];let r=Yr(n[Ci]);return No(r,i)}else return No(n,e.next)}}}return null}function Ry(n,e){if(e!==null){let i=n[Ci][hi],r=e.projection;return i.projection[r]}return null}function Ph(n,e){let t=mn+n+1;if(t<e.length){let i=e[t],r=i[$e].firstChild;if(r!==null)return No(i,r)}return e[Xr]}function Wf(n,e,t,i,r,s,o){for(;t!=null;){if(t.type===128){t=t.next;continue}let a=i[t.index],l=t.type;if(o&&e===0&&(a&&Ko(Di(a),i),t.flags|=2),!Iy(t))if(l&8)Wf(n,e,t.child,i,r,s,!1),xs(e,n,r,a,s);else if(l&32){let c=Hf(t,i),u;for(;u=c();)xs(e,n,r,u,s);xs(e,n,r,a,s)}else l&16?aE(n,e,i,t,r,s):xs(e,n,r,a,s);t=o?t.projectionNext:t.next}}function dc(n,e,t,i,r,s){Wf(t,i,n.firstChild,e,r,s,!1)}function aE(n,e,t,i,r,s){let o=t[Ci],l=o[hi].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let u=l[c];xs(e,n,r,u,s)}else{let c=l,u=o[yn];sy(i)&&(c.flags|=128),Wf(n,e,c,u,r,s,!0)}}function lE(n,e,t,i,r){let s=t[Xr],o=Di(t);s!==o&&xs(e,n,i,s,r);for(let a=mn;a<t.length;a++){let l=t[a];dc(l[$e],l,n,e,i,s)}}function cE(n,e,t,i,r){if(e)r?n.addClass(t,i):n.removeClass(t,i);else{let s=i.indexOf("-")===-1?void 0:_r.DashCase;r==null?n.removeStyle(t,i,s):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),s|=_r.Important),n.setStyle(t,i,r,s))}}function $l(n,e,t,i,r=!1){for(;t!==null;){if(t.type===128){t=r?t.projectionNext:t.next;continue}let s=e[t.index];s!==null&&i.push(Di(s)),qi(s)&&uE(s,i);let o=t.type;if(o&8)$l(n,e,t.child,i);else if(o&32){let a=Hf(t,e),l;for(;l=a();)i.push(l)}else if(o&16){let a=Ry(e,t);if(Array.isArray(a))i.push(...a);else{let l=Yr(e[Ci]);$l(l[$e],l,a,i,!0)}}t=r?t.projectionNext:t.next}return i}function uE(n,e){for(let t=mn;t<n.length;t++){let i=n[t],r=i[$e].firstChild;r!==null&&$l(i[$e],i,r,e)}n[Xr]!==n[$i]&&e.push(n[Xr])}function Ny(n){if(n[rh]!==null){for(let e of n[rh])e.impl.addSequence(e);n[rh].length=0}}var Py=[];function dE(n){return n[ei]??hE(n)}function hE(n){let e=Py.pop()??Object.create(pE);return e.lView=n,e}function fE(n){n.lView[ei]!==n&&(n.lView=null,Py.push(n))}var pE=Vt(vt({},ps),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{Zo(n.lView)},consumerOnSignalRead(){this.lView[ei]=this}});function mE(n){let e=n[ei]??Object.create(gE);return e.lView=n,e}var gE=Vt(vt({},ps),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=Yr(n.lView);for(;e&&!Ly(e[$e]);)e=Yr(e);e&&D0(e)},consumerOnSignalRead(){this.lView[ei]=this}});function Ly(n){return n.type!==2}function Fy(n){if(n[qr]===null)return;let e=!0;for(;e;){let t=!1;for(let i of n[qr])i.dirty&&(t=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));e=t&&!!(n[Ge]&8192)}}var yE=100;function Oy(n,e=!0,t=0){let r=n[Wi].rendererFactory,s=!1;s||r.begin?.();try{_E(n,t)}catch(o){throw e&&$M(n,o),o}finally{s||r.end?.()}}function _E(n,e){let t=L0();try{kl(!0),Lh(n,e);let i=0;for(;nc(n);){if(i===yE)throw new at(103,!1);i++,Lh(n,1)}}finally{kl(t)}}function vE(n,e,t,i){if(As(e))return;let r=e[Ge],s=!1,o=!1;xf(e);let a=!0,l=null,c=null;s||(Ly(n)?(c=dE(e),l=wo(c)):Od()===null?(a=!1,c=mE(e),l=wo(c)):e[ei]&&(To(e[ei]),e[ei]=null));try{C0(e),mS(n.bindingStartIndex),t!==null&&Ty(n,e,t,2,i);let u=(r&3)===3;if(!s)if(u){let f=n.preOrderCheckHooks;f!==null&&El(e,f,null)}else{let f=n.preOrderHooks;f!==null&&wl(e,f,0,null),sh(e,0)}if(o||xE(e),Fy(e),ky(e,0),n.contentQueries!==null&&gy(n,e),!s)if(u){let f=n.contentCheckHooks;f!==null&&El(e,f)}else{let f=n.contentHooks;f!==null&&wl(e,f,1),sh(e,1)}SE(n,e);let d=n.components;d!==null&&By(e,d,0);let h=n.viewQuery;if(h!==null&&Rh(2,h,i),!s)if(u){let f=n.viewCheckHooks;f!==null&&El(e,f)}else{let f=n.viewHooks;f!==null&&wl(e,f,2),sh(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[ih]){for(let f of e[ih])f();e[ih]=null}s||(Ny(e),e[Ge]&=-73)}catch(u){throw s||Zo(e),u}finally{c!==null&&(dl(c,l),a&&fE(c)),bf()}}function ky(n,e){for(let t=ly(n);t!==null;t=cy(t))for(let i=mn;i<t.length;i++){let r=t[i];Uy(r,e)}}function xE(n){for(let e=ly(n);e!==null;e=cy(e)){if(!(e[Ge]&2))continue;let t=e[Es];for(let i=0;i<t.length;i++){let r=t[i];D0(r)}}}function bE(n,e,t){Ct(18);let i=yr(e,n);Uy(i,t),Ct(19,i[Jt])}function Uy(n,e){mf(n)&&Lh(n,e)}function Lh(n,e){let i=n[$e],r=n[Ge],s=n[ei],o=!!(e===0&&r&16);if(o||=!!(r&64&&e===0),o||=!!(r&1024),o||=!!(s?.dirty&&hl(s)),o||=!1,s&&(s.dirty=!1),n[Ge]&=-9217,o)vE(i,n,i.template,n[Jt]);else if(r&8192){Fy(n),ky(n,1);let a=i.components;a!==null&&By(n,a,1),Ny(n)}}function By(n,e,t){for(let i=0;i<e.length;i++)bE(n,e[i],t)}function SE(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let i=0;i<t.length;i++){let r=t[i];if(r<0)Zr(~r);else{let s=r,o=t[++i],a=t[++i];yS(o,s);let l=e[s];Ct(24,l),a(2,l),Ct(25,l)}}}finally{Zr(-1)}}function jf(n,e){let t=L0()?64:1088;for(n[Wi].changeDetectionScheduler?.notify(e);n;){n[Ge]|=t;let i=Yr(n);if(Ol(n)&&!i)return n;n=i}return null}function Vy(n,e,t,i){return[n,!0,0,e,null,i,null,t,null,null]}function Hy(n,e){let t=mn+e;if(t<n.length)return n[t]}function hc(n,e,t,i=!0){let r=e[$e];if(ME(r,e,n,t),i){let o=Ph(t,n),a=e[_n],l=a.parentNode(n[Xr]);l!==null&&KM(r,n[hi],a,e,l,o)}let s=e[Uo];s!==null&&s.firstChild!==null&&(s.firstChild=null)}function zy(n,e){let t=Go(n,e);return t!==void 0&&uc(t[$e],t),t}function Go(n,e){if(n.length<=mn)return;let t=mn+e,i=n[t];if(i){let r=i[$r];r!==null&&r!==n&&zf(r,i),e>0&&(n[t-1][di]=i[di]);let s=Rl(n,mn+e);JM(i[$e],i);let o=s[ji];o!==null&&o.detachView(s[$e]),i[yn]=null,i[di]=null,i[Ge]&=-129}return i}function ME(n,e,t,i){let r=mn+i,s=t.length;i>0&&(t[r-1][di]=e),i<s-mn?(e[di]=t[r],u0(t,mn+i,e)):(t.push(e),e[di]=null),e[yn]=t;let o=e[$r];o!==null&&t!==o&&Gy(o,e);let a=e[ji];a!==null&&a.insertView(n),bh(e),e[Ge]|=128}function Gy(n,e){let t=n[Es],i=e[yn];if(Wr(i))n[Ge]|=2;else{let r=i[yn][Ci];e[Ci]!==r&&(n[Ge]|=2)}t===null?n[Es]=[e]:t.push(e)}var $f=class{_lView;_cdRefInjectingView;notifyErrorHandler;_appRef=null;_attachedToViewContainer=!1;get rootNodes(){let e=this._lView,t=e[$e];return $l(t,e,t.firstChild,[])}constructor(e,t,i=!0){this._lView=e,this._cdRefInjectingView=t,this.notifyErrorHandler=i}get context(){return this._lView[Jt]}set context(e){this._lView[Jt]=e}get destroyed(){return As(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[yn];if(qi(e)){let t=e[Fl],i=t?t.indexOf(this):-1;i>-1&&(Go(e,i),Rl(t,i))}this._attachedToViewContainer=!1}uc(this._lView[$e],this._lView)}onDestroy(e){I0(this._lView,e)}markForCheck(){jf(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Ge]&=-129}reattach(){bh(this._lView),this._lView[Ge]|=128}detectChanges(){this._lView[Ge]|=1024,Oy(this._lView,this.notifyErrorHandler)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new at(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=Ol(this._lView),t=this._lView[$r];t!==null&&!e&&zf(t,this._lView),Ay(this._lView[$e],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new at(902,!1);this._appRef=e;let t=Ol(this._lView),i=this._lView[$r];i!==null&&!t&&Gy(i,this._lView),bh(this._lView)}};var Wo=(()=>{class n{static __NG_ELEMENT_ID__=TE}return n})(),EE=Wo,wE=class extends EE{_declarationLView;_declarationTContainer;elementRef;constructor(e,t,i){super(),this._declarationLView=e,this._declarationTContainer=t,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,t){return this.createEmbeddedViewImpl(e,t)}createEmbeddedViewImpl(e,t,i){let r=cc(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:t,dehydratedView:i});return new $f(r)}};function TE(){return qf(Yi(),pt())}function qf(n,e){return n.type&4?new wE(e,n,Ns(n,e)):null}function fc(n,e,t,i,r){let s=n.data[e];if(s===null)s=CE(n,e,t,i,r),gS()&&(s.flags|=32);else if(s.type&64){s.type=t,s.value=i,s.attrs=r;let o=hS();s.injectorIndex=o===null?-1:o.injectorIndex}return Rs(s,!0),s}function CE(n,e,t,i,r){let s=R0(),o=N0(),a=o?s:s&&s.parent,l=n.data[e]=IE(n,a,t,e,i,r);return DE(n,l,s,o),l}function DE(n,e,t,i){n.firstChild===null&&(n.firstChild=e),t!==null&&(i?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function IE(n,e,t,i,r,s){let o=e?e.injectorIndex:-1,a=0;return cS()&&(a|=128),{type:t,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,namespace:H0(),attrs:s,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var kL=new RegExp(`^(\\d+)*(${sM}|${rM})*(.*)`);var AE=()=>null;function jo(n,e){return AE(n,e)}var RE=class{},Wy=class{},Fh=class{resolveComponentFactory(e){throw Error(`No component factory found for ${Qn(e)}.`)}},Xf=class{static NULL=new Fh},Cs=class{};var NE=(()=>{class n{static \u0275prov=Bt({token:n,providedIn:"root",factory:()=>null})}return n})();var lh={},Oh=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,i){i=Ql(i);let r=this.injector.get(e,lh,i);return r!==lh||t===lh?r:this.parentInjector.get(e,t,i)}};function Hg(n,e,t){let i=t?n.styles:null,r=t?n.classes:null,s=0;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];if(typeof a=="number")s=a;else if(s==1)r=fh(r,a);else if(s==2){let l=a,c=e[++o];i=fh(i,l+": "+c+";")}}t?n.styles=i:n.stylesWithoutHost=i,t?n.classes=r:n.classesWithoutHost=r}function jy(n,e=tt.Default){let t=pt();if(t===null)return xt(n,e);let i=Yi();return K0(i,t,ui(n),e)}function $y(n,e,t,i,r){let s=i===null?null:{"":-1},o=r(n,t);if(o!==null){let a,l=null,c=null,u=LE(o);u===null?a=o:[a,l,c]=u,kE(n,e,t,a,s,l,c)}s!==null&&i!==null&&PE(t,i,s)}function PE(n,e,t){let i=n.localNames=[];for(let r=0;r<e.length;r+=2){let s=t[e[r+1]];if(s==null)throw new at(-301,!1);i.push(e[r],s)}}function LE(n){let e=null,t=!1;for(let o=0;o<n.length;o++){let a=n[o];if(o===0&&Qr(a)&&(e=a),a.findHostDirectiveDefs!==null){t=!0;break}}if(!t)return null;let i=null,r=null,s=null;for(let o of n)o.findHostDirectiveDefs!==null&&(i??=[],r??=new Map,s??=new Map,FE(o,i,s,r)),o===e&&(i??=[],i.push(o));return i!==null?(i.push(...e===null?n:n.slice(1)),[i,r,s]):null}function FE(n,e,t,i){let r=e.length;n.findHostDirectiveDefs(n,e,i),t.set(n,[r,e.length-1])}function OE(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function kE(n,e,t,i,r,s,o){let a=i.length,l=!1;for(let h=0;h<a;h++){let f=i[h];!l&&Qr(f)&&(l=!0,OE(n,t,h)),LS(X0(t,e),n,f.type)}GE(t,n.data.length,a);for(let h=0;h<a;h++){let f=i[h];f.providersResolver&&f.providersResolver(f)}let c=!1,u=!1,d=Ey(n,e,a,null);a>0&&(t.directiveToIndex=new Map);for(let h=0;h<a;h++){let f=i[h];if(t.mergedAttrs=Ef(t.mergedAttrs,f.hostAttrs),BE(n,t,e,d,f),zE(d,f,r),o!==null&&o.has(f)){let[_,p]=o.get(f);t.directiveToIndex.set(f.type,[d,_+t.directiveStart,p+t.directiveStart])}else(s===null||!s.has(f))&&t.directiveToIndex.set(f.type,d);f.contentQueries!==null&&(t.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(t.flags|=64);let m=f.type.prototype;!c&&(m.ngOnChanges||m.ngOnInit||m.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!u&&(m.ngOnChanges||m.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),u=!0),d++}UE(n,t,s)}function UE(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++){let r=n.data[i];if(t===null||!t.has(r))zg(0,e,r,i),zg(1,e,r,i),Wg(e,i,!1);else{let s=t.get(r);Gg(0,e,s,i),Gg(1,e,s,i),Wg(e,i,!0)}}}function zg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o;n===0?o=e.inputs??={}:o=e.outputs??={},o[s]??=[],o[s].push(i),qy(e,s)}}function Gg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o=r[s],a;n===0?a=e.hostDirectiveInputs??={}:a=e.hostDirectiveOutputs??={},a[o]??=[],a[o].push(i,s),qy(e,o)}}function qy(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function Wg(n,e,t){let{attrs:i,inputs:r,hostDirectiveInputs:s}=n;if(i===null||!t&&r===null||t&&s===null||Lf(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,a=0;for(;a<i.length;){let l=i[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!t&&r.hasOwnProperty(l)){let c=r[l];for(let u of c)if(u===e){o??=[],o.push(l,i[a+1]);break}}else if(t&&s.hasOwnProperty(l)){let c=s[l];for(let u=0;u<c.length;u+=2)if(c[u]===e){o??=[],o.push(c[u+1],i[a+1]);break}}a+=2}n.initialInputs??=[],n.initialInputs.push(o)}function BE(n,e,t,i,r){n.data[i]=r;let s=r.factory||(r.factory=Fo(r.type,!0)),o=new Vo(s,Qr(r),jy);n.blueprint[i]=o,t[i]=o,VE(n,e,i,Ey(n,t,r.hostVars,fi),r)}function VE(n,e,t,i,r){let s=r.hostBindings;if(s){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let a=~e.index;HE(o)!=a&&o.push(a),o.push(t,i,s)}}function HE(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function zE(n,e,t){if(t){if(e.exportAs)for(let i=0;i<e.exportAs.length;i++)t[e.exportAs[i]]=n;Qr(e)&&(t[""]=n)}}function GE(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function Xy(n,e,t,i,r,s,o,a){let l=e.consts,c=ws(l,o),u=fc(e,n,2,i,c);return s&&$y(e,t,u,ws(l,a),r),u.mergedAttrs=Ef(u.mergedAttrs,u.attrs),u.attrs!==null&&Hg(u,u.attrs,!1),u.mergedAttrs!==null&&Hg(u,u.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,u),u}function Yy(n,e){G0(n,e),x0(e)&&n.queries.elementEnd(e)}var kh=class extends Xf{ngModule;constructor(e){super(),this.ngModule=e}resolveComponentFactory(e){let t=Oo(e);return new ql(t,this.ngModule)}};function WE(n){return Object.keys(n).map(e=>{let[t,i,r]=n[e],s={propName:t,templateName:e,isSignal:(i&lc.SignalBased)!==0};return r&&(s.transform=r),s})}function jE(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function $E(n,e,t){let i=e instanceof gr?e:e?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new Oh(t,i):t}function qE(n){let e=n.get(Cs,null);if(e===null)throw new at(407,!1);let t=n.get(NE,null),i=n.get(Jr,null);return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:i}}function XE(n,e){let t=(n.selectors[0][0]||"div").toLowerCase();return _y(e,t,t==="svg"?Qb:t==="math"?eS:null)}var ql=class extends Wy{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=WE(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=jE(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){super(),this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=RM(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,i,r){Ct(22);let s=Ye(null);try{let o=this.componentDef,a=i?["ng-version","19.2.25"]:NM(this.componentDef.selectors[0]),l=Ff(0,null,null,1,0,null,null,null,null,[a],null),c=$E(o,r||this.ngModule,e),u=qE(c),d=u.rendererFactory.createRenderer(null,o),h=i?OM(d,i,o.encapsulation,c):XE(o,d),f=Of(null,l,null,512|My(o),null,null,u,d,c,null,my(h,c,!0));f[wn]=h,xf(f);let m=null;try{let _=Xy(wn,l,f,"#host",()=>[this.componentDef],!0,0);h&&(xy(d,h,_),Ko(h,f)),Uf(l,f,_),yy(l,_,f),Yy(l,_),t!==void 0&&YE(_,this.ngContentSelectors,t),m=yr(_.index,f),f[Jt]=m[Jt],Vf(l,f,null)}catch(_){throw m!==null&&Ih(m),Ih(f),_}finally{Ct(23),bf()}return new Uh(this.componentType,f)}finally{Ye(s)}}},Uh=class extends RE{_rootLView;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t){super(),this._rootLView=t,this._tNode=pf(t[$e],wn),this.location=Ns(this._tNode,t),this.instance=yr(this._tNode.index,t)[Jt],this.hostView=this.changeDetectorRef=new $f(t,void 0,!1),this.componentType=e}setInput(e,t){let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let r=this._rootLView,s=Bf(i,r[$e],r,e,t);this.previousInputValues.set(e,t);let o=yr(i.index,r);jf(o,1)}get injector(){return new jr(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function YE(n,e,t){let i=n.projection=[];for(let r=0;r<e.length;r++){let s=t[r];i.push(s!=null&&s.length?Array.from(s):null)}}var pc=(()=>{class n{static __NG_ELEMENT_ID__=ZE}return n})();function ZE(){let n=Yi();return Jy(n,pt())}var JE=pc,Zy=class extends JE{_lContainer;_hostTNode;_hostLView;constructor(e,t,i){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=i}get element(){return Ns(this._hostTNode,this._hostLView)}get injector(){return new jr(this._hostTNode,this._hostLView)}get parentInjector(){let e=wf(this._hostTNode,this._hostLView);if(j0(e)){let t=Bl(e,this._hostLView),i=Ul(e),r=t[$e].data[i+8];return new jr(r,t)}else return new jr(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=jg(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-mn}createEmbeddedView(e,t,i){let r,s;typeof i=="number"?r=i:i!=null&&(r=i.index,s=i.injector);let o=jo(this._lContainer,e.ssrId),a=e.createEmbeddedViewImpl(t||{},s,o);return this.insertImpl(a,r,zo(this._hostTNode,o)),a}createComponent(e,t,i,r,s){let o=e&&!Xb(e),a;if(o)a=t;else{let m=t||{};a=m.index,i=m.injector,r=m.projectableNodes,s=m.environmentInjector||m.ngModuleRef}let l=o?e:new ql(Oo(e)),c=i||this.parentInjector;if(!s&&l.ngModule==null){let _=(o?c:this.parentInjector).get(gr,null);_&&(s=_)}let u=Oo(l.componentType??{}),d=jo(this._lContainer,u?.id??null),h=d?.firstChild??null,f=l.create(c,r,h,s);return this.insertImpl(f.hostView,a,zo(this._hostTNode,d)),f}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,i){let r=e._lView;if(nS(r)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=r[yn],c=new Zy(l,l[hi],l[yn]);c.detach(c.indexOf(e))}}let s=this._adjustIndex(t),o=this._lContainer;return hc(o,r,s,i),e.attachToViewContainerRef(),u0(ch(o),s,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=jg(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),i=Go(this._lContainer,t);i&&(Rl(ch(this._lContainer),t),uc(i[$e],i))}detach(e){let t=this._adjustIndex(e,-1),i=Go(this._lContainer,t);return i&&Rl(ch(this._lContainer),t)!=null?new $f(i):null}_adjustIndex(e,t=0){return e??this.length+t}};function jg(n){return n[Fl]}function ch(n){return n[Fl]||(n[Fl]=[])}function Jy(n,e){let t,i=e[n.index];return qi(i)?t=i:(t=Vy(i,e,null,n),e[n.index]=t,kf(e,t)),QE(t,e,n,i),new Zy(t,n,e)}function KE(n,e){let t=n[_n],i=t.createComment(""),r=Xi(e,n),s=t.parentNode(r);return jl(t,s,i,t.nextSibling(r),!1),i}var QE=nw,ew=()=>!1;function tw(n,e,t){return ew(n,e,t)}function nw(n,e,t,i){if(n[Xr])return;let r;t.type&8?r=Di(i):r=KE(e,t),n[Xr]=r}var Bh=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},Vh=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let i=e.contentQueries!==null?e.contentQueries[0]:t.length,r=[];for(let s=0;s<i;s++){let o=t.getByIndex(s),a=this.queries[o.indexInDeclarationView];r.push(a.clone())}return new n(r)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)Yf(e,t).matches!==null&&this.queries[t].setDirty()}},Hh=class{flags;read;predicate;constructor(e,t,i=null){this.flags=t,this.read=i,typeof e=="string"?this.predicate=uw(e):this.predicate=e}},zh=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let i=0;i<this.length;i++){let r=t!==null?t.length:0,s=this.getByIndex(i).embeddedTView(e,r);s&&(s.indexInDeclarationView=i,t!==null?t.push(s):t=[s])}return t!==null?new n(t):null}template(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Gh=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,i=e.parent;for(;i!==null&&i.type&8&&i.index!==t;)i=i.parent;return t===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let s=i[r];this.matchTNodeWithReadOption(e,t,iw(t,s)),this.matchTNodeWithReadOption(e,t,Tl(t,e,s,!1,!1))}else i===Wo?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,Tl(t,e,i,!1,!1))}matchTNodeWithReadOption(e,t,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===Jo||r===pc||r===Wo&&t.type&4)this.addMatch(t.index,-2);else{let s=Tl(t,e,r,!1,!1);s!==null&&this.addMatch(t.index,s)}else this.addMatch(t.index,i)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function iw(n,e){let t=n.localNames;if(t!==null){for(let i=0;i<t.length;i+=2)if(t[i]===e)return t[i+1]}return null}function rw(n,e){return n.type&11?Ns(n,e):n.type&4?qf(n,e):null}function sw(n,e,t,i){return t===-1?rw(e,n):t===-2?ow(n,e,i):Vl(n,n[$e],t,e)}function ow(n,e,t){if(t===Jo)return Ns(e,n);if(t===Wo)return qf(e,n);if(t===pc)return Jy(e,n)}function Ky(n,e,t,i){let r=e[ji].queries[i];if(r.matches===null){let s=n.data,o=t.matches,a=[];for(let l=0;o!==null&&l<o.length;l+=2){let c=o[l];if(c<0)a.push(null);else{let u=s[c];a.push(sw(e,u,o[l+1],t.metadata.read))}}r.matches=a}return r.matches}function Wh(n,e,t,i){let r=n.queries.getByIndex(t),s=r.matches;if(s!==null){let o=Ky(n,e,r,t);for(let a=0;a<s.length;a+=2){let l=s[a];if(l>0)i.push(o[a/2]);else{let c=s[a+1],u=e[-l];for(let d=mn;d<u.length;d++){let h=u[d];h[$r]===h[yn]&&Wh(h[$e],h,c,i)}if(u[Es]!==null){let d=u[Es];for(let h=0;h<d.length;h++){let f=d[h];Wh(f[$e],f,c,i)}}}}}return i}function aw(n,e){return n[ji].queries[e].queryList}function lw(n,e,t){let i=new Dh((t&4)===4);return sS(n,e,i,i.destroy),(e[ji]??=new Vh).queries.push(new Bh(i))-1}function cw(n,e,t){let i=Ln();return i.firstCreatePass&&(dw(i,new Hh(n,e,t),-1),(e&2)===2&&(i.staticViewQueries=!0)),lw(i,pt(),e)}function uw(n){return n.split(",").map(e=>e.trim())}function dw(n,e,t){n.queries===null&&(n.queries=new zh),n.queries.track(new Gh(e,t))}function Yf(n,e){return n.queries.getByIndex(e)}function hw(n,e){let t=n[$e],i=Yf(t,e);return i.crossesNgTemplate?Wh(t,n,e,[]):Ky(t,n,i,e)}var jh=class{};var Xl=class extends jh{injector;componentFactoryResolver=new kh(this);instance=null;constructor(e){super();let t=new ko([...e.providers,{provide:jh,useValue:this},{provide:Xf,useValue:this.componentFactoryResolver}],e.parent||hf(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function fw(n,e,t=null){return new Xl({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var pw=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let i=f0(!1,t.type),r=i.length>0?fw([i],this._injector,`Standalone[${t.type.name}]`):null;this.cachedInjectors.set(t,r)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=Bt({token:n,providedIn:"environment",factory:()=>new n(xt(gr))})}return n})();function Ps(n){return n0(()=>{let e=vw(n),t=Vt(vt({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection===oy.OnPush,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?r=>r.get(pw).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,signals:n.signals??!1,data:n.data||{},encapsulation:n.encapsulation||Ai.Emulated,styles:n.styles||Vn,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&ea("NgStandalone"),xw(t);let i=n.dependencies;return t.directiveDefs=$g(i,!1),t.pipeDefs=$g(i,!0),t.id=bw(t),t})}function mw(n){return Oo(n)||Lb(n)}function gw(n){return n!==null}function Zf(n){return n0(()=>({type:n.type,bootstrap:n.bootstrap||Vn,declarations:n.declarations||Vn,imports:n.imports||Vn,exports:n.exports||Vn,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function yw(n,e){if(n==null)return Ss;let t={};for(let i in n)if(n.hasOwnProperty(i)){let r=n[i],s,o,a,l;Array.isArray(r)?(a=r[0],s=r[1],o=r[2]??s,l=r[3]||null):(s=r,o=r,a=lc.None,l=null),t[s]=[i,a,l],e[s]=o}return t}function _w(n){if(n==null)return Ss;let e={};for(let t in n)n.hasOwnProperty(t)&&(e[n[t]]=t);return e}function vw(n){let e={};return{type:n.type,providersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||Ss,exportAs:n.exportAs||null,standalone:n.standalone??!0,signals:n.signals===!0,selectors:n.selectors||Vn,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,findHostDirectiveDefs:null,hostDirectives:null,inputs:yw(n.inputs,e),outputs:_w(n.outputs),debugInfo:null}}function xw(n){n.features?.forEach(e=>e(n))}function $g(n,e){if(!n)return null;let t=e?Fb:mw;return()=>(typeof n=="function"?n():n).map(i=>t(i)).filter(gw)}function bw(n){let e=0,t=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.signals,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let s of i.join("|"))e=Math.imul(31,e)+s.charCodeAt(0)<<0;return e+=2147483648,"c"+e}function vr(n,e,t){let i=n[e];return Object.is(i,t)?!1:(n[e]=t,!0)}function Sw(n,e,t,i){let r=vr(n,e,t);return vr(n,e+1,i)||r}function Mw(n,e,t,i,r,s,o,a,l){let c=e.consts,u=fc(e,n,4,o||null,a||null);A0()&&$y(e,t,u,ws(c,l),Dy),u.mergedAttrs=Ef(u.mergedAttrs,u.attrs),G0(e,u);let d=u.tView=Ff(2,u,i,r,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,c,null);return e.queries!==null&&(e.queries.template(e,u),d.queries=e.queries.embeddedTView(u)),u}function $h(n,e,t,i,r,s,o,a,l,c){let u=t+wn,d=e.firstCreatePass?Mw(u,e,n,i,r,s,o,a,l):e.data[u];Rs(d,!1);let h=Ew(e,n,d,t);Sf()&&Gf(e,n,h,d),Ko(h,n);let f=Vy(h,n,h,d);return n[u]=f,kf(n,f),tw(f,d,n),ff(d)&&Uf(e,n,d),l!=null&&Cy(n,d,c),d}function It(n,e,t,i,r,s,o,a){let l=pt(),c=Ln(),u=ws(c.consts,s);return $h(l,c,n,e,t,i,r,u,o,a),It}var Ew=ww;function ww(n,e,t,i){return Mf(!0),e[_n].createComment("")}var Qy=new ht("");var e_=(()=>{class n{static \u0275prov=Bt({token:n,providedIn:"root",factory:()=>new qh})}return n})(),qh=class{queuedEffectCount=0;queues=new Map;schedule(e){this.enqueue(e)}remove(e){let t=e.zone,i=this.queues.get(t);i.has(e)&&(i.delete(e),this.queuedEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let i=this.queues.get(t);i.has(e)||(this.queuedEffectCount++,i.add(e))}flush(){for(;this.queuedEffectCount>0;)for(let[e,t]of this.queues)e===null?this.flushQueue(t):e.run(()=>this.flushQueue(t))}flushQueue(e){for(let t of e)e.delete(t),this.queuedEffectCount--,t.run()}};function t_(n){return!!n&&typeof n.then=="function"}function Tw(n){return!!n&&typeof n.subscribe=="function"}var Cw=new ht("");var n_=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,i)=>{this.resolve=t,this.reject=i});appInits=it(Cw,{optional:!0})??[];injector=it(Ts);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let r of this.appInits){let s=g0(this.injector,r);if(t_(s))t.push(s);else if(Tw(s)){let o=new Promise((a,l)=>{s.subscribe({complete:a,error:l})});t.push(o)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{i()}).catch(r=>{this.reject(r)}),t.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Dw=new ht("");function Iw(){Hd(()=>{throw new at(600,!1)})}function Aw(n){return n.isBoundToModule}var Rw=10;var $o=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=it(XS);afterRenderManager=it(lM);zonelessEnabled=it(Tf);rootEffectScheduler=it(e_);dirtyFlags=0;tracingSnapshot=null;externalTestViews=new Set;afterTick=new fr;get allViews(){return[...this.externalTestViews.keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];isStable=it(sc).hasPendingTasks.pipe(eh(t=>!t));constructor(){it(ac,{optional:!0})}whenStable(){let t;return new Promise(i=>{t=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{t.unsubscribe()})}_injector=it(gr);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,i){return this.bootstrapImpl(t,i)}bootstrapImpl(t,i,r=Ts.NULL){Ct(10);let s=t instanceof Wy;if(!this._injector.get(n_).done){let f="";throw new at(405,f)}let a;s?a=t:a=this._injector.get(Xf).resolveComponentFactory(t),this.componentTypes.push(a.componentType);let l=Aw(a)?void 0:this._injector.get(jh),c=i||a.selector,u=a.create(r,[],c,l),d=u.location.nativeElement,h=u.injector.get(Qy,null);return h?.registerApplication(d),u.onDestroy(()=>{this.detachView(u.hostView),Cl(this.components,u),h?.unregisterApplication(d)}),this._loadComponent(u),Ct(11,u),u}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){Ct(12),this.tracingSnapshot!==null?this.tracingSnapshot.run(fy.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw new at(101,!1);let t=Ye(null);try{this._runningTick=!0,this.synchronize()}catch(i){this.internalErrorHandler(i)}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,Ye(t),this.afterTick.next(),Ct(13)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Cs,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<Rw;)Ct(14),this.synchronizeOnce(),Ct(15)}synchronizeOnce(){if(this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush()),this.dirtyFlags&7){let t=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i,notifyErrorHandler:r}of this.allViews)Nw(i,r,t,this.zonelessEnabled);if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}else this._rendererFactory?.begin?.(),this._rendererFactory?.end?.();this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>nc(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let i=t;this._views.push(i),i.attachToAppRef(this)}detachView(t){let i=t;Cl(this._views,i),i.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView),this.tick(),this.components.push(t),this._injector.get(Dw,[]).forEach(r=>r(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>Cl(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new at(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Cl(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function Nw(n,e,t,i){if(!t&&!nc(n))return;Oy(n,e,t&&!i?0:1)}function Pw(n,e,t,i){return vr(n,ic(),t)?e+Lo(t)+i:fi}function Lw(n,e,t,i,r,s){let o=pS(),a=Sw(n,o,t,r);return _f(2),a?e+Lo(t)+i+Lo(r)+s:fi}function Sl(n,e){return n<<17|e<<2}function Kr(n){return n>>17&32767}function Fw(n){return(n&2)==2}function Ow(n,e){return n&131071|e<<17}function Xh(n){return n|2}function Ds(n){return(n&131068)>>2}function uh(n,e){return n&-131069|e<<2}function kw(n){return(n&1)===1}function Yh(n){return n|1}function Uw(n,e,t,i,r,s){let o=s?e.classBindings:e.styleBindings,a=Kr(o),l=Ds(o);n[i]=t;let c=!1,u;if(Array.isArray(t)){let d=t;u=d[1],(u===null||Xo(d,u)>0)&&(c=!0)}else u=t;if(r)if(l!==0){let h=Kr(n[a+1]);n[i+1]=Sl(h,a),h!==0&&(n[h+1]=uh(n[h+1],i)),n[a+1]=Ow(n[a+1],i)}else n[i+1]=Sl(a,0),a!==0&&(n[a+1]=uh(n[a+1],i)),a=i;else n[i+1]=Sl(l,0),a===0?a=i:n[l+1]=uh(n[l+1],i),l=i;c&&(n[i+1]=Xh(n[i+1])),qg(n,u,i,!0),qg(n,u,i,!1),Bw(e,u,n,i,s),o=Sl(a,l),s?e.classBindings=o:e.styleBindings=o}function Bw(n,e,t,i,r){let s=r?n.residualClasses:n.residualStyles;s!=null&&typeof e=="string"&&Xo(s,e)>=0&&(t[i+1]=Yh(t[i+1]))}function qg(n,e,t,i){let r=n[t+1],s=e===null,o=i?Kr(r):Ds(r),a=!1;for(;o!==0&&(a===!1||s);){let l=n[o],c=n[o+1];Vw(l,e)&&(a=!0,n[o+1]=i?Yh(c):Xh(c)),o=i?Kr(c):Ds(c)}a&&(n[t+1]=i?Xh(r):Yh(r))}function Vw(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?Xo(n,e)>=0:!1}var ci={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function Hw(n){return n.substring(ci.key,ci.keyEnd)}function zw(n){return Gw(n),i_(n,r_(n,0,ci.textEnd))}function i_(n,e){let t=ci.textEnd;return t===e?-1:(e=ci.keyEnd=Ww(n,ci.key=e,t),r_(n,e,t))}function Gw(n){ci.key=0,ci.keyEnd=0,ci.value=0,ci.valueEnd=0,ci.textEnd=n.length}function r_(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function Ww(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function At(n,e,t){let i=pt(),r=ic();if(vr(i,r,e)){let s=Ln(),o=SS();VM(s,o,i,n,e,i[_n],t,!1)}return At}function Zh(n,e,t,i,r){Bf(e,n,t,r?"class":"style",i)}function Hn(n,e,t){return s_(n,e,t,!1),Hn}function Jf(n,e){return s_(n,e,null,!0),Jf}function ct(n){$w(Kw,jw,n,!0)}function jw(n,e){for(let t=zw(e);t>=0;t=i_(e,t))uf(n,Hw(e),!0)}function s_(n,e,t,i){let r=pt(),s=Ln(),o=_f(2);if(s.firstUpdatePass&&a_(s,n,o,i),e!==fi&&vr(r,o,e)){let a=s.data[Ri()];l_(s,a,r,r[_n],n,r[o+1]=eT(e,t),i,o)}}function $w(n,e,t,i){let r=Ln(),s=_f(2);r.firstUpdatePass&&a_(r,null,s,i);let o=pt();if(t!==fi&&vr(o,s,t)){let a=r.data[Ri()];if(c_(a,i)&&!o_(r,s)){let l=i?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(t=fh(l,t||"")),Zh(r,a,o,t,i)}else Qw(r,a,o,o[_n],o[s+1],o[s+1]=Jw(n,e,t),i,s)}}function o_(n,e){return e>=n.expandoStartIndex}function a_(n,e,t,i){let r=n.data;if(r[t+1]===null){let s=r[Ri()],o=o_(n,t);c_(s,i)&&e===null&&!o&&(e=!1),e=qw(r,s,e,i),Uw(r,s,e,t,o,i)}}function qw(n,e,t,i){let r=vS(n),s=i?e.residualClasses:e.residualStyles;if(r===null)(i?e.classBindings:e.styleBindings)===0&&(t=dh(null,n,e,t,i),t=qo(t,e.attrs,i),s=null);else{let o=e.directiveStylingLast;if(o===-1||n[o]!==r)if(t=dh(r,n,e,t,i),s===null){let l=Xw(n,e,i);l!==void 0&&Array.isArray(l)&&(l=dh(null,n,e,l[1],i),l=qo(l,e.attrs,i),Yw(n,e,i,l))}else s=Zw(n,e,i)}return s!==void 0&&(i?e.residualClasses=s:e.residualStyles=s),t}function Xw(n,e,t){let i=t?e.classBindings:e.styleBindings;if(Ds(i)!==0)return n[Kr(i)]}function Yw(n,e,t,i){let r=t?e.classBindings:e.styleBindings;n[Kr(r)]=i}function Zw(n,e,t){let i,r=e.directiveEnd;for(let s=1+e.directiveStylingLast;s<r;s++){let o=n[s].hostAttrs;i=qo(i,o,t)}return qo(i,e.attrs,t)}function dh(n,e,t,i,r){let s=null,o=t.directiveEnd,a=t.directiveStylingLast;for(a===-1?a=t.directiveStart:a++;a<o&&(s=e[a],i=qo(i,s.hostAttrs,r),s!==n);)a++;return n!==null&&(t.directiveStylingLast=a),i}function qo(n,e,t){let i=t?1:2,r=-1;if(e!==null)for(let s=0;s<e.length;s++){let o=e[s];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),uf(n,o,t?!0:e[++s]))}return n===void 0?null:n}function Jw(n,e,t){if(t==null||t==="")return Vn;let i=[],r=Pf(t);if(Array.isArray(r))for(let s=0;s<r.length;s++)n(i,r[s],!0);else if(typeof r=="object")for(let s in r)r.hasOwnProperty(s)&&n(i,s,r[s]);else typeof r=="string"&&e(i,r);return i}function Kw(n,e,t){let i=String(e);i!==""&&!i.includes(" ")&&uf(n,i,t)}function Qw(n,e,t,i,r,s,o,a){r===fi&&(r=Vn);let l=0,c=0,u=0<r.length?r[0]:null,d=0<s.length?s[0]:null;for(;u!==null||d!==null;){let h=l<r.length?r[l+1]:void 0,f=c<s.length?s[c+1]:void 0,m=null,_;u===d?(l+=2,c+=2,h!==f&&(m=d,_=f)):d===null||u!==null&&u<d?(l+=2,m=u):(c+=2,m=d,_=f),m!==null&&l_(n,e,t,i,m,_,o,a),u=l<r.length?r[l]:null,d=c<s.length?s[c]:null}}function l_(n,e,t,i,r,s,o,a){if(!(e.type&3))return;let l=n.data,c=l[a+1],u=kw(c)?Xg(l,e,t,r,Ds(c),o):void 0;if(!Yl(u)){Yl(s)||Fw(c)&&(s=Xg(l,null,t,r,a,o));let d=E0(Ri(),t);cE(i,o,d,r,s)}}function Xg(n,e,t,i,r,s){let o=e===null,a;for(;r>0;){let l=n[r],c=Array.isArray(l),u=c?l[1]:l,d=u===null,h=t[r+1];h===fi&&(h=d?Vn:void 0);let f=d?th(h,i):u===i?h:void 0;if(c&&!Yl(f)&&(f=th(l,i)),Yl(f)&&(a=f,o))return a;let m=n[r+1];r=o?Kr(m):Ds(m)}if(e!==null){let l=s?e.residualClasses:e.residualStyles;l!=null&&(a=th(l,i))}return a}function Yl(n){return n!==void 0}function eT(n,e){return n==null||n===""||(typeof e=="string"?n=n+e:typeof n=="object"&&(n=Qn(Pf(n)))),n}function c_(n,e){return(n.flags&(e?8:16))!==0}var Jh=class{destroy(e){}updateValue(e,t){}swap(e,t){let i=Math.min(e,t),r=Math.max(e,t),s=this.detach(r);if(r-i>1){let o=this.detach(i);this.attach(i,s),this.attach(r,o)}else this.attach(i,s)}move(e,t){this.attach(t,this.detach(e))}};function hh(n,e,t,i,r){return n===t&&Object.is(e,i)?1:Object.is(r(n,e),r(t,i))?-1:0}function tT(n,e,t){let i,r,s=0,o=n.length-1,a=void 0;if(Array.isArray(e)){let l=e.length-1;for(;s<=o&&s<=l;){let c=n.at(s),u=e[s],d=hh(s,c,s,u,t);if(d!==0){d<0&&n.updateValue(s,u),s++;continue}let h=n.at(o),f=e[l],m=hh(o,h,l,f,t);if(m!==0){m<0&&n.updateValue(o,f),o--,l--;continue}let _=t(s,c),p=t(o,h),g=t(s,u);if(Object.is(g,p)){let M=t(l,f);Object.is(M,_)?(n.swap(s,o),n.updateValue(o,f),l--,o--):n.move(o,s),n.updateValue(s,u),s++;continue}if(i??=new Zl,r??=Zg(n,s,o,t),Kh(n,i,s,g))n.updateValue(s,u),s++,o++;else if(r.has(g))i.set(_,n.detach(s)),o--;else{let M=n.create(s,e[s]);n.attach(s,M),s++,o++}}for(;s<=l;)Yg(n,i,t,s,e[s]),s++}else if(e!=null){let l=e[Symbol.iterator](),c=l.next();for(;!c.done&&s<=o;){let u=n.at(s),d=c.value,h=hh(s,u,s,d,t);if(h!==0)h<0&&n.updateValue(s,d),s++,c=l.next();else{i??=new Zl,r??=Zg(n,s,o,t);let f=t(s,d);if(Kh(n,i,s,f))n.updateValue(s,d),s++,o++,c=l.next();else if(!r.has(f))n.attach(s,n.create(s,d)),s++,o++,c=l.next();else{let m=t(s,u);i.set(m,n.detach(s)),o--}}}for(;!c.done;)Yg(n,i,t,n.length,c.value),c=l.next()}for(;s<=o;)n.destroy(n.detach(o--));i?.forEach(l=>{n.destroy(l)})}function Kh(n,e,t,i){return e!==void 0&&e.has(i)?(n.attach(t,e.get(i)),e.delete(i),!0):!1}function Yg(n,e,t,i,r){if(Kh(n,e,i,t(i,r)))n.updateValue(i,r);else{let s=n.create(i,r);n.attach(i,s)}}function Zg(n,e,t,i){let r=new Set;for(let s=e;s<=t;s++)r.add(i(s,n.at(s)));return r}var Zl=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let i=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,i]of this.kvMap)if(e(i,t),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),e(i,t)}}};function bt(n,e){ea("NgControlFlow");let t=pt(),i=ic(),r=t[i]!==fi?t[i]:-1,s=r!==-1?Jl(t,wn+r):void 0,o=0;if(vr(t,i,n)){let a=Ye(null);try{if(s!==void 0&&zy(s,o),n!==-1){let l=wn+n,c=Jl(t,l),u=nf(t[$e],l),d=jo(c,u.tView.ssrId),h=cc(t,u,e,{dehydratedView:d});hc(c,h,o,zo(u,d))}}finally{Ye(a)}}else if(s!==void 0){let a=Hy(s,o);a!==void 0&&(a[Jt]=e)}}var Qh=class{lContainer;$implicit;$index;constructor(e,t,i){this.lContainer=e,this.$implicit=t,this.$index=i}get $count(){return this.lContainer.length-mn}};function na(n){return n}function Pi(n,e){return e}var ef=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,i){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=i}};function Rt(n,e,t,i,r,s,o,a,l,c,u,d,h){ea("NgControlFlow");let f=pt(),m=Ln(),_=l!==void 0,p=pt(),g=a?o.bind(p[Ci][Jt]):o,M=new ef(_,g);p[wn+n]=M,$h(f,m,n+1,e,t,i,r,ws(m.consts,s)),_&&$h(f,m,n+2,l,c,u,d,ws(m.consts,h))}var tf=class extends Jh{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,i){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=i}get length(){return this.lContainer.length-mn}at(e){return this.getLView(e)[Jt].$implicit}attach(e,t){let i=t[Uo];this.needsIndexUpdate||=e!==this.length,hc(this.lContainer,t,e,zo(this.templateTNode,i))}detach(e){return this.needsIndexUpdate||=e!==this.length-1,nT(this.lContainer,e)}create(e,t){let i=jo(this.lContainer,this.templateTNode.tView.ssrId),r=cc(this.hostLView,this.templateTNode,new Qh(this.lContainer,t,e),{dehydratedView:i});return this.operationsCounter?.recordCreate(),r}destroy(e){uc(e[$e],e),this.operationsCounter?.recordDestroy()}updateValue(e,t){this.getLView(e)[Jt].$implicit=t}reset(){this.needsIndexUpdate=!1,this.operationsCounter?.reset()}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[Jt].$index=e}getLView(e){return iT(this.lContainer,e)}};function Nt(n){let e=Ye(null),t=Ri();try{let i=pt(),r=i[$e],s=i[t],o=t+1,a=Jl(i,o);if(s.liveCollection===void 0){let c=nf(r,o);s.liveCollection=new tf(a,i,c)}else s.liveCollection.reset();let l=s.liveCollection;if(tT(l,n,s.trackByFn),l.updateIndexes(),s.hasEmptyBlock){let c=ic(),u=l.length===0;if(vr(i,c,u)){let d=t+2,h=Jl(i,d);if(u){let f=nf(r,d),m=jo(h,f.tView.ssrId),_=cc(i,f,void 0,{dehydratedView:m});hc(h,_,0,zo(f,m))}else zy(h,0)}}}finally{Ye(e)}}function Jl(n,e){return n[e]}function nT(n,e){return Go(n,e)}function iT(n,e){return Hy(n,e)}function nf(n,e){return pf(n,e)}function L(n,e,t,i){let r=pt(),s=Ln(),o=wn+n,a=r[_n],l=s.firstCreatePass?Xy(o,s,r,e,Dy,A0(),t,i):s.data[o],c=rT(s,r,l,a,e,n);r[o]=c;let u=ff(l);return Rs(l,!0),xy(a,c,l),!Iy(l)&&Sf()&&Gf(s,r,c,l),(oS()===0||u)&&Ko(c,r),aS(),u&&(Uf(s,r,l),yy(s,l,r)),i!==null&&Cy(r,l),L}function k(){let n=Yi();N0()?fS():(n=n.parent,Rs(n,!1));let e=n;uS(e)&&dS(),lS();let t=Ln();return t.firstCreatePass&&Yy(t,e),e.classesWithoutHost!=null&&wS(e)&&Zh(t,e,pt(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&TS(e)&&Zh(t,e,pt(),e.stylesWithoutHost,!1),k}function zt(n,e,t,i){return L(n,e,t,i),k(),zt}var rT=(n,e,t,i,r,s)=>(Mf(!0),_y(i,r,H0()));function _t(){return pt()}var Kl="en-US";var sT=Kl;function oT(n){typeof n=="string"&&(sT=n.toLowerCase().replace(/_/g,"-"))}function Jg(n,e,t){return function i(r){if(r===Function)return t;let s=Yo(n)?yr(n.index,e):e;jf(s,5);let o=e[Jt],a=Kg(e,o,t,r),l=i.__ngNextListenerFn__;for(;l;)a=Kg(e,o,l,r)&&a,l=l.__ngNextListenerFn__;return a}}function Kg(n,e,t,i){let r=Ye(null);try{return Ct(6,e,t),t(i)!==!1}catch(s){return aT(n,s),!1}finally{Ct(7,e,t),Ye(r)}}function aT(n,e){let t=n[Ms],i=t?t.get(Ii,null):null;i&&i.handleError(e)}function Qg(n,e,t,i,r,s){let o=e[t],a=e[$e],c=a.data[t].outputs[i],u=o[c],d=a.firstCreatePass?yf(a):null,h=gf(e),f=u.subscribe(s),m=h.length;h.push(s,f),d&&d.push(r,n.index,m,-(m+1))}function Me(n,e,t,i){let r=pt(),s=Ln(),o=Yi();return cT(s,r,r[_n],o,n,e,i),Me}function lT(n,e,t,i){let r=n.cleanup;if(r!=null)for(let s=0;s<r.length-1;s+=2){let o=r[s];if(o===t&&r[s+1]===i){let a=e[Ll],l=r[s+2];return a.length>l?a[l]:null}typeof o=="string"&&(s+=2)}return null}function cT(n,e,t,i,r,s,o){let a=ff(i),c=n.firstCreatePass?yf(n):null,u=gf(e),d=!0;if(i.type&3||o){let h=Xi(i,e),f=o?o(h):h,m=u.length,_=o?g=>o(Di(g[i.index])):i.index,p=null;if(!o&&a&&(p=lT(n,e,r,i.index)),p!==null){let g=p.__ngLastListenerFn__||p;g.__ngNextListenerFn__=s,p.__ngLastListenerFn__=s,d=!1}else{s=Jg(i,e,s),uM(e,f,r,s);let g=t.listen(f,r,s);u.push(s,g),c&&c.push(r,_,m,m+1)}}else s=Jg(i,e,s);if(d){let h=i.outputs?.[r],f=i.hostDirectiveOutputs?.[r];if(f&&f.length)for(let m=0;m<f.length;m+=2){let _=f[m],p=f[m+1];Qg(i,e,_,p,r,s)}if(h&&h.length)for(let m of h)Qg(i,e,m,r,r,s)}}function _e(n=1){return bS(n)}function u_(n,e,t){cw(n,e,t)}function d_(n){let e=pt(),t=Ln(),i=F0();vf(i+1);let r=Yf(t,i);if(n.dirty&&tS(e)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let s=hw(e,i);n.reset(s,ZS),n.notifyOnChanges()}return!0}return!1}function h_(){return aw(pt(),F0())}function ia(n){let e=P0();return w0(e,wn+n)}function W(n,e=""){let t=pt(),i=Ln(),r=n+wn,s=i.firstCreatePass?fc(i,r,1,e,null):i.data[r],o=uT(i,t,s,e,n);t[r]=o,Sf()&&Gf(i,t,o,s),Rs(s,!1)}var uT=(n,e,t,i,r)=>(Mf(!0),gM(e[_n],i));function Ft(n){return Ze("",n,""),Ft}function Ze(n,e,t){let i=pt(),r=Pw(i,n,e,t);return r!==fi&&f_(i,Ri(),r),Ze}function Tn(n,e,t,i,r){let s=pt(),o=Lw(s,n,e,t,i,r);return o!==fi&&f_(s,Ri(),o),Tn}function f_(n,e,t){let i=E0(e,n);yM(n[_n],i,t)}var p_={};function Cn(n){let e=Ln(),t=pt(),i=n+wn,r=fc(e,i,128,null,null);return Rs(r,!1),T0(e,t,i,p_),Cn}function es(n){ea("NgLet");let e=Ln(),t=pt(),i=Ri();return T0(e,t,i,n),n}function xr(n){let e=P0(),t=w0(e,wn+n);if(t===p_)throw new at(314,!1);return t}var dT=(()=>{class n{zone=it(gn);changeDetectionScheduler=it(Jr);applicationRef=it($o);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.zone.run(()=>{this.applicationRef.tick()})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function hT({ngZoneFactory:n,ignoreChangesOutsideZone:e,scheduleInRootZone:t}){return n??=()=>new gn(Vt(vt({},fT()),{scheduleInRootZone:t})),[{provide:gn,useFactory:n},{provide:Nl,multi:!0,useFactory:()=>{let i=it(dT,{optional:!0});return()=>i.initialize()}},{provide:Nl,multi:!0,useFactory:()=>{let i=it(pT);return()=>{i.initialize()}}},e===!0?{provide:ny,useValue:!0}:[],{provide:Cf,useValue:t??ty}]}function fT(n){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:n?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:n?.runCoalescing??!1}}var pT=(()=>{class n{subscription=new En;initialized=!1;zone=it(gn);pendingTasks=it(sc);initialize(){if(this.initialized)return;this.initialized=!0;let t=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(t=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{gn.assertNotInAngularZone(),queueMicrotask(()=>{t!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(t),t=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{gn.assertInAngularZone(),t??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var m_=(()=>{class n{appRef=it($o);taskService=it(sc);ngZone=it(gn);zonelessEnabled=it(Tf);tracing=it(ac,{optional:!0});disableScheduling=it(ny,{optional:!0})??!1;zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new En;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(zl):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(it(Cf,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{this.runningTick||this.cleanup()})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()})),this.disableScheduling||=!this.zonelessEnabled&&(this.ngZone instanceof Gl||!this.zoneIsDefined)}notify(t){if(!this.zonelessEnabled&&t===5)return;let i=!1;switch(t){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2,i=!0;break}case 12:{this.appRef.dirtyFlags|=16,i=!0;break}case 13:{this.appRef.dirtyFlags|=2,i=!0;break}case 11:{i=!0;break}default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick(i))return;let r=this.useMicrotaskScheduler?Pg:iy;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(t){return!(this.disableScheduling&&!t||this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(zl+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){throw this.taskService.remove(t),i}finally{this.cleanup()}this.useMicrotaskScheduler=!0,Pg(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function g_(){return ea("NgZoneless"),Ob([{provide:Jr,useExisting:m_},{provide:gn,useClass:Gl},{provide:Tf,useValue:!0},{provide:Cf,useValue:!1},[]])}function mT(){return typeof $localize<"u"&&$localize.locale||Kl}var y_=new ht("",{providedIn:"root",factory:()=>it(y_,tt.Optional|tt.SkipSelf)||mT()});var rf=new ht(""),gT=new ht("");function Ao(n){return!n.moduleRef}function yT(n){let e=Ao(n)?n.r3Injector:n.moduleRef.injector,t=e.get(gn);return t.run(()=>{Ao(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=e.get(Ii,null),r;if(t.runOutsideAngular(()=>{r=t.onError.subscribe({next:s=>{i.handleError(s)}})}),Ao(n)){let s=()=>e.destroy(),o=n.platformInjector.get(rf);o.add(s),e.onDestroy(()=>{r.unsubscribe(),o.delete(s)})}else{let s=()=>n.moduleRef.destroy(),o=n.platformInjector.get(rf);o.add(s),n.moduleRef.onDestroy(()=>{Cl(n.allPlatformModules,n.moduleRef),r.unsubscribe(),o.delete(s)})}return vT(i,t,()=>{let s=e.get(n_);return s.runInitializers(),s.donePromise.then(()=>{let o=e.get(y_,Kl);if(oT(o||Kl),!e.get(gT,!0))return Ao(n)?e.get($o):(n.allPlatformModules.push(n.moduleRef),n.moduleRef);if(Ao(n)){let l=e.get($o);return n.rootComponent!==void 0&&l.bootstrap(n.rootComponent),l}else return _T(n.moduleRef,n.allPlatformModules),n.moduleRef})})})}function _T(n,e){let t=n.injector.get($o);if(n._bootstrapComponents.length>0)n._bootstrapComponents.forEach(i=>t.bootstrap(i));else if(n.instance.ngDoBootstrap)n.instance.ngDoBootstrap(t);else throw new at(-403,!1);e.push(n)}function vT(n,e,t){try{let i=t();return t_(i)?i.catch(r=>{throw e.runOutsideAngular(()=>n.handleError(r)),r}):i}catch(i){throw e.runOutsideAngular(()=>n.handleError(i)),i}}var Dl=null;function xT(n=[],e){return Ts.create({name:e,providers:[{provide:ec,useValue:"platform"},{provide:rf,useValue:new Set([()=>Dl=null])},...n]})}function bT(n=[]){if(Dl)return Dl;let e=xT(n);return Dl=e,Iw(),ST(e),e}function ST(n){let e=n.get(Rf,null);g0(n,()=>{e?.forEach(t=>t())})}function __(n){let{rootComponent:e,appProviders:t,platformProviders:i,platformRef:r}=n;Ct(8);try{let s=r?.injector??bT(i),o=[hT({}),{provide:Jr,useExisting:m_},...t||[]],a=new Xl({providers:o,parent:s,debugName:"",runEnvironmentInitializers:!1});return yT({r3Injector:a.injector,platformInjector:s,rootComponent:e})}catch(s){return Promise.reject(s)}finally{Ct(9)}}function Gt(n,e){return Vd(n,e?.equal)}var sf=class{[wi];constructor(e){this[wi]=e}destroy(){this[wi].destroy()}};function ts(n,e){!e?.injector&&qb(ts);let t=e?.injector??it(Ts),i=e?.manualCleanup!==!0?t.get(rc):null,r,s=t.get(py,null,{optional:!0}),o=t.get(Jr);return s!==null&&!e?.forceRoot?(r=wT(s.view,o,n),i instanceof Hl&&i._lView===s.view&&(i=null)):r=TT(n,t.get(e_),o),r.injector=t,i!==null&&(r.onDestroyFn=i.onDestroy(()=>r.destroy())),new sf(r)}var v_=Vt(vt({},ps),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,hasRun:!1,cleanupFns:void 0,zone:null,kind:"effect",onDestroyFn:Ho,run(){if(this.dirty=!1,this.hasRun&&!hl(this))return;this.hasRun=!0;let n=i=>(this.cleanupFns??=[]).push(i),e=wo(this),t=kl(!1);try{this.maybeCleanup(),this.fn(n)}finally{kl(t),dl(this,e)}},maybeCleanup(){if(this.cleanupFns?.length)try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[]}}}),MT=Vt(vt({},v_),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){To(this),this.onDestroyFn(),this.maybeCleanup(),this.scheduler.remove(this)}}),ET=Vt(vt({},v_),{consumerMarkedDirty(){this.view[Ge]|=8192,Zo(this.view),this.notifier.notify(13)},destroy(){To(this),this.onDestroyFn(),this.maybeCleanup(),this.view[qr]?.delete(this)}});function wT(n,e,t){let i=Object.create(ET);return i.view=n,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=e,i.fn=t,n[qr]??=new Set,n[qr].add(i),i.consumerMarkedDirty(i),i}function TT(n,e,t){let i=Object.create(MT);return i.fn=n,i.scheduler=e,i.notifier=t,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.schedule(i),i.notifier.notify(12),i}var Li=new ht("");var x_=null;function sa(){return x_}function Kf(n){x_??=n}var ra=class{};var br=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=Zf({type:n});static \u0275inj=of({})}return n})();function Qf(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let i=t.indexOf("="),[r,s]=i==-1?[t,""]:[t.slice(0,i),t.slice(i+1)];if(r.trim()===e)return decodeURIComponent(s)}return null}var ep="browser",b_="server";function mc(n){return n===b_}var oa=class{};var _c=new ht(""),rp=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,i){this._zone=i,t.forEach(r=>{r.manager=this}),this._plugins=t.slice().reverse()}addEventListener(t,i,r,s){return this._findPluginFor(i).addEventListener(t,i,r,s)}getZone(){return this._zone}_findPluginFor(t){let i=this._eventNameToPlugin.get(t);if(i)return i;if(i=this._plugins.find(s=>s.supports(t)),!i)throw new at(5101,!1);return this._eventNameToPlugin.set(t,i),i}static \u0275fac=function(i){return new(i||n)(xt(_c),xt(gn))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),aa=class{_doc;constructor(e){this._doc=e}manager},gc="ng-app-id";function S_(n){for(let e of n)e.remove()}function M_(n,e){let t=e.createElement("style");return t.textContent=n,t}function DT(n,e,t,i){let r=n.head?.querySelectorAll(`style[${gc}="${e}"],link[${gc}="${e}"]`);if(r)for(let s of r)s.removeAttribute(gc),s instanceof HTMLLinkElement?i.set(s.href.slice(s.href.lastIndexOf("/")+1),{usage:0,elements:[s]}):s.textContent&&t.set(s.textContent,{usage:0,elements:[s]})}function np(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var sp=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;isServer;constructor(t,i,r,s={}){this.doc=t,this.appId=i,this.nonce=r,this.isServer=mc(s),DT(t,i,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,i){for(let r of t)this.addUsage(r,this.inline,M_);i?.forEach(r=>this.addUsage(r,this.external,np))}removeStyles(t,i){for(let r of t)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(t,i,r){let s=i.get(t);s?s.usage++:i.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(t,this.doc)))})}removeUsage(t,i){let r=i.get(t);r&&(r.usage--,r.usage<=0&&(S_(r.elements),i.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])S_(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(t,M_(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(t,np(i,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,i){return this.nonce&&i.setAttribute("nonce",this.nonce),this.isServer&&i.setAttribute(gc,this.appId),t.appendChild(i)}static \u0275fac=function(i){return new(i||n)(xt(Li),xt(Af),xt(Nf,8),xt(Qo))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),tp={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},op=/%COMP%/g;var w_="%COMP%",IT=`_nghost-${w_}`,AT=`_ngcontent-${w_}`,RT=!0,NT=new ht("",{providedIn:"root",factory:()=>RT});function PT(n){return AT.replace(op,n)}function LT(n){return IT.replace(op,n)}function T_(n,e){return e.map(t=>t.replace(op,n))}var ap=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;platformId;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;platformIsServer;constructor(t,i,r,s,o,a,l,c=null,u=null){this.eventManager=t,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=s,this.doc=o,this.platformId=a,this.ngZone=l,this.nonce=c,this.tracingService=u,this.platformIsServer=mc(a),this.defaultRenderer=new la(t,o,l,this.platformIsServer,this.tracingService)}createRenderer(t,i){if(!t||!i)return this.defaultRenderer;this.platformIsServer&&i.encapsulation===Ai.ShadowDom&&(i=Vt(vt({},i),{encapsulation:Ai.Emulated}));let r=this.getOrCreateRenderer(t,i);return r instanceof yc?r.applyToHost(t):r instanceof ca&&r.applyStyles(),r}getOrCreateRenderer(t,i){let r=this.rendererByCompId,s=r.get(i.id);if(!s){let o=this.doc,a=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.platformIsServer,h=this.tracingService;switch(i.encapsulation){case Ai.Emulated:s=new yc(l,c,i,this.appId,u,o,a,d,h);break;case Ai.ShadowDom:return new ip(l,c,t,i,o,a,this.nonce,d,h);default:s=new ca(l,c,i,u,o,a,d,h);break}r.set(i.id,s)}return s}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(i){return new(i||n)(xt(rp),xt(sp),xt(Af),xt(NT),xt(Li),xt(Qo),xt(gn),xt(Nf),xt(ac,8))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),la=class{eventManager;doc;ngZone;platformIsServer;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,i,r,s){this.eventManager=e,this.doc=t,this.ngZone=i,this.platformIsServer=r,this.tracingService=s}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(tp[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(E_(e)?e.content:e).appendChild(t)}insertBefore(e,t,i){e&&(E_(e)?e.content:e).insertBefore(t,i)}removeChild(e,t){t.remove()}selectRootElement(e,t){let i=typeof e=="string"?this.doc.querySelector(e):e;if(!i)throw new at(-5104,!1);return t||(i.textContent=""),i}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,i,r){if(r){t=r+":"+t;let s=tp[r];s?e.setAttributeNS(s,t,i):e.setAttribute(t,i)}else e.setAttribute(t,i)}removeAttribute(e,t,i){if(i){let r=tp[i];r?e.removeAttributeNS(r,t):e.removeAttribute(`${i}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,i,r){r&(_r.DashCase|_r.Important)?e.style.setProperty(t,i,r&_r.Important?"important":""):e.style[t]=i}removeStyle(e,t,i){i&_r.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,i){e!=null&&(e[t]=i)}setValue(e,t){e.nodeValue=t}listen(e,t,i,r){if(typeof e=="string"&&(e=sa().getGlobalEventTarget(this.doc,e),!e))throw new at(5102,!1);let s=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(s=this.tracingService.wrapEventListener(e,t,s)),this.eventManager.addEventListener(e,t,s,r)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;(this.platformIsServer?this.ngZone.runGuarded(()=>e(t)):e(t))===!1&&t.preventDefault()}}};function E_(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var ip=class extends la{sharedStylesHost;hostEl;shadowRoot;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,l,c),this.sharedStylesHost=t,this.hostEl=i,this.shadowRoot=i.attachShadow({mode:"open"}),this.sharedStylesHost.addHost(this.shadowRoot);let u=r.styles;u=T_(r.id,u);for(let h of u){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=h,this.shadowRoot.appendChild(f)}let d=r.getExternalStyles?.();if(d)for(let h of d){let f=np(h,s);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,i){return super.insertBefore(this.nodeOrShadowRoot(e),t,i)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost.removeHost(this.shadowRoot)}},ca=class extends la{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,a,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=r;let u=i.styles;this.styles=c?T_(c,u):u,this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},yc=class extends ca{contentAttr;hostAttr;constructor(e,t,i,r,s,o,a,l,c){let u=r+"-"+i.id;super(e,t,i,s,o,a,l,c,u),this.contentAttr=PT(u),this.hostAttr=LT(u)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let i=super.createElement(e,t);return super.setAttribute(i,this.contentAttr,""),i}};var vc=class n extends ra{supportsDOMEvents=!0;static makeCurrent(){Kf(new n)}onAndCancel(e,t,i,r){return e.addEventListener(t,i,r),()=>{e.removeEventListener(t,i,r)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=FT();return t==null?null:OT(t)}resetBaseElement(){ua=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return Qf(document.cookie,e)}},ua=null;function FT(){return ua=ua||document.head.querySelector("base"),ua?ua.getAttribute("href"):null}function OT(n){return new URL(n,document.baseURI).pathname}var kT=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),D_=(()=>{class n extends aa{constructor(t){super(t)}supports(t){return!0}addEventListener(t,i,r,s){return t.addEventListener(i,r,s),()=>this.removeEventListener(t,i,r,s)}removeEventListener(t,i,r,s){return t.removeEventListener(i,r,s)}static \u0275fac=function(i){return new(i||n)(xt(Li))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),C_=["alt","control","meta","shift"],UT={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},BT={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},I_=(()=>{class n extends aa{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,i,r,s){let o=n.parseEventName(i),a=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>sa().onAndCancel(t,o.domEventName,a,s))}static parseEventName(t){let i=t.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let s=n._normalizeKey(i.pop()),o="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),o="code."),C_.forEach(c=>{let u=i.indexOf(c);u>-1&&(i.splice(u,1),o+=c+".")}),o+=s,i.length!=0||s.length===0)return null;let l={};return l.domEventName=r,l.fullKey=o,l}static matchEventFullKeyCode(t,i){let r=UT[t.key]||t.key,s="";return i.indexOf("code.")>-1&&(r=t.code,s="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),C_.forEach(o=>{if(o!==r){let a=BT[o];a(t)&&(s+=o+".")}}),s+=r,s===i)}static eventCallback(t,i,r){return s=>{n.matchEventFullKeyCode(s,t)&&r.runGuarded(()=>i(s))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(i){return new(i||n)(xt(Li))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})();function lp(n,e,t){return __(vt({rootComponent:n,platformRef:t?.platformRef},VT(e)))}function VT(n){return{appProviders:[...jT,...n?.providers??[]],platformProviders:WT}}function HT(){vc.makeCurrent()}function zT(){return new Ii}function GT(){return dy(document),document}var WT=[{provide:Qo,useValue:ep},{provide:Rf,useValue:HT,multi:!0},{provide:Li,useFactory:GT}];var jT=[{provide:ec,useValue:"root"},{provide:Ii,useFactory:zT},{provide:_c,useClass:D_,multi:!0,deps:[Li]},{provide:_c,useClass:I_,multi:!0,deps:[Li]},ap,sp,rp,{provide:Cs,useExisting:ap},{provide:oa,useClass:kT},[]];var A_={loam:{label:"Balanced Loam",note:"Rich, well-draining garden soil (pH 6.2\u20137.0)"},clay:{label:"Heavy Clay",note:"Holds water; Mediterranean herbs need raised mounds/grit"},sandy:{label:"Dry Sandy",note:"Fast-draining; moisture-lovers need extra woodchip mulch"},acidic:{label:"Acidic Forest",note:"pH 4.8\u20135.8; ideal for woodland berries & pine-needle mulch"}},da={circle:{label:"Circle",width:10,height:8,note:"Classic single-guild circular turntable (10m \xD7 8m)"},row:{label:"Long Row",width:14,height:5,note:"Fence-line hedgerow or alley-cropping strip (14m \xD7 5m)"},multi:{label:"Multi-Guild",width:14,height:8,note:"Wide plot for 2\u20133 overlapping guilds & shared bridges (14m \xD7 8m)"}},R_={woodchips:{label:"Woodchips",note:"Fungal-rich arborist mulch that locks in moisture & suppresses weeds",bgHex:"#dfd3be",dotHex:"#a98960"},meadow:{label:"Meadow",note:"Soft orchard grass & wildflowers for pollinator alleys",bgHex:"#d7e5c6",dotHex:"#7fa364"},humus:{label:"Leaf Mold",note:"Dark woodland humus & compost for shade-loving roots",bgHex:"#cfc7b8",dotHex:"#6b5542"},gravel:{label:"Warm Gravel",note:"Free-draining limestone gravel for dry Mediterranean sun-traps",bgHex:"#e8e0cf",dotHex:"#b8a88a"}},N_={"central-eu":{label:"Central Europe / Austria",zone:"USDA 6b\u20137a"},maritime:{label:"Temperate Maritime / PNW",zone:"USDA 8a\u20138b"},mediterranean:{label:"Mediterranean / Warm Dry",zone:"USDA 9b\u201310a"}},P_={canopy:{label:"Canopy Anchor",color:"#2b6e44"},"nitrogen-fixer":{label:"Nitrogen Fixer",color:"#1fa35b"},accumulator:{label:"Dynamic Accumulator",color:"#7c52b8"},pollinator:{label:"Pollinator Magnet",color:"#d4941e"},mulch:{label:"Living Mulch",color:"#4c9450"},"pest-confuser":{label:"Pest Confuser",color:"#c44d63"}},L_=[{layer:1,label:"Canopy",height:"3.5m+",role:"Tall focal fruit/nut trees casting dappled shade",color:"#1f6a40"},{layer:2,label:"Sub-Canopy",height:"~2.5m",role:"Smaller trees & woody nitrogen-fixers",color:"#3b804e"},{layer:3,label:"Shrub",height:"~1.8m",role:"Berry bushes placed around the sunny drip line",color:"#5b8a42"},{layer:4,label:"Herbaceous",height:"~1.0m",role:"Mineral-mining, aromatic & pollinator herbs",color:"#7c52b8"},{layer:5,label:"Groundcover",height:"<0.4m",role:"Spreading living mulch that holds soil moisture",color:"#4c9450"},{layer:6,label:"Root / Bulb",height:"Underground",role:"Shade-tolerant bulbs & edible roots below trees",color:"#a06938"},{layer:7,label:"Vine / Climber",height:"Vertical",role:"Climbs poles or tree edges for vertical harvest",color:"#c85a32"}],F_=["J","F","M","A","M","J","J","A","S","O","N","D"],cp=[{id:"apple",name:"Heritage Apple",scientificName:"Malus domestica",layer:1,layerLabel:"Canopy",radiusMeters:1.8,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#c94545",shortNote:"Classic temperate guild anchor; casts dappled shade northward."},{id:"fig",name:"Hardy Fig",scientificName:"Ficus carica",layer:1,layerLabel:"Canopy",radiusMeters:1.7,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["maritime","mediterranean","central-eu"],harvestMonths:[7,8,9],color:"#7f4c7a",shortNote:"Loves warm sunny spots; generous late-summer fruit."},{id:"hazelnut",name:"Hazelnut",scientificName:"Corylus avellana",layer:2,layerLabel:"Sub-Canopy",radiusMeters:1.35,castsShade:!0,sunNeed:"partial",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#9c6b39",shortNote:"Protein-rich autumn nuts; thrives on sunny or partly shaded edges."},{id:"autumn_olive",name:"Sea Buckthorn / Goumi",scientificName:"Elaeagnus multiflora",layer:3,layerLabel:"Shrub",radiusMeters:1.05,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8],color:"#d97a2b",shortNote:"Woody nitrogen-fixing berry shrub that supercharges neighboring fruit trees."},{id:"elderberry",name:"Elderberry",scientificName:"Sambucus nigra",layer:3,layerLabel:"Shrub",radiusMeters:1.1,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[5,6,8,9],color:"#5c2d73",shortNote:"Spring blossoms and late-summer berries; wildlife magnet."},{id:"comfrey",name:"Bocking 14 Comfrey",scientificName:"Symphytum \xD7 uplandicum",layer:4,layerLabel:"Herbaceous",radiusMeters:.65,castsShade:!1,sunNeed:"partial",functions:["accumulator","mulch","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[4,5,6,7,8,9],color:"#7d5eb8",shortNote:"Deep taproot mines potassium & minerals; chop-and-drop mulch powerhouse."},{id:"lavender",name:"Lavender",scientificName:"Lavandula angustifolia",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["pollinator","pest-confuser"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8],color:"#8e6ce0",shortNote:"Aromatic bee magnet that confuses orchard pests on sunny southern edges."},{id:"chives",name:"Chives & Alliums",scientificName:"Allium schoenoprasum",layer:4,layerLabel:"Herbaceous",radiusMeters:.45,castsShade:!1,sunNeed:"full",functions:["pest-confuser","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[4,5,6,7,8,9],color:"#c75b82",shortNote:"Classic apple-tree companion that deters aphids and apple scab."},{id:"clover",name:"White Clover",scientificName:"Trifolium repens",layer:5,layerLabel:"Groundcover",radiusMeters:.8,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","mulch","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8],color:"#4ea352",shortNote:"Living carpet that fixes atmospheric nitrogen and holds soil moisture."},{id:"strawberry",name:"Alpine Strawberry",scientificName:"Fragaria vesca",layer:5,layerLabel:"Groundcover",radiusMeters:.55,castsShade:!1,sunNeed:"partial",functions:["mulch"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8,9],color:"#cf3c4e",shortNote:"Edible groundcover that fruits happily in dappled orchard light."},{id:"wild_garlic",name:"Wild Garlic (B\xE4rlauch)",scientificName:"Allium ursinum",layer:6,layerLabel:"Root / Shade",radiusMeters:.6,castsShade:!1,sunNeed:"shade",functions:["pest-confuser","mulch"],climates:["central-eu","maritime"],harvestMonths:[3,4,5],color:"#2e8247",shortNote:"Thrives on the cool northern shade side of canopy trees in early spring."},{id:"runner_bean",name:"Scarlet Runner Bean",scientificName:"Phaseolus coccineus",layer:7,layerLabel:"Vine",radiusMeters:.5,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[7,8,9,10],color:"#d94848",shortNote:"Climbs upward for light while fixing nitrogen and feeding hummingbirds/bees."},{id:"black_currant",name:"Black Currant",scientificName:"Ribes nigrum",layer:3,layerLabel:"Shrub",radiusMeters:.95,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[6,7],color:"#432954",shortNote:"Shade-tolerant vitamin-C berry shrub that fruits happily along northern tree edges."},{id:"rhubarb",name:"Garden Rhubarb",scientificName:"Rheum rhabarbarum",layer:4,layerLabel:"Herbaceous",radiusMeters:.75,castsShade:!1,sunNeed:"partial",functions:["mulch","accumulator"],climates:["central-eu","maritime"],harvestMonths:[4,5,6],color:"#b8374a",shortNote:"Giant umbrella leaves smother weeds naturally while yielding tart ruby spring stalks."},{id:"borage",name:"Starflower Borage",scientificName:"Borago officinalis",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["pollinator","accumulator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8,9],color:"#2e64c4",shortNote:"Refills nectar every 2 minutes for bees; deep taproot mines potassium and calcium."},{id:"pear",name:"European Pear",scientificName:"Pyrus communis",layer:1,layerLabel:"Canopy",radiusMeters:1.75,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#9e9c34",shortNote:"Graceful upright orchard tree with lighter, narrower shade than heritage apple."},{id:"gooseberry",name:"European Gooseberry",scientificName:"Ribes uva-crispa",layer:3,layerLabel:"Shrub",radiusMeters:.85,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[6,7],color:"#889941",shortNote:"Classic cool-climate understory berry that fruits reliably in dappled tree shade."},{id:"rosemary",name:"Woody Rosemary",scientificName:"Salvia rosmarinus",layer:4,layerLabel:"Herbaceous",radiusMeters:.65,castsShade:!1,sunNeed:"full",functions:["pollinator","pest-confuser"],climates:["mediterranean","maritime","central-eu"],harvestMonths:[3,4,5,6,7,8,9,10,11],color:"#3f6e5c",shortNote:"Evergreen aromatic shrub-herb that deters orchard moths and feeds early bees."},{id:"yarrow",name:"Common Yarrow",scientificName:"Achillea millefolium",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["accumulator","pollinator","pest-confuser"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8,9],color:"#c9a64b",shortNote:"Dynamic accumulator whose flat flower heads summon ladybugs and hoverflies."},{id:"grape",name:"Hardy Grapevine",scientificName:"Vitis vinifera",layer:7,layerLabel:"Vine",radiusMeters:.85,castsShade:!1,sunNeed:"full",functions:["pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[8,9,10],color:"#5f377a",shortNote:"Vertical climbing vine that turns sunlit trellises and warm edges into heavy autumn yield."}],Wt=Object.fromEntries(cp.map(n=>[n.id,n])),Ls=[{id:"apple_guild",name:"Heritage Apple Guild",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Classic Tree Guild",story:"Text-book temperate fruit tree guild: comfrey mines minerals, clover & autumn olive fix nitrogen, chives confuse aphids, and wild garlic tucks into the cool northern shade.",plants:[{speciesId:"apple",x:5,y:4},{speciesId:"comfrey",x:3.4,y:4.8},{speciesId:"clover",x:5.4,y:5.7},{speciesId:"lavender",x:6.7,y:5.2},{speciesId:"chives",x:4.2,y:5.6},{speciesId:"wild_garlic",x:4.8,y:2.1},{speciesId:"strawberry",x:6.4,y:3.4},{speciesId:"autumn_olive",x:2,y:3.4}]},{id:"fig_sun_trap",name:"Mediterranean Fig Sun-Trap",category:"Orchard",climate:"mediterranean",site:"Warm South-Facing \xB7 Drought-Tolerant",story:"Built for hot, dry yards: Hardy Fig anchors the center while drought-loving Lavender, Borage, and Chives draw pollinators and White Clover shades the soil from baking sun.",plants:[{speciesId:"fig",x:5,y:3.6},{speciesId:"lavender",x:3.6,y:5.2},{speciesId:"lavender",x:6.4,y:5.2},{speciesId:"borage",x:5,y:5.6},{speciesId:"clover",x:4.2,y:4.8},{speciesId:"chives",x:6.2,y:4.4},{speciesId:"strawberry",x:3.6,y:3.8},{speciesId:"runner_bean",x:7,y:3.6}]},{id:"hazelnut_coppice",name:"Hazelnut & Currant Coppice",category:"Orchard",climate:"central-eu",site:"Sun to Part-Shade \xB7 Nut & Berry",story:"A productive mid-height nut guild that fits medium yards: Hazelnut pairs with shade-tolerant Black Currant, Rhubarb living mulch, and nitrogen-fixing Autumn Olive.",plants:[{speciesId:"hazelnut",x:4.8,y:3.8},{speciesId:"autumn_olive",x:2.3,y:4.3},{speciesId:"black_currant",x:7,y:3.2},{speciesId:"rhubarb",x:3.5,y:5.1},{speciesId:"comfrey",x:6,y:4.9},{speciesId:"wild_garlic",x:4.8,y:2.3},{speciesId:"clover",x:4.8,y:5.4}]},{id:"berry_pollinator_border",name:"Sunny Berry & Pollinator Border",category:"Small Space",climate:"central-eu",site:"No Tall Tree \xB7 Courtyard / Small Yard",story:"Proof you do not need a canopy tree! Elderberry and Black Currant anchor a compact berry border ringed with Borage, Lavender, Alpine Strawberries, and Chives.",plants:[{speciesId:"elderberry",x:3.8,y:3.4},{speciesId:"black_currant",x:6.5,y:3.6},{speciesId:"borage",x:5.1,y:4.8},{speciesId:"lavender",x:3.3,y:5.1},{speciesId:"strawberry",x:6.4,y:5.2},{speciesId:"chives",x:4.4,y:5.7},{speciesId:"clover",x:5.6,y:5.8}]},{id:"kitchen_herb_patch",name:"Kitchen Pantry & Bean Trellis",category:"Small Space",climate:"maritime",site:"Compact Full Sun \xB7 Daily Cooking Yield",story:"High-yield edible border with zero tall trees: vertical Scarlet Runner Beans climb behind Rhubarb, Chives, Lavender, Borage, and ever-bearing Alpine Strawberries.",plants:[{speciesId:"runner_bean",x:4.1,y:2.8},{speciesId:"runner_bean",x:5.9,y:2.8},{speciesId:"rhubarb",x:3.4,y:4.4},{speciesId:"borage",x:5,y:4.3},{speciesId:"lavender",x:6.6,y:4.4},{speciesId:"chives",x:4.3,y:5.5},{speciesId:"strawberry",x:5.7,y:5.5},{speciesId:"clover",x:5,y:6.1}]},{id:"woodland_edge",name:"Shady Woodland Edge Glade",category:"Shade & Edge",climate:"central-eu",site:"Dappled / Partial Shade \xB7 Cool North Side",story:"Designed for cooler or north-facing slopes: Wild Garlic carpets the northern tree shadow while Black Currant, Rhubarb, Comfrey, and Alpine Strawberry thrive in dappled light.",plants:[{speciesId:"hazelnut",x:3.6,y:3.4},{speciesId:"elderberry",x:6.9,y:3.5},{speciesId:"wild_garlic",x:3.6,y:1.9},{speciesId:"black_currant",x:5.4,y:2.8},{speciesId:"rhubarb",x:4.6,y:4.6},{speciesId:"comfrey",x:6.2,y:4.7},{speciesId:"strawberry",x:5.2,y:5.6}]},{id:"soil_pioneer",name:"Soil-Repair Pioneer Guild",category:"Soil & Wildlife",climate:"central-eu",site:"Compacted Clay / Tired Lawn Restoration",story:"Supercharges dead soil in 2\u20133 seasons: Autumn Olive, White Clover, and Runner Beans pump in nitrogen while deep Comfrey and Borage taproots break clay and cycle minerals.",plants:[{speciesId:"autumn_olive",x:5,y:3.8},{speciesId:"comfrey",x:3.5,y:4.4},{speciesId:"comfrey",x:6.5,y:4.4},{speciesId:"borage",x:4.3,y:5.4},{speciesId:"borage",x:5.7,y:5.4},{speciesId:"clover",x:5,y:5},{speciesId:"rhubarb",x:3.9,y:2.6},{speciesId:"runner_bean",x:6.3,y:2.8}]},{id:"all_season_pantry",name:"All-Season Harvest Pantry",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Continuous Mar\u2013Oct Harvest",story:"Tuned for the 12-month calendar: Wild Garlic & Rhubarb open spring, Black Currant & Strawberries carry summer, and Heritage Apple, Runner Beans & Autumn Olive close autumn.",plants:[{speciesId:"apple",x:5,y:4},{speciesId:"wild_garlic",x:5,y:2.1},{speciesId:"rhubarb",x:3.3,y:4.5},{speciesId:"black_currant",x:7.4,y:3.4},{speciesId:"strawberry",x:6.3,y:5.2},{speciesId:"chives",x:4.4,y:5.6},{speciesId:"runner_bean",x:5.8,y:5.8},{speciesId:"autumn_olive",x:2.1,y:3.3},{speciesId:"borage",x:3.8,y:5.5}]},{id:"pollinator_haven",name:"Starflower & Lavender Pollinator Haven",category:"Soil & Wildlife",climate:"maritime",site:"Sunny Meadow \xB7 Bees, Hoverflies & Birds",story:"Non-stop nectar from April to October: Elderberry and Borage anchor a bee sanctuary ringed with fragrant Lavender, Chives, White Clover, and Scarlet Runner Beans.",plants:[{speciesId:"elderberry",x:5,y:3.5},{speciesId:"borage",x:3.6,y:4.6},{speciesId:"borage",x:6.4,y:4.6},{speciesId:"lavender",x:4.2,y:5.6},{speciesId:"lavender",x:5.8,y:5.6},{speciesId:"chives",x:5,y:5.2},{speciesId:"clover",x:3.2,y:3.6},{speciesId:"runner_bean",x:6.9,y:3.4}]},{id:"edible_hedgerow",name:"Three-Tier Edible Privacy Hedge",category:"Shade & Edge",climate:"central-eu",plotShape:"row",site:"Long Row (14m \xD7 5m) \xB7 Living Windbreak",story:"A 14-meter layered fence-line hedgerow: Hazelnut, Autumn Olive, and Elderberry step down from the North back edge to Black Currant, Comfrey, Lavender, and Strawberries along the sunny South front.",plants:[{speciesId:"hazelnut",x:2.4,y:1.6},{speciesId:"autumn_olive",x:6.4,y:1.5},{speciesId:"elderberry",x:10.6,y:1.6},{speciesId:"black_currant",x:4.4,y:2.9},{speciesId:"gooseberry",x:8.5,y:2.9},{speciesId:"comfrey",x:12.2,y:2.7},{speciesId:"strawberry",x:2.8,y:3.8},{speciesId:"clover",x:6.5,y:3.9},{speciesId:"lavender",x:10.5,y:3.9}]},{id:"pear_yarrow_guild",name:"European Pear & Yarrow Guild",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Classic Pear Understory",story:"Graceful European Pear anchors the center while Yarrow summons beneficial hoverflies, Gooseberry fruits along the dappled edge, Comfrey mines minerals, and Wild Garlic fills the cool North shade.",plants:[{speciesId:"pear",x:5,y:4},{speciesId:"yarrow",x:3.6,y:5.1},{speciesId:"yarrow",x:6.3,y:5.2},{speciesId:"gooseberry",x:7.3,y:3.7},{speciesId:"comfrey",x:3.3,y:4.1},{speciesId:"clover",x:5,y:5.7},{speciesId:"wild_garlic",x:5,y:2.1},{speciesId:"autumn_olive",x:2,y:3.2}]},{id:"mediterranean_vineyard",name:"Rosemary & Grape Sun Pergola",category:"Orchard",climate:"mediterranean",site:"Hot & Dry \xB7 Mediterranean Patio",story:"A sun-drenched Mediterranean oasis: Hardy Fig pairs with climbing Hardy Grapevines on the sunny flank, underscored by drought-hardy Rosemary, Lavender, Yarrow, Borage, and White Clover.",plants:[{speciesId:"fig",x:4.5,y:3.6},{speciesId:"grape",x:7,y:3.6},{speciesId:"grape",x:7.4,y:5},{speciesId:"rosemary",x:3.1,y:4.9},{speciesId:"lavender",x:5.8,y:5.3},{speciesId:"yarrow",x:4.4,y:5.6},{speciesId:"borage",x:5.9,y:4.3},{speciesId:"clover",x:3.9,y:4.7}]},{id:"apothecary_tea_garden",name:"Culinary Tea & Apothecary Border",category:"Small Space",climate:"maritime",site:"No Tall Tree \xB7 Aromatic Herb Sanctuary",story:"Zero tall trees needed\u2014an intensely fragrant culinary & tea border layering evergreen Rosemary, Lavender, Yarrow, Starflower Borage, Chives, Alpine Strawberry, and White Clover.",plants:[{speciesId:"rosemary",x:3.7,y:3.4},{speciesId:"rosemary",x:6.3,y:3.4},{speciesId:"yarrow",x:5,y:3.1},{speciesId:"lavender",x:3.3,y:4.9},{speciesId:"borage",x:5,y:4.6},{speciesId:"lavender",x:6.7,y:4.9},{speciesId:"chives",x:4.2,y:5.6},{speciesId:"strawberry",x:5.8,y:5.6},{speciesId:"clover",x:5,y:6.2}]},{id:"gooseberry_shade_understory",name:"Gooseberry & Currant Shade Glade",category:"Shade & Edge",climate:"central-eu",site:"Dappled Shade \xB7 Cool Orchard Understory",story:"Built for cooler sites and dappled light: European Pear and Hazelnut cast light shade over Gooseberry, Black Currant, Rhubarb, Wild Garlic, and Alpine Strawberries.",plants:[{speciesId:"pear",x:3.6,y:3.6},{speciesId:"hazelnut",x:6.8,y:3.5},{speciesId:"gooseberry",x:5.4,y:4.9},{speciesId:"black_currant",x:2.6,y:5.2},{speciesId:"wild_garlic",x:3.6,y:1.9},{speciesId:"rhubarb",x:6.6,y:5.1},{speciesId:"strawberry",x:4.2,y:5.5},{speciesId:"yarrow",x:5.1,y:6}]},{id:"dual_orchard_bridge",name:"Twin Apple & Pear Bridge Guild",category:"Orchard",climate:"central-eu",plotShape:"multi",site:"Multi-Guild Plot (14m \xD7 8m) \xB7 Shared Support Bridge",story:"Shows how neighboring guilds connect: Heritage Apple and European Pear sit side-by-side while a shared Autumn Olive, Comfrey, and Yarrow pollinator corridor bridges nitrogen and beneficial insects to both trees.",plants:[{speciesId:"apple",x:3.8,y:4},{speciesId:"pear",x:10.2,y:4},{speciesId:"autumn_olive",x:7,y:3.7},{speciesId:"comfrey",x:5.6,y:5},{speciesId:"comfrey",x:8.4,y:5},{speciesId:"yarrow",x:7,y:5.5},{speciesId:"clover",x:3.9,y:5.7},{speciesId:"clover",x:10.1,y:5.7},{speciesId:"wild_garlic",x:3.8,y:2.1},{speciesId:"wild_garlic",x:10.2,y:2.1},{speciesId:"chives",x:2.3,y:5.1},{speciesId:"borage",x:11.7,y:5.1}]},{id:"fenceline_berry_alley",name:"South-Facing Grape & Berry Row",category:"Small Space",climate:"maritime",plotShape:"row",site:"Long Row (14m \xD7 5m) \xB7 Fence / Driveway Strip",story:"Turns a narrow sunny fence line into an edible alley: trellised Hardy Grapevines and Runner Beans line the North fence behind Black Currant, Gooseberry, Rosemary, Lavender, and Alpine Strawberries.",plants:[{speciesId:"grape",x:2.6,y:1.4},{speciesId:"grape",x:6.4,y:1.4},{speciesId:"runner_bean",x:10.6,y:1.4},{speciesId:"black_currant",x:4.5,y:2.4},{speciesId:"gooseberry",x:8.5,y:2.4},{speciesId:"rosemary",x:12.1,y:2.5},{speciesId:"lavender",x:2.8,y:3.6},{speciesId:"borage",x:6.4,y:3.6},{speciesId:"strawberry",x:9.8,y:3.7},{speciesId:"chives",x:4.6,y:3.8}]}],up=Object.fromEntries(Ls.map(n=>[n.id,n.plants]));var O_="guildcraft_layout_v1",dp="guildcraft_saved_guilds_v1",Sr=class n{plotShape=nt("circle");customWidth=nt(null);customHeight=nt(null);get yardWidth(){return this.customWidth()??da[this.plotShape()].width}get yardHeight(){return this.customHeight()??da[this.plotShape()].height}unit=nt("m");soilType=nt("loam");maturityYear=nt(8);showPath=nt(!1);showNorthWall=nt(!1);climate=nt("central-eu");groundStyle=nt("woodchips");activeBrushSpeciesId=nt(null);selectedPlantUid=nt(null);showSynergies=nt(!0);showShade=nt(!0);showLabels=nt(!0);activePresetId=nt("apple_guild");activeMonth=nt(null);plants=nt(this.loadInitialPlants());savedGuilds=nt(this.loadSavedGuilds());uidCounter=100;undoStack=nt([]);redoStack=nt([]);canUndo=Gt(()=>this.undoStack().length>0);canRedo=Gt(()=>this.redoStack().length>0);formatLength(e){return this.unit()==="ft"?`${(e*3.28084).toFixed(1)} ft`:`${e.toFixed(1)} m`}formatBedDimensions(){if(this.unit()==="ft"){let e=Math.round(this.yardWidth*3.28084),t=Math.round(this.yardHeight*3.28084);return`${e}ft \xD7 ${t}ft`}return`${this.yardWidth}m \xD7 ${this.yardHeight}m`}getMaturityScale(e){let t=this.maturityYear();return t>=8?1:e<=2?t===1?.42:t===3?.68:.86:e===3||e===7?t===1?.56:t===3?.8:.94:t===1?.78:t===3?.94:1}nurseryList=Gt(()=>{let e=new Map;for(let i of this.plants())e.set(i.speciesId,(e.get(i.speciesId)??0)+1);let t=[];for(let[i,r]of e.entries()){let s=Wt[i];if(!s)continue;let o=`Space ~${this.formatLength(s.radiusMeters*2)} wide \xB7 ${s.sunNeed} sun.`;s.id==="comfrey"?o="Ask for sterile Bocking 14 root cuttings so it will not self-seed invasively.":s.layer<=2?o=`Bare-root dormant planting (late autumn or early spring). Keep ${this.formatLength(.6)} clear around trunk.`:s.sunNeed==="shade"?o="Plant on the cool North side of trees under dappled leaf mulch.":(s.id==="lavender"||s.id==="rosemary")&&(o="Plant on sunny southern edge; add coarse grit if planting in clay soil."),t.push({spec:s,count:r,plantingTip:o})}return t.sort((i,r)=>i.spec.layer-r.spec.layer||i.spec.name.localeCompare(r.spec.name))});activePreset=Gt(()=>{let e=this.activePresetId();return e?Ls.find(t=>t.id===e)??null:null});availableSpecies=Gt(()=>{let e=this.climate();return cp.filter(t=>t.climates.includes(e))});selectedPlant=Gt(()=>{let e=this.selectedPlantUid();return this.plants().find(t=>t.uid===e)??null});spatialLinks=Gt(()=>{let e=this.plants(),t=[];for(let i=0;i<e.length;i++){let r=e[i],s=Wt[r.speciesId];if(!s)continue;let o=!1;for(let l=i+1;l<e.length;l++){let c=e[l],u=Wt[c.speciesId];if(!u)continue;let d=Math.hypot(r.x-c.x,r.y-c.y),h=`${d.toFixed(1)} m`;if(s.layer<=2&&u.layer!==7&&d<.6?t.push({fromUid:r.uid,toUid:c.uid,kind:"warning",label:`${u.name} is too close to ${s.name} trunk (${h}) \u2014 leave 0.6 m clear`}):u.layer<=2&&s.layer!==7&&d<.6&&t.push({fromUid:c.uid,toUid:r.uid,kind:"warning",label:`${s.name} is too close to ${u.name} trunk (${h}) \u2014 leave 0.6 m clear`}),s.layer<=3&&u.layer===s.layer){let _=(s.radiusMeters+u.radiusMeters)*.82;d<_&&t.push({fromUid:r.uid,toUid:c.uid,kind:"warning",label:`${s.name} & ${u.name} are crowded (${h}) \u2014 aim for ~${(s.radiusMeters+u.radiusMeters).toFixed(1)} m`})}s.layer<=2&&u.layer===3&&d<s.radiusMeters*.9?t.push({fromUid:r.uid,toUid:c.uid,kind:"warning",label:`${u.name} is under ${s.name} canopy \u2014 move shrub outside drip line`}):u.layer<=2&&s.layer===3&&d<u.radiusMeters*.9&&t.push({fromUid:c.uid,toUid:r.uid,kind:"warning",label:`${s.name} is under ${u.name} canopy \u2014 move shrub outside drip line`});let f=s.radiusMeters+u.radiusMeters+1.25;if(d<=f&&d>=.55){let _=s.layer<=3,p=u.layer<=3;_&&u.functions.includes("nitrogen-fixer")?t.push({fromUid:c.uid,toUid:r.uid,kind:"synergy",label:`${u.name} feeds nitrogen to ${s.name} (${h})`}):p&&s.functions.includes("nitrogen-fixer")&&t.push({fromUid:r.uid,toUid:c.uid,kind:"synergy",label:`${s.name} feeds nitrogen to ${u.name} (${h})`}),_&&u.functions.includes("accumulator")?t.push({fromUid:c.uid,toUid:r.uid,kind:"synergy",label:`${u.name} mines minerals for ${s.name} (${h})`}):p&&s.functions.includes("accumulator")&&t.push({fromUid:r.uid,toUid:c.uid,kind:"synergy",label:`${s.name} mines minerals for ${u.name} (${h})`}),_&&u.functions.includes("pest-confuser")?t.push({fromUid:c.uid,toUid:r.uid,kind:"synergy",label:`${u.name} protects ${s.name} from pests (${h})`}):p&&s.functions.includes("pest-confuser")&&t.push({fromUid:r.uid,toUid:c.uid,kind:"synergy",label:`${s.name} protects ${u.name} from pests (${h})`})}let m=(_,p,g,M)=>{if(!p.castsShade||M.castsShade)return!1;let C=Math.abs(g.x-_.x)<p.radiusMeters*.95,S=g.y<_.y&&g.y>_.y-p.radiusMeters*1.45;return C&&S?(M.sunNeed==="shade"?t.push({fromUid:_.uid,toUid:g.uid,kind:"synergy",label:`${p.name} shelters ${M.name} in cool northern shade`}):M.sunNeed==="full"&&t.push({fromUid:_.uid,toUid:g.uid,kind:"warning",label:`${M.name} gets too much shade under ${p.name} \u2014 move South`}),!0):!1};m(r,s,c,u),m(c,u,r,s)&&(o=!0)}s.sunNeed==="shade"&&(o||e.some(c=>{if(c.uid===r.uid)return!1;let u=Wt[c.speciesId];return u?.castsShade?Math.abs(r.x-c.x)<u.radiusMeters*.95&&r.y<c.y&&r.y>c.y-u.radiusMeters*1.45:!1})||t.push({fromUid:r.uid,toUid:r.uid,kind:"warning",label:`${s.name} gets too much direct sun \u2014 move to the cool North side of a tree`}));let a=this.soilType();a==="clay"&&(s.id==="lavender"||s.id==="rosemary")?t.push({fromUid:r.uid,toUid:r.uid,kind:"warning",label:`${s.name} dislikes wet clay \u2014 plant on a raised mound with coarse gravel`}):a==="sandy"&&(s.id==="wild_garlic"||s.id==="rhubarb"||s.id==="black_currant")?t.push({fromUid:r.uid,toUid:r.uid,kind:"warning",label:`${s.name} dries out in sandy soil \u2014 add thick woodchip mulch & compost`}):a==="acidic"&&s.id==="lavender"&&t.push({fromUid:r.uid,toUid:r.uid,kind:"warning",label:`${s.name} prefers neutral-to-alkaline soil \u2014 lime lightly around its roots`})}return t});coveredFunctions=Gt(()=>{let e=new Set;for(let t of this.plants())Wt[t.speciesId]?.functions.forEach(r=>e.add(r));return e});guildScore=Gt(()=>{let e=this.coveredFunctions().size/6*55,t=this.spatialLinks().filter(s=>s.kind==="synergy").length,i=this.spatialLinks().filter(s=>s.kind==="warning").length,r=e+Math.min(45,t*7)-i*10;return Math.max(0,Math.min(100,Math.round(r)))});monthlyHarvest=Gt(()=>{let e=new Array(12).fill(0);for(let t of this.plants()){let i=Wt[t.speciesId];if(i)for(let r of i.harvestMonths)e[r-1]+=1}return e});evaluatePlacement(e,t,i,r){let s=Wt[e];if(!s)return{status:"ok",headline:"Click to place",reasons:[],previewLinks:[]};let o=[],a=[],l=[],c=!1;for(let u of this.plants()){if(r&&u.uid===r)continue;let d=Wt[u.speciesId];if(!d)continue;let h=Math.hypot(t-u.x,i-u.y),f=`${h.toFixed(1)} m`;if(d.layer<=2&&s.layer!==7&&h<.6?(a.push(`Too close to ${d.name} trunk (${f}) \u2014 leave 0.6 m clear`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})):s.layer<=2&&d.layer!==7&&h<.6&&(a.push(`Trunk too close to ${d.name} (${f}) \u2014 leave 0.6 m clear`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})),s.layer<=3&&d.layer===s.layer){let _=(s.radiusMeters+d.radiusMeters)*.82;if(h<_){let p=(s.radiusMeters+d.radiusMeters).toFixed(1);a.push(`Too close to ${d.name} (${f}) \u2014 aim for ~${p} m apart`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})}}if(s.layer===3&&d.layer<=2&&h<d.radiusMeters*.9&&(a.push(`Too deep under ${d.name} (${f}) \u2014 place shrub outside drip line`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})),d.castsShade&&!s.castsShade){let _=Math.abs(t-u.x)<d.radiusMeters*.95,p=i<u.y&&i>u.y-d.radiusMeters*1.45;_&&p&&(c=!0,s.sunNeed==="shade"?(o.push(`Loves cool northern shade from ${d.name} (${f})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):s.sunNeed==="full"&&(a.push(`Too much shade under ${d.name} \u2014 move to sunny South side`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})))}if(s.castsShade&&!d.castsShade){let _=Math.abs(u.x-t)<s.radiusMeters*.95,p=u.y<i&&u.y>i-s.radiusMeters*1.45;_&&p&&d.sunNeed==="full"&&(a.push(`Will cast too much shade on sun-loving ${d.name}`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h}))}let m=s.radiusMeters+d.radiusMeters+1.25;if(h<=m&&h>=.6){let p=d.layer<=2&&h>=d.radiusMeters*.65&&h<=d.radiusMeters*1.35?`ideal drip line, ${f}`:f;d.layer<=3&&s.functions.includes("nitrogen-fixer")?(o.push(`Feeds nitrogen to ${d.name} (${p})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):s.layer<=3&&d.functions.includes("nitrogen-fixer")?(o.push(`Gets nitrogen from ${d.name} (${f})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):d.layer<=3&&s.functions.includes("accumulator")?(o.push(`Mines deep minerals for ${d.name} (${p})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):d.layer<=3&&s.functions.includes("pest-confuser")&&(o.push(`Protects ${d.name} from pests (${p})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h}))}}return s.sunNeed==="shade"&&!c&&a.push("Too much direct sun \u2014 tuck on the cool North side of a canopy tree"),a.length>0?{status:"warning",headline:`\u26A0 ${a[0]}`,reasons:[...a,...o],previewLinks:l}:o.length>0?{status:"great",headline:`\u2713 Great spot: ${o[0]}`,reasons:o,previewLinks:l}:{status:"ok",headline:s.layer<=2?"Good open sun for a canopy anchor (~3.5\u20134m from other trees)":"Open sun \u2014 move near a tree drip line (green ring) to form a guild",reasons:[],previewLinks:l}}nextUid(){return`g_${Date.now()}_${this.uidCounter++}`}recordSnapshot(){let e=this.plants().map(t=>vt({},t));this.undoStack.update(t=>[...t.slice(-29),e]),this.redoStack.set([])}undo(){let e=this.undoStack();if(e.length===0)return;let t=e[e.length-1],i=this.plants().map(r=>vt({},r));this.undoStack.set(e.slice(0,-1)),this.redoStack.update(r=>[...r.slice(-29),i]),this.plants.set(t),this.selectedPlantUid.set(null),this.persist()}redo(){let e=this.redoStack();if(e.length===0)return;let t=e[e.length-1],i=this.plants().map(r=>vt({},r));this.redoStack.set(e.slice(0,-1)),this.undoStack.update(r=>[...r.slice(-29),i]),this.plants.set(t),this.selectedPlantUid.set(null),this.persist()}placePlant(e,t,i,r=!1){this.recordSnapshot();let s=Math.max(.5,Math.min(this.yardWidth-.5,Number(t.toFixed(2)))),o=Math.max(.5,Math.min(this.yardHeight-.5,Number(i.toFixed(2)))),a=this.nextUid();this.plants.update(l=>[...l,{uid:a,speciesId:e,x:s,y:o}]),this.selectedPlantUid.set(a),r||this.activeBrushSpeciesId.set(null),this.persist()}movePlant(e,t,i){let r=Math.max(.4,Math.min(this.yardWidth-.4,Number(t.toFixed(2)))),s=Math.max(.4,Math.min(this.yardHeight-.4,Number(i.toFixed(2))));this.plants.update(o=>o.map(a=>a.uid===e?Vt(vt({},a),{x:r,y:s}):a)),this.persist()}removePlant(e){this.recordSnapshot(),this.plants.update(t=>t.filter(i=>i.uid!==e)),this.selectedPlantUid()===e&&this.selectedPlantUid.set(null),this.persist()}setPlotShape(e){this.recordSnapshot();let t=this.yardWidth,i=this.yardHeight;this.customWidth.set(null),this.customHeight.set(null),this.plotShape.set(e);let r=this.yardWidth,s=this.yardHeight,o=(r-t)*.5,a=(s-i)*.5;this.plants.update(l=>l.map(c=>Vt(vt({},c),{x:Number(Math.max(.6,Math.min(r-.6,c.x+o)).toFixed(2)),y:Number(Math.max(.6,Math.min(s-.6,c.y+a)).toFixed(2))}))),this.persist()}setCustomDimensions(e,t){let i=Math.max(5,Math.min(20,Math.round(e))),r=Math.max(4,Math.min(14,Math.round(t))),s=this.yardWidth,o=this.yardHeight;this.plotShape()==="circle"&&this.plotShape.set("multi"),this.customWidth.set(i),this.customHeight.set(r);let a=(i-s)*.5,l=(r-o)*.5;this.plants.update(c=>c.map(u=>Vt(vt({},u),{x:Number(Math.max(.6,Math.min(i-.6,u.x+a)).toFixed(2)),y:Number(Math.max(.6,Math.min(r-.6,u.y+l)).toFixed(2))}))),this.persist()}loadPreset(e){if(this.recordSnapshot(),this.customWidth.set(null),this.customHeight.set(null),e==="blank"){this.plants.set([]),this.selectedPlantUid.set(null),this.activePresetId.set(null),this.persist();return}let t=Ls.find(r=>r.id===e),i=t?.plants??up[e]??[];t?(this.climate.set(t.climate),this.plotShape.set(t.plotShape??"circle"),this.activePresetId.set(t.id),t.climate==="mediterranean"?this.groundStyle.set("gravel"):t.category==="Shade & Edge"?this.groundStyle.set("humus"):t.id==="pollinator_haven"||t.id==="berry_pollinator_border"?this.groundStyle.set("meadow"):this.groundStyle.set("woodchips")):this.activePresetId.set(null),this.plants.set(i.map(r=>({uid:this.nextUid(),speciesId:r.speciesId,x:r.x,y:r.y}))),this.selectedPlantUid.set(null),this.persist()}saveCurrentGuild(e){let t=e.trim();if(!t)return;let i={id:`sg_${Date.now()}`,name:t,climate:this.climate(),plotShape:this.plotShape(),createdAt:Date.now(),plants:this.plants().map(r=>({speciesId:r.speciesId,x:r.x,y:r.y}))};this.savedGuilds.update(r=>[i,...r].slice(0,20));try{localStorage.setItem(dp,JSON.stringify(this.savedGuilds()))}catch{}}loadSavedGuild(e){let t=this.savedGuilds().find(i=>i.id===e);t&&(this.climate.set(t.climate),this.plotShape.set(t.plotShape??"circle"),this.activePresetId.set(null),this.plants.set(t.plants.map(i=>({uid:this.nextUid(),speciesId:i.speciesId,x:i.x,y:i.y}))),this.selectedPlantUid.set(null),this.persist())}deleteSavedGuild(e){this.savedGuilds.update(t=>t.filter(i=>i.id!==e));try{localStorage.setItem(dp,JSON.stringify(this.savedGuilds()))}catch{}}getShareUrl(){let e={c:this.climate(),s:this.plotShape(),p:this.plants().map(r=>[r.speciesId,r.x,r.y])},t=btoa(unescape(encodeURIComponent(JSON.stringify(e))));return`${window.location.href.split("#")[0]}#guild=${t}`}exportPlanJson(){return JSON.stringify({climate:this.climate(),yardMeters:{width:this.yardWidth,height:this.yardHeight},guildScore:this.guildScore(),plants:this.plants().map(e=>({species:Wt[e.speciesId]?.name??e.speciesId,scientificName:Wt[e.speciesId]?.scientificName,xMeters:e.x,yMeters:e.y}))},null,2)}persist(){try{localStorage.setItem(O_,JSON.stringify(this.plants()))}catch{}}loadSavedGuilds(){try{let e=localStorage.getItem(dp);if(e){let t=JSON.parse(e);if(Array.isArray(t))return t}}catch{}return[]}loadInitialPlants(){try{let e=window.location.hash;if(e.startsWith("#guild=")){let t=e.slice(7),i=decodeURIComponent(escape(atob(t))),r=JSON.parse(i);if(r.c&&this.climate.set(r.c),r.s&&this.plotShape.set(r.s),Array.isArray(r.p)&&r.p.length>0)return this.activePresetId.set(null),r.p.filter(s=>Wt[s[0]]).map((s,o)=>({uid:`g_share_${o}`,speciesId:s[0],x:Number(s[1]),y:Number(s[2])}))}}catch{}try{let e=localStorage.getItem(O_);if(e){let t=JSON.parse(e);if(Array.isArray(t)){let i=new Set;return t.map(r=>{if(!r.uid||i.has(r.uid)){let s=this.nextUid();return i.add(s),Vt(vt({},r),{uid:s})}return i.add(r.uid),r})}}}catch{}return up.apple_guild.map((e,t)=>({uid:`g_init_${t}`,speciesId:e.speciesId,x:e.x,y:e.y}))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})};var hn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},kn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gv=0,jp=1,yv=2;var qa=1,_v=2,yo=3,Fr=0,Rn=1,en=2,cs=0,_o=1,$p=2,qp=3,Xp=4,vv=5;var us=100,xv=101,bv=102,Sv=103,Mv=104,Ev=200,wv=201,Tv=202,Cv=203,Yp=204,Zp=205,Dv=206,Iv=207,Av=208,Rv=209,Nv=210,Pv=211,Lv=212,Fv=213,Ov=214,$c=0,qc=1,Xc=2,eo=3,Yc=4,Zc=5,Jc=6,Kc=7,Jp=0,kv=1,Uv=2,Bi=0,Kp=1,Qp=2,em=3,tm=4,nm=5,im=6,rm=7;var Op=300,ds=301,vo=302,Ru=303,Nu=304,Qc=1e3,Oi=1001,eu=1002,cn=1003,Bv=1004;var Xa=1005;var An=1006,Pu=1007;var lr=1008;var Un=1009,sm=1010,om=1011,xo=1012,Lu=1013,vi=1014,xi=1015,bi=1016,Fu=1017,Ou=1018,hs=1020,am=35902,lm=35899,cm=1021,um=1022,Si=1023,ir=1026,cr=1027,dm=1028,ku=1029,Or=1030,Uu=1031;var Bu=1033,Ya=33776,Za=33777,Ja=33778,Ka=33779,Vu=35840,Hu=35841,zu=35842,Gu=35843,Wu=36196,ju=37492,$u=37496,qu=37488,Xu=37489,Qa=37490,Yu=37491,Zu=37808,Ju=37809,Ku=37810,Qu=37811,ed=37812,td=37813,nd=37814,id=37815,rd=37816,sd=37817,od=37818,ad=37819,ld=37820,cd=37821,ud=36492,dd=36494,hd=36495,fd=36283,pd=36284,el=36285,md=36286;var Ea=2300,tu=2301,Gc=2302,kp=2303,Up=2400,Bp=2401,Vp=2402;var Vv=3200;var gd=0,Hv=1,ur="",Kt="srgb",wa="srgb-linear",Ta="linear",mt="srgb";var Wc=7680;var zv=519,Gv=512,Wv=513,jv=514,hm=515,$v=516,qv=517,fm=518,pm=519,mm=35044;var gm="300 es",ni=2e3,to=2001;function $T(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xv(){let n=no("canvas");return n.style.display="block",n}var k_={},io=null;function Ca(...n){let e="THREE."+n.shift();io?io("log",e,...n):console.log(e,...n)}function Yv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=Yv(n);let e="THREE."+n.shift();if(io)io("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ue(...n){n=Yv(n);let e="THREE."+n.shift();if(io)io("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function va(...n){let e=n.join(" ");e in k_||(k_[e]=!0,Oe(...n))}function Zv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Jv={[$c]:$c,[Xc]:Jc,[Yc]:Yc,[eo]:Zc,[qc]:qc,[Jc]:Xc,[Kc]:Kc,[Zc]:eo},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],U_=1234567,xa=Math.PI/180,ro=180/Math.PI;function kr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function ym(n,e){return(n%e+e)%e}function XT(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function YT(n,e,t){return n!==e?(t-n)/(e-n):0}function ba(n,e,t){return(1-t)*n+t*e}function ZT(n,e,t,i){return ba(n,e,1-Math.exp(-t*i))}function JT(n,e=1){return e-Math.abs(ym(n,e*2)-e)}function KT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function QT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function eC(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tC(n,e){return n+Math.random()*(e-n)}function nC(n){return n*(.5-Math.random())}function iC(n){n!==void 0&&(U_=n);let e=U_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rC(n){return n*xa}function sC(n){return n*ro}function oC(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function aC(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lC(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*u,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vm(n,e){if(e.constructor===Float32Array)return n;let t=yd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function xm(n,e){if(e.constructor===Float32Array)return n;let t=yd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var bm={DEG2RAD:xa,RAD2DEG:ro,generateUUID:kr,clamp:Je,euclideanModulo:ym,mapLinear:XT,inverseLerp:YT,lerp:ba,damp:ZT,pingpong:JT,smoothstep:KT,smootherstep:QT,randInt:eC,randFloat:tC,randFloatSpread:nC,seededRandom:iC,degToRad:rC,radToDeg:sC,isPowerOfTwo:oC,ceilPowerOfTwo:aC,floorPowerOfTwo:_m,setQuaternionFromProperEuler:lC,normalize:xm,denormalize:vm},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],m=s[o+2],_=s[o+3];if(d!==_||l!==h||c!==f||u!==m){let p=l*h+c*f+u*m+d*_;p<0&&(h=-h,f=-f,m=-m,_=-_,p=-p);let g=1-a;if(p<.9995){let M=Math.acos(p),C=Math.sin(M);g=Math.sin(g*M)/C,a=Math.sin(a*M)/C,l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+_*a;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-a*f,e[t+2]=c*m+u*f+a*h-l*d,e[t+3]=u*m-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(B_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(B_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hp.copy(this).projectOnVector(e),this.sub(hp)}reflect(e){return this.sub(hp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hp=new N,B_=new jn,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],_=r[0],p=r[3],g=r[6],M=r[1],C=r[4],S=r[7],T=r[2],w=r[5],y=r[8];return s[0]=o*_+a*M+l*T,s[3]=o*p+a*C+l*w,s[6]=o*g+a*S+l*y,s[1]=c*_+u*M+d*T,s[4]=c*p+u*C+d*w,s[7]=c*g+u*S+d*y,s[2]=h*_+f*M+m*T,s[5]=h*p+f*C+m*w,s[8]=h*g+f*S+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,m=t*d+i*h+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=d*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fp.makeScale(e,t)),this}rotate(e){return va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fp.makeRotation(-e)),this}translate(e,t){return va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fp=new Be,V_=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),H_=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cC(){let n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ur?Ta:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:e,whitePoint:i,transfer:Ta,toXYZ:V_,fromXYZ:H_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:V_,fromXYZ:H_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}var lt=cC();function nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,nu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=no("canvas")),Fs.width=e.width,Fs.height=e.height;let r=Fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nr(t[i]/255)*255):t[i]=nr(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},uC=0,so=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uC++}),this.uuid=kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pp(r[o].image)):s.push(pp(r[o]))}else s=pp(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function pp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var dC=0,mp=new N,Mi=(()=>{class n extends _i{constructor(t=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,r=Oi,s=Oi,o=An,a=lr,l=Si,c=Un,u=n.DEFAULT_ANISOTROPY,d=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dC++}),this.uuid=kr(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){Oe(`Texture.setValues(): property '${i}' does not exist.`);continue}s&&r&&s.isVector2&&r.isVector2||s&&r&&s.isVector3&&r.isVector3||s&&r&&s.isMatrix3&&r.isMatrix3?s.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Op)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qc:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case eu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qc:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case eu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}return n.DEFAULT_IMAGE=null,n.DEFAULT_MAPPING=Op,n.DEFAULT_ANISOTROPY=1,n})(),Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,S=(f+1)/2,T=(g+1)/2,w=(u+h)/4,y=(d+_)/4,b=(m+p)/4;return C>S&&C>T?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=w/i,s=y/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=b/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=y/s,r=b/s),this.set(i,r,s,t),this}let M=Math.sqrt((p-m)*(p-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},iu=class extends _i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Mi({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new so(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends iu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Da=class extends Mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ru=class extends Mi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,h,f,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,h,f,m,_,p)}set(e,t,i,r,s,o,a,l,c,u,d,h,f,m,_,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Os.setFromMatrixColumn(e,0).length(),s=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,m=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,m=a*u,_=a*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hC,e,fC)}lookAt(e,t,i){let r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Mr.crossVectors(i,zn),Mr.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Mr.crossVectors(i,zn)),Mr.normalize(),xc.crossVectors(zn,Mr),r[0]=Mr.x,r[4]=xc.x,r[8]=zn.x,r[1]=Mr.y,r[5]=xc.y,r[9]=zn.y,r[2]=Mr.z,r[6]=xc.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],_=i[6],p=i[10],g=i[14],M=i[3],C=i[7],S=i[11],T=i[15],w=r[0],y=r[4],b=r[8],P=r[12],I=r[1],F=r[5],U=r[9],q=r[13],R=r[2],$=r[6],ee=r[10],G=r[14],se=r[3],Y=r[7],ne=r[11],ie=r[15];return s[0]=o*w+a*I+l*R+c*se,s[4]=o*y+a*F+l*$+c*Y,s[8]=o*b+a*U+l*ee+c*ne,s[12]=o*P+a*q+l*G+c*ie,s[1]=u*w+d*I+h*R+f*se,s[5]=u*y+d*F+h*$+f*Y,s[9]=u*b+d*U+h*ee+f*ne,s[13]=u*P+d*q+h*G+f*ie,s[2]=m*w+_*I+p*R+g*se,s[6]=m*y+_*F+p*$+g*Y,s[10]=m*b+_*U+p*ee+g*ne,s[14]=m*P+_*q+p*G+g*ie,s[3]=M*w+C*I+S*R+T*se,s[7]=M*y+C*F+S*$+T*Y,s[11]=M*b+C*U+S*ee+T*ne,s[15]=M*P+C*q+S*G+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],_=e[7],p=e[11],g=e[15],M=l*f-c*h,C=a*f-c*d,S=a*h-l*d,T=o*f-c*u,w=o*h-l*u,y=o*d-a*u;return t*(_*M-p*C+g*S)-i*(m*M-p*T+g*w)+r*(m*C-_*T+g*y)-s*(m*S-_*w+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],_=e[13],p=e[14],g=e[15],M=t*a-i*o,C=t*l-r*o,S=t*c-s*o,T=i*l-r*a,w=i*c-s*a,y=r*c-s*l,b=u*_-d*m,P=u*p-h*m,I=u*g-f*m,F=d*p-h*_,U=d*g-f*_,q=h*g-f*p,R=M*q-C*U+S*F+T*I-w*P+y*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/R;return e[0]=(a*q-l*U+c*F)*$,e[1]=(r*U-i*q-s*F)*$,e[2]=(_*y-p*w+g*T)*$,e[3]=(h*w-d*y-f*T)*$,e[4]=(l*I-o*q-c*P)*$,e[5]=(t*q-r*I+s*P)*$,e[6]=(p*S-m*y-g*C)*$,e[7]=(u*y-h*S+f*C)*$,e[8]=(o*U-a*I+c*b)*$,e[9]=(i*I-t*U-s*b)*$,e[10]=(m*w-_*S+g*M)*$,e[11]=(d*S-u*w-f*M)*$,e[12]=(a*P-o*F-l*b)*$,e[13]=(t*F-i*P+r*b)*$,e[14]=(_*C-m*T-p*M)*$,e[15]=(u*T-d*C+h*M)*$,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,m=s*d,_=o*u,p=o*d,g=a*d,M=l*c,C=l*u,S=l*d,T=i.x,w=i.y,y=i.z;return r[0]=(1-(_+g))*T,r[1]=(f+S)*T,r[2]=(m-C)*T,r[3]=0,r[4]=(f-S)*w,r[5]=(1-(h+g))*w,r[6]=(p+M)*w,r[7]=0,r[8]=(m+C)*y,r[9]=(p-M)*y,r[10]=(1-(h+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Os.set(r[0],r[1],r[2]).length(),a=Os.set(r[4],r[5],r[6]).length(),l=Os.set(r[8],r[9],r[10]).length();s<0&&(o=-o),pi.copy(this);let c=1/o,u=1/a,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,t.setFromRotationMatrix(pi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ni,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),m,_;if(l)m=s/(o-s),_=o*s/(o-s);else if(a===ni)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===to)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ni,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),m,_;if(l)m=1/(o-s),_=o/(o-s);else if(a===ni)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===to)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new N,pi=new Et,hC=new N(0,0,0),fC=new N(1,1,1),Mr=new N,xc=new N,zn=new N,z_=new Et,G_=new jn,oo=(()=>{class n{constructor(t=0,i=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,s=this._order){return this._x=t,this._y=i,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let s=t.elements,o=s[0],a=s[4],l=s[8],c=s[1],u=s[5],d=s[9],h=s[2],f=s[6],m=s[10];switch(i){case"XYZ":this._y=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,m),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return z_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(z_,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return G_.setFromEuler(this),this.setFromQuaternion(G_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}return n.DEFAULT_ORDER="XYZ",n})(),ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pC=0,W_=new N,ks=new jn,Zi=new Et,bc=new N,ha=new N,mC=new N,gC=new jn,j_=new N(1,0,0),$_=new N(0,1,0),q_=new N(0,0,1),X_={type:"added"},yC={type:"removed"},Us={type:"childadded",child:null},gp={type:"childremoved",child:null},ri=(()=>{class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pC++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,i=new oo,r=new jn,s=new N(1,1,1);function o(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Be}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ks.setFromAxisAngle(t,i),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,i){return ks.setFromAxisAngle(t,i),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(j_,t)}rotateY(t){return this.rotateOnAxis($_,t)}rotateZ(t){return this.rotateOnAxis(q_,t)}translateOnAxis(t,i){return W_.copy(t).applyQuaternion(this.quaternion),this.position.add(W_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(j_,t)}translateY(t){return this.translateOnAxis($_,t)}translateZ(t){return this.translateOnAxis(q_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?bc.copy(t):bc.set(t,i,r);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ha,bc,this.up):Zi.lookAt(bc,ha,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Zi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(X_),Us.child=t,this.dispatchEvent(Us),Us.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(yC),gp.child=t,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(X_),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,s=this.children.length;r<s;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,mC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,gC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,s=t.z,o=this.matrix.elements;o[12]+=i-o[0]*i-o[4]*r-o[8]*s,o[13]+=r-o[1]*i-o[5]*r-o[9]*s,o[14]+=s-o[2]*i-o[6]*r-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>Vt(vt({},l),{boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>vt({},l)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let h=c[u];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(o(t.materials,this.material[c]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(o(t.animations,c))}}if(i){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),d=a(t.images),h=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);l.length>0&&(r.geometries=l),c.length>0&&(r.materials=c),u.length>0&&(r.textures=u),d.length>0&&(r.images=d),h.length>0&&(r.shapes=h),f.length>0&&(r.skeletons=f),m.length>0&&(r.animations=m),_.length>0&&(r.nodes=_)}return r.object=s,r;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}return n.DEFAULT_UP=new N(0,1,0),n.DEFAULT_MATRIX_AUTO_UPDATE=!0,n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,n})(),ii=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},_C={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_C)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ii;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function yp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=ym(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=yp(o,s,e+1/3),this.g=yp(o,s,e),this.b=yp(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=Kv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return lt.workingToColorSpace(xn.copy(this),e),Math.round(Je(xn.r*255,0,255))*65536+Math.round(Je(xn.g*255,0,255))*256+Math.round(Je(xn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(xn.copy(this),t);let i=xn.r,r=xn.g,s=xn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Kt){lt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,r=xn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+t,Er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Er),e.getHSL(Sc);let i=ba(Er.h,Sc.h,t),r=ba(Er.s,Sc.s,t),s=ba(Er.l,Sc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new qe;qe.NAMES=Kv;var Ia=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Aa=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oo,this.environmentIntensity=1,this.environmentRotation=new oo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new N,Ji=new N,_p=new N,Ki=new N,Bs=new N,Vs=new N,Y_=new N,vp=new N,xp=new N,bp=new N,Sp=new Ot,Mp=new Ot,Ep=new Ot,tr=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),mi.subVectors(e,t),r.cross(mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){mi.subVectors(r,t),Ji.subVectors(i,t),_p.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Ji),l=mi.dot(_p),c=Ji.dot(Ji),u=Ji.dot(_p),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Sp.setScalar(0),Mp.setScalar(0),Ep.setScalar(0),Sp.fromBufferAttribute(e,t),Mp.fromBufferAttribute(e,i),Ep.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Sp,s.x),o.addScaledVector(Mp,s.y),o.addScaledVector(Ep,s.z),o}static isFrontFacing(e,t,i,r){return mi.subVectors(i,t),Ji.subVectors(e,t),mi.cross(Ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),mi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Bs.subVectors(r,i),Vs.subVectors(s,i),vp.subVectors(e,i);let l=Bs.dot(vp),c=Vs.dot(vp);if(l<=0&&c<=0)return t.copy(i);xp.subVectors(e,r);let u=Bs.dot(xp),d=Vs.dot(xp);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Bs,o);bp.subVectors(e,s);let f=Bs.dot(bp),m=Vs.dot(bp);if(m>=0&&f<=m)return t.copy(s);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Vs,a);let p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return Y_.subVectors(s,r),a=(d-u)/(d-u+(f-m)),t.copy(r).addScaledVector(Y_,a);let g=1/(p+_+h);return o=_*g,a=h*g,t.copy(i).addScaledVector(Bs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(s,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mc.copy(i.boundingBox)),Mc.applyMatrix4(e.matrixWorld),this.union(Mc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),Ec.subVectors(this.max,fa),Hs.subVectors(e.a,fa),zs.subVectors(e.b,fa),Gs.subVectors(e.c,fa),wr.subVectors(zs,Hs),Tr.subVectors(Gs,zs),is.subVectors(Hs,Gs);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-is.z,is.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,is.z,0,-is.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-is.y,is.x,0];return!wp(t,Hs,zs,Gs,Ec)||(t=[1,0,0,0,1,0,0,0,1],!wp(t,Hs,zs,Gs,Ec))?!1:(wc.crossVectors(wr,Tr),t=[wc.x,wc.y,wc.z],wp(t,Hs,zs,Gs,Ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,Mc=new Dr,Hs=new N,zs=new N,Gs=new N,wr=new N,Tr=new N,is=new N,fa=new N,Ec=new N,wc=new N,rs=new N;function wp(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){rs.fromArray(n,s);let a=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var qt=new N,Tc=new ge,vC=0,yi=class extends _i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vC++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mm,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?yd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tc.fromBufferAttribute(this,t),Tc.applyMatrix3(e),this.setXY(t,Tc.x,Tc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xm(e,this.array)}};var Ra=class extends yi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends yi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends yi{constructor(e,t,i){super(new Float32Array(e),t,i)}},xC=new Dr,pa=new N,Tp=new N,co=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):xC.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Tp)),this.expandByPoint(pa.copy(e.center).sub(Tp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bC=0,ti=new Et,Cp=new ri,Ws=new N,Gn=new Dr,ma=new Dr,ln=new N,Fn=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bC++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($T(e)?Na:Ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Cp.lookAt(e),Cp.updateMatrix(),this.applyMatrix4(Cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Gn.min,ma.min),Gn.expandByPoint(ln),ln.addVectors(Gn.max,ma.max),Gn.expandByPoint(ln)):(Gn.expandByPoint(ma.min),Gn.expandByPoint(ma.max))}Gn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ln.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),ln.add(Ws)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new yi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new N,l[P]=new N;let u=new N,d=new N,h=new N,f=new ge,m=new ge,_=new ge,p=new N,g=new N;function M(P,I,F){c[P]=c[I]=c[F]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,I),h.fromBufferAttribute(i,F),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,I),_.fromBufferAttribute(s,F),d.sub(u),h.sub(u),m.sub(f),_.sub(f);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(U),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(U),a[P].add(p),a[I].add(p),a[F].add(p),l[P].add(g),l[I].add(g),l[F].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let P=0,I=C.length;P<I;++P){let F=C[P],U=F.start,q=F.count;for(let R=U,$=U+q;R<$;R+=3)M(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let S=new N,T=new N,w=new N,y=new N;function b(P){w.fromBufferAttribute(r,P),y.copy(w);let I=a[P];S.copy(I),S.sub(w.multiplyScalar(w.dot(I))).normalize(),T.crossVectors(y,I);let U=T.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,U)}for(let P=0,I=i.count;P<I;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[m++]=c[f++]}return new yi(h,u,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},su=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mm,this.updateRanges=[],this.version=0,this.uuid=kr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Z_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Z_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Z_(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=kr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Dn=new N,Pa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?yd(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new yi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xm(e,this.data.array)}},Dp=new N,SC=new N,MC=new Be,Wn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Dp.subVectors(i,t).cross(SC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Dp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||MC.getNormalMatrix(e),r=this.coplanarPoint(Dp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},EC=0,rr=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:EC++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=_o,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yp,this.blendDst=Zp,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wc,this.stencilZFail=Wc,this.stencilZPass=Wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},uo=class extends rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,ga=new N,$s=new N,qs=new N,Xs=new ge,ya=new ge,Qv=new Et,Cc=new N,_a=new N,Dc=new N,J_=new ge,Ip=new ge,K_=new ge,ho=class extends ri{constructor(e=new uo){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Fn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new su(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Pa(i,3,0,!1)),js.setAttribute("uv",new Pa(i,2,3,!1))}this.geometry=js,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Qv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-qs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Ic(Cc.set(-.5,-.5,0),qs,o,$s,r,s),Ic(_a.set(.5,-.5,0),qs,o,$s,r,s),Ic(Dc.set(.5,.5,0),qs,o,$s,r,s),J_.set(0,0),Ip.set(1,0),K_.set(1,1);let a=e.ray.intersectTriangle(Cc,_a,Dc,!1,ga);if(a===null&&(Ic(_a.set(-.5,.5,0),qs,o,$s,r,s),Ip.set(0,1),a=e.ray.intersectTriangle(Cc,Dc,_a,!1,ga),a===null))return;let l=e.ray.origin.distanceTo(ga);l<e.near||l>e.far||t.push({distance:l,point:ga.clone(),uv:tr.getInterpolation(ga,Cc,_a,Dc,J_,Ip,K_,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ic(n,e,t,i,r,s){Xs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ya.x=s*Xs.x-r*Xs.y,ya.y=r*Xs.x+s*Xs.y):ya.copy(Xs),n.copy(e),n.x+=ya.x,n.y+=ya.y,n.applyMatrix4(Qv)}var er=new N,Ap=new N,Ac=new N,Rc=new N,as=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ap.copy(e).add(t).multiplyScalar(.5),Ac.copy(t).sub(e).normalize(),Rc.copy(this.origin).sub(Ap);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ac),a=Rc.dot(this.direction),l=-Rc.dot(Ac),c=Rc.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=s*u,d>=0)if(h>=-m)if(h<=m){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ap).addScaledVector(Ac,h),f}intersectSphere(e,t){if(e.radius<0)return null;er.subVectors(e.center,this.origin);let i=er.dot(this.direction),r=er.dot(er)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,p=t.z-o.z,g=i.x-o.x,M=i.y-o.y,C=i.z-o.z,S=Math.abs(l),T=Math.abs(c),w=Math.abs(u),y,b,P,I,F,U,q,R,$,ee,G,se;if(S>=T&&S>=w?(P=l,U=d,$=m,se=g,l>=0?(y=c,b=u,I=h,F=f,q=_,R=p,ee=M,G=C):(y=u,b=c,I=f,F=h,q=p,R=_,ee=C,G=M)):T>=w?(P=c,U=h,$=_,se=M,c>=0?(y=u,b=l,I=f,F=d,q=p,R=m,ee=C,G=g):(y=l,b=u,I=d,F=f,q=m,R=p,ee=g,G=C)):(P=u,U=f,$=p,se=C,u>=0?(y=l,b=c,I=d,F=h,q=m,R=_,ee=g,G=M):(y=c,b=l,I=h,F=d,q=_,R=m,ee=M,G=g)),P===0)return null;let Y=y/P,ne=b/P,ie=1/P,De=I-Y*U,He=F-ne*U,K=q-Y*$,xe=R-ne*$,we=ee-Y*se,Le=G-ne*se,be=we*xe-Le*K,We=De*Le-He*we,jt=K*He-xe*De;if(r){if(be<0||We<0||jt<0)return null}else if((be<0||We<0||jt<0)&&(be>0||We>0||jt>0))return null;let ke=be+We+jt;if(ke===0)return null;let gt=ie*(be*U+We*$+jt*se);return(ke>0?gt<0:gt>0)?null:this.at(gt/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.combine=Jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Q_=new Et,ss=new as,Nc=new co,ev=new N,Pc=new N,Lc=new N,Fc=new N,Rp=new N,Oc=new N,tv=new N,kc=new N,et=class extends ri{constructor(e=new Fn,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Oc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Rp.fromBufferAttribute(d,e),o?Oc.addScaledVector(Rp,u):Oc.addScaledVector(Rp.sub(t),u))}t.add(Oc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Nc.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Nc,ev)===null||ss.origin.distanceToSquared(ev)>(e.far-e.near)**2))&&(Q_.copy(s).invert(),ss.copy(e.ray).applyMatrix4(Q_),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){let p=h[m],g=o[p.materialIndex],M=Math.max(p.start,f.start),C=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,T=C;S<T;S+=3){let w=a.getX(S),y=a.getX(S+1),b=a.getX(S+2);r=Uc(this,g,e,i,c,u,d,w,y,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let M=a.getX(p),C=a.getX(p+1),S=a.getX(p+2);r=Uc(this,o,e,i,c,u,d,M,C,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){let p=h[m],g=o[p.materialIndex],M=Math.max(p.start,f.start),C=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=M,T=C;S<T;S+=3){let w=S,y=S+1,b=S+2;r=Uc(this,g,e,i,c,u,d,w,y,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=m,g=_;p<g;p+=3){let M=p,C=p+1,S=p+2;r=Uc(this,o,e,i,c,u,d,M,C,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function wC(n,e,t,i,r,s,o,a){let l;if(e.side===Rn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Fr,a),l===null)return null;kc.copy(a),kc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(kc);return c<t.near||c>t.far?null:{distance:c,point:kc.clone(),object:n}}function Uc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Pc),n.getVertexPosition(l,Lc),n.getVertexPosition(c,Fc);let u=wC(n,e,t,i,Pc,Lc,Fc,tv);if(u){let d=new N;tr.getBarycoord(tv,Pc,Lc,Fc,d),r&&(u.uv=tr.getInterpolatedAttribute(r,a,l,c,d,new ge)),s&&(u.uv1=tr.getInterpolatedAttribute(s,a,l,c,d,new ge)),o&&(u.normal=tr.getInterpolatedAttribute(o,a,l,c,d,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new N,materialIndex:0};tr.getNormal(Pc,Lc,Fc,h.normal),u.face=h,u.barycoord=d}return u}var ou=class extends Mi{constructor(e=null,t=1,i=1,r,s,o,a,l,c=cn,u=cn,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=new co,TC=new ge(.5,.5),Bc=new N,Ir=class{constructor(e=new Wn,t=new Wn,i=new Wn,r=new Wn,s=new Wn,o=new Wn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ni,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],m=s[8],_=s[9],p=s[10],g=s[11],M=s[12],C=s[13],S=s[14],T=s[15];if(r[0].setComponents(c-o,f-u,g-m,T-M).normalize(),r[1].setComponents(c+o,f+u,g+m,T+M).normalize(),r[2].setComponents(c+a,f+d,g+_,T+C).normalize(),r[3].setComponents(c-a,f-d,g-_,T-C).normalize(),i)r[4].setComponents(l,h,p,S).normalize(),r[5].setComponents(c-l,f-h,g-p,T-S).normalize();else if(r[4].setComponents(c-l,f-h,g-p,T-S).normalize(),t===ni)r[5].setComponents(c+l,f+h,g+p,T+S).normalize();else if(t===to)r[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=TC.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Bc.x=r.normal.x>0?e.max.x:e.min.x,Bc.y=r.normal.y>0?e.max.y:e.min.y,Bc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nv=new Et,au=class n{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];nv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ir),i[r].setFromProjectionMatrix(nv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ir),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var La=class extends Mi{constructor(e=[],t=ds,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ls=class extends Mi{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sr=class extends Mi{constructor(e,t,i=vi,r,s,o,a=cn,l=cn,c,u=ir,d=1){if(u!==ir&&u!==cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fa=class extends sr{constructor(e,t=vi,i=ds,r,s,o=cn,a=cn,l,c=ir){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},On=class n extends Fn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function m(_,p,g,M,C,S,T,w,y,b,P){let I=S/y,F=T/b,U=S/2,q=T/2,R=w/2,$=y+1,ee=b+1,G=0,se=0,Y=new N;for(let ne=0;ne<ee;ne++){let ie=ne*F-q;for(let De=0;De<$;De++){let He=De*I-U;Y[_]=He*M,Y[p]=ie*C,Y[g]=R,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[g]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(De/y),d.push(1-ne/b),G+=1}}for(let ne=0;ne<b;ne++)for(let ie=0;ie<y;ie++){let De=h+ie+$*ne,He=h+ie+$*(ne+1),K=h+(ie+1)+$*(ne+1),xe=h+(ie+1)+$*ne;l.push(De,He,xe),l.push(He,K,xe),se+=6}a.addGroup(f,se,P),f+=se,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var or=class n extends Fn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new N,u=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(a,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ar=class n extends Fn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],m=0,_=[],p=i/2,g=0;M(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function M(){let S=new N,T=new N,w=0,y=(t-e)/i;for(let b=0;b<=s;b++){let P=[],I=b/s,F=I*(t-e)+e;for(let U=0;U<=r;U++){let q=U/r,R=q*l+a,$=Math.sin(R),ee=Math.cos(R);T.x=F*$,T.y=-I*i+p,T.z=F*ee,d.push(T.x,T.y,T.z),S.set($,y,ee).normalize(),h.push(S.x,S.y,S.z),f.push(q,1-I),P.push(m++)}_.push(P)}for(let b=0;b<r;b++)for(let P=0;P<s;P++){let I=_[P][b],F=_[P+1][b],U=_[P+1][b+1],q=_[P][b+1];(e>0||P!==0)&&(u.push(I,F,q),w+=3),(t>0||P!==s-1)&&(u.push(F,U,q),w+=3)}c.addGroup(g,w,0),g+=w}function C(S){let T=m,w=new ge,y=new N,b=0,P=S===!0?e:t,I=S===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,p*I,0),h.push(0,I,0),f.push(.5,.5),m++;let F=m;for(let U=0;U<=r;U++){let R=U/r*l+a,$=Math.cos(R),ee=Math.sin(R);y.x=P*ee,y.y=p*I,y.z=P*$,d.push(y.x,y.y,y.z),h.push(0,I,0),w.x=$*.5+.5,w.y=ee*.5*I+.5,f.push(w.x,w.y),m++}for(let U=0;U<r;U++){let q=T+U,R=F+U;S===!0?u.push(R,R+1,q):u.push(R+1,R,q),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ge:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,r=[],s=[],o=[],a=new N,l=new Et;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Je(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Je(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ka=class extends si{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lu=class extends ka{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var iv=new N,rv=new N,Np=new Sm,Pp=new Sm,Lp=new Sm,cu=class extends si{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(rv.subVectors(r[0],r[1]).add(r[0]),c=rv);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(iv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=iv),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Np.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,_,p),Pp.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,_,p),Lp.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,_,p)}else this.curveType==="catmullrom"&&(Np.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Pp.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Lp.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Np.calc(l),Pp.calc(l),Lp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function CC(n,e){let t=1-n;return t*t*e}function DC(n,e){return 2*(1-n)*n*e}function IC(n,e){return n*n*e}function Sa(n,e,t,i){return CC(n,e)+DC(n,t)+IC(n,i)}function AC(n,e){let t=1-n;return t*t*t*e}function RC(n,e){let t=1-n;return 3*t*t*n*e}function NC(n,e){return 3*(1-n)*n*n*e}function PC(n,e){return n*n*n*e}function Ma(n,e,t,i,r){return AC(n,e)+RC(n,t)+NC(n,i)+PC(n,r)}var uu=class extends si{constructor(e=new ge,t=new ge,i=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ge){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,r.x,s.x,o.x,a.x),Ma(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},du=class extends si{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ma(e,r.x,s.x,o.x,a.x),Ma(e,r.y,s.y,o.y,a.y),Ma(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hu=class extends si{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends si{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pu=class extends si{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Sa(e,r.x,s.x,o.x),Sa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends si{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Sa(e,r.x,s.x,o.x),Sa(e,r.y,s.y,o.y),Sa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mu=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(sv(a,l.x,c.x,u.x,d.x),sv(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ge().fromArray(r))}return this}},LC=Object.freeze({__proto__:null,ArcCurve:lu,CatmullRomCurve3:cu,CubicBezierCurve:uu,CubicBezierCurve3:du,EllipseCurve:ka,LineCurve:hu,LineCurve3:fu,QuadraticBezierCurve:pu,QuadraticBezierCurve3:Rr,SplineCurve:mu});var ki=class n extends Fn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=t/l,f=[],m=[],_=[],p=[];for(let g=0;g<u;g++){let M=g*h-o;for(let C=0;C<c;C++){let S=C*d-s;m.push(S,-M,0),_.push(0,0,1),p.push(C/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let C=M+c*g,S=M+c*(g+1),T=M+1+c*(g+1),w=M+1+c*g;f.push(C,S,w),f.push(S,T,w)}this.setIndex(f),this.setAttribute("position",new wt(m,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ar=class n extends Fn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/r,f=new N,m=new ge;for(let _=0;_<=r;_++){for(let p=0;p<=i;p++){let g=s+p/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}d+=h}for(let _=0;_<r;_++){let p=_*(i+1);for(let g=0;g<i;g++){let M=g+p,C=M,S=M+i+1,T=M+i+2,w=M+1;a.push(C,S,w),a.push(S,T,w)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ua=class n extends Fn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],h=new N,f=new N,m=new N;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let g=0;g<=r;g++){let M=g/r*s;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(g/r),d.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=r;p++){let g=(r+1)*_+p-1,M=(r+1)*(_-1)+p-1,C=(r+1)*(_-1)+p,S=(r+1)*_+p;l.push(g,M,S),l.push(M,C,S)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var fo=class n extends Fn{constructor(e=new Rr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ge,u=new N,d=[],h=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function _(){for(let C=0;C<t;C++)p(C);p(s===!1?t:0),M(),g()}function p(C){u=e.getPointAt(C/t,u);let S=o.normals[C],T=o.binormals[C];for(let w=0;w<=r;w++){let y=w/r*Math.PI*2,b=Math.sin(y),P=-Math.cos(y);l.x=P*S.x+b*T.x,l.y=P*S.y+b*T.y,l.z=P*S.z+b*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let C=1;C<=t;C++)for(let S=1;S<=r;S++){let T=(r+1)*(C-1)+(S-1),w=(r+1)*C+(S-1),y=(r+1)*C+S,b=(r+1)*(C-1)+S;m.push(T,w,b),m.push(w,y,b)}}function M(){for(let C=0;C<=t;C++)for(let S=0;S<=r;S++)c.x=C/t,c.y=S/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new LC[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(ov(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ov(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let r in i)e[r]=i[r]}return e}function ov(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function FC(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var ex={clone:fs,merge:Sn},OC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OC,this.fragmentShader=kC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=FC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gu=class extends Ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gd,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yu=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Vc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Nr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vu=class extends Nr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Up,endingEnd:Up}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bp:s=e,a=2*t-i;break;case Vp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bp:o=e,l=2*i-t;break;case Vp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),_=m*m,p=_*m,g=-h*p+2*h*_-h*m,M=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*m+1,C=(-1-f)*p+(1.5+f)*_+.5*m,S=f*p-f*_;for(let T=0;T!==a;++T)s[T]=g*o[u+T]+M*o[c+T]+C*o[l+T]+S*o[d+T];return s}},xu=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},bu=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Su=class extends Nr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-t)/(r-t),_=1-m;for(let p=0;p!==a;++p)s[p]=o[c+p]*_+o[l+p]*m;return s}let h=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[c+m],p=o[l+m],g=f*h+m*2,M=d[g],C=d[g+1],S=e*h+m*2,T=u[S],w=u[S+1],y=BC(i,t,M,T,r);s[m]=tx(y,_,C,w,p)}return s}};function tx(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function UC(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function BC(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=tx(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=UC(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var qn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Vc(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Su(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case tu:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break;case kp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return tu;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return kp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Vc(this.settings)&&(av(this.settings.inTangents,e),av(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Vc(this.settings)&&(lv(this.settings.inTangents,e),lv(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ue("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&qT(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let m=0;m!==i;++m){let _=t[d+m];if(_!==t[h+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Vc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function av(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function lv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=tu;var Pr=class extends qn{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Ea;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mu=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Mu.prototype.ValueTypeName="color";var Eu=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Eu.prototype.ValueTypeName="number";var wu=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)jn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ba=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends qn{constructor(e,t,i){super(e,t,i)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Ea;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Tu.prototype.ValueTypeName="vector";var jc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(cv(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!cv(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function cv(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Cu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nx=new Cu,Em=(()=>{class n{constructor(t){this.manager=t!==void 0?t:nx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){let r=this;return new Promise(function(s,o){r.load(t,s,i,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}return n.DEFAULT_MATERIAL_NAME="__DEFAULT",n})();var Zs=new WeakMap,Du=class extends Em{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=jc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Zs.get(o);d===void 0&&(d=[],Zs.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=no("img");function l(){u(),t&&t(this);let d=Zs.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Zs.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),jc.remove(`image:${e}`);let h=Zs.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(d)}Zs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),jc.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Va=class extends Em{constructor(e){super(e)}load(e,t,i,r){let s=new Mi,o=new Du(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ha=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},za=class extends Ha{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fp=new Et,uv=new N,dv=new N,Iu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uv.setFromMatrixPosition(e.matrixWorld),t.position.copy(uv),dv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Fp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fp,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===to||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Fp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hc=new N,zc=new jn,Fi=new N,Ga=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,zc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,zc,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Hc,zc,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,zc,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cr=new N,hv=new ge,fv=new ge,In=class extends Ga{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,hv,fv),t.subVectors(fv,hv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wa=class extends Ga{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hp=class extends Iu{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends Ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new Hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=-90,Ks=1,mo=class extends ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new In(Js,Ks,e,t);r.layers=this.layers,this.add(r);let s=new In(Js,Ks,e,t);s.layers=this.layers,this.add(s);let o=new In(Js,Ks,e,t);o.layers=this.layers,this.add(o);let a=new In(Js,Ks,e,t);a.layers=this.layers,this.add(a);let l=new In(Js,Ks,e,t);l.layers=this.layers,this.add(l);let c=new In(Js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Au=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wm="\\[\\]\\.:\\/",VC=new RegExp("["+wm+"]","g"),Tm="[^"+wm+"]",HC="[^"+wm.replace("\\.","")+"]",zC=/((?:WC+[\/:])*)/.source.replace("WC",Tm),GC=/(WCOD+)?/.source.replace("WCOD",HC),WC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tm),jC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tm),$C=new RegExp("^"+zC+GC+WC+jC+"$"),qC=["material","materials","bones","map"],zp=class{constructor(e,t,i){let r=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=(()=>{class n{constructor(t,i,r){this.path=i,this.parsedPath=r||n.parseTrackName(i),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,i,r):new n(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(VC,"")}static parseTrackName(t){let i=$C.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=r.nodeName.substring(s+1);qC.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===i||l.uuid===i)return l;let c=r(l.children);if(c)return c}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)t[i++]=r[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,s=i.propertyName,o=i.propertyIndex;if(t||(t=n.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=i.nodeName;Ue("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}return n.Composite=zp,n})();Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gO=new Float32Array(1);var pv=new Et,ja=class{constructor(e,t,i=0,r=1/0){this.ray=new as(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pv),this}intersectObject(e,t=!0,i=[]){return Gp(e,this,i,t),i.sort(mv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Gp(e[r],this,i,t);return i.sort(mv),i}};function mv(n,e){return n.distance-e.distance}function Gp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Gp(s[o],e,t,!0)}}var go=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var $a=class extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Cm(n,e,t,i){let r=XC(i);switch(t){case cm:return n*e;case dm:return n*e/r.components*r.byteLength;case ku:return n*e/r.components*r.byteLength;case Or:return n*e*2/r.components*r.byteLength;case Uu:return n*e*2/r.components*r.byteLength;case um:return n*e*3/r.components*r.byteLength;case Si:return n*e*4/r.components*r.byteLength;case Bu:return n*e*4/r.components*r.byteLength;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hu:case Gu:return Math.max(n,16)*Math.max(e,8)/4;case Vu:case zu:return Math.max(n,8)*Math.max(e,8)/2;case Wu:case ju:case qu:case Xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $u:case Qa:case Yu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ku:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ed:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case td:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case id:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case od:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ad:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ld:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ud:case dd:case hd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fd:case pd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case el:case md:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function XC(n){switch(n){case Un:case sm:return{byteLength:1,components:1};case xo:case om:case bi:return{byteLength:2,components:1};case Fu:case Ou:return{byteLength:2,components:4};case vi:case Lu:case xi:return{byteLength:4,components:1};case am:case lm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ex(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ZC(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var JC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KC=`#ifdef USE_ALPHAHASH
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
#endif`,QC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i1=`#ifdef USE_AOMAP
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
#endif`,r1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s1=`#ifdef USE_BATCHING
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
#endif`,o1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,a1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u1=`#ifdef USE_IRIDESCENCE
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
#endif`,d1=`#ifdef USE_BUMPMAP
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,v1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x1=`#define PI 3.141592653589793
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
} // validated`,b1=`vec3 transformedNormal = objectNormal;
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
#endif`,S1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T1="gl_FragColor = linearToOutputTexel( gl_FragColor );",C1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D1=`#ifdef USE_ENVMAP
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
#endif`,I1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k1=`#ifdef USE_GRADIENTMAP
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
}`,U1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,B1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,z1=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,G1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q1=`PhysicalMaterial material;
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
#endif`,X1=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Y1=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,J1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oD=`#if defined( USE_POINTS_UV )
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
#endif`,aD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uD=`#if defined( USE_MORPHCOLORS )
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
#endif`,dD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hD=`#ifdef USE_MORPHTARGETS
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
#endif`,fD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_D=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vD=`#ifdef USE_NORMALMAP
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
#endif`,xD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ED=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,CD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ID=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ND=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,PD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FD=`float getShadowMask() {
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
}`,OD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kD=`#ifdef USE_SKINNING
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
#endif`,UD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BD=`#ifdef USE_SKINNING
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
#endif`,VD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,WD=`#ifdef USE_TRANSMISSION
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
#endif`,jD=`#ifdef USE_TRANSMISSION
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
#endif`,$D=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ZD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JD=`uniform sampler2D t2D;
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
}`,KD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QD=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nI=`#include <common>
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
}`,iI=`#if DEPTH_PACKING == 3200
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
}`,rI=`#define DISTANCE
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
}`,sI=`#define DISTANCE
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
}`,oI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lI=`uniform float scale;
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
}`,cI=`uniform vec3 diffuse;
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
}`,uI=`#include <common>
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
}`,dI=`uniform vec3 diffuse;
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
}`,hI=`#define LAMBERT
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
}`,fI=`#define LAMBERT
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
}`,pI=`#define MATCAP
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
}`,mI=`#define MATCAP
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
}`,gI=`#define NORMAL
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
}`,yI=`#define NORMAL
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
}`,_I=`#define PHONG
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
}`,vI=`#define PHONG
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
}`,xI=`#define STANDARD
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
}`,bI=`#define STANDARD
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
}`,SI=`#define TOON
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
}`,MI=`#define TOON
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
}`,EI=`uniform float size;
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
}`,wI=`uniform vec3 diffuse;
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
}`,TI=`#include <common>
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
}`,CI=`uniform vec3 color;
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
}`,DI=`uniform float rotation;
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
}`,II=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:JC,alphahash_pars_fragment:KC,alphamap_fragment:QC,alphamap_pars_fragment:e1,alphatest_fragment:t1,alphatest_pars_fragment:n1,aomap_fragment:i1,aomap_pars_fragment:r1,batching_pars_vertex:s1,batching_vertex:o1,begin_vertex:a1,beginnormal_vertex:l1,bsdfs:c1,iridescence_fragment:u1,bumpmap_pars_fragment:d1,clipping_planes_fragment:h1,clipping_planes_pars_fragment:f1,clipping_planes_pars_vertex:p1,clipping_planes_vertex:m1,color_fragment:g1,color_pars_fragment:y1,color_pars_vertex:_1,color_vertex:v1,common:x1,defaultnormal_vertex:b1,displacementmap_pars_vertex:S1,displacementmap_vertex:M1,emissivemap_fragment:E1,emissivemap_pars_fragment:w1,colorspace_fragment:T1,colorspace_pars_fragment:C1,envmap_fragment:D1,envmap_common_pars_fragment:I1,envmap_pars_fragment:A1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:z1,envmap_vertex:N1,fog_vertex:P1,fog_pars_vertex:L1,fog_fragment:F1,fog_pars_fragment:O1,gradientmap_pars_fragment:k1,lightmap_pars_fragment:U1,lights_lambert_fragment:B1,lights_lambert_pars_fragment:V1,lights_pars_begin:H1,lights_toon_fragment:G1,lights_toon_pars_fragment:W1,lights_phong_fragment:j1,lights_phong_pars_fragment:$1,lights_physical_fragment:q1,lights_physical_pars_fragment:X1,lights_fragment_begin:Y1,lights_fragment_maps:Z1,lights_fragment_end:J1,lightprobes_pars_fragment:K1,logdepthbuf_fragment:Q1,logdepthbuf_pars_fragment:eD,logdepthbuf_pars_vertex:tD,logdepthbuf_vertex:nD,map_fragment:iD,map_pars_fragment:rD,map_particle_fragment:sD,map_particle_pars_fragment:oD,metalnessmap_fragment:aD,metalnessmap_pars_fragment:lD,morphinstance_vertex:cD,morphcolor_vertex:uD,morphnormal_vertex:dD,morphtarget_pars_vertex:hD,morphtarget_vertex:fD,normal_fragment_begin:pD,normal_fragment_maps:mD,normal_pars_fragment:gD,normal_pars_vertex:yD,normal_vertex:_D,normalmap_pars_fragment:vD,clearcoat_normal_fragment_begin:xD,clearcoat_normal_fragment_maps:bD,clearcoat_pars_fragment:SD,iridescence_pars_fragment:MD,opaque_fragment:ED,packing:wD,premultiplied_alpha_fragment:TD,project_vertex:CD,dithering_fragment:DD,dithering_pars_fragment:ID,roughnessmap_fragment:AD,roughnessmap_pars_fragment:RD,shadowmap_pars_fragment:ND,shadowmap_pars_vertex:PD,shadowmap_vertex:LD,shadowmask_pars_fragment:FD,skinbase_vertex:OD,skinning_pars_vertex:kD,skinning_vertex:UD,skinnormal_vertex:BD,specularmap_fragment:VD,specularmap_pars_fragment:HD,tonemapping_fragment:zD,tonemapping_pars_fragment:GD,transmission_fragment:WD,transmission_pars_fragment:jD,uv_pars_fragment:$D,uv_pars_vertex:qD,uv_vertex:XD,worldpos_vertex:YD,background_vert:ZD,background_frag:JD,backgroundCube_vert:KD,backgroundCube_frag:QD,cube_vert:eI,cube_frag:tI,depth_vert:nI,depth_frag:iI,distance_vert:rI,distance_frag:sI,equirect_vert:oI,equirect_frag:aI,linedashed_vert:lI,linedashed_frag:cI,meshbasic_vert:uI,meshbasic_frag:dI,meshlambert_vert:hI,meshlambert_frag:fI,meshmatcap_vert:pI,meshmatcap_frag:mI,meshnormal_vert:gI,meshnormal_frag:yI,meshphong_vert:_I,meshphong_frag:vI,meshphysical_vert:xI,meshphysical_frag:bI,meshtoon_vert:SI,meshtoon_frag:MI,points_vert:EI,points_frag:wI,shadow_vert:TI,shadow_frag:CI,sprite_vert:DI,sprite_frag:II},ve={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Hi={basic:{uniforms:Sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Sn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Sn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Sn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Sn([ve.points,ve.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Sn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Sn([ve.common,ve.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Sn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Sn([ve.sprite,ve.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Sn([ve.common,ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Sn([ve.lights,ve.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Hi.physical={uniforms:Sn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var _d={r:0,b:0,g:0},AI=new Et,wx=new Be;wx.set(-1,0,0,0,1,0,0,0,1);function RI(n,e,t,i,r,s){let o=new qe(0),a=r===!0?0:1,l,c,u=null,d=0,h=null;function f(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let S=M.backgroundBlurriness>0;C=e.get(C,S)}return C}function m(M){let C=!1,S=f(M);S===null?p(o,a):S&&S.isColor&&(p(S,1),C=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,C){let S=f(C);S&&S.isCubeTexture?(c===void 0&&(c=new et(new On(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:fs(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AI.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wx),c.material.toneMapped=lt.getTransfer(S.colorSpace)!==mt,(u!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new et(new ki(2,2),new Ui({name:"BackgroundMaterial",uniforms:fs(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,C){M.getRGB(_d,Mm(n)),t.buffers.color.setClear(_d.r,_d.g,_d.b,C,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,C=1){o.set(M),a=C,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,p(o,a)},render:m,addToRenderList:_,dispose:g}}function NI(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(F,U,q,R,$){let ee=!1,G=d(F,R,q,U);s!==G&&(s=G,c(s.object)),ee=f(F,R,q,$),ee&&m(F,R,q,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,S(F,U,q,R),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function d(F,U,q,R){let $=R.wireframe===!0,ee=i[U.id];ee===void 0&&(ee={},i[U.id]=ee);let G=F.isInstancedMesh===!0?F.id:0,se=ee[G];se===void 0&&(se={},ee[G]=se);let Y=se[q.id];Y===void 0&&(Y={},se[q.id]=Y);let ne=Y[$];return ne===void 0&&(ne=h(l()),Y[$]=ne),ne}function h(F){let U=[],q=[],R=[];for(let $=0;$<t;$++)U[$]=0,q[$]=0,R[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:q,attributeDivisors:R,object:F,attributes:{},index:null}}function f(F,U,q,R){let $=s.attributes,ee=U.attributes,G=0,se=q.getAttributes();for(let Y in se)if(se[Y].location>=0){let ie=$[Y],De=ee[Y];if(De===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(De=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(De=F.instanceColor)),ie===void 0||ie.attribute!==De||De&&ie.data!==De.data)return!0;G++}return s.attributesNum!==G||s.index!==R}function m(F,U,q,R){let $={},ee=U.attributes,G=0,se=q.getAttributes();for(let Y in se)if(se[Y].location>=0){let ie=ee[Y];ie===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor));let De={};De.attribute=ie,ie&&ie.data&&(De.data=ie.data),$[Y]=De,G++}s.attributes=$,s.attributesNum=G,s.index=R}function _(){let F=s.newAttributes;for(let U=0,q=F.length;U<q;U++)F[U]=0}function p(F){g(F,0)}function g(F,U){let q=s.newAttributes,R=s.enabledAttributes,$=s.attributeDivisors;q[F]=1,R[F]===0&&(n.enableVertexAttribArray(F),R[F]=1),$[F]!==U&&(n.vertexAttribDivisor(F,U),$[F]=U)}function M(){let F=s.newAttributes,U=s.enabledAttributes;for(let q=0,R=U.length;q<R;q++)U[q]!==F[q]&&(n.disableVertexAttribArray(q),U[q]=0)}function C(F,U,q,R,$,ee,G){G===!0?n.vertexAttribIPointer(F,U,q,$,ee):n.vertexAttribPointer(F,U,q,R,$,ee)}function S(F,U,q,R){_();let $=R.attributes,ee=q.getAttributes(),G=U.defaultAttributeValues;for(let se in ee){let Y=ee[se];if(Y.location>=0){let ne=$[se];if(ne===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),ne!==void 0){let ie=ne.normalized,De=ne.itemSize,He=e.get(ne);if(He===void 0)continue;let K=He.buffer,xe=He.type,we=He.bytesPerElement,Le=xe===n.INT||xe===n.UNSIGNED_INT||ne.gpuType===Lu;if(ne.isInterleavedBufferAttribute){let be=ne.data,We=be.isInterleavedBuffer===!0?be.stride:be.itemSize,jt=ne.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let ke=0;ke<Y.locationSize;ke++)g(Y.location+ke,be.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ke=0;ke<Y.locationSize;ke++)p(Y.location+ke);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ke=0;ke<Y.locationSize;ke++)C(Y.location+ke,De/Y.locationSize,xe,ie,We*we,(jt+De/Y.locationSize*ke)*we,Le)}else{if(ne.isInstancedBufferAttribute){for(let be=0;be<Y.locationSize;be++)g(Y.location+be,ne.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let be=0;be<Y.locationSize;be++)p(Y.location+be);n.bindBuffer(n.ARRAY_BUFFER,K);for(let be=0;be<Y.locationSize;be++)C(Y.location+be,De/Y.locationSize,xe,ie,De*we,De/Y.locationSize*be*we,Le)}}else if(G!==void 0){let ie=G[se];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(Y.location,ie);break;case 3:n.vertexAttrib3fv(Y.location,ie);break;case 4:n.vertexAttrib4fv(Y.location,ie);break;default:n.vertexAttrib1fv(Y.location,ie)}}}}M()}function T(){P();for(let F in i){let U=i[F];for(let q in U){let R=U[q];for(let $ in R){let ee=R[$];for(let G in ee)u(ee[G].object),delete ee[G];delete R[$]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;let U=i[F.id];for(let q in U){let R=U[q];for(let $ in R){let ee=R[$];for(let G in ee)u(ee[G].object),delete ee[G];delete R[$]}}delete i[F.id]}function y(F){for(let U in i){let q=i[U];for(let R in q){let $=q[R];if($[F.id]===void 0)continue;let ee=$[F.id];for(let G in ee)u(ee[G].object),delete ee[G];delete $[F.id]}}}function b(F){for(let U in i){let q=i[U],R=F.isInstancedMesh===!0?F.id:0,$=q[R];if($!==void 0){for(let ee in $){let G=$[ee];for(let se in G)u(G[se].object),delete G[se];delete $[ee]}delete q[R],Object.keys(q).length===0&&delete i[U]}}}function P(){I(),o=!0,s!==r&&(s=r,c(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function PI(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function LI(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Si&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Un&&y!==xi&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:S,maxSamples:T,samples:w}}function FI(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Wn,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{let M=s?0:i,C=M*4,S=g.clippingState||null;l.value=S,S=u(m,h,C,f);for(let T=0;T!==C;++T)S[T]=t[T];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,m){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let C=0,S=f;C!==_;++C,S+=4)o.copy(d[C]).applyMatrix4(M,a),o.normal.toArray(p,S),p[S+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var il=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new La(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new On(5,5,5),s=new Ui({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:cs});s.uniforms.tEquirect.value=t;let o=new et(r,s),a=t.minFilter;return t.minFilter===lr&&(t.minFilter=An),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ix=256,OI=3,kI=20,Tx=256,Cx=16,UI=3,BI=new N,VI=new qe,xd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new et(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=BI}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(VI));let p=new mo(i,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ox(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ix,_m(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===vo?this._setSize(e.image.length===0?ix:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rx(e,!1,!1),i=Math.log2(e)-OI;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=ox()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=HI(),this._integrationMaterial=zI());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Cx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-UI)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Tx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=GI());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function rx(n,e,t){return new il(n,{minFilter:lr,generateMipmaps:e,type:bi,colorSpace:wa,depthBuffer:t})}function rl(n,e,t){return new Ui({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Rn,blending:cs,depthTest:!1,depthWrite:!1})}function HI(){return rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tx}u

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
	`)}function zI(){return rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cx}},`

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
	`)}function GI(){return rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kI}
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
	`)}function sx(){return rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ox(){return rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function WI(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ru||f===Nu)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new il(m.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Ru||f===Nu,_=f===ds||f===vo;if(m||_){let p=t.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new xd(n)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return m&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new xd(n)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===Ru?h.mapping=ds:f===Nu&&(h.mapping=vo),h}function l(h){let f=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function jI(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&va("WebGLRenderer: "+i+" extension not supported."),r}}}function $I(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function d(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let M=_!==null?_.array.length:p.array.length/3-1,C=p.count>=65535?Na:Ra,S=new C(Math.ceil(M/3)*6,1),T=S.array;if(_!==null){let y=_.array;g=_.version;for(let b=0,P=0;b<M;b+=3){let I=y[b+0],F=y[b+1],U=y[b+2];T[P++]=I,T[P++]=F,T[P++]=F,T[P++]=U,T[P++]=U,T[P++]=I}}else{g=p.version;for(let y=0,b=0;y<M;y+=3){let P=y+0,I=y+1,F=y+2;T[b++]=P,T[b++]=I,T[b++]=I,T[b++]=F,T[b++]=F,T[b++]=P}}S.version=g;let w=s.get(m);w&&e.remove(w),s.set(m,S)}function h(m){let _=s.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&d(m)}else d(m);return s.get(m)}function f(){for(let m in r){let _=r[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function qI(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function XI(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function YI(n,e,t){let i=new WeakMap,r=new Ot;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let I=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",I)};var f=I;h!==void 0&&h.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],S=0;m===!0&&(S=1),_===!0&&(S=2),p===!0&&(S=3);let T=a.attributes.position.count*S,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let y=new Float32Array(T*w*4*d),b=new Da(y,T,w,d);b.type=xi,b.needsUpdate=!0;let P=S*4;for(let F=0;F<d;F++){let U=g[F],q=M[F],R=C[F],$=T*w*4*F;for(let ee=0;ee<U.count;ee++){let G=ee*P;m===!0&&(r.fromBufferAttribute(U,ee),y[$+G+0]=r.x,y[$+G+1]=r.y,y[$+G+2]=r.z,y[$+G+3]=0),_===!0&&(r.fromBufferAttribute(q,ee),y[$+G+4]=r.x,y[$+G+5]=r.y,y[$+G+6]=r.z,y[$+G+7]=0),p===!0&&(r.fromBufferAttribute(R,ee),y[$+G+8]=r.x,y[$+G+9]=r.y,y[$+G+10]=r.z,y[$+G+11]=R.itemSize===4?r.w:1)}}h={count:d,texture:b,size:new ge(T,w)},i.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let p=0;p<c.length;p++)m+=c[p];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function ZI(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var JI={[Kp]:"LINEAR_TONE_MAPPING",[Qp]:"REINHARD_TONE_MAPPING",[em]:"CINEON_TONE_MAPPING",[tm]:"ACES_FILMIC_TONE_MAPPING",[im]:"AGX_TONE_MAPPING",[rm]:"NEUTRAL_TONE_MAPPING",[nm]:"CUSTOM_TONE_MAPPING"};function KI(n,e,t,i,r,s){let o=new $n(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Fn;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new gu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new et(u,d),f=new Wa(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,M=null,C=[],S=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let y=0;y<C.length;y++){let b=C[y];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){C=T,S=C.length>0&&C[0].isRenderPass===!0;let w=o.width,y=o.height;C.length>0&&a===null&&(a=new $n(w,y,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new $n(w,y,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&C.some(P=>P.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new sr(w,y),s===!0&&(c.format=cr,c.type=hs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let P=0;P<C.length;P++){let I=C[P];I.setSize&&I.setSize(w,y),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,w){if(p||T.toneMapping===Bi&&C.length===0)return!1;if(M=w,w!==null){let y=w.width,b=w.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return S===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Bi,!0},this.hasRenderPass=function(){return S},this.end=function(T,w){T.toneMapping=g,p=!0;let y=o,b=a;for(let P=0;P<C.length;P++){let I=C[P];I.enabled!==!1&&(I.render(T,b,y,w),I.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(m!==T.outputColorSpace||_!==T.toneMapping){m=T.outputColorSpace,_=T.toneMapping,d.defines={},lt.getTransfer(m)===mt&&(d.defines.SRGB_TRANSFER="");let P=JI[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(M),T.render(h,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Dx=new Mi,Ix=new sr(1,1),Ax=new Fa(1),Rx=new Da,Nx=new ru,Px=new La,ax=[],lx=[],cx=new Float32Array(16),ux=new Float32Array(9),dx=new Float32Array(4);function So(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ax[r];if(s===void 0&&(s=new Float32Array(r),ax[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sd(n,e){let t=lx[e];t===void 0&&(t=new Int32Array(e),lx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function QI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function eA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function tA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function nA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function iA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;dx.set(i),n.uniformMatrix2fv(this.addr,!1,dx),nn(t,i)}}function rA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;ux.set(i),n.uniformMatrix3fv(this.addr,!1,ux),nn(t,i)}}function sA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;cx.set(i),n.uniformMatrix4fv(this.addr,!1,cx),nn(t,i)}}function oA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function aA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function lA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function cA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function uA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function hA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function fA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function Md(n){return n.version===0&&(n.compareFunction=pm,n.needsUpdate=!0),n}function pA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Md(Ix):s=Dx,t.setTexture2D(e||s,r)}function mA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Nx,r)}function gA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Md(Ax):s=Px,t.setTextureCube(e||s,r)}function yA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Rx,r)}function _A(n){switch(n){case 5126:return QI;case 35664:return eA;case 35665:return tA;case 35666:return nA;case 35674:return iA;case 35675:return rA;case 35676:return sA;case 5124:case 35670:return oA;case 35667:case 35671:return aA;case 35668:case 35672:return lA;case 35669:case 35673:return cA;case 5125:return uA;case 36294:return dA;case 36295:return hA;case 36296:return fA;case 35678:case 36198:case 36298:case 36306:case 35682:return pA;case 35679:case 36299:case 36307:return mA;case 35680:case 36300:case 36308:case 36293:return gA;case 36289:case 36303:case 36311:case 36292:return yA}}function vA(n,e){n.uniform1fv(this.addr,e)}function xA(n,e){let t=So(e,this.size,2);n.uniform2fv(this.addr,t)}function bA(n,e){let t=So(e,this.size,3);n.uniform3fv(this.addr,t)}function SA(n,e){let t=So(e,this.size,4);n.uniform4fv(this.addr,t)}function MA(n,e){let t=So(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function EA(n,e){let t=So(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wA(n,e){let t=So(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function TA(n,e){n.uniform1iv(this.addr,e)}function CA(n,e){n.uniform2iv(this.addr,e)}function DA(n,e){n.uniform3iv(this.addr,e)}function IA(n,e){n.uniform4iv(this.addr,e)}function AA(n,e){n.uniform1uiv(this.addr,e)}function RA(n,e){n.uniform2uiv(this.addr,e)}function NA(n,e){n.uniform3uiv(this.addr,e)}function PA(n,e){n.uniform4uiv(this.addr,e)}function LA(n,e,t){let i=this.cache,r=e.length,s=Sd(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Md(Ix):o=Dx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function FA(n,e,t){let i=this.cache,r=e.length,s=Sd(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Nx,s[o])}function OA(n,e,t){let i=this.cache,r=e.length,s=Sd(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Md(Ax):o=Px;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function kA(n,e,t){let i=this.cache,r=e.length,s=Sd(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Rx,s[o])}function UA(n){switch(n){case 5126:return vA;case 35664:return xA;case 35665:return bA;case 35666:return SA;case 35674:return MA;case 35675:return EA;case 35676:return wA;case 5124:case 35670:return TA;case 35667:case 35671:return CA;case 35668:case 35672:return DA;case 35669:case 35673:return IA;case 5125:return AA;case 36294:return RA;case 36295:return NA;case 36296:return PA;case 35678:case 36198:case 36298:case 36306:case 35682:return LA;case 35679:case 36299:case 36307:return FA;case 35680:case 36300:case 36308:case 36293:return OA;case 36289:case 36303:case 36311:case 36292:return kA}}var Am=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_A(t.type)}},Rm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UA(t.type)}},Nm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Dm=/(\w+)(\])?(\[|\.)?/g;function hx(n,e){n.seq.push(e),n.map[e.id]=e}function BA(n,e,t){let i=n.name,r=i.length;for(Dm.lastIndex=0;;){let s=Dm.exec(i),o=Dm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){hx(t,c===void 0?new Am(a,n,e):new Rm(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Nm(a),hx(t,d)),t=d}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);BA(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function fx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var VA=37297,HA=0;function zA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var px=new Be;function GA(n){lt._getMatrix(px,lt.workingColorSpace,n);let e=`mat3( ${px.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Ta:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+zA(n.getShaderSource(e),a)}else return s}function WA(n,e){let t=GA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jA={[Kp]:"Linear",[Qp]:"Reinhard",[em]:"Cineon",[tm]:"ACESFilmic",[im]:"AgX",[rm]:"Neutral",[nm]:"Custom"};function $A(n,e){let t=jA[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vd=new N;function qA(){lt.getLuminanceCoefficients(vd);let n=vd.x.toFixed(4),e=vd.y.toFixed(4),t=vd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function YA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ZA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function nl(n){return n!==""}function gx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pm(n){return n.replace(JA,KA)}function KA(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pm(t)}var QA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(n){return n.replace(QA,eR)}function eR(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var tR={[qa]:"SHADOWMAP_TYPE_PCF",[yo]:"SHADOWMAP_TYPE_VSM"};function nR(n){return tR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var iR={[vo]:"ENVMAP_MODE_REFRACTION"};function rR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":iR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sR={[Jp]:"ENVMAP_BLENDING_MULTIPLY",[kv]:"ENVMAP_BLENDING_MIX",[Uv]:"ENVMAP_BLENDING_ADD"};function oR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":sR[n.combine]||"ENVMAP_BLENDING_NONE"}function aR(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=nR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rR(t),d=oR(t),h=XA(t),f=YA(s),m=r.createProgram(),_,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nl).join(`
`),p.length>0&&(p+=`
`)):(_=[vx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),p=[vx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Bi?$A("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,WA("linearToOutputTexel",t.outputColorSpace),qA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nl).join(`
`)),o=Pm(o),o=gx(o,t),o=yx(o,t),a=Pm(a),a=gx(a,t),a=yx(a,t),o=_x(o),a=_x(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===gm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=g+_+o,C=g+p+a,S=fx(r,r.VERTEX_SHADER,M),T=fx(r,r.FRAGMENT_SHADER,C);r.attachShader(m,S),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function w(I){if(n.debug.checkShaderErrors){let F=r.getProgramInfoLog(m)||"",U=r.getShaderInfoLog(S)||"",q=r.getShaderInfoLog(T)||"",R=F.trim(),$=U.trim(),ee=q.trim(),G=!0,se=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,S,T);else{let Y=mx(r,S,"vertex"),ne=mx(r,T,"fragment");Ue("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+Y+`
`+ne)}else R!==""?Oe("WebGLProgram: Program Info Log:",R):($===""||ee==="")&&(se=!1);se&&(I.diagnostics={runnable:G,programLog:R,vertexShader:{log:$,prefix:_},fragmentShader:{log:ee,prefix:p}})}r.deleteShader(S),r.deleteShader(T),y=new bo(r,m),b=ZA(r,m)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,VA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}var lR=0,Lm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fm(e),t.set(e,i)),i}},Fm=class{constructor(e){this.id=lR++,this.code=e,this.usedTimes=0}};function cR(n){return n===Or||n===Qa||n===el}function uR(n,e,t,i,r,s){let o=new ao,a=new Lm,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,b,P,I,F,U){let q=I.fog,R=F.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||$,ee),se=h[y.type],Y=i.precision;y.precision!==null&&(Y=i.getMaxPrecision(y.precision),Y!==y.precision&&Oe("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let ne=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ie=ne!==void 0?ne.length:0,De=0;R.morphAttributes.position!==void 0&&(De=1),R.morphAttributes.normal!==void 0&&(De=2),R.morphAttributes.color!==void 0&&(De=3);let He,K,xe,we;if(se){let ye=Hi[se];He=ye.vertexShader,K=ye.fragmentShader}else{He=y.vertexShader,K=y.fragmentShader;let ye=a.getVertexShaderStage(y),yt=a.getFragmentShaderStage(y);a.update(y,ye,yt),xe=ye.id,we=yt.id}let Le=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,jt=F.isBatchedMesh===!0,ke=!!y.map,gt=!!y.matcap,St=!!G,rt=St&&G.isPMREMTexture===!0,un=!!y.aoMap,Xt=!!y.lightMap,Nn=!!y.bumpMap&&y.wireframe===!1,kt=!!y.normalMap,Ei=!!y.displacementMap,sn=!!y.emissiveMap,Xn=!!y.metalnessMap,Yn=!!y.roughnessMap,Zn=y.anisotropy>0,O=y.clearcoat>0,Jn=y.diffuseRoughness>0,Pt=y.dispersion>0,Lt=y.retroreflectivity>0,me=y.iridescence>0,Yt=y.sheen>0,Fe=y.transmission>0,Ve=Zn&&!!y.anisotropyMap,E=O&&!!y.clearcoatMap,v=O&&!!y.clearcoatNormalMap,V=O&&!!y.clearcoatRoughnessMap,re=Jn&&!!y.diffuseRoughnessMap,te=me&&!!y.iridescenceMap,le=me&&!!y.iridescenceThicknessMap,fe=Yt&&!!y.sheenColorMap,Z=Yt&&!!y.sheenRoughnessMap,J=!!y.specularMap,ue=!!y.specularColorMap,D=!!y.specularIntensityMap,Q=Fe&&!!y.transmissionMap,X=Fe&&!!y.thicknessMap,de=!!y.gradientMap,ae=!!y.alphaMap,ce=y.alphaTest>0,Ne=!!y.alphaHash,Xe=!!y.extensions,oe=Bi;y.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Pe=rt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,je={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:K,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:we,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:jt,batchingColor:jt&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:gt,envMap:St,envMapMode:St&&G.mapping,envMapPMREM:rt,envMapMaxLod:rt?Pe.length-1:null,envMapSize:rt?Pe[0].width:null,aoMap:un,lightMap:Xt,bumpMap:Nn,normalMap:kt,displacementMap:Ei,emissiveMap:sn,normalMapObjectSpace:kt&&y.normalMapType===Hv,normalMapTangentSpace:kt&&y.normalMapType===gd,packedNormalMap:kt&&y.normalMapType===gd&&cR(y.normalMap.format),metalnessMap:Xn,roughnessMap:Yn,anisotropy:Zn,anisotropyMap:Ve,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:Jn,diffuseRoughnessMap:re,dispersion:Pt,retroreflection:Lt,iridescence:me,iridescenceMap:te,iridescenceThicknessMap:le,sheen:Yt,sheenColorMap:fe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ue,specularIntensityMap:D,transmission:Fe,transmissionMap:Q,thicknessMap:X,gradientMap:de,opaque:y.transparent===!1&&y.blending===_o&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Ne,combine:y.combine,mapUv:ke&&f(y.map.channel),aoMapUv:un&&f(y.aoMap.channel),lightMapUv:Xt&&f(y.lightMap.channel),bumpMapUv:Nn&&f(y.bumpMap.channel),normalMapUv:kt&&f(y.normalMap.channel),displacementMapUv:Ei&&f(y.displacementMap.channel),emissiveMapUv:sn&&f(y.emissiveMap.channel),metalnessMapUv:Xn&&f(y.metalnessMap.channel),roughnessMapUv:Yn&&f(y.roughnessMap.channel),anisotropyMapUv:Ve&&f(y.anisotropyMap.channel),clearcoatMapUv:E&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(y.sheenRoughnessMap.channel),specularMapUv:J&&f(y.specularMap.channel),specularColorMapUv:ue&&f(y.specularColorMap.channel),specularIntensityMapUv:D&&f(y.specularIntensityMap.channel),transmissionMapUv:Q&&f(y.transmissionMap.channel),thicknessMapUv:X&&f(y.thicknessMap.channel),alphaMapUv:ae&&f(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(kt||Zn),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(ke||ae),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&kt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:De,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:U.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:sn&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===en,flipSided:y.side===Rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&y.extensions.multiDraw===!0||jt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(p(b,y),g(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function p(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function M(y){let b=h[y.type],P;if(b){let I=Hi[b];P=ex.clone(I.uniforms)}else P=y.uniforms;return P}function C(y,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new aR(n,b,y,r),c.push(P),u.set(b,P)),P}function S(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function w(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:M,acquireProgram:C,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:w}}function dR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function hR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bx(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,_,p,g){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:g},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=m,M.materialVariant=o(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=p,M.group=g),e++,M}function l(h,f,m,_,p,g,M){M.reversedDepth===!0&&(p=-p);let C=a(h,f,m,_,p,g);m.transmission>0?i.push(C):m.transparent===!0?r.push(C):t.push(C)}function c(h,f,m,_,p,g){let M=a(h,f,m,_,p,g);m.transmission>0?i.unshift(M):m.transparent===!0?r.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||hR),i.length>1&&i.sort(f||xx),r.length>1&&r.sort(f||xx)}function d(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function fR(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new bx,n.set(i,[o])):r>=s.length?(o=new bx,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function pR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function mR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gR=0;function yR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _R(n){let e=new pR,t=mR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let r=new N,s=new Et,o=new Et;function a(c){let u=0,d=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,m=0,_=0,p=0,g=0,M=0,C=0,S=0,T=0,w=0,y=0,b=0,P=0,I=0;c.sort(yR);for(let U=0,q=c.length;U<q;U++){let R=c[U],$=R.color,ee=R.intensity,G=R.distance,se=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Or?se=R.shadow.map.texture:se=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=$.r*ee,d+=$.g*ee,h+=$.b*ee;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],ee);I++}else if(R.isSunLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ne=R.shadow,ie=t.get(R);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=se;let De=ne.getViewportCount();for(let He=0;He<De;He++)i.sunShadowMatrix[_+He]=ne.getMatrix(He),i.sunShadowCascade[_+He]=ne._cascadeData[He];_+=De,m++}i.sun[f]=Y,f++}else if(R.isDirectionalLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ne=R.shadow,ie=t.get(R);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=se,i.directionalShadowMatrix[p]=R.shadow.matrix,T++}i.directional[p]=Y,p++}else if(R.isSpotLight){let Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy($).multiplyScalar(ee),Y.distance=G,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[M]=Y;let ne=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,ne.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[M]=ne.matrix,R.castShadow){let ie=t.get(R);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,i.spotShadow[M]=ie,i.spotShadowMap[M]=se,y++}M++}else if(R.isRectAreaLight){let Y=e.get(R);Y.color.copy($).multiplyScalar(ee),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[C]=Y,C++}else if(R.isPointLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let ne=R.shadow,ie=t.get(R);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=Y,g++}else if(R.isHemisphereLight){let Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(ee),Y.groundColor.copy(R.groundColor).multiplyScalar(ee),i.hemi[S]=Y,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let F=i.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==g||F.spotLength!==M||F.rectAreaLength!==C||F.hemiLength!==S||F.numSunShadows!==m||F.numDirectionalShadows!==T||F.numPointShadows!==w||F.numSpotShadows!==y||F.numSpotMaps!==b||F.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=p,i.spot.length=M,i.rectArea.length=C,i.point.length=g,i.hemi.length=S,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=I,F.sunLength=f,F.directionalLength=p,F.pointLength=g,F.spotLength=M,F.rectAreaLength=C,F.hemiLength=S,F.numSunShadows=m,F.numDirectionalShadows=T,F.numPointShadows=w,F.numSpotShadows=y,F.numSpotMaps=b,F.numLightProbes=I,i.version=gR++)}function l(c,u){let d=0,h=0,f=0,m=0,_=0,p=0,g=u.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let S=c[M];if(S.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(S.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),m++}else if(S.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Sx(n){let e=new _R(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function vR(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Sx(n),e.set(r,[a])):s>=o.length?(a=new Sx(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var xR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bR=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,SR=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],MR=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Mx=new Et,tl=new N,Im=new N;function ER(n,e,t){let i=new Ir,r=new ge,s=new ge,o=new Ot,a=new yu,l=new _u,c={},u=t.maxTextureSize,d={[Fr]:Rn,[Rn]:Fr,[en]:en},h=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:xR,fragmentShader:bR}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Fn;m.setAttribute("position",new yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new et(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let g=this.type;this.render=function(w,y,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===_v&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);let P=n.getRenderTarget(),I=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),U=n.state;U.setBlending(cs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let q=g!==this.type;q&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach($=>$.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,$=w.length;R<$;R++){let ee=w[R],G=ee.shadow;if(G===void 0){Oe("WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let se=G.getFrameExtents();r.multiply(se),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,G.mapSize.y=s.y));let Y=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===yo){if(ee.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new $n(r.x,r.y,{format:Or,type:bi,minFilter:An,magFilter:An,generateMipmaps:!1}),G.map.texture.name=ee.name+".shadowMap",G.map.depthTexture=new sr(r.x,r.y,xi),G.map.depthTexture.name=ee.name+".shadowMapDepth",G.map.depthTexture.format=ir,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn}else ee.isPointLight?(G.map=new il(r.x),G.map.depthTexture=new Fa(r.x,vi)):(G.map=new $n(r.x,r.y),G.map.depthTexture=new sr(r.x,r.y,vi)),G.map.depthTexture.name=ee.name+".shadowMap",G.map.depthTexture.format=ir,this.type===qa?(G.map.depthTexture.compareFunction=Y?fm:hm,G.map.depthTexture.minFilter=An,G.map.depthTexture.magFilter=An):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=cn,G.map.depthTexture.magFilter=cn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let ne=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();ee.isPointLight!==!0&&G.updateMatrices(ee,b);let ie=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let De=0;De<ne;De++){let He=G.getCamera(De);if(ee.isPointLight){let K=G.camera,xe=G.matrix,we=ee.distance||K.far;we!==K.far&&(K.far=we,K.updateProjectionMatrix()),tl.setFromMatrixPosition(ee.matrixWorld),K.position.copy(tl),Im.copy(K.position),Im.add(SR[De]),K.up.copy(MR[De]),K.lookAt(Im),K.updateMatrixWorld(),xe.makeTranslation(-tl.x,-tl.y,-tl.z),Mx.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Mx,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,De),n.clear();else{De===0&&(n.setRenderTarget(G.map),n.clear());let K=G.getViewport(De);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),U.viewport(o)}i=G.getFrustum(De),S(y,b,He,ee,ie,this.type)}G.isPointLightShadow!==!0&&this.type===yo&&M(G,b),G.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(P,I,F)};function M(w,y){let b=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new $n(r.x,r.y,{format:Or,type:bi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,b,h,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,b,f,_,null)}function C(w,y,b,P){let I=null,F=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)I=F;else if(I=b.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let U=I.uuid,q=y.uuid,R=c[U];R===void 0&&(R={},c[U]=R);let $=R[q];$===void 0&&($=I.clone(),R[q]=$,y.addEventListener("dispose",T)),I=$}if(I.visible=y.visible,I.wireframe=y.wireframe,P===yo?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:d[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=n.properties.get(I);U.light=b}return I}function S(w,y,b,P,I,F){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===yo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let R=e.update(w),$=w.material;if(Array.isArray($)){let ee=R.groups;for(let G=0,se=ee.length;G<se;G++){let Y=ee[G],ne=$[Y.materialIndex];if(ne&&ne.visible){let ie=C(w,ne,P,F);w.onBeforeShadow(n,w,y,b,R,ie,Y),n.renderBufferDirect(b,null,R,ie,w,Y),w.onAfterShadow(n,w,y,b,R,ie,Y)}}}else if($.visible){let ee=C(w,$,P,F);w.onBeforeShadow(n,w,y,b,R,ee,null),n.renderBufferDirect(b,null,R,ee,w,null),w.onAfterShadow(n,w,y,b,R,ee,null)}}let q=w.children;for(let R=0,$=q.length;R<$;R++)S(q[R],y,b,P,I,F)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],I=w.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function wR(n,e){function t(){let D=!1,Q=new Ot,X=null,de=new Ot(0,0,0,0);return{setMask:function(ae){X!==ae&&!D&&(n.colorMask(ae,ae,ae,ae),X=ae)},setLocked:function(ae){D=ae},setClear:function(ae,ce,Ne,Xe,oe){oe===!0&&(ae*=Xe,ce*=Xe,Ne*=Xe),Q.set(ae,ce,Ne,Xe),de.equals(Q)===!1&&(n.clearColor(ae,ce,Ne,Xe),de.copy(Q))},reset:function(){D=!1,X=null,de.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,X=null,de=null,ae=null;return{setReversed:function(ce){if(Q!==ce){let Ne=e.get("EXT_clip_control");ce?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Q=ce;let Xe=ae;ae=null,this.setClear(Xe)}},getReversed:function(){return Q},setTest:function(ce){ce?be(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(ce){X!==ce&&!D&&(n.depthMask(ce),X=ce)},setFunc:function(ce){if(Q&&(ce=Jv[ce]),de!==ce){switch(ce){case $c:n.depthFunc(n.NEVER);break;case qc:n.depthFunc(n.ALWAYS);break;case Xc:n.depthFunc(n.LESS);break;case eo:n.depthFunc(n.LEQUAL);break;case Yc:n.depthFunc(n.EQUAL);break;case Zc:n.depthFunc(n.GEQUAL);break;case Jc:n.depthFunc(n.GREATER);break;case Kc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=ce}},setLocked:function(ce){D=ce},setClear:function(ce){ae!==ce&&(ae=ce,Q&&(ce=1-ce),n.clearDepth(ce))},reset:function(){D=!1,X=null,de=null,ae=null,Q=!1}}}function r(){let D=!1,Q=null,X=null,de=null,ae=null,ce=null,Ne=null,Xe=null,oe=null;return{setTest:function(Pe){D||(Pe?be(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Pe){Q!==Pe&&!D&&(n.stencilMask(Pe),Q=Pe)},setFunc:function(Pe,je,ye){(X!==Pe||de!==je||ae!==ye)&&(n.stencilFunc(Pe,je,ye),X=Pe,de=je,ae=ye)},setOp:function(Pe,je,ye){(ce!==Pe||Ne!==je||Xe!==ye)&&(n.stencilOp(Pe,je,ye),ce=Pe,Ne=je,Xe=ye)},setLocked:function(Pe){D=Pe},setClear:function(Pe){oe!==Pe&&(n.clearStencil(Pe),oe=Pe)},reset:function(){D=!1,Q=null,X=null,de=null,ae=null,ce=null,Ne=null,Xe=null,oe=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],_=null,p=!1,g=null,M=null,C=null,S=null,T=null,w=null,y=null,b=new qe(0,0,0),P=0,I=!1,F=null,U=null,q=null,R=null,$=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,se=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=se>=1):Y.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=se>=2);let ne=null,ie={},De=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),K=new Ot().fromArray(De),xe=new Ot().fromArray(He);function we(D,Q,X,de){let ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(D,ce),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<X;Ne++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(Q+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}let Le={};Le[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(n.DEPTH_TEST),o.setFunc(eo),Nn(!1),kt(jp),be(n.CULL_FACE),un(cs);function be(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function We(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function jt(D,Q){return h[D]!==Q?(n.bindFramebuffer(D,Q),h[D]=Q,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Q),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function ke(D,Q){let X=m,de=!1;if(D){X=f.get(Q),X===void 0&&(X=[],f.set(Q,X));let ae=D.textures;if(X.length!==ae.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ne=ae.length;ce<Ne;ce++)X[ce]=n.COLOR_ATTACHMENT0+ce;X.length=ae.length,de=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,de=!0);de&&n.drawBuffers(X)}function gt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let St={[us]:n.FUNC_ADD,[xv]:n.FUNC_SUBTRACT,[bv]:n.FUNC_REVERSE_SUBTRACT};St[Sv]=n.MIN,St[Mv]=n.MAX;let rt={[Ev]:n.ZERO,[wv]:n.ONE,[Tv]:n.SRC_COLOR,[Yp]:n.SRC_ALPHA,[Nv]:n.SRC_ALPHA_SATURATE,[Av]:n.DST_COLOR,[Dv]:n.DST_ALPHA,[Cv]:n.ONE_MINUS_SRC_COLOR,[Zp]:n.ONE_MINUS_SRC_ALPHA,[Rv]:n.ONE_MINUS_DST_COLOR,[Iv]:n.ONE_MINUS_DST_ALPHA,[Pv]:n.CONSTANT_COLOR,[Lv]:n.ONE_MINUS_CONSTANT_COLOR,[Fv]:n.CONSTANT_ALPHA,[Ov]:n.ONE_MINUS_CONSTANT_ALPHA};function un(D,Q,X,de,ae,ce,Ne,Xe,oe,Pe){if(D===cs){p===!0&&(We(n.BLEND),p=!1);return}if(p===!1&&(be(n.BLEND),p=!0),D!==vv){if(D!==g||Pe!==I){if((M!==us||T!==us)&&(n.blendEquation(n.FUNC_ADD),M=us,T=us),Pe)switch(D){case _o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $p:n.blendFunc(n.ONE,n.ONE);break;case qp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",D);break}else switch(D){case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $p:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qp:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xp:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",D);break}C=null,S=null,w=null,y=null,b.set(0,0,0),P=0,g=D,I=Pe}return}ae=ae||Q,ce=ce||X,Ne=Ne||de,(Q!==M||ae!==T)&&(n.blendEquationSeparate(St[Q],St[ae]),M=Q,T=ae),(X!==C||de!==S||ce!==w||Ne!==y)&&(n.blendFuncSeparate(rt[X],rt[de],rt[ce],rt[Ne]),C=X,S=de,w=ce,y=Ne),(Xe.equals(b)===!1||oe!==P)&&(n.blendColor(Xe.r,Xe.g,Xe.b,oe),b.copy(Xe),P=oe),g=D,I=!1}function Xt(D,Q){D.side===en?We(n.CULL_FACE):be(n.CULL_FACE);let X=D.side===Rn;Q&&(X=!X),Nn(X),D.blending===_o&&D.transparent===!1?un(cs):un(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let de=D.stencilWrite;a.setTest(de),de&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),sn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nn(D){F!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),F=D)}function kt(D){D!==gv?(be(n.CULL_FACE),D!==U&&(D===jp?n.cullFace(n.BACK):D===yv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),U=D}function Ei(D){D!==q&&(G&&n.lineWidth(D),q=D)}function sn(D,Q,X){D?(be(n.POLYGON_OFFSET_FILL),(R!==Q||$!==X)&&(R=Q,$=X,o.getReversed()&&(Q=-Q,X=-X),n.polygonOffset(Q,X))):We(n.POLYGON_OFFSET_FILL)}function Xn(D){D?be(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function Yn(D){D===void 0&&(D=n.TEXTURE0+ee-1),ne!==D&&(n.activeTexture(D),ne=D)}function Zn(D,Q,X){X===void 0&&(ne===null?X=n.TEXTURE0+ee-1:X=ne);let de=ie[X];de===void 0&&(de={type:void 0,texture:void 0},ie[X]=de),(de.type!==D||de.texture!==Q)&&(ne!==X&&(n.activeTexture(X),ne=X),n.bindTexture(D,Q||Le[D]),de.type=D,de.texture=Q)}function O(){let D=ie[ne];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Jn(){try{n.compressedTexImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Pt(){try{n.compressedTexImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Lt(){try{n.texSubImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function me(){try{n.texSubImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Yt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Ve(){try{n.texStorage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function E(){try{n.texStorage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function v(){try{n.texImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function V(){try{n.texImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function te(D,Q){d[D]!==Q&&(n.pixelStorei(D,Q),d[D]=Q)}function le(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function fe(D){xe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function Z(D,Q){let X=c.get(Q);X===void 0&&(X=new WeakMap,c.set(Q,X));let de=X.get(D);de===void 0&&(de=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,de,de),X.set(D,de))}function J(D,Q,X){let ae=c.get(Q).get(D);l[ae]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,X),l[ae]=X)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,ie={},h={},l={},f=new WeakMap,m=[],_=null,p=!1,g=null,M=null,C=null,S=null,T=null,w=null,y=null,b=new qe(0,0,0),P=0,I=!1,F=null,U=null,q=null,R=null,$=null,K.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:be,disable:We,bindFramebuffer:jt,drawBuffers:ke,useProgram:gt,setBlending:un,setMaterial:Xt,setFlipSided:Nn,setCullFace:kt,setLineWidth:Ei,setPolygonOffset:sn,setScissorTest:Xn,activeTexture:Yn,bindTexture:Zn,unbindTexture:O,compressedTexImage2D:Jn,compressedTexImage3D:Pt,texImage2D:v,texImage3D:V,pixelStorei:te,getParameter:re,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ve,texStorage3D:E,texSubImage2D:Lt,texSubImage3D:me,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Fe,scissor:le,viewport:fe,reset:ue}}function TR(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,_=new FinalizationRegistry(E=>m.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return p?new OffscreenCanvas(E,v):no("canvas")}function M(E,v,V){let re=1,te=Ve(E);if((te.width>V||te.height>V)&&(re=V/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(re*te.width),fe=Math.floor(re*te.height);h===void 0&&(h=g(le,fe));let Z=v?g(le,fe):h;return Z.width=le,Z.height=fe,Z.getContext("2d").drawImage(E,0,0,le,fe),Oe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+fe+")."),Z}else return"data"in E&&Oe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function C(E){return E.generateMipmaps}function S(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(E,v,V,re,te,le=!1){if(E!==null){if(n[E]!==void 0)return n[E];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let fe;re&&(fe=e.get("EXT_texture_norm16"),fe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8),V===n.UNSIGNED_SHORT&&fe&&(Z=fe.R16_EXT),V===n.SHORT&&fe&&(Z=fe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),v===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8),V===n.UNSIGNED_SHORT&&fe&&(Z=fe.RG16_EXT),V===n.SHORT&&fe&&(Z=fe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_SHORT&&fe&&(Z=fe.RGB16_EXT),V===n.SHORT&&fe&&(Z=fe.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){let J=le?Ta:lt.getTransfer(te);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=J===mt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&fe&&(Z=fe.RGBA16_EXT),V===n.SHORT&&fe&&(Z=fe.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(E,v){let V;return E?v===null||v===vi||v===hs?V=n.DEPTH24_STENCIL8:v===xi?V=n.DEPTH32F_STENCIL8:v===xo&&(V=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vi||v===hs?V=n.DEPTH_COMPONENT24:v===xi?V=n.DEPTH_COMPONENT32F:v===xo&&(V=n.DEPTH_COMPONENT16),V}function b(E,v){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==cn&&E.minFilter!==An?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function P(E){let v=new WeakRef(E);i.get(E).__ref=v,m.add(v),_.register(E,v,v)}function I(E){let v=i.get(E).__ref;v!==void 0&&(m.delete(v),_.unregister(v))}function F(E){q(E.target)}function U(E){R(E.target)}function q(E){E.removeEventListener("dispose",F),I(E),ee(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function R(E){E.removeEventListener("dispose",U),I(E),se(E)}function $(){for(let E of m){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):q(v))}m.clear(),d.clear()}function ee(E){let v=i.get(E);if(v.__webglInit===void 0)return;let V=E.source,re=f.get(V);if(re){let te=re[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&G(E),Object.keys(re).length===0&&f.delete(V)}i.remove(E)}function G(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let V=E.source,re=f.get(V);delete re[v.__cacheKey],o.memory.textures--}function se(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&q(V),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let le=0;le<v.__webglFramebuffer[te].length;le++)n.deleteFramebuffer(v.__webglFramebuffer[te][le]);else n.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)n.deleteFramebuffer(v.__webglFramebuffer[te]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=E.textures;for(let te=0,le=re.length;te<le;te++){let fe=i.get(re[te]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(re[te])}i.remove(E)}let Y=0;function ne(){Y=0}function ie(){return Y}function De(E){Y=E}function He(){let E=Y;return E>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,E}function K(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function xe(E,v){let V=i.get(E);if(E.isVideoTexture&&Yt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let re=E.image;if(re===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(V,E,v);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function we(E,v){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Xt(V,E,v);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function Le(E,v){let V=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){Xt(V,E,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function be(E,v){let V=i.get(E);if(E.version>0&&V.__version!==E.version){Nn(V,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let We={[Qc]:n.REPEAT,[Oi]:n.CLAMP_TO_EDGE,[eu]:n.MIRRORED_REPEAT},jt={[cn]:n.NEAREST,[Bv]:n.NEAREST_MIPMAP_NEAREST,[Xa]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Pu]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},ke={[Gv]:n.NEVER,[pm]:n.ALWAYS,[Wv]:n.LESS,[hm]:n.LEQUAL,[jv]:n.EQUAL,[fm]:n.GEQUAL,[$v]:n.GREATER,[qv]:n.NOTEQUAL};function gt(E,v){if(v.type===xi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===An||v.magFilter===Pu||v.magFilter===Xa||v.magFilter===lr||v.minFilter===An||v.minFilter===Pu||v.minFilter===Xa||v.minFilter===lr)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,We[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,We[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,We[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,jt[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,jt[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===cn||v.minFilter!==Xa&&v.minFilter!==lr||v.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function St(E,v){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",F),P(v));let re=v.source,te=f.get(re);te===void 0&&(te={},f.set(re,te));let le=K(v);if(le!==E.__cacheKey){te[le]===void 0&&(te[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),te[le].usedTimes++;let fe=te[E.__cacheKey];fe!==void 0&&(te[E.__cacheKey].usedTimes--,fe.usedTimes===0&&G(v)),E.__cacheKey=le,E.__webglTexture=te[le].texture}return V}function rt(E,v,V){return Math.floor(Math.floor(E/V)/v)}function un(E,v,V,re){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,re,v.data);else{le.sort((D,Q)=>D.start-Q.start);let fe=0;for(let D=1;D<le.length;D++){let Q=le[fe],X=le[D],de=Q.start+Q.count,ae=rt(X.start,v.width,4),ce=rt(Q.start,v.width,4);X.start<=de+1&&ae===ce&&rt(X.start+X.count-1,v.width,4)===ae?Q.count=Math.max(Q.count,X.start+X.count-Q.start):(++fe,le[fe]=X)}le.length=fe+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let D=0,Q=le.length;D<Q;D++){let X=le[D],de=Math.floor(X.start/4),ae=Math.ceil(X.count/4),ce=de%v.width,Ne=Math.floor(de/v.width),Xe=ae,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,ce,Ne,Xe,oe,V,re,v.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Xt(E,v,V){let re=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=n.TEXTURE_3D);let te=St(E,v),le=v.source;t.bindTexture(re,E.__webglTexture,n.TEXTURE0+V);let fe=i.get(le);if(le.version!==fe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let oe=lt.getPrimaries(lt.workingColorSpace),Pe=v.colorSpace===ur?null:lt.getPrimaries(v.colorSpace),je=v.colorSpace===ur||oe===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let J=M(v.image,!1,r.maxTextureSize);J=Fe(v,J);let ue=s.convert(v.format,v.colorSpace),D=s.convert(v.type),Q=w(v.internalFormat,ue,D,v.normalized,v.colorSpace,v.isVideoTexture);gt(re,v);let X,de=v.mipmaps,ae=v.isVideoTexture!==!0,ce=fe.__version===void 0||te===!0,Ne=le.dataReady,Xe=b(v,J);if(v.isDepthTexture)Q=y(v.format===cr,v.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ue,D,null));else if(v.isDataTexture)if(de.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Xe,Q,de[0].width,de[0].height);for(let oe=0,Pe=de.length;oe<Pe;oe++)X=de[oe],ae?Ne&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,X.width,X.height,ue,D,X.data):t.texImage2D(n.TEXTURE_2D,oe,Q,X.width,X.height,0,ue,D,X.data);v.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,Xe,Q,J.width,J.height),Ne&&un(v,J,ue,D)):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,ue,D,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Q,de[0].width,de[0].height,J.depth);for(let oe=0,Pe=de.length;oe<Pe;oe++)if(X=de[oe],v.format!==Si)if(ue!==null)if(ae){if(Ne)if(v.layerUpdates.size>0){let je=Cm(X.width,X.height,v.format,v.type);for(let ye of v.layerUpdates){let yt=X.data.subarray(ye*je/X.data.BYTES_PER_ELEMENT,(ye+1)*je/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,X.width,X.height,1,ue,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,X.width,X.height,J.depth,ue,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Q,X.width,X.height,J.depth,0,X.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,X.width,X.height,J.depth,ue,D,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Q,X.width,X.height,J.depth,0,ue,D,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Xe,Q,de[0].width,de[0].height);for(let oe=0,Pe=de.length;oe<Pe;oe++)X=de[oe],v.format!==Si?ue!==null?ae?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,X.width,X.height,ue,X.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Q,X.width,X.height,0,X.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ne&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,X.width,X.height,ue,D,X.data):t.texImage2D(n.TEXTURE_2D,oe,Q,X.width,X.height,0,ue,D,X.data)}else if(v.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Q,J.width,J.height,J.depth),Ne)if(v.layerUpdates.size>0){let oe=Cm(J.width,J.height,v.format,v.type);for(let Pe of v.layerUpdates){let je=J.data.subarray(Pe*oe/J.data.BYTES_PER_ELEMENT,(Pe+1)*oe/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,J.width,J.height,1,ue,D,je)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,D,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,ue,D,J.data);else if(v.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,Xe,Q,J.width,J.height,J.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,D,J.data)):t.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,ue,D,J.data);else if(v.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,Xe,Q,J.width,J.height);else{let oe=J.width,Pe=J.height;for(let je=0;je<Xe;je++)t.texImage2D(n.TEXTURE_2D,je,Q,oe,Pe,0,ue,D,null),oe>>=1,Pe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),J.parentNode!==oe){oe.appendChild(J),d.add(v),oe.onpaint=Pe=>{let je=Pe.changedElements;for(let ye of d)je.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let je=n.RGBA,ye=n.RGBA,yt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,je,ye,yt,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&ce){let oe=Ve(de[0]);t.texStorage2D(n.TEXTURE_2D,Xe,Q,oe.width,oe.height)}for(let oe=0,Pe=de.length;oe<Pe;oe++)X=de[oe],ae?Ne&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,D,X):t.texImage2D(n.TEXTURE_2D,oe,Q,ue,D,X);v.generateMipmaps=!1}else if(ae){if(ce){let oe=Ve(J);t.texStorage2D(n.TEXTURE_2D,Xe,Q,oe.width,oe.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,D,J)}else t.texImage2D(n.TEXTURE_2D,0,Q,ue,D,J);C(v)&&v.mipmapsAutoUpdate===!0&&S(re),fe.__version=le.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Nn(E,v,V){if(v.image.length!==6)return;let re=St(E,v),te=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+V);let le=i.get(te);if(te.version!==le.__version||re===!0){t.activeTexture(n.TEXTURE0+V);let fe=lt.getPrimaries(lt.workingColorSpace),Z=v.colorSpace===ur?null:lt.getPrimaries(v.colorSpace),J=v.colorSpace===ur||fe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,D=v.image[0]&&v.image[0].isDataTexture,Q=[];for(let ye=0;ye<6;ye++)!ue&&!D?Q[ye]=M(v.image[ye],!0,r.maxCubemapSize):Q[ye]=D?v.image[ye].image:v.image[ye],Q[ye]=Fe(v,Q[ye]);let X=Q[0],de=s.convert(v.format,v.colorSpace),ae=s.convert(v.type),ce=w(v.internalFormat,de,ae,v.normalized,v.colorSpace),Ne=v.isVideoTexture!==!0,Xe=le.__version===void 0||re===!0,oe=te.dataReady,Pe=b(v,X);gt(n.TEXTURE_CUBE_MAP,v);let je;if(v.isDepthTexture){if(ce=y(v.format===cr,v.type),Xe)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,X.width,X.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,X.width,X.height,0,de,ae,null)}else if(ue){Ne&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ce,X.width,X.height);for(let ye=0;ye<6;ye++){je=Q[ye].mipmaps;for(let yt=0;yt<je.length;yt++){let on=je[yt];v.format!==Si?de!==null?Ne?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt,0,0,on.width,on.height,de,on.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt,ce,on.width,on.height,0,on.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt,0,0,on.width,on.height,de,ae,on.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt,ce,on.width,on.height,0,de,ae,on.data)}}}else{if(je=v.mipmaps,Ne&&Xe){je.length>0&&Pe++;let ye=Ve(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ce,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(D){Ne?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Q[ye].width,Q[ye].height,de,ae,Q[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,Q[ye].width,Q[ye].height,0,de,ae,Q[ye].data);for(let yt=0;yt<je.length;yt++){let dr=je[yt].image[ye].image;Ne?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt+1,0,0,dr.width,dr.height,de,ae,dr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt+1,ce,dr.width,dr.height,0,de,ae,dr.data)}}else{Ne?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,ae,Q[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,de,ae,Q[ye]);for(let yt=0;yt<je.length;yt++){let on=je[yt];Ne?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt+1,0,0,de,ae,on.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,yt+1,ce,de,ae,on.image[ye])}}}C(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),le.__version=te.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function kt(E,v,V,re,te,le){let fe=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),J=w(V.internalFormat,fe,Z,V.normalized,V.colorSpace),ue=i.get(v),D=i.get(V);if(D.__renderTarget=v,!ue.__hasExternalTextures){let Q=Math.max(1,v.width>>le),X=Math.max(1,v.height>>le);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,le,J,Q,X,v.depth,0,fe,Z,null):t.texImage2D(te,le,J,Q,X,0,fe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,te,D.__webglTexture,0,Lt(v)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,te,D.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ei(E,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let re=v.depthTexture,te=re&&re.isDepthTexture?re.type:null,le=y(v.stencilBuffer,te),fe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(v),le,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(v),le,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,le,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,E)}else{let re=v.textures;for(let te=0;te<re.length;te++){let le=re[te],fe=s.convert(le.format,le.colorSpace),Z=s.convert(le.type),J=w(le.internalFormat,fe,Z,le.normalized,le.colorSpace);me(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(v),J,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(v),J,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function sn(E,v,V){let re=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(v.depthTexture);te.__renderTarget=v;let le=re?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),re?be(v.depthTexture,0):xe(v.depthTexture,0);let fe=te.__webglTexture,Z=Lt(v),J=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ue=v.depthTexture.format===cr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ir)me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,J,fe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,J,fe,0);else if(v.depthTexture.format===cr)me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,J,fe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xn(E){let v=i.get(E),V=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let re=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=re}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)sn(v.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?sn(v.__webglFramebuffer[0],E,0):sn(v.__webglFramebuffer,E,0);else if(V){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=n.createRenderbuffer(),Ei(v.__webglDepthbuffer[re],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ei(v.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yn(E,v,V){let re=i.get(E);v!==void 0&&kt(re.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Xn(E)}function Zn(E){let v=E.texture,V=i.get(E),re=i.get(v);E.addEventListener("dispose",U),P(E);let te=E.textures,le=E.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=v.version,o.memory.textures++),le){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)V.__webglFramebuffer[Z][J]=n.createFramebuffer()}else V.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)V.__webglFramebuffer[Z]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Z=0,J=te.length;Z<J;Z++){let ue=i.get(te[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&me(E)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let J=te[Z];V.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);let ue=s.convert(J.format,J.colorSpace),D=s.convert(J.type),Q=w(J.internalFormat,ue,D,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),X=Lt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Ei(V.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),gt(n.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)kt(V.__webglFramebuffer[Z][J],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else kt(V.__webglFramebuffer[Z],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);C(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Z=0,J=te.length;Z<J;Z++){let ue=te[Z],D=i.get(ue),Q=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),gt(Q,ue),kt(V.__webglFramebuffer,E,ue,n.COLOR_ATTACHMENT0+Z,Q,0),C(ue)&&S(Q)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,re.__webglTexture),gt(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)kt(V.__webglFramebuffer[J],E,v,n.COLOR_ATTACHMENT0,Z,J);else kt(V.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,Z,0);C(v)?S(Z):v.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Xn(E)}function O(E){let v=E.textures;for(let V=0,re=v.length;V<re;V++){let te=v[V];if(C(te)&&te.mipmapsAutoUpdate===!0){let le=T(E),fe=i.get(te).__webglTexture;t.bindTexture(le,fe),S(le),t.unbindTexture()}}}let Jn=[];function Pt(E){if(E.samples>0){if(me(E)===!1){let v=E.textures,V=E.width,re=E.height,te=n.COLOR_BUFFER_BIT,le=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(E),Z=v.length>1;if(Z)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let D=i.get(v[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,V,re,0,0,V,re,te,n.NEAREST),l===!0&&(Jn.length=0,Jn.push(n.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Jn.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let D=i.get(v[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Lt(E){return Math.min(r.maxSamples,E.samples)}function me(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Yt(E){let v=o.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Fe(E,v){let V=E.colorSpace,re=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==wa&&V!==ur&&(lt.getTransfer(V)===mt?(re!==Si||te!==Un)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",V)),v}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=ne,this.getTextureUnits=ie,this.setTextureUnits=De,this.setTexture2D=xe,this.setTexture2DArray=we,this.setTexture3D=Le,this.setTextureCube=be,this.rebindTextures=Yn,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Xn,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=me,this.dispose=$}function CR(n,e){function t(i,r=ur){let s,o=lt.getTransfer(r);if(i===Un)return n.UNSIGNED_BYTE;if(i===Fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ou)return n.UNSIGNED_SHORT_5_5_5_1;if(i===am)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sm)return n.BYTE;if(i===om)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Lu)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===cm)return n.ALPHA;if(i===um)return n.RGB;if(i===Si)return n.RGBA;if(i===ir)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===dm)return n.RED;if(i===ku)return n.RED_INTEGER;if(i===Or)return n.RG;if(i===Uu)return n.RG_INTEGER;if(i===Bu)return n.RGBA_INTEGER;if(i===Ya||i===Za||i===Ja||i===Ka)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vu||i===Hu||i===zu||i===Gu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Vu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Hu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wu||i===ju||i===$u||i===qu||i===Xu||i===Qa||i===Yu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wu||i===ju)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===$u)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qu)return s.COMPRESSED_R11_EAC;if(i===Xu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qa)return s.COMPRESSED_RG11_EAC;if(i===Yu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zu||i===Ju||i===Ku||i===Qu||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===od||i===ad||i===ld||i===cd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zu)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ju)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ku)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qu)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ed)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===td)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===id)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===od)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ad)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ld)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cd)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ud||i===dd||i===hd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ud)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fd||i===pd||i===el||i===md)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===fd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===el)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===md)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var DR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IR=`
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

}`,Om=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ui({vertexShader:DR,fragmentShader:IR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},km=class extends _i{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,_=typeof XRWebGLBinding<"u",p=new Om,g={},M=t.getContextAttributes(),C=null,S=null,T=[],w=[],y=new ge,b=null,P=null,I=new In;I.viewport=new Ot;let F=new In;F.viewport=new Ot;let U=[I,F],q=new Au,R=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=T[K];return xe===void 0&&(xe=new lo,T[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=T[K];return xe===void 0&&(xe=new lo,T[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=T[K];return xe===void 0&&(xe=new lo,T[K]=xe),xe.getHandSpace()};function ee(K){let xe=w.indexOf(K.inputSource);if(xe===-1)return;let we=T[xe];we!==void 0&&(we.update(K.inputSource,K.frame,c||o),we.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",se);for(let K=0;K<T.length;K++){let xe=w[K];xe!==null&&(w[K]=null,T[K].disconnect(xe))}R=null,$=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(C),f=null,h=null,d=null,r=null,S=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",G),r.addEventListener("inputsourceschange",se),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Le=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=M.stencil?cr:ir,Le=M.stencil?hs:vi);let We={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(We),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new $n(h.textureWidth,h.textureHeight,{format:Si,type:Un,depthTexture:new sr(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,we),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new $n(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(K){for(let xe=0;xe<K.removed.length;xe++){let we=K.removed[xe],Le=w.indexOf(we);Le>=0&&(w[Le]=null,T[Le].disconnect(we))}for(let xe=0;xe<K.added.length;xe++){let we=K.added[xe],Le=w.indexOf(we);if(Le===-1){for(let We=0;We<T.length;We++)if(We>=w.length){w.push(we),Le=We;break}else if(w[We]===null){w[We]=we,Le=We;break}if(Le===-1)break}let be=T[Le];be&&be.connect(we)}}function Y(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let xe=K.near,we=K.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(we=p.depthFar)),q.near=F.near=I.near=xe,q.far=F.far=I.far=we,(R!==q.near||$!==q.far)&&(r.updateRenderState({depthNear:q.near,depthFar:q.far}),R=q.near,$=q.far),q.layers.mask=K.layers.mask|6,I.layers.mask=q.layers.mask&-5,F.layers.mask=q.layers.mask&-3;let Le=K.parent,be=q.cameras;Y(q,Le);for(let We=0;We<be.length;We++)Y(be[We],Le);q.projectionMatrix.copy(I.projectionMatrix),q.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),ne(K,q,Le)};function ne(K,xe,we){we===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ro*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(K){return g[K]};let ie=null;function De(K,xe){if(u=xe.getViewerPose(c||o),m=xe,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Le=!1;we.length!==q.cameras.length&&(q.cameras.length=0,Le=!0);for(let ke=0;ke<we.length;ke++){let gt=we[ke],St=null;if(f!==null)St=f.getViewport(gt);else{let un=d.getViewSubImage(h,gt);St=un.viewport,ke===0&&(e.setRenderTargetTextures(S,un.colorTexture,un.depthStencilTexture),e.setRenderTarget(S))}let rt=U[ke];rt===void 0&&(rt=new In,rt.layers.enable(ke),rt.viewport=new Ot,U[ke]=rt),rt.matrix.fromArray(gt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(gt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(St.x,St.y,St.width,St.height),ke===0&&(q.matrix.copy(rt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Le===!0&&q.cameras.push(rt)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ke=d.getDepthInformation(we[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,r.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let ke=0;ke<we.length;ke++){let gt=we[ke].camera;if(gt){let St=g[gt];St||(St=new Oa,g[gt]=St);let rt=d.getCameraImage(gt);St.sourceTexture=rt}}}}for(let we=0;we<T.length;we++){let Le=w[we],be=T[we];Le!==null&&be!==void 0&&be.update(Le,xe,c||o)}ie&&ie(K,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),m=null}let He=new Ex;He.setAnimationLoop(De),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},AR=new Et,Lx=new Be;Lx.set(-1,0,0,0,1,0,0,0,1);function RR(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Mm(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,M,C,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,S)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),_(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,M,C):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Rn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Rn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let M=e.get(g),C=M.envMap,S=M.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(AR.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Lx),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,M,C){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=C*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function NR(n,e,t,i){let r={},s={};function o(M,C){let S=C.program;i.uniformBlockBinding(M,S,r[M.id])}function a(M,C){let S=r[M.id];S===void 0&&(m(M),S=l(M),r[M.id]=S,M.addEventListener("dispose",p));let T=C.program;i.updateUBOMapping(M,T);let w=e.render.frame;s[M.id]!==w&&(c(M),s[M.id]=w)}function l(M){let C=n.createBuffer(),S=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(M){let C=r[M.id],S=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let w=0,y=S.length;w<y;w++){let b=S[w];if(Array.isArray(b))for(let P=0,I=b.length;P<I;P++)u(b[P],w,P,T);else u(b,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,C,S,T){if(h(M,C,S,T)===!0){let w=M.__offset,y=M.value;if(Array.isArray(y)){let b=0;for(let P=0;P<y.length;P++){let I=y[P],F=_(I,!0);d(I,M.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function d(M,C,S){typeof M=="number"||typeof M=="boolean"?C[S]=M:M.isMatrix3?(C[S]=M.elements[0],C[S+1]=M.elements[1],C[S+2]=M.elements[2],C[S+3]=0,C[S+4]=M.elements[3],C[S+5]=M.elements[4],C[S+6]=M.elements[5],C[S+7]=0,C[S+8]=M.elements[6],C[S+9]=M.elements[7],C[S+10]=M.elements[8],C[S+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-S),S):M.toArray(C,S)}function h(M,C,S,T){let w=M.value,y=C+"_"+S;if(Array.isArray(w)){T[y]===void 0&&(T[y]=[]);let b=T[y],P=!1;for(let I=0;I<w.length;I++)f(w[I],b,I)===!0&&(P=!0);return P}return f(w,T,y)}function f(M,C,S){if(C[S]===void 0)return typeof M=="number"||typeof M=="boolean"?C[S]=M:ArrayBuffer.isView(M)?C[S]=M.slice():C[S]=M.clone(),!0;{let T=C[S];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return C[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function m(M){let C=M.uniforms,S=0,T=16;for(let y=0,b=C.length;y<b;y++){let P=Array.isArray(C[y])?C[y]:[C[y]];for(let I=0,F=P.length;I<F;I++){let U=P[I],q=Array.isArray(U.value)?U.value:[U.value],R=Array.isArray(C[y])||Array.isArray(U.value),$=S;for(let G=0,se=q.length;G<se;G++){let Y=q[G],ne=_(Y,R),ie=S%T,De=ie%ne.boundary,He=ie+De;S+=De,He!==0&&T-He<ne.storage&&(S+=T-He),G===0&&($=S),S+=ne.storage}let ee=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ee((S-$)/Float32Array.BYTES_PER_ELEMENT),U.__offset=$}}let w=S%T;return w>0&&(S+=T-w),M.__size=S,M.__cache={},this}function _(M,C){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(M){let C=M.target;C.removeEventListener("dispose",p),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:a,dispose:g}}var PR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function LR(){return Vi===null&&(Vi=new ou(PR,16,16,Or,bi),Vi.name="DFG_LUT",Vi.minFilter=An,Vi.magFilter=An,Vi.wrapS=Oi,Vi.wrapT=Oi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var bd=class{constructor(e={}){let{canvas:t=Xv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=f,p=new Set([Bu,Uu,ku]),g=new Set([Un,vi,xo,hs,Fu,Ou]),M=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,w=null,y=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,U=null,q=null,R=null,$=null;this._outputColorSpace=Kt;let ee=0,G=0,se=null,Y=-1,ne=null,ie=new Ot,De=new Ot,He=null,K=new qe(0),xe=0,we=t.width,Le=t.height,be=1,We=null,jt=null,ke=new Ot(0,0,we,Le),gt=new Ot(0,0,we,Le),St=!1,rt=new Ir,un=new au,Xt=!1,Nn=!1,kt=new Et,Ei=new N,sn=new Ot,Xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yn=!1;function Zn(){return se===null?be:1}let O=i;function Jn(x,A){return t.getContext(x,A)}let Pt,Lt,me,Yt,Fe,Ve,E,v,V,re,te,le,fe,Z,J,ue,D,Q,X,de,ae,ce,Ne;try{let x={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){let A="webgl2";if(O=Jn(A,x),O===null)throw Jn(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(x){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ue("WebGLRenderer: "+x.message),x}function Xe(){Pt=new jI(O),Pt.init(),ae=new CR(O,Pt),Lt=new LI(O,Pt,e,ae),me=new wR(O,Pt),Lt.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),q=O.createFramebuffer(),R=O.createFramebuffer(),$=O.createFramebuffer(),Yt=new XI(O),Fe=new dR,Ve=new TR(O,Pt,me,Fe,Lt,ae,Yt),E=new WI(I),v=new ZC(O),ce=new NI(O,v),V=new $I(O,v,Yt,ce),re=new ZI(O,V,v,ce,Yt),Q=new YI(O,Lt,Ve),J=new FI(Fe),te=new uR(I,E,Pt,Lt,ce,J),le=new RR(I,Fe),fe=new fR,Z=new vR(Pt),D=new RI(I,E,me,re,m,l),ue=new ER(I,re,Lt),Ne=new NR(O,Yt,Lt,me),X=new PI(O,Pt,Yt),de=new qI(O,Pt,Yt),Yt.programs=te.programs,I.capabilities=Lt,I.extensions=Pt,I.properties=Fe,I.renderLists=fe,I.shadowMap=ue,I.state=me,I.info=Yt}_!==Un&&(P=new KI(_,t.width,t.height,a,r,s));let oe=new km(I,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let x=Pt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Pt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(x){x!==void 0&&(be=x,this.setSize(we,Le,!1))},this.getSize=function(x){return x.set(we,Le)},this.setSize=function(x,A,j=!0){if(oe.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}we=x,Le=A,t.width=Math.floor(x*be),t.height=Math.floor(A*be),j===!0&&(t.style.width=x+"px",t.style.height=A+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,x,A)},this.getDrawingBufferSize=function(x){return x.set(we*be,Le*be).floor()},this.setDrawingBufferSize=function(x,A,j){we=x,Le=A,be=j,t.width=Math.floor(x*j),t.height=Math.floor(A*j),this.setViewport(0,0,x,A)},this.setEffects=function(x){if(_===Un){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let A=0;A<x.length;A++)if(x[A].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ie)},this.getViewport=function(x){return x.copy(ke)},this.setViewport=function(x,A,j,B){x.isVector4?ke.set(x.x,x.y,x.z,x.w):ke.set(x,A,j,B),me.viewport(ie.copy(ke).multiplyScalar(Zn()).round())},this.getScissor=function(x){return x.copy(gt)},this.setScissor=function(x,A,j,B){x.isVector4?gt.set(x.x,x.y,x.z,x.w):gt.set(x,A,j,B),me.scissor(De.copy(gt).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(x){me.setScissorTest(St=x)},this.setOpaqueSort=function(x){We=x},this.setTransparentSort=function(x){jt=x},this.getClearColor=function(x){return x.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(x=!0,A=!0,j=!0){let B=0;if(x){let z=!1;if(se!==null){let pe=se.texture.format;z=p.has(pe)}if(z){let pe=se.texture.type,Ee=g.has(pe),he=D.getClearColor(),Se=D.getClearAlpha(),Ie=he.r,ze=he.g,st=he.b;Ee?(M[0]=Ie,M[1]=ze,M[2]=st,M[3]=Se,O.clearBufferuiv(O.COLOR,0,M)):(C[0]=Ie,C[1]=ze,C[2]=st,C[3]=Se,O.clearBufferiv(O.COLOR,0,C))}else B|=O.COLOR_BUFFER_BIT}A&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),U=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),D.dispose(),fe.dispose(),Z.dispose(),Ve.dispose(),Fe.dispose(),E.dispose(),re.dispose(),V.dispose(),ce.dispose(),Ne.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Hm),oe.removeEventListener("sessionend",zm),Ur.stop()};function Pe(x){x.preventDefault(),Ca("WebGLRenderer: Context Lost."),F=!0}function je(){Ca("WebGLRenderer: Context Restored."),F=!1;let x=Yt.autoReset,A=ue.enabled,j=ue.autoUpdate,B=ue.needsUpdate,z=ue.type;Xe(),Yt.autoReset=x,ue.enabled=A,ue.autoUpdate=j,ue.needsUpdate=B,ue.type=z}function ye(x){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function yt(x){let A=x.target;A.removeEventListener("dispose",yt),on(A)}function on(x){dr(x),Fe.remove(x)}function dr(x){let A=Fe.get(x).programs;A!==void 0&&(A.forEach(function(j){te.releaseProgram(j)}),x.isShaderMaterial&&te.releaseShaderCache(x))}this.renderBufferDirect=function(x,A,j,B,z,pe){A===null&&(A=Xn);let Ee=z.isMesh&&z.matrixWorld.determinantAffine()<0,he=Gx(x,A,j,B,z);me.setMaterial(B,Ee);let Se=j.index,Ie=1;if(B.wireframe===!0){if(Se=V.getWireframeAttribute(j),Se===void 0)return;Ie=2}let ze=j.drawRange,st=j.attributes.position,Te=ze.start*Ie,ot=(ze.start+ze.count)*Ie;pe!==null&&(Te=Math.max(Te,pe.start*Ie),ot=Math.min(ot,(pe.start+pe.count)*Ie)),Se!==null?(Te=Math.max(Te,0),ot=Math.min(ot,Se.count)):st!=null&&(Te=Math.max(Te,0),ot=Math.min(ot,st.count));let $t=ot-Te;if($t<0||$t===1/0)return;ce.setup(z,B,he,j,Se);let Tt,Mt=X;if(Se!==null&&(Tt=v.get(Se),Mt=de,Mt.setIndex(Tt)),z.isMesh)B.wireframe===!0?(me.setLineWidth(B.wireframeLinewidth*Zn()),Mt.setMode(O.LINES)):Mt.setMode(O.TRIANGLES);else if(z.isLine){let fn=B.linewidth;fn===void 0&&(fn=1),me.setLineWidth(fn*Zn()),z.isLineSegments?Mt.setMode(O.LINES):z.isLineLoop?Mt.setMode(O.LINE_LOOP):Mt.setMode(O.LINE_STRIP)}else z.isPoints?Mt.setMode(O.POINTS):z.isSprite&&Mt.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let fn=z._multiDrawStarts,Ce=z._multiDrawCounts,Mn=z._multiDrawCount,dt=Se?v.get(Se).bytesPerElement:1,Br=Fe.get(B).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)Br.setValue(O,"_gl_DrawID",pn),Mt.render(fn[pn]/dt,Ce[pn])}else if(z.isInstancedMesh)Mt.renderInstances(Te,$t,z.count);else if(j.isInstancedBufferGeometry){let fn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ce=Math.min(j.instanceCount,fn);Mt.renderInstances(Te,$t,Ce)}else Mt.render(Te,$t)};function Vm(x,A,j,B){U!==null&&x.isNodeMaterial&&U.setObject(B,x),Xt===!0&&J.setState(x,j,!1),x.transparent===!0&&x.side===en&&x.forceSinglePass===!1?(x.side=Rn,x.needsUpdate=!0,Mo(x,A,B),x.side=Fr,x.needsUpdate=!0,Mo(x,A,B),x.side=en):Mo(x,A,B)}this.compile=function(x,A,j=null){j===null&&(j=x),U!==null&&U.renderStart(x,A,j),w=Z.get(j),w.init(A),b.push(w),j.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),x!==j&&x.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Nn=this.localClippingEnabled,Xt=J.init(this.clippingPlanes,Nn),Xt===!0&&J.setGlobalState(this.clippingPlanes,A),U!==null&&ue.render(w.state.shadowsArray,j,A);let B=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){let he=pe[Ee];Vm(he,j,A,z),B.add(he)}else Vm(pe,j,A,z),B.add(pe)}),w=b.pop(),U!==null&&U.renderEnd(),B},this.compileAsync=function(x,A,j=null){let B=this.compile(x,A,j);return new Promise(z=>{function pe(){if(B.forEach(function(Ee){let Se=Fe.get(Ee).currentProgram;(Se===void 0||Se.isReady())&&B.delete(Ee)}),B.size===0){z(x);return}setTimeout(pe,10)}Pt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Id=null;function Hx(x){Id&&Id(x)}function Hm(){Ur.stop()}function zm(){Ur.start()}let Ur=new Ex;Ur.setAnimationLoop(Hx),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(x){Id=x,oe.setAnimationLoop(x),x===null?Ur.stop():Ur.start()},oe.addEventListener("sessionstart",Hm),oe.addEventListener("sessionend",zm),this.render=function(x,A){if(A!==void 0&&A.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;U!==null&&U.renderStart(x,A);let j=oe.enabled===!0&&oe.isPresenting===!0,B=P!==null&&(se===null||j)&&P.begin(I,se);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(A),A=oe.getCamera()),x.isScene===!0&&x.onBeforeRender(I,x,A,se),w=Z.get(x,b.length),w.init(A),w.state.textureUnits=Ve.getTextureUnits(),b.push(w),kt.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?un.setFromArrayCamera(A):rt.setFromProjectionMatrix(kt,ni,A.reversedDepth),Nn=this.localClippingEnabled,Xt=J.init(this.clippingPlanes,Nn),T=fe.get(x,y.length),T.init(),y.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ee=I.xr.getDepthSensingMesh();Ee!==null&&Ad(Ee,A,-1/0,I.sortObjects)}Ad(x,A,0,I.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),I.sortObjects===!0&&T.sort(We,jt),Yn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Yn&&D.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&J.beginShadows();let z=w.state.shadowsArray;if(ue.render(z,x,A),Xt===!0&&J.endShadows(),(B&&P.hasRenderPass())===!1){let Ee=T.opaque,he=T.transmissive;if(w.setupLights(),A.isArrayCamera){let Se=A.cameras;if(he.length>0)for(let Ie=0,ze=Se.length;Ie<ze;Ie++){let st=Se[Ie];Wm(Ee,he,x,st)}Yn&&D.render(x);for(let Ie=0,ze=Se.length;Ie<ze;Ie++){let st=Se[Ie];Gm(T,x,st,st.viewport)}}else he.length>0&&Wm(Ee,he,x,A),Yn&&D.render(x),Gm(T,x,A)}se!==null&&G===0&&(Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se)),B&&P.end(I),x.isScene===!0&&x.onAfterRender(I,x,A),ce.resetDefaultState(),Y=-1,ne=null,b.pop(),b.length>0?(w=b[b.length-1],Ve.setTextureUnits(w.state.textureUnits),Xt===!0&&J.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,U!==null&&U.renderEnd()};function Ad(x,A,j,B){if(x.visible===!1)return;if(x.layers.test(A.layers)){if(x.isGroup)j=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(A);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){let Ee=A.isArrayCamera?un:rt;if(!x.frustumCulled||x.intersectsFrustum(Ee)){B&&sn.setFromMatrixPosition(x.matrixWorld).applyMatrix4(kt);let he=re.update(x),Se=x.material;Se.visible&&T.push(x,he,Se,j,sn.z,null,A)}}else if(x.isMesh||x.isLine||x.isPoints){let Ee=A.isArrayCamera?un:rt;if(!x.frustumCulled||x.intersectsFrustum(Ee)){let he=re.update(x),Se=x.material;if(B&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),sn.copy(x.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),sn.copy(he.boundingSphere.center)),sn.applyMatrix4(x.matrixWorld).applyMatrix4(kt)),Array.isArray(Se)){let Ie=he.groups;for(let ze=0,st=Ie.length;ze<st;ze++){let Te=Ie[ze],ot=Se[Te.materialIndex];ot&&ot.visible&&T.push(x,he,ot,j,sn.z,Te,A)}}else Se.visible&&T.push(x,he,Se,j,sn.z,null,A)}}}let pe=x.children;for(let Ee=0,he=pe.length;Ee<he;Ee++)Ad(pe[Ee],A,j,B)}function Gm(x,A,j,B){let{opaque:z,transmissive:pe,transparent:Ee}=x;w.setupLightsView(j),Xt===!0&&J.setGlobalState(I.clippingPlanes,j),B&&me.viewport(ie.copy(B)),z.length>0&&ol(z,A,j),pe.length>0&&ol(pe,A,j),Ee.length>0&&ol(Ee,A,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Wm(x,A,j,B){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Te=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new $n(1,1,{generateMipmaps:!0,type:Te?bi:Un,minFilter:lr,samples:Math.max(4,Lt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let pe=w.state.transmissionRenderTarget[B.id],Ee=B.viewport||ie;pe.setSize(Ee.z*I.transmissionResolutionScale,Ee.w*I.transmissionResolutionScale);let he=I.getRenderTarget(),Se=I.getActiveCubeFace(),Ie=I.getActiveMipmapLevel();I.setRenderTarget(pe),I.getClearColor(K),xe=I.getClearAlpha(),xe<1&&I.setClearColor(16777215,.5),I.clear(),Yn&&D.render(j);let ze=I.toneMapping;I.toneMapping=Bi;let st=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Xt===!0&&J.setGlobalState(I.clippingPlanes,B),ol(x,j,B),Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let ot=0,$t=A.length;ot<$t;ot++){let Tt=A[ot],{object:Mt,geometry:fn,material:Ce,group:Mn}=Tt;if(Ce.side===en&&Mt.layers.test(B.layers)){let dt=Ce.side;Ce.side=Rn,Ce.needsUpdate=!0,jm(Mt,j,B,fn,Ce,Mn),Ce.side=dt,Ce.needsUpdate=!0,Te=!0}}Te===!0&&(Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe))}I.setRenderTarget(he,Se,Ie),I.setClearColor(K,xe),st!==void 0&&(B.viewport=st),I.toneMapping=ze}function ol(x,A,j){let B=A.isScene===!0?A.overrideMaterial:null;for(let z=0,pe=x.length;z<pe;z++){let Ee=x[z],{object:he,geometry:Se,group:Ie}=Ee,ze=Ee.material;ze.allowOverride===!0&&B!==null&&(ze=B),he.layers.test(j.layers)&&jm(he,A,j,Se,ze,Ie)}}function jm(x,A,j,B,z,pe){U!==null&&z.isNodeMaterial&&U.setObject(x,z),x.onBeforeRender(I,A,j,B,z,pe),x.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(I,A,j,B,x,pe),z.transparent===!0&&z.side===en&&z.forceSinglePass===!1?(z.side=Rn,z.needsUpdate=!0,I.renderBufferDirect(j,A,B,z,x,pe),z.side=Fr,z.needsUpdate=!0,I.renderBufferDirect(j,A,B,z,x,pe),z.side=en):I.renderBufferDirect(j,A,B,z,x,pe),x.onAfterRender(I,A,j,B,z,pe)}function $m(x){let A=0;for(let j of x)j.texture!==null&&A++;return A}function Mo(x,A,j){A.isScene!==!0&&(A=Xn);let B=Fe.get(x),z=w.state.lights,pe=w.state.shadowsArray,Ee=z.state.version,he=te.getParameters(x,z.state,pe,A,j,w.state.lightProbeGridArray),Se=te.getProgramCacheKey(he),Ie=B.programs;B.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,B.fog=A.fog;let ze=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;B.envMap=E.get(x.envMap||B.environment,ze),B.envMapRotation=B.environment!==null&&x.envMap===null?A.environmentRotation:x.envMapRotation,Ie===void 0&&(x.addEventListener("dispose",yt),Ie=new Map,B.programs=Ie,B.programVariants=new Map);let st=Ie.get(Se);if(st!==void 0){if(B.currentProgram===st&&B.lightsStateVersion===Ee)return Xm(x,he),st}else he.uniforms=te.getUniforms(x),U!==null&&x.isNodeMaterial&&U.build(x,j,he),x.onBeforeCompile(he,I),st=te.acquireProgram(he,Se),Ie.set(Se,st),B.uniforms=he.uniforms;let Te=B.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Te.clippingPlanes=J.uniform),Xm(x,he),B.needsLights=jx(x),B.lightsStateVersion=Ee,B.needsLights&&(Te.ambientLightColor.value=z.state.ambient,Te.lightProbe.value=z.state.probe,Te.sunLights.value=z.state.sun,Te.sunLightShadows.value=z.state.sunShadow,Te.directionalLights.value=z.state.directional,Te.directionalLightShadows.value=z.state.directionalShadow,Te.spotLights.value=z.state.spot,Te.spotLightShadows.value=z.state.spotShadow,Te.rectAreaLights.value=z.state.rectArea,Te.ltc_1.value=z.state.rectAreaLTC1,Te.ltc_2.value=z.state.rectAreaLTC2,Te.pointLights.value=z.state.point,Te.pointLightShadows.value=z.state.pointShadow,Te.hemisphereLights.value=z.state.hemi,Te.sunShadowMatrix.value=z.state.sunShadowMatrix,Te.sunShadowCascade.value=z.state.sunShadowCascade,Te.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Te.spotLightMatrix.value=z.state.spotLightMatrix,Te.spotLightMap.value=z.state.spotLightMap,Te.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=$m(w.state.lightProbeGridArray),B.currentProgram=st,B.uniformsList=null,st}function zx(x,A,j,B,z){let pe=Fe.get(x),Ee=pe.currentProgram.id+","+B+","+z,he=pe.programVariants.get(Ee);return he===void 0?(he=Mo(x,A,j),pe.programVariants.set(Ee,he)):(pe.currentProgram=he,pe.uniformsList=null,pe.outputColorSpace=B,pe.toneMapping=z),he}function qm(x){if(x.uniformsList===null){let A=x.currentProgram.getUniforms();x.uniformsList=bo.seqWithValue(A.seq,x.uniforms)}return x.uniformsList}function Xm(x,A){let j=Fe.get(x);j.outputColorSpace=A.outputColorSpace,j.batching=A.batching,j.batchingColor=A.batchingColor,j.instancing=A.instancing,j.instancingColor=A.instancingColor,j.instancingMorph=A.instancingMorph,j.skinning=A.skinning,j.morphTargets=A.morphTargets,j.morphNormals=A.morphNormals,j.morphColors=A.morphColors,j.morphTargetsCount=A.morphTargetsCount,j.numClippingPlanes=A.numClippingPlanes,j.numIntersection=A.numClipIntersection,j.vertexAlphas=A.vertexAlphas,j.vertexTangents=A.vertexTangents,j.toneMapping=A.toneMapping}function Gx(x,A,j,B,z){A.isScene!==!0&&(A=Xn),Ve.resetTextureUnits();let pe=A.fog,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?A.environment:null,he=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:lt.workingColorSpace,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ie=E.get(B.envMap||Ee,Se),ze=B.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,st=!!j.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Te=!!j.morphAttributes.position,ot=!!j.morphAttributes.normal,$t=!!j.morphAttributes.color,Tt=Bi;B.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Tt=I.toneMapping);let Mt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,fn=Mt!==void 0?Mt.length:0,Ce=Fe.get(B),Mn=w.state.lights;if(Xt===!0&&(Nn===!0||x!==ne)){let Ut=x===ne&&B.id===Y;J.setState(B,x,Ut)}let dt=!1,Br=!1;B.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Mn.state.version||z.isBatchedMesh&&Ce.batching===!1||!z.isBatchedMesh&&Ce.batching===!0||z.isBatchedMesh&&Ce.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ce.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ce.instancing===!1||!z.isInstancedMesh&&Ce.instancing===!0||z.isSkinnedMesh&&Ce.skinning===!1||!z.isSkinnedMesh&&Ce.skinning===!0||z.isInstancedMesh&&Ce.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ce.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ce.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ce.instancingMorph===!1&&z.morphTexture!==null||Ce.envMap!==Ie||B.fog===!0&&Ce.fog!==pe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==st||Ce.morphTargets!==Te||Ce.morphNormals!==ot||Ce.morphColors!==$t||Ce.morphTargetsCount!==fn||Ce.numLightProbeGrids!==$m(w.state.lightProbeGridArray)?dt=!0:(Ce.outputColorSpace!==he||Ce.toneMapping!==Tt)&&(Br=!0):(dt=!0,Ce.__version=B.version);let pn=Ce.currentProgram;(dt===!0||Br===!0)&&(pn=Br===!0?zx(B,A,z,he,Tt):Mo(B,A,z),U&&B.isNodeMaterial&&U.onUpdateProgram(B,pn,Ce));let al=!1,hr=!1,Vr=!1,ut=pn.getUniforms(),dn=Ce.uniforms;if(me.useProgram(pn.program)&&(al=!0,hr=!0,Vr=!0),B.id!==Y&&(Y=B.id,hr=!0),al||ne!==x){me.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),ut.setValue(O,"projectionMatrix",x.projectionMatrix),ut.setValue(O,"viewMatrix",x.matrixWorldInverse);let an=ut.map.cameraPosition;an!==void 0&&an.setValue(O,Ei.setFromMatrixPosition(x.matrixWorld)),Lt.logarithmicDepthBuffer&&ut.setValue(O,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ut.setValue(O,"isOrthographic",x.isOrthographicCamera===!0),ne!==x&&(ne=x,hr=!0,Vr=!0)}if(Ce.needsLights&&(Mn.state.sunShadowMap.length>0&&ut.setValue(O,"sunShadowMap",Mn.state.sunShadowMap,Ve),Mn.state.directionalShadowMap.length>0&&ut.setValue(O,"directionalShadowMap",Mn.state.directionalShadowMap,Ve),Mn.state.spotShadowMap.length>0&&ut.setValue(O,"spotShadowMap",Mn.state.spotShadowMap,Ve),Mn.state.pointShadowMap.length>0&&ut.setValue(O,"pointShadowMap",Mn.state.pointShadowMap,Ve)),z.isSkinnedMesh){ut.setOptional(O,z,"bindMatrix"),ut.setOptional(O,z,"bindMatrixInverse");let Ut=z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),ut.setValue(O,"boneTexture",Ut.boneTexture,Ve))}z.isBatchedMesh&&(ut.setOptional(O,z,"batchingTexture"),ut.setValue(O,"batchingTexture",z._matricesTexture,Ve),ut.setOptional(O,z,"batchingIdTexture"),ut.setValue(O,"batchingIdTexture",z._indirectTexture,Ve),ut.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&ut.setValue(O,"batchingColorTexture",z._colorsTexture,Ve));let oi=j.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&Q.update(z,j,pn),(hr||Ce.receiveShadow!==z.receiveShadow)&&(Ce.receiveShadow=z.receiveShadow,ut.setValue(O,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&A.environment!==null&&(dn.envMapIntensity.value=A.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=LR()),hr){if(ut.setValue(O,"toneMappingExposure",I.toneMappingExposure),Ce.needsLights&&Wx(dn,Vr),pe&&B.fog===!0&&le.refreshFogUniforms(dn,pe),le.refreshMaterialUniforms(dn,B,be,Le,w.state.transmissionRenderTarget[x.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Ut=S,an=0;for(let zi of w.state.lightProbeGridArray)zi.texture!==null&&(Ut.textures[an]=zi.texture,Ut.min[an]=zi.boundingBox.min,Ut.max[an]=zi.boundingBox.max,Ut.resolution[an]=zi.resolution,an++);for(let zi in Ut)Ut[zi].length=an;dn.probesSH.value=Ut.textures,dn.probesMin.value=Ut.min,dn.probesMax.value=Ut.max,dn.probesResolution.value=Ut.resolution}bo.upload(O,qm(Ce),dn,Ve)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(bo.upload(O,qm(Ce),dn,Ve),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ut.setValue(O,"center",z.center),ut.setValue(O,"modelViewMatrix",z.modelViewMatrix),ut.setValue(O,"normalMatrix",z.normalMatrix),ut.setValue(O,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let Ut=B.uniformsGroups;for(let an=0,zi=Ut.length;an<zi;an++){let Zm=Ut[an];Ne.update(Zm,pn),Ne.bind(Zm,pn)}}return pn}function Wx(x,A){x.ambientLightColor.needsUpdate=A,x.lightProbe.needsUpdate=A,x.sunLights.needsUpdate=A,x.sunLightShadows.needsUpdate=A,x.directionalLights.needsUpdate=A,x.directionalLightShadows.needsUpdate=A,x.pointLights.needsUpdate=A,x.pointLightShadows.needsUpdate=A,x.spotLights.needsUpdate=A,x.spotLightShadows.needsUpdate=A,x.rectAreaLights.needsUpdate=A,x.hemisphereLights.needsUpdate=A}function jx(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(x,A,j){let B=Fe.get(x);B.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Fe.get(x.texture).__webglTexture=A,Fe.get(x.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:j,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,A){let j=Fe.get(x);j.__webglFramebuffer=A,j.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(x,A=0,j=0){se=x,ee=A,G=j;let B=null,z=!1,pe=!1;if(x){let he=Fe.get(x);if(he.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(O.FRAMEBUFFER,he.__webglFramebuffer),ie.copy(x.viewport),De.copy(x.scissor),He=x.scissorTest,me.viewport(ie),me.scissor(De),me.setScissorTest(He),Y=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(x);else if(he.__hasExternalTextures)Ve.rebindTextures(x,Fe.get(x.texture).__webglTexture,Fe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ze=x.depthTexture;if(he.__boundDepthTexture!==ze){if(ze!==null&&Fe.has(ze)&&(x.width!==ze.image.width||x.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(x)}}let Se=x.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let Ie=Fe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ie[A])?B=Ie[A][j]:B=Ie[A],z=!0):x.samples>0&&Ve.useMultisampledRTT(x)===!1?B=Fe.get(x).__webglMultisampledFramebuffer:Array.isArray(Ie)?B=Ie[j]:B=Ie,ie.copy(x.viewport),De.copy(x.scissor),He=x.scissorTest}else ie.copy(ke).multiplyScalar(be).floor(),De.copy(gt).multiplyScalar(be).floor(),He=St;if(j!==0&&(B=q),me.bindFramebuffer(O.FRAMEBUFFER,B)&&me.drawBuffers(x,B),me.viewport(ie),me.scissor(De),me.setScissorTest(He),z){let he=Fe.get(x.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+A,he.__webglTexture,j)}else if(pe){let he=A;for(let Se=0;Se<x.textures.length;Se++){let Ie=Fe.get(x.textures[Se]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Se,Ie.__webglTexture,j,he)}}else if(x!==null&&j!==0){let he=Fe.get(x.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,he.__webglTexture,j)}Y=-1};function Ym(x){let A=Fe.get(x);return(A.__readFormat!==x.format||A.__readType!==x.type)&&(A.__readFormat=x.format,A.__readType=x.type,A.__formatReadable=Lt.textureFormatReadable(x.format),A.__typeReadable=Lt.textureTypeReadable(x.type)),A}this.readRenderTargetPixels=function(x,A,j,B,z,pe,Ee,he=0){if(!(x&&x.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee],Array.isArray(Se)&&(Se=Se[0])),Se){me.bindFramebuffer(O.FRAMEBUFFER,Se);try{let Ie=x.textures[he],ze=Ie.format,st=Ie.type;x.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let Te=Ym(Ie);if(Te.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=x.width-B&&j>=0&&j<=x.height-z&&O.readPixels(A,j,B,z,ae.convert(ze),ae.convert(st),pe)}finally{let Ie=se!==null?Fe.get(se).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(x,A,j,B,z,pe,Ee,he=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ee!==void 0&&(Se=Se[Ee],Array.isArray(Se)&&(Se=Se[0])),Se)if(A>=0&&A<=x.width-B&&j>=0&&j<=x.height-z){me.bindFramebuffer(O.FRAMEBUFFER,Se);let Ie=x.textures[he],ze=Ie.format,st=Ie.type;x.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+he);let Te=Ym(Ie);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.bufferData(O.PIXEL_PACK_BUFFER,pe.byteLength,O.STREAM_READ),O.readPixels(A,j,B,z,ae.convert(ze),ae.convert(st),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let $t=se!==null?Fe.get(se).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,$t);let Tt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Zv(O,Tt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ot),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ot),O.deleteSync(Tt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,A=null,j=0){let B=Math.pow(2,-j),z=Math.floor(x.image.width*B),pe=Math.floor(x.image.height*B),Ee=A!==null?A.x:0,he=A!==null?A.y:0;Ve.setTexture2D(x,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,Ee,he,z,pe),me.unbindTexture()},this.copyTextureToTexture=function(x,A,j=null,B=null,z=0,pe=0){let Ee,he,Se,Ie,ze,st,Te,ot,$t,Tt=x.isCompressedTexture?x.mipmaps[pe]:x.image;if(j!==null)Ee=j.max.x-j.min.x,he=j.max.y-j.min.y,Se=j.isBox3?j.max.z-j.min.z:1,Ie=j.min.x,ze=j.min.y,st=j.isBox3?j.min.z:0;else{let ut=Math.pow(2,-z);Ee=Math.floor(Tt.width*ut),he=Math.floor(Tt.height*ut),x.isDataArrayTexture?Se=Tt.depth:x.isData3DTexture?Se=Math.floor(Tt.depth*ut):Se=1,Ie=0,ze=0,st=0}B!==null?(Te=B.x,ot=B.y,$t=B.z):(Te=0,ot=0,$t=0);let Mt=ae.convert(A.format),fn=ae.convert(A.type),Ce;A.isData3DTexture?(Ve.setTexture3D(A,0),Ce=O.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Ve.setTexture2DArray(A,0),Ce=O.TEXTURE_2D_ARRAY):(Ve.setTexture2D(A,0),Ce=O.TEXTURE_2D),me.activeTexture(O.TEXTURE0),me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,A.flipY),me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),me.pixelStorei(O.UNPACK_ALIGNMENT,A.unpackAlignment);let Mn=me.getParameter(O.UNPACK_ROW_LENGTH),dt=me.getParameter(O.UNPACK_IMAGE_HEIGHT),Br=me.getParameter(O.UNPACK_SKIP_PIXELS),pn=me.getParameter(O.UNPACK_SKIP_ROWS),al=me.getParameter(O.UNPACK_SKIP_IMAGES);me.pixelStorei(O.UNPACK_ROW_LENGTH,Tt.width),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt.height),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Ie),me.pixelStorei(O.UNPACK_SKIP_ROWS,ze),me.pixelStorei(O.UNPACK_SKIP_IMAGES,st);let hr=x.isDataArrayTexture||x.isData3DTexture,Vr=A.isDataArrayTexture||A.isData3DTexture;if(x.isDepthTexture){let ut=Fe.get(x),dn=Fe.get(A),oi=Fe.get(ut.__renderTarget),Ut=Fe.get(dn.__renderTarget);me.bindFramebuffer(O.READ_FRAMEBUFFER,oi.__webglFramebuffer),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let an=0;an<Se;an++)hr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(x).__webglTexture,z,st+an),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,pe,$t+an)),O.blitFramebuffer(Ie,ze,Ie+Ee,ze+he,Te,ot,Te+Ee,ot+he,O.DEPTH_BUFFER_BIT,O.NEAREST);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||Fe.has(x)){let ut=Fe.get(x),dn=Fe.get(A);me.bindFramebuffer(O.READ_FRAMEBUFFER,R),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,$);for(let oi=0;oi<Se;oi++)hr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ut.__webglTexture,z,st+oi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ut.__webglTexture,z),Vr?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,dn.__webglTexture,pe,$t+oi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dn.__webglTexture,pe),z!==0?O.blitFramebuffer(Ie,ze,Ie+Ee,ze+he,Te,ot,Te+Ee,ot+he,O.COLOR_BUFFER_BIT,O.NEAREST):Vr?O.copyTexSubImage3D(Ce,pe,Te,ot,$t+oi,Ie,ze,Ee,he):O.copyTexSubImage2D(Ce,pe,Te,ot,Ie,ze,Ee,he);me.bindFramebuffer(O.READ_FRAMEBUFFER,null),me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vr?x.isDataTexture||x.isData3DTexture?O.texSubImage3D(Ce,pe,Te,ot,$t,Ee,he,Se,Mt,fn,Tt.data):A.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,pe,Te,ot,$t,Ee,he,Se,Mt,Tt.data):O.texSubImage3D(Ce,pe,Te,ot,$t,Ee,he,Se,Mt,fn,Tt):x.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pe,Te,ot,Ee,he,Mt,fn,Tt.data):x.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pe,Te,ot,Tt.width,Tt.height,Mt,Tt.data):O.texSubImage2D(O.TEXTURE_2D,pe,Te,ot,Ee,he,Mt,fn,Tt);me.pixelStorei(O.UNPACK_ROW_LENGTH,Mn),me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt),me.pixelStorei(O.UNPACK_SKIP_PIXELS,Br),me.pixelStorei(O.UNPACK_SKIP_ROWS,pn),me.pixelStorei(O.UNPACK_SKIP_IMAGES,al),pe===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),me.unbindTexture()},this.initRenderTarget=function(x){Fe.get(x).__webglFramebuffer===void 0&&Ve.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ve.setTextureCube(x,0):x.isData3DTexture?Ve.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ve.setTexture2DArray(x,0):Ve.setTexture2D(x,0),me.unbindTexture()},this.resetState=function(){ee=0,G=0,se=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Fx={type:"change"},Bm={type:"start"},kx={type:"end"},Ed=new as,Ox=new Wn,OR=Math.cos(70*bm.DEG2RAD),rn=new N,Bn=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Um=1e-6,wd=class extends $a{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:hn.PAN},this.touches={ONE:kn.ROTATE,TWO:kn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new jn,this._lastTargetPosition=new N,this._quat=new jn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new go,this._sphericalDelta=new go,this._scale=1,this._panOffset=new N,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new N,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=UR.bind(this),this._onPointerDown=kR.bind(this),this._onPointerUp=BR.bind(this),this._onContextMenu=$R.bind(this),this._onMouseWheel=zR.bind(this),this._onKeyDown=GR.bind(this),this._onTouchStart=WR.bind(this),this._onTouchMove=jR.bind(this),this._onMouseDown=VR.bind(this),this._onMouseMove=HR.bind(this),this._interceptControlDown=qR.bind(this),this._interceptControlUp=XR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ft.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fx),this.update(),this.state=ft.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;rn.copy(t).sub(this.target),rn.applyQuaternion(this._quat),this._spherical.setFromVector3(rn),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Bn:i>Math.PI&&(i-=Bn),r<-Math.PI?r+=Bn:r>Math.PI&&(r-=Bn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(rn.setFromSpherical(this._spherical),rn.applyQuaternion(this._quatInverse),t.copy(this.target).add(rn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=rn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=rn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ed.origin.copy(this.object.position),Ed.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ed.direction))<OR?this.object.lookAt(this.target):(Ox.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ed.intersectPlane(Ox,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Um||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Um||this._lastTargetPosition.distanceToSquared(this.target)>Um?(this.dispatchEvent(Fx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bn/60*this.autoRotateSpeed*e:Bn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){rn.setFromMatrixColumn(t,0),rn.multiplyScalar(-e),this._panOffset.add(rn)}_panUp(e,t){this.screenSpacePanning===!0?rn.setFromMatrixColumn(t,1):(rn.setFromMatrixColumn(t,0),rn.crossVectors(this.object.up,rn)),rn.multiplyScalar(e),this._panOffset.add(rn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;rn.copy(r).sub(this.target);let s=rn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function kR(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function UR(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function BR(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kx),this.state=ft.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function VR(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ft.DOLLY;break;case hn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}break;case hn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(Bm)}function HR(n){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function zR(n){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(n.preventDefault(),this.dispatchEvent(Bm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(kx))}function GR(n){this.enabled!==!1&&this._handleKeyDown(n)}function WR(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case kn.ROTATE:if(this.enableRotate===!1){this.state=ft.NONE;break}this._handleTouchStartRotate(n),this.state=ft.TOUCH_ROTATE;break;case kn.PAN:if(this.enablePan===!1){this.state=ft.NONE;break}this._handleTouchStartPan(n),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case kn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ft.TOUCH_DOLLY_PAN;break;case kn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(Bm)}function jR(n){switch(this._trackPointer(n),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ft.NONE}}function $R(n){this.enabled!==!1&&n.preventDefault()}function qR(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function XR(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var YR=["viewport"],ZR=(n,e)=>e.value,JR=(n,e)=>e.label,KR=(n,e)=>e.id;function QR(n,e){n&1&&(L(0,"span",4),W(1),k()),n&2&&(H(),Ze(" ",e.name," "))}function eN(n,e){if(n&1&&W(0),n&2){let t=_e();Ze(" Placing: ",t.speciesMap[e].name," ")}}function tN(n,e){n&1&&W(0," Moving ")}function nN(n,e){n&1&&W(0," Pan Mode ")}function iN(n,e){n&1&&W(0," Orbit / Move ")}function rN(n,e){n&1&&W(0," Move over the bed to check placement, then click to plant. ")}function sN(n,e){n&1&&W(0," Drag to reposition \u2014 release to drop. ")}function oN(n,e){n&1&&W(0," Drag to pan across the bed (click 3/4 or Top to re-center). ")}function aN(n,e){if(n&1&&W(0),n&2){let t=_e();Tn(" Highlighting ",t.harvestCountInMonth()," plant(s) ready to harvest in ",t.monthName(t.planner.activeMonth()),". ")}}function lN(n,e){n&1&&W(0," Drag to orbit \xB7 Right-drag or \u270B Pan to slide across wide beds \xB7 Tap a plant to move it. ")}function cN(n,e){if(n&1){let t=_t();L(0,"button",34),Me("click",function(){Ae(t);let r=_e();return Re(r.planner.activeBrushSpeciesId.set(null))}),W(1," Cancel "),k()}}function uN(n,e){if(n&1&&(L(0,"div",36),W(1),k()),n&2){let t=e,i=_e();ct(i.status==="great"?"bg-[#e6f7ec]/95 border-[#86d1a0] text-[#14532d]":i.status==="warning"?"bg-[#fdecec]/95 border-[#eb9b9b] text-[#8a2323]":"bg-white/95 border-[#bfd4ee] text-[#1d4273]"),Hn("left",t.x,"px")("top",t.y,"px"),H(),Ze(" ",i.headline," ")}}function dN(n,e){if(n&1&&It(0,uN,2,7,"div",35),n&2){let t,i=_e();bt((t=i.cursorLocalPos())?0:-1,t)}}function hN(n,e){if(n&1){let t=_t();L(0,"div",24),zt(1,"span",37),L(2,"div",38)(3,"span",39),W(4),k(),L(5,"span",40),W(6," \u2725 Drag plant or green base ring to move "),k()(),L(7,"button",41),Me("click",function(){let r=Ae(t),s=_e();return Re(s.zoomPlate.emit(r.spec))}),W(8," Plate "),k(),L(9,"button",42),Me("click",function(){let r=Ae(t),s=_e();return Re(s.planner.removePlant(r.plant.uid))}),W(10," Remove "),k(),L(11,"button",43),Me("click",function(){Ae(t);let r=_e();return Re(r.planner.selectedPlantUid.set(null))}),W(12," \u2715 "),k()()}if(n&2){let t=e;H(),Hn("background-color",t.spec.color),H(3),Ze(" ",t.spec.name," ")}}function fN(n,e){n&1&&(L(0,"div",25)(1,"span",44),W(2," N \u2191 Shade \xB7 S \u2193 Sun "),k()())}function pN(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",45),Me("click",function(){let r=Ae(t).$implicit,s=_e();return Re(s.planner.setPlotShape(r))}),W(2),k()}if(n&2){let t=e.$implicit,i=_e(),r=i.planner.plotShape()===t;H(),ct(r?"bg-[#1b6b43] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),At("title",i.plotShapeMeta[t].note),H(),Ze(" ",i.plotShapeMeta[t].label," ")}}function mN(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",46),Me("click",function(){let r=Ae(t).$implicit,s=_e();return Re(s.planner.groundStyle.set(r))}),zt(2,"span",47),L(3,"span"),W(4),k()()}if(n&2){let t=e.$implicit,i=_e(),r=i.planner.groundStyle()===t;H(),ct(r?"bg-[#14261c] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),At("title",i.groundMeta[t].note),H(),Hn("background-color",i.groundMeta[t].dotHex),H(2),Ft(i.groundMeta[t].label)}}function gN(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",48),Me("click",function(){let r=Ae(t).$implicit,s=_e();return Re(s.planner.maturityYear.set(r.value))}),W(2),k()}if(n&2){let t=e.$implicit,i=_e().planner.maturityYear()===t.value;H(),ct(i?"bg-[#2c5e3f] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),H(),Ze(" ",t.label," ")}}function yN(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",48),Me("click",function(){let r=Ae(t).$implicit,s=_e();return Re(s.planner.activeMonth.set(r.m))}),W(2),k()}if(n&2){let t=e.$implicit,i=_e().planner.activeMonth()===t.m;H(),ct(i?"bg-[#c98b1c] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),H(),Ze(" ",t.label," ")}}function _N(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",51),Me("click",function(){let r=Ae(t).$implicit,s=xr(0),o=_e(2);return Re(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),zt(2,"img",52),L(3,"span"),W(4),k()()}if(n&2){let t=e.$implicit,i=es(_e(2).planner.activeBrushSpeciesId()===t.id);H(),ct(i?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f8faf8] text-[#14261c] border-[#dce4de]"),H(),At("src","assets/side/"+t.id+".png",Ni)("alt",t.name),H(2),Ft(t.name)}}function vN(n,e){if(n&1&&(L(0,"div",33)(1,"span",49),W(2," Add: "),k(),Rt(3,_N,5,6,"button",50,KR),k()),n&2){let t=_e();H(3),Nt(t.planner.availableSpecies())}}var Ux=[{m:null,label:"All"},{m:3,label:"Mar"},{m:4,label:"Apr"},{m:5,label:"May"},{m:6,label:"Jun"},{m:7,label:"Jul"},{m:8,label:"Aug"},{m:9,label:"Sep"},{m:10,label:"Oct"}],Td=class n{planner=it(Sr);speciesMap=Wt;seasonMonths=Ux;groundMeta=R_;groundStyles=["woodchips","meadow","humus","gravel"];plotShapeMeta=da;plotShapes=["circle","row","multi"];maturityYears=[{value:1,label:"Yr 1"},{value:3,label:"Yr 3"},{value:5,label:"Yr 5"},{value:8,label:"Mature"}];zoomPlate=oc();autoRotate=nt(!1);panMode=nt(!1);isFullscreen=nt(!1);draggingUid=nt(null);hoveringSelected=nt(!1);cursorLocalPos=nt(null);hoverYardPos=nt(null);selectedSpec=Gt(()=>{let e=this.planner.selectedPlant();if(!e)return null;let t=Wt[e.speciesId];return t?{plant:e,spec:t}:null});harvestCountInMonth=Gt(()=>{let e=this.planner.activeMonth();return e?this.planner.plants().filter(t=>Wt[t.speciesId]?.harvestMonths.includes(e)).length:0});activeFeedback=Gt(()=>{let e=this.draggingUid();if(e){let r=this.planner.plants().find(s=>s.uid===e);if(r)return this.planner.evaluatePlacement(r.speciesId,r.x,r.y,r.uid)}let t=this.planner.activeBrushSpeciesId(),i=this.hoverYardPos();return t&&i?this.planner.evaluatePlacement(t,i.x,i.y):null});viewportRef;scene;camera;renderer;controls;resizeObserver;animFrameId=0;groundHitMesh;topDiscMat;groundTextureCache=new Map;moveHandleTexture;pedestalGroup=new ii;dynamicGroup=new ii;ghostGroup=new ii;billboards=[];interactiveTargets=[];textureLoader=new Va;textureCache=new Map;raycaster=new ja;pointerNdc=new ge;pointerDownPos={x:0,y:0};initialized=!1;get halfW(){return this.planner.yardWidth*.5}get halfH(){return this.planner.yardHeight*.5}constructor(){ts(()=>{let e=this.planner.plants(),t=this.planner.showSynergies(),i=this.planner.showShade(),r=this.planner.showLabels(),s=this.planner.selectedPlantUid(),o=this.planner.spatialLinks(),a=this.planner.activeMonth();this.planner.plotShape(),this.planner.customWidth(),this.planner.customHeight(),this.planner.maturityYear(),this.initialized&&this.rebuildSceneContents(e,o,t,i,r,s,a)}),ts(()=>{let e=this.planner.plotShape(),t=this.planner.groundStyle();this.planner.customWidth(),this.planner.customHeight(),this.planner.showPath(),this.planner.showNorthWall(),this.initialized&&this.buildTurntablePedestal(e,t)}),ts(()=>{let e=this.autoRotate();this.controls&&(this.controls.autoRotate=e)}),ts(()=>{let e=this.panMode();this.controls&&(this.controls.mouseButtons={LEFT:e?hn.PAN:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:e?hn.ROTATE:hn.PAN},this.controls.touches={ONE:e?kn.PAN:kn.ROTATE,TWO:kn.DOLLY_PAN})}),ts(()=>{let e=this.planner.activeBrushSpeciesId(),t=this.hoverYardPos(),i=this.activeFeedback();this.initialized&&this.updateGhostPreview(e,t,i?.status??"ok")})}onEscapeKey(){this.isFullscreen()&&this.exitFullscreen()}toggleFullscreen(){this.isFullscreen()?this.exitFullscreen():(this.isFullscreen.set(!0),document.documentElement.requestFullscreen?.().catch(()=>{}))}exitFullscreen(){this.isFullscreen.set(!1),document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{})}monthName(e){return Ux.find(t=>t.m===e)?.label??`Month ${e}`}ngAfterViewInit(){this.initThree(),this.scene.add(this.pedestalGroup),this.scene.add(this.dynamicGroup),this.scene.add(this.ghostGroup),this.buildTurntablePedestal(this.planner.plotShape(),this.planner.groundStyle()),this.initialized=!0,this.rebuildSceneContents(this.planner.plants(),this.planner.spatialLinks(),this.planner.showSynergies(),this.planner.showShade(),this.planner.showLabels(),this.planner.selectedPlantUid(),this.planner.activeMonth()),this.animate()}ngOnDestroy(){cancelAnimationFrame(this.animFrameId),this.resizeObserver?.disconnect(),this.controls?.dispose(),this.clearGroup(this.pedestalGroup),this.clearGroup(this.dynamicGroup),this.clearGroup(this.ghostGroup),this.textureCache.forEach(e=>e.dispose()),this.textureCache.clear(),this.groundTextureCache.forEach(e=>e.dispose()),this.groundTextureCache.clear(),this.moveHandleTexture?.dispose(),this.renderer?.dispose()}snapCamera(e){if(!this.camera||!this.controls)return;this.autoRotate.set(!1);let t=this.planner.plotShape()!=="circle";e==="top"?(this.camera.position.set(0,t?15.8:12.8,.01),this.controls.target.set(0,0,0)):(this.camera.position.set(0,t?7.2:6.2,t?12.6:9.6),this.controls.target.set(0,.65,0)),this.controls.update()}onPointerDown(e){if(this.pointerDownPos={x:e.clientX,y:e.clientY},!this.planner.activeBrushSpeciesId()&&this.planner.selectedPlantUid()){let t=this.raycastPlantTarget(e);t&&t===this.planner.selectedPlantUid()&&(this.planner.recordSnapshot(),this.draggingUid.set(t),this.controls.enabled=!1,this.autoRotate.set(!1),e.currentTarget?.setPointerCapture?.(e.pointerId))}}onPointerMove(e){if(!this.initialized)return;let t=this.draggingUid();if(t){this.updateCursorLocalPos(e);let r=this.raycastGround(e);r&&this.planner.movePlant(t,r.x,r.y);return}if(!this.planner.activeBrushSpeciesId()){this.hoverYardPos()!==null&&this.hoverYardPos.set(null),this.cursorLocalPos()!==null&&this.cursorLocalPos.set(null);let r=this.planner.selectedPlantUid();if(r){let s=this.raycastPlantTarget(e);this.hoveringSelected.set(s===r)}else this.hoveringSelected()&&this.hoveringSelected.set(!1);return}this.hoveringSelected()&&this.hoveringSelected.set(!1),this.updateCursorLocalPos(e);let i=this.raycastGround(e);this.hoverYardPos.set(i)}updateCursorLocalPos(e){let t=this.viewportRef.nativeElement.getBoundingClientRect(),i=e.clientX-t.left,r=e.clientY-t.top-18,s=Math.max(150,Math.min(t.width-150,i)),o=Math.max(46,Math.min(t.height-16,r));this.cursorLocalPos.set({x:s,y:o})}onPointerLeave(){this.hoverYardPos.set(null),this.cursorLocalPos.set(null),this.hoveringSelected.set(!1)}onPointerUp(e){if(!this.initialized)return;if(this.draggingUid()){this.draggingUid.set(null),this.cursorLocalPos.set(null),this.controls.enabled=!0;return}if(Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>7)return;let i=this.planner.activeBrushSpeciesId();if(i){let s=this.raycastGround(e);s&&(this.planner.placePlant(i,s.x,s.y,e.shiftKey),this.hoverYardPos.set(null),e.shiftKey||this.cursorLocalPos.set(null));return}let r=this.raycastPlantTarget(e);this.planner.selectedPlantUid.set(r)}initThree(){let e=this.viewportRef.nativeElement,t=e.clientWidth||720,i=e.clientHeight||540;this.scene=new Aa,this.scene.background=new qe(15986660),this.scene.fog=new Ia(15986660,18,36),this.camera=new In(40,t/i,.1,80),this.camera.position.set(0,6.2,9.6),this.renderer=new bd({antialias:!0,alpha:!1}),this.renderer.setSize(t,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Kt,e.appendChild(this.renderer.domElement);let r=new za(16776693,8162414,1.05);this.scene.add(r);let s=new po(16774361,.85);s.position.set(5,11,7),this.scene.add(s);let o=new po(14280949,.35);o.position.set(-7,6,-6),this.scene.add(o),this.controls=new wd(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!0,this.controls.screenSpacePanning=!1,this.controls.panSpeed=.95,this.controls.target.set(0,.65,0),this.controls.minDistance=4,this.controls.maxDistance=24,this.controls.maxPolarAngle=Math.PI/2-.04,this.controls.minPolarAngle=.08,this.controls.autoRotateSpeed=.75,this.controls.mouseButtons={LEFT:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:hn.PAN},this.controls.touches={ONE:kn.ROTATE,TWO:kn.DOLLY_PAN},this.controls.update(),this.resizeObserver=new ResizeObserver(()=>{let a=e.clientWidth,l=e.clientHeight;a>0&&l>0&&(this.camera.aspect=a/l,this.camera.updateProjectionMatrix(),this.renderer.setSize(a,l))}),this.resizeObserver.observe(e)}buildTurntablePedestal(e,t){this.clearGroup(this.pedestalGroup);let i=this.getGroundTexture(t,e);if(this.topDiscMat=new bn({map:i,roughness:.94,metalness:0}),e==="circle"){let s=new et(new or(5.65,72),this.topDiscMat);s.rotation.x=-Math.PI/2,s.position.y=0,this.pedestalGroup.add(s),this.groundHitMesh=s;let o=new et(new Ar(5.65,5.65*.995,.28,72,1,!1),new bn({color:6046771,roughness:.95}));o.position.y=-.145,this.pedestalGroup.add(o);let a=new et(new Ar(5.65*.995,5.65*.97,.48,72,1,!1),new bn({color:9398601,roughness:.95}));a.position.y=-.52,this.pedestalGroup.add(a);let l=new et(new Ar(5.65*.97,5.65*.94,.22,72,1,!1),new bn({color:10791327,roughness:.9}));l.position.y=-.87,this.pedestalGroup.add(l);let c=new et(new Ua(5.65,.045,12,72),new bn({color:8032106,roughness:.85}));c.rotation.x=Math.PI/2,c.position.y=.01,this.pedestalGroup.add(c);let u=new et(new or(5.65*1.06,64),new Qt({color:2897961,transparent:!0,opacity:.12}));u.rotation.x=-Math.PI/2,u.position.y=-1,this.pedestalGroup.add(u)}else{let r=this.planner.yardWidth+.6,s=this.planner.yardHeight+.6,o=new et(new ki(r,s),this.topDiscMat);o.rotation.x=-Math.PI/2,o.position.y=0,this.pedestalGroup.add(o),this.groundHitMesh=o;let a=new et(new On(r,.28,s),new bn({color:6046771,roughness:.95}));a.position.y=-.145,this.pedestalGroup.add(a);let l=new et(new On(r-.08,.48,s-.08),new bn({color:9398601,roughness:.95}));l.position.y=-.52,this.pedestalGroup.add(l);let c=new et(new On(r-.22,.22,s-.22),new bn({color:10791327,roughness:.9}));c.position.y=-.87,this.pedestalGroup.add(c);let u=new bn({color:8021320,roughness:.88}),d=new et(new On(r+.08,.09,.08),u);d.position.set(0,.025,s/2);let h=d.clone();h.position.z=-s/2;let f=new et(new On(.08,.09,s+.08),u);f.position.set(-r/2,.025,0);let m=f.clone();m.position.x=r/2,this.pedestalGroup.add(d,h,f,m);let _=new et(new ki(r+.9,s+.9),new Qt({color:2897961,transparent:!0,opacity:.12}));_.rotation.x=-Math.PI/2,_.position.y=-1,this.pedestalGroup.add(_)}if(this.planner.showPath()){let r=new bn({color:13222578,roughness:.92}),s=e==="row"?5:7,o=e==="circle"?4.8:this.halfH-.15,a=e==="row"?-.4:.6;for(let l=0;l<s;l++){let c=l/Math.max(1,s-1),u=o+(a-o)*c,d=Math.sin(c*Math.PI*1.1)*.55,h=.24+l%2*.05,f=new et(new Ar(h,h*1.06,.05,10),r);f.position.set(d,.025,u),f.scale.set(1.2,1,.85),f.rotation.y=l*.6,this.pedestalGroup.add(f)}}if(this.planner.showNorthWall()){let r=new bn({color:7296829,roughness:.9}),s=new bn({color:9072464,roughness:.88}),o=e==="circle"?7.6:this.planner.yardWidth+.2,a=e==="circle"?-4.35:-this.halfH-.22,l=Math.max(4,Math.round(o/1.8)+1);for(let c=0;c<l;c++){let u=-o/2+c/(l-1)*o,d=new et(new On(.14,1.85,.14),r);d.position.set(u,.92,a),this.pedestalGroup.add(d)}for(let c of[.42,.96,1.5]){let u=new et(new On(o,.16,.06),s);u.position.set(0,c,a),this.pedestalGroup.add(u)}}}getGroundTexture(e,t){let i=`${e}_${t}_${this.planner.yardWidth}x${this.planner.yardHeight}`,r=this.groundTextureCache.get(i);if(r)return r;let s=1024,o=document.createElement("canvas");o.width=s,o.height=s;let a=o.getContext("2d"),l=s/2,c=s/2,u=e==="woodchips"?11:e==="meadow"?29:e==="humus"?47:73,d=()=>(u=(u*1664525+1013904223)%4294967296,u/4294967296),h=a.createRadialGradient(l,c,40,l,c,s*.52);e==="woodchips"?(h.addColorStop(0,"#e3d4bc"),h.addColorStop(.55,"#d5c1a3"),h.addColorStop(1,"#c3ad8c")):e==="meadow"?(h.addColorStop(0,"#e2edd4"),h.addColorStop(.55,"#d3e3c1"),h.addColorStop(1,"#bdd3a7")):e==="humus"?(h.addColorStop(0,"#c8bcab"),h.addColorStop(.55,"#b6a591"),h.addColorStop(1,"#9d8a74")):(h.addColorStop(0,"#efe8d8"),h.addColorStop(.55,"#e3d9c5"),h.addColorStop(1,"#d3c5ad")),a.fillStyle=h,a.fillRect(0,0,s,s);for(let S=0;S<48;S++){let T=d()*Math.PI*2,w=Math.sqrt(d())*(s*.46),y=l+Math.cos(T)*w,b=c+Math.sin(T)*w,P=38+d()*90,I=a.createRadialGradient(y,b,4,y,b,P);e==="woodchips"?I.addColorStop(0,S%2===0?"rgba(148, 108, 66, 0.12)":"rgba(232, 212, 178, 0.14)"):e==="meadow"?I.addColorStop(0,S%2===0?"rgba(116, 158, 96, 0.13)":"rgba(232, 224, 176, 0.13)"):e==="humus"?I.addColorStop(0,S%2===0?"rgba(92, 68, 48, 0.16)":"rgba(110, 128, 92, 0.11)"):I.addColorStop(0,S%2===0?"rgba(186, 156, 118, 0.13)":"rgba(255, 248, 232, 0.16)"),I.addColorStop(1,"rgba(255, 255, 255, 0)"),a.fillStyle=I,a.beginPath(),a.arc(y,b,P,0,Math.PI*2),a.fill()}let f=256,m=document.createElement("canvas");m.width=f,m.height=f;let _=m.getContext("2d"),p=(S,T,w)=>{for(let y of[-f,0,f])for(let b of[-f,0,f]){let P=S+y,I=T+b;P>=-16&&P<=f+16&&I>=-16&&I<=f+16&&w(P,I)}};if(e==="woodchips"){let S=["#b99468","#a67f53","#caa97e","#8e6b47","#d8be96","#7d5f41","#c19f74"];for(let T=0;T<620;T++){let w=d()*f,y=d()*f,b=3.5+d()*5.8,P=1.6+d()*2.4,I=d()*Math.PI,F=S[Math.floor(d()*S.length)],U=.42+d()*.36;p(w,y,(q,R)=>{_.save(),_.translate(q,R),_.rotate(I),_.fillStyle=F,_.globalAlpha=U,_.beginPath(),_.roundRect(-b/2,-P/2,b,P,1),_.fill(),_.strokeStyle="rgba(72, 48, 28, 0.28)",_.lineWidth=.55,_.stroke(),_.restore()})}}else if(e==="meadow"){for(let S=0;S<520;S++){let T=d()*f,w=d()*f,y=4+d()*4.5,b=(d()-.5)*3,P=S%3===0?"rgba(74, 114, 60, 0.40)":S%3===1?"rgba(104, 146, 78, 0.36)":"rgba(132, 168, 94, 0.34)";p(T,w,(I,F)=>{_.strokeStyle=P,_.lineWidth=.9;for(let U=-1;U<=1;U++)_.beginPath(),_.moveTo(I,F),_.quadraticCurveTo(I+U*1.6,F-y*.55,I+U*2.6+b,F-y),_.stroke()})}for(let S=0;S<75;S++){let T=d()*f,w=d()*f,y=.9+d()*1.1,b=S%4===0?"rgba(244, 210, 102, 0.72)":"rgba(255, 253, 244, 0.78)";p(T,w,(P,I)=>{_.fillStyle=b,_.beginPath(),_.arc(P,I,y,0,Math.PI*2),_.fill()})}}else if(e==="humus"){for(let S=0;S<950;S++){let T=d()*f,w=d()*f,y=.7+d()*1.7,b=S%3===0?"rgba(66, 46, 32, 0.38)":S%3===1?"rgba(98, 72, 48, 0.32)":"rgba(154, 134, 108, 0.28)";p(T,w,(P,I)=>{_.fillStyle=b,_.beginPath(),_.arc(P,I,y,0,Math.PI*2),_.fill()})}for(let S=0;S<120;S++){let T=d()*f,w=d()*f,y=2.6+d()*2.6,b=1.2+d()*1.3,P=d()*Math.PI*2,I=S%2===0?"rgba(142, 96, 54, 0.36)":"rgba(108, 128, 76, 0.32)";p(T,w,(F,U)=>{_.save(),_.translate(F,U),_.rotate(P),_.fillStyle=I,_.beginPath(),_.ellipse(0,0,y,b,0,0,Math.PI*2),_.fill(),_.restore()})}}else{let S=["#dfd4be","#cfc1a6","#c5ae8d","#ebe3d3","#b89f7d","#c9997b"];for(let T=0;T<720;T++){let w=d()*f,y=d()*f,b=1.3+d()*2.4,P=1+d()*1.9,I=d()*Math.PI,F=S[Math.floor(d()*S.length)],U=.58+d()*.32;p(w,y,(q,R)=>{_.save(),_.translate(q,R),_.rotate(I),_.fillStyle=F,_.globalAlpha=U,_.beginPath(),_.ellipse(0,0,b,P,0,0,Math.PI*2),_.fill(),_.strokeStyle="rgba(98, 80, 56, 0.28)",_.lineWidth=.5,_.stroke(),_.restore()})}}let g=a.createPattern(m,"repeat");g&&(a.fillStyle=g,a.fillRect(0,0,s,s));let M=e==="humus"?"rgba(255, 250, 240, 0.22)":"rgba(54, 78, 56, 0.20)";if(a.strokeStyle=M,a.lineWidth=1.5,t==="circle"){let S=s/11.3;for(let T=1;T<=5;T++)a.setLineDash(T===2||T===4?[]:[8,8]),a.beginPath(),a.arc(l,c,T*S,0,Math.PI*2),a.stroke();a.setLineDash([]),a.beginPath(),a.moveTo(l,36),a.lineTo(l,s-36),a.moveTo(36,c),a.lineTo(s-36,c),a.stroke()}else{let S=this.planner.yardWidth,T=this.planner.yardHeight,w=s/(S+.6),y=s/(T+.6);for(let b=1;b<S;b++){let P=(b+.3)*w;a.beginPath(),a.moveTo(P,0),a.lineTo(P,s),a.stroke()}for(let b=1;b<T;b++){let P=(b+.3)*y;a.beginPath(),a.moveTo(0,P),a.lineTo(s,P),a.stroke()}}a.fillStyle=e==="humus"?"rgba(255, 250, 240, 0.72)":"rgba(34, 62, 44, 0.62)",a.font="bold 28px monospace",a.textAlign="center",a.textBaseline="middle",a.fillText("N \xB7 COOL SHADE",l,42),a.fillText("S \xB7 FULL SUN",l,s-42),a.fillText("W",44,c),a.fillText("E",s-44,c);let C=new ls(o);return C.colorSpace=Kt,C.anisotropy=4,this.groundTextureCache.set(i,C),C}rebuildSceneContents(e,t,i,r,s,o,a){this.clearGroup(this.dynamicGroup),this.billboards=[],this.interactiveTargets=[];let l=new Map;for(let c of e)l.set(c.uid,c);for(let c of e){let u=Wt[c.speciesId];if(!u)continue;let d=c.x-this.halfW,h=c.y-this.halfH;if(u.layer<=2){let f=new et(new ar(u.radiusMeters*.78,u.radiusMeters*1.18,56),new Qt({color:2789720,transparent:!0,opacity:.16,side:en,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(d,.012,h),this.dynamicGroup.add(f);let m=new et(new ar(u.radiusMeters-.02,u.radiusMeters+.02,56),new Qt({color:1800774,transparent:!0,opacity:.45,side:en,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.position.set(d,.015,h),this.dynamicGroup.add(m);let _=new et(new ar(.56,.61,40),new Qt({color:12736831,transparent:!0,opacity:.35,side:en,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(d,.016,h),this.dynamicGroup.add(_),this.addUndergroundRoots(d,h,u.radiusMeters)}if(r&&u.castsShade){let f=this.planner.getMaturityScale(u.layer),m=u.radiusMeters*f,_=new or(m*.95,40),p=new Qt({color:3889264,transparent:!0,opacity:.16,depthWrite:!1}),g=new et(_,p);g.rotation.x=-Math.PI/2,g.scale.set(1,1.25,1),g.position.set(d,.01,h-m*.72),this.dynamicGroup.add(g)}}for(let c of e){let u=Wt[c.speciesId];if(!u)continue;let d=c.x-this.halfW,h=c.y-this.halfH,f=c.uid===o,m=a!==null&&u.harvestMonths.includes(a),_=a!==null&&!m,p=this.getBillboardHeight(u)*this.planner.getMaturityScale(u.layer),g=new ii;g.position.set(d,0,h);let M=new et(new or(Math.max(.28,p*.24),28),new Qt({color:2504742,transparent:!0,opacity:_?.08:.18,depthWrite:!1}));if(M.rotation.x=-Math.PI/2,M.position.y=.009,g.add(M),m){let b=new et(new ar(Math.max(.32,p*.25),Math.max(.48,p*.34),36),new Qt({color:14261030,transparent:!0,opacity:.85,side:en,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.y=.02,g.add(b)}if(f){let b=Math.max(.56,Math.min(.95,p*.34)),P=new et(new or(b,40),new Qt({map:this.getMoveHandleTexture(),transparent:!0,opacity:.96,side:en,depthWrite:!1}));P.rotation.x=-Math.PI/2,P.position.y=.026,P.userData.uid=c.uid,g.add(P),this.interactiveTargets.push(P)}let C=this.getSpeciesTexture(u.id),S=new Qt({map:C,transparent:!0,opacity:_?.36:1,alphaTest:_?.05:.18,side:en}),T=new ki(p,p),w=new et(T,S);w.position.y=p*.5,w.userData.uid=c.uid,g.add(w),this.interactiveTargets.push(w);let y=null;if(s||f){let b=m?`\u2726 ${u.name}`:u.name;y=this.createLabelSprite(b,f,m,_),y.position.y=p+.26,y.userData.uid=c.uid,g.add(y),this.interactiveTargets.push(y)}this.dynamicGroup.add(g),this.billboards.push({uid:c.uid,group:g,card:w,label:y,worldX:d,worldZ:h})}if(i){let c=new Set;for(let u of t){let d=l.get(u.fromUid),h=l.get(u.toUid);if(!d||!h||d.uid===h.uid)continue;let f=[d.uid,h.uid,u.kind].sort().join(":");if(c.has(f))continue;c.add(f);let m=d.x-this.halfW,_=d.y-this.halfH,p=h.x-this.halfW,g=h.y-this.halfH,M=Math.hypot(p-m,g-_),C=new N(m,.25,_),S=new N(p,.25,g),T=new N((m+p)*.5,Math.min(2.1,.45+M*.28),(_+g)*.5),w=new Rr(C,T,S),y=new fo(w,24,u.kind==="warning"?.022:.018,6,!1),b=new Qt({color:u.kind==="warning"?14239816:1804882,transparent:!0,opacity:u.kind==="warning"?.85:.65});this.dynamicGroup.add(new et(y,b))}}}addUndergroundRoots(e,t,i){let r=new Qt({color:13212770,transparent:!0,opacity:.42});for(let s=0;s<4;s++){let o=s*Math.PI/2+.4,a=Math.min(i*.85,1.5),l=new Rr(new N(e,-.05,t),new N(e+Math.cos(o)*a*.5,-.35,t+Math.sin(o)*a*.5),new N(e+Math.cos(o)*a,-.62,t+Math.sin(o)*a)),c=new et(new fo(l,10,.018,5,!1),r);this.dynamicGroup.add(c)}}updateGhostPreview(e,t,i){if(this.clearGroup(this.ghostGroup),!e||!t)return;let r=Wt[e];if(!r)return;let s=t.x-this.halfW,o=t.y-this.halfH,a=this.getBillboardHeight(r),l=i==="great"?1483594:i==="warning"?14427686:2450411,c=new et(new ar(Math.max(.28,r.radiusMeters*.55),Math.max(.35,r.radiusMeters*.62),36),new Qt({color:l,transparent:!0,opacity:.78,side:en,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(s,.025,o),this.ghostGroup.add(c);let u=this.getSpeciesTexture(r.id),d=new et(new ki(a,a),new Qt({map:u,transparent:!0,opacity:.62,alphaTest:.15,side:en,depthWrite:!1}));d.position.set(s,a*.5,o),d.userData.isGhostCard=!0,this.ghostGroup.add(d)}getBillboardHeight(e){switch(e.layer){case 1:return 3.4;case 2:return 2.35;case 3:return 1.75;case 7:return 2.25;case 4:return 1.05;default:return .72}}getSpeciesTexture(e){let t=this.textureCache.get(e);if(t)return t;let i=this.textureLoader.load(`assets/side/${e}.png`);return i.colorSpace=Kt,i.anisotropy=4,this.textureCache.set(e,i),i}createLabelSprite(e,t,i=!1,r=!1){let s=document.createElement("canvas"),o=s.getContext("2d"),a="600 28px system-ui, -apple-system, sans-serif";o.font=a;let l=Math.ceil(o.measureText(e).width),u=Math.max(96,l+22*2),d=48;s.width=u,s.height=d,o.font=a,o.fillStyle=t?"#14261c":i?"#fff8e6":"rgba(255, 255, 255, 0.92)",o.strokeStyle=t?"#1b6b43":i?"#d99b26":"#c6d4ca",o.lineWidth=3;let h=22;o.beginPath(),o.moveTo(h,2),o.lineTo(u-h,2),o.quadraticCurveTo(u-2,2,u-2,h),o.lineTo(u-2,d-h),o.quadraticCurveTo(u-2,d-2,u-h,d-2),o.lineTo(h,d-2),o.quadraticCurveTo(2,d-2,2,d-h),o.lineTo(2,h),o.quadraticCurveTo(2,2,h,2),o.closePath(),o.fill(),o.stroke(),o.fillStyle=t?"#ffffff":i?"#8a5808":"#14261c",o.textAlign="center",o.textBaseline="middle",o.fillText(e,u/2,d/2+1);let f=new ls(s);f.colorSpace=Kt;let m=new uo({map:f,transparent:!0,opacity:r?.35:1,depthTest:!1}),_=new ho(m);_.renderOrder=999;let p=.28;return _.scale.set(u/d*p,p,1),_}getMoveHandleTexture(){if(this.moveHandleTexture)return this.moveHandleTexture;let e=256,t=document.createElement("canvas");t.width=e,t.height=e;let i=t.getContext("2d"),r=e/2,s=e/2;i.fillStyle="rgba(27, 107, 67, 0.20)",i.beginPath(),i.arc(r,s,104,0,Math.PI*2),i.fill(),i.strokeStyle="#1b6b43",i.lineWidth=7,i.setLineDash([18,12]),i.beginPath(),i.arc(r,s,104,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle="rgba(255, 255, 255, 0.92)",i.lineWidth=3.5,i.beginPath(),i.arc(r,s,88,0,Math.PI*2),i.stroke();let o=l=>{i.save(),i.translate(r,s),i.rotate(l),i.fillStyle="#1b6b43",i.strokeStyle="#ffffff",i.lineWidth=3,i.beginPath(),i.moveTo(0,-124),i.lineTo(-14,-104),i.lineTo(14,-104),i.closePath(),i.fill(),i.stroke(),i.restore()};o(0),o(Math.PI/2),o(Math.PI),o(-Math.PI/2);let a=new ls(t);return a.colorSpace=Kt,this.moveHandleTexture=a,a}raycastPlantTarget(e){this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.raycaster.intersectObjects(this.interactiveTargets,!1);return t.length>0?t[0].object.userData.uid??null:null}raycastGround(e){this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.raycaster.intersectObject(this.groundHitMesh,!1);if(t.length===0)return null;let i=t[0].point,r=Math.max(.5,Math.min(this.planner.yardWidth-.5,i.x+this.halfW)),s=Math.max(.5,Math.min(this.planner.yardHeight-.5,i.z+this.halfH));return{x:r,y:s}}updatePointerNdc(e){let t=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-((e.clientY-t.top)/t.height)*2+1}clearGroup(e){for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.traverse(i=>{i.geometry&&i.geometry.dispose();let r=i.material;Array.isArray(r)?r.forEach(s=>s.dispose()):r&&(i instanceof ho&&r.map&&r.map?.dispose(),r.dispose())})}}animate=()=>{this.animFrameId=requestAnimationFrame(this.animate),this.controls.update();let e=this.halfW+.5,t=this.halfH+.5,i=Math.max(-e,Math.min(e,this.controls.target.x)),r=Math.max(-t,Math.min(t,this.controls.target.z));if(i!==this.controls.target.x||r!==this.controls.target.z){let a=i-this.controls.target.x,l=r-this.controls.target.z;this.controls.target.x=i,this.controls.target.z=r,this.camera.position.x+=a,this.camera.position.z+=l}let s=this.camera.position.x,o=this.camera.position.z;for(let a of this.billboards)a.card.rotation.y=Math.atan2(s-a.worldX,o-a.worldZ);for(let a of this.ghostGroup.children)a.userData.isGhostCard&&(a.rotation.y=Math.atan2(s-a.position.x,o-a.position.z));this.renderer.render(this.scene,this.camera)};static \u0275fac=function(t){return new(t||n)};static \u0275cmp=Ps({type:n,selectors:[["app-guild-turntable-3d"]],viewQuery:function(t,i){if(t&1&&u_(YR,7),t&2){let r;d_(r=h_())&&(i.viewportRef=r.first)}},hostBindings:function(t,i){t&1&&Me("keydown.escape",function(){return i.onEscapeKey()},!1,ta)},outputs:{zoomPlate:"zoomPlate"},decls:77,vars:45,consts:[["viewport",""],[1,"px-3","sm:px-4","py-2","border-b","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-1.5","text-xs","shrink-0"],[1,"flex","items-center","gap-2","min-w-0"],[1,"font-mono","text-[11px]","font-semibold","text-[#1b6b43]","shrink-0"],[1,"hidden","sm:inline-block","truncate","text-[11px]","font-medium","text-[#2c4637]","bg-[#eaf4ee]","px-2","py-0.5","rounded-full","border","border-[#cde2d4]"],[1,"flex","flex-wrap","items-center","gap-1"],["type","button","title","Undo (Ctrl+Z)",1,"px-2","py-1","rounded-lg","font-medium","border","bg-white","text-[#2b4234]","border-[#dce4de]","hover:bg-[#f4f7f5]","disabled:opacity-35","transition-colors","text-[11px]",3,"click","disabled"],["type","button","title","Redo (Ctrl+Shift+Z)",1,"px-2","py-1","rounded-lg","font-medium","border","bg-white","text-[#2b4234]","border-[#dce4de]","hover:bg-[#f4f7f5]","disabled:opacity-35","transition-colors","text-[11px]",3,"click","disabled"],["type","button","title","Switch primary drag between Orbit and Pan across wide plots (or right-click drag / two-finger drag anytime)",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","font-medium","border","bg-white","text-[#56695d]","border-[#dce4de]","hover:bg-[#f4f7f5]","transition-colors","text-[11px]",3,"click"],["type","button","title","Show or hide plant name labels (selected plant always shows its label)",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button","title","Show a stepping-stone harvest access path",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button","title","Show a timber windbreak fence/wall along the North edge",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2.5","py-1","rounded-lg","font-semibold","border","transition-colors","text-[11px]",3,"click","title"],[1,"px-3","sm:px-4","h-9","border-b","text-xs","font-medium","flex","flex-nowrap","items-center","justify-between","gap-2","transition-colors","shrink-0","overflow-hidden"],[1,"flex","items-center","gap-2","min-w-0","flex-1","overflow-hidden"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded","font-semibold","shrink-0"],[1,"truncate"],["type","button",1,"px-2.5","py-0.5","rounded-md","bg-white/90","border","border-[#c9d7cd]","text-[11px]","font-semibold","text-[#14261c]","hover:bg-white","shrink-0"],[1,"relative","w-full","bg-[#f3efe4]","select-none","overflow-hidden"],[1,"w-full","h-full","touch-none",3,"pointerdown","pointermove","pointerup","pointercancel","pointerleave"],[1,"pointer-events-none","absolute","top-2.5","right-2.5","flex","items-center","gap-1.5","text-[11px]"],[1,"px-2.5","py-1","rounded-full","bg-white/90","backdrop-blur-sm","border","border-[#dce4de]","text-[#1b6b43]","font-mono","font-bold","shadow-sm"],[1,"absolute","bottom-3","left-1/2","-translate-x-1/2","z-10","max-w-[94%]","flex","items-center","gap-2","px-3","py-1.5","rounded-2xl","bg-white/95","backdrop-blur-md","border","border-[#cddad0]","shadow-md","text-xs"],[1,"pointer-events-none","absolute","bottom-2.5","left-2.5","flex","flex-wrap","items-center","gap-1.5","text-[10px]","sm:text-[11px]"],[1,"px-3","py-2","border-t","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-2","shrink-0"],[1,"flex","items-center","gap-1","overflow-x-auto"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold","shrink-0"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"title","class"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0","flex","items-center","gap-1",3,"title","class"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"class"],[1,"flex","items-center","gap-1"],[1,"px-3","py-2","border-t","border-[#dce4de]","bg-white/95","flex","items-center","gap-2","overflow-x-auto","shrink-0"],["type","button",1,"px-2.5","py-0.5","rounded-md","bg-white/90","border","border-[#c9d7cd]","text-[11px]","font-semibold","text-[#14261c]","hover:bg-white","shrink-0",3,"click"],[1,"pointer-events-none","absolute","z-30","-translate-x-1/2","-translate-y-full","px-3","py-1.5","rounded-xl","border","shadow-lg","text-xs","font-semibold","max-w-[280px]","sm:max-w-[340px]","leading-snug","backdrop-blur-md","transition-colors",3,"left","top","class"],[1,"pointer-events-none","absolute","z-30","-translate-x-1/2","-translate-y-full","px-3","py-1.5","rounded-xl","border","shadow-lg","text-xs","font-semibold","max-w-[280px]","sm:max-w-[340px]","leading-snug","backdrop-blur-md","transition-colors"],[1,"w-2.5","h-2.5","rounded-full","shrink-0"],[1,"min-w-0"],[1,"font-display","font-bold","text-[#14261c]","truncate","block","leading-tight"],[1,"text-[10px]","text-[#1b6b43]","font-medium","block","leading-tight"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#f3eee2]","hover:bg-[#eae2d0]","text-[#3a3326]","font-semibold","text-[11px]","shrink-0","transition-colors",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#fceaea]","hover:bg-[#f7d8d8]","text-[#9b2626]","font-semibold","text-[11px]","shrink-0","transition-colors",3,"click"],["type","button","aria-label","Deselect plant",1,"px-1.5","py-1","rounded-lg","text-[#56695d]","hover:bg-[#eef3ef]","text-[11px]","shrink-0",3,"click"],[1,"px-2.5","py-1","rounded-full","bg-white/85","backdrop-blur-sm","border","border-[#dce4de]","text-[#294234]","font-mono"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"click","title"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0","flex","items-center","gap-1",3,"click","title"],[1,"w-2","h-2","rounded-full","border","border-black/15","shrink-0"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"click"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#1b6b43]","font-semibold","shrink-0"],["type","button",1,"shrink-0","flex","items-center","gap-1.5","px-2","py-1","rounded-xl","border","text-[11px]","font-semibold","transition-all",3,"class"],["type","button",1,"shrink-0","flex","items-center","gap-1.5","px-2","py-1","rounded-xl","border","text-[11px]","font-semibold","transition-all",3,"click"],[1,"w-5","h-5","object-contain",3,"src","alt"]],template:function(t,i){if(t&1){let r=_t();L(0,"div")(1,"div",1)(2,"div",2)(3,"span",3),W(4," 3D Turntable "),k(),It(5,QR,2,1,"span",4),k(),L(6,"div",5)(7,"button",6),Me("click",function(){return Ae(r),Re(i.planner.undo())}),W(8," \u21B6 "),k(),L(9,"button",7),Me("click",function(){return Ae(r),Re(i.planner.redo())}),W(10," \u21B7 "),k(),L(11,"button",8),Me("click",function(){return Ae(r),Re(i.panMode.set(!i.panMode()))}),W(12),k(),L(13,"button",9),Me("click",function(){return Ae(r),Re(i.autoRotate.set(!i.autoRotate()))}),W(14," \u27F3 Spin "),k(),L(15,"button",10),Me("click",function(){return Ae(r),Re(i.snapCamera("diorama"))}),W(16," 3/4 "),k(),L(17,"button",10),Me("click",function(){return Ae(r),Re(i.snapCamera("top"))}),W(18," Top "),k(),L(19,"button",9),Me("click",function(){return Ae(r),Re(i.planner.showShade.set(!i.planner.showShade()))}),W(20," Shade "),k(),L(21,"button",9),Me("click",function(){return Ae(r),Re(i.planner.showSynergies.set(!i.planner.showSynergies()))}),W(22," Links "),k(),L(23,"button",11),Me("click",function(){return Ae(r),Re(i.planner.showLabels.set(!i.planner.showLabels()))}),W(24," Labels "),k(),L(25,"button",12),Me("click",function(){return Ae(r),Re(i.planner.showPath.set(!i.planner.showPath()))}),W(26," Path "),k(),L(27,"button",13),Me("click",function(){return Ae(r),Re(i.planner.showNorthWall.set(!i.planner.showNorthWall()))}),W(28," Wall "),k(),L(29,"button",14),Me("click",function(){return Ae(r),Re(i.toggleFullscreen())}),W(30),k()()(),L(31,"div",15)(32,"div",16)(33,"span",17),It(34,eN,1,1)(35,tN,1,0)(36,nN,1,0)(37,iN,1,0),k(),L(38,"span",18),It(39,rN,1,0)(40,sN,1,0)(41,oN,1,0)(42,aN,1,2)(43,lN,1,0),k()(),It(44,cN,2,0,"button",19),k(),L(45,"div",20)(46,"div",21,0),Me("pointerdown",function(o){return Ae(r),Re(i.onPointerDown(o))})("pointermove",function(o){return Ae(r),Re(i.onPointerMove(o))})("pointerup",function(o){return Ae(r),Re(i.onPointerUp(o))})("pointercancel",function(o){return Ae(r),Re(i.onPointerUp(o))})("pointerleave",function(){return Ae(r),Re(i.onPointerLeave())}),k(),It(48,dN,1,1),L(49,"div",22)(50,"span",23),W(51),k()(),It(52,hN,13,3,"div",24)(53,fN,3,0,"div",25),k(),L(54,"div",26)(55,"div",27)(56,"span",28),W(57," Shape: "),k(),Rt(58,pN,3,4,"button",29,Pi),k(),L(60,"div",27)(61,"span",28),W(62," Ground: "),k(),Rt(63,mN,5,6,"button",30,Pi),k(),L(65,"div",27)(66,"span",28),W(67," Growth: "),k(),Rt(68,gN,3,3,"button",31,ZR),k(),L(70,"div",27)(71,"span",28),W(72," Harvest: "),k(),L(73,"div",32),Rt(74,yN,3,3,"button",31,JR),k()()(),It(76,vN,5,0,"div",33),k()}if(t&2){let r,s,o,a;ct(i.isFullscreen()?"fixed inset-0 z-[80] h-[100dvh] w-screen bg-[#f3efe4] flex flex-col overflow-hidden":"studio-panel overflow-hidden flex flex-col"),H(5),bt((r=i.planner.activePreset())?5:-1,r),H(2),At("disabled",!i.planner.canUndo()),H(2),At("disabled",!i.planner.canRedo()),H(2),ct(i.panMode()?"bg-[#14261c] text-white border-[#14261c]":"bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5]"),H(),Ze(" ",i.panMode()?"\u270B Panning":"\u270B Pan"," "),H(),ct(i.autoRotate()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),H(6),ct(i.planner.showShade()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),H(2),ct(i.planner.showSynergies()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),H(2),ct(i.planner.showLabels()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),H(2),ct(i.planner.showPath()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),H(2),ct(i.planner.showNorthWall()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),H(2),ct(i.isFullscreen()?"bg-[#14261c] text-white border-[#14261c]":"bg-[#eaf4ee] text-[#145334] border-[#b7d9c4] hover:bg-[#dcf0e4]"),At("title",i.isFullscreen()?"Exit fullscreen":"Expand fullscreen (great on mobile)"),H(),Ze(" ",i.isFullscreen()?"\u2715 Exit":"\u26F6 Full"," "),H(),ct(i.planner.activeBrushSpeciesId()?"bg-[#eef5ff] border-[#c4daf7] text-[#1d4273]":i.draggingUid()?"bg-[#e6f2ff] border-[#bdd7f5] text-[#1d4273]":"bg-[#f4f7f4] border-[#e5ebe6] text-[#45594d]"),H(2),ct(i.planner.activeBrushSpeciesId()?"bg-[#1b6b43] text-white":i.draggingUid()?"bg-[#1d4273] text-white":i.panMode()?"bg-[#14261c] text-white":"bg-[#dfe7e1] text-[#263d30]"),H(),bt((s=i.planner.activeBrushSpeciesId())?34:i.draggingUid()?35:i.panMode()?36:37,s),H(5),bt(i.planner.activeBrushSpeciesId()?39:i.draggingUid()?40:i.panMode()?41:i.planner.activeMonth()?42:43),H(5),bt(i.planner.activeBrushSpeciesId()?44:-1),H(),ct(i.isFullscreen()?"flex-1 min-h-0":"h-[52vh] min-h-[360px] max-h-[680px] lg:h-[600px] 2xl:h-[680px]"),H(),Jf("cursor-crosshair",!!i.planner.activeBrushSpeciesId())("cursor-grabbing",!!i.draggingUid())("cursor-move",!i.planner.activeBrushSpeciesId()&&!i.draggingUid()&&i.hoveringSelected())("cursor-grab",!i.planner.activeBrushSpeciesId()&&!i.draggingUid()&&!i.hoveringSelected()),H(2),bt((o=i.activeFeedback())?48:-1,o),H(3),Ze(" Score ",i.planner.guildScore(),"/100 "),H(),bt((a=i.selectedSpec())?52:53,a),H(6),Nt(i.plotShapes),H(5),Nt(i.groundStyles),H(5),Nt(i.maturityYears),H(6),Nt(i.seasonMonths),H(2),bt(i.isFullscreen()?76:-1)}},dependencies:[br],encapsulation:2})};var xN=(n,e)=>e.label;function bN(n,e){if(n&1){let t=_t();L(0,"div",25)(1,"button",26),Me("click",function(){Ae(t),_e();let r=xr(0),s=_e();return Re(s.zoomPlate.emit(r))}),zt(2,"img",27),L(3,"span",28),W(4," Zoom "),k()(),L(5,"div",29)(6,"div")(7,"div",30),W(8),k(),L(9,"h3",31),W(10),k(),L(11,"p",32),W(12),k(),L(13,"div",33)(14,"span",34),W(15),k(),L(16,"span",35),W(17),k()()(),L(18,"button",36),Me("click",function(){Ae(t);let r=_e(),s=_e();return Re(s.planner.removePlant(r.uid))}),W(19," Remove "),k()()()}if(n&2){_e();let t=xr(0),i=_e();Hn("border-left-color",t.color),H(),At("title","Click to enlarge botanical plate of "+t.name),H(),At("src","assets/botanicals/"+t.id+".jpg",Ni)("alt","Botanical illustration of "+t.name),H(6),Tn(" Selected \xB7 L",t.layer," ",t.layerLabel," "),H(2),Ft(t.name),H(2),Ft(t.shortNote),H(3),Ze(" Mature width: ",i.planner.formatLength(t.radiusMeters*2)," "),H(2),Ze(" Prefers: ",t.sunNeed," sun ")}}function SN(n,e){if(n&1&&(Cn(0),It(1,bN,20,11,"div",24)),n&2){let t=es(_e().speciesMap[e.speciesId]);H(),bt(t?1:-1)}}function MN(n,e){if(n&1&&(Cn(0),L(1,"div",37),zt(2,"span",38),L(3,"span",39),W(4),k()()),n&2){let t=e.$implicit,i=_e(),r=i.planner.coveredFunctions().has(t);H(),ct(r?"bg-[#eaf5ee] border-[#b7dec5] text-[#14472c] font-medium":"bg-[#f8faf8] border-[#e4ebe6] text-[#7a8c81]"),H(),Hn("background-color",r?i.fnMeta[t].color:"#cbd6ce"),H(2),Ft(i.fnMeta[t].label)}}function EN(n,e){if(n&1&&(L(0,"div",18),zt(1,"div",40),L(2,"span",16),W(3),k()()),n&2){let t=e.$implicit,i=e.$index,r=_e();H(),ct(t>0?"bg-[#1b6b43]":"bg-[#e6ede7]"),Hn("height",r.barHeight(t),"%"),At("title",t+" harvestable species"),H(2),Ft(r.monthLabels[i])}}function wN(n,e){if(n&1&&(L(0,"div",41),W(1),k()),n&2){let t=e.$implicit;H(),Ze(" \u26A0 ",t.label," ")}}function TN(n,e){if(n&1&&(L(0,"div",21),Rt(1,wN,2,1,"div",41,xN),k()),n&2){let t=_e();H(),Nt(t.warnings())}}function CN(n,e){n&1&&(L(0,"p",22),W(1," Place nitrogen fixers, comfrey, or aromatic herbs near canopy trees to activate guild synergies. "),k())}function DN(n,e){if(n&1&&(L(0,"li",42),W(1),k()),n&2){let t=e.$implicit;H(),Ze(" \u2713 ",t.label," ")}}function IN(n,e){if(n&1&&(L(0,"ul",23),Rt(1,DN,2,1,"li",42,na),k()),n&2){let t=_e();H(),Nt(t.synergies())}}var Cd=class n{planner=it(Sr);zoomPlate=oc();speciesMap=Wt;fnMeta=P_;monthLabels=F_;allFunctions=["canopy","nitrogen-fixer","accumulator","pollinator","mulch","pest-confuser"];synergies=Gt(()=>this.planner.spatialLinks().filter(e=>e.kind==="synergy"));warnings=Gt(()=>this.planner.spatialLinks().filter(e=>e.kind==="warning"));barHeight(e){if(e===0)return 8;let t=Math.max(4,...this.planner.monthlyHarvest());return Math.max(18,Math.round(e/t*100))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=Ps({type:n,selectors:[["app-guild-analytics"]],outputs:{zoomPlate:"zoomPlate"},decls:39,vars:8,consts:[[1,"space-y-4"],[1,"studio-panel","p-5","space-y-4"],[1,"flex","items-center","justify-between"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold"],[1,"font-display","text-lg","font-bold","text-[#14261c]"],[1,"text-right"],[1,"font-mono","text-2xl","font-bold","text-[#1b6b43]"],[1,"font-mono","text-xs","text-[#56695d]"],[1,"w-full","h-2","rounded-full","bg-[#e6ede7]","overflow-hidden"],[1,"h-full","bg-[#1b6b43]","transition-all","duration-300"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","mb-2"],[1,"grid","grid-cols-2","gap-1.5"],[1,"flex","items-center","gap-2","px-2.5","py-1.5","rounded-lg","text-xs","border",3,"class"],[1,"studio-panel","p-5"],[1,"flex","items-center","justify-between","mb-3"],[1,"font-display","text-sm","font-bold","text-[#14261c]"],[1,"font-mono","text-[10px]","text-[#56695d]"],[1,"grid","grid-cols-12","gap-1.5","items-end","h-24","pt-2"],[1,"flex","flex-col","items-center","gap-1","h-full","justify-end"],[1,"studio-panel","p-5","space-y-3"],[1,"font-mono","text-xs","font-normal","text-[#56695d]","ml-1"],[1,"space-y-1.5"],[1,"text-xs","text-[#6a7d71]","italic"],[1,"space-y-1.5","max-h-48","overflow-y-auto","pr-1"],[1,"studio-panel","overflow-hidden","border-l-4",3,"borderLeftColor"],[1,"studio-panel","overflow-hidden","border-l-4"],["type","button",1,"group","relative","w-full","bg-[#f5efe2]","border-b","border-[#e4dac5]","p-3","flex","items-center","justify-center","cursor-zoom-in",3,"click","title"],[1,"max-h-40","w-auto","object-contain","mix-blend-multiply","group-hover:scale-[1.03]","transition-transform","duration-200",3,"src","alt"],[1,"absolute","bottom-2","right-2.5","font-mono","text-[10px]","px-2","py-0.5","rounded","bg-white/90","text-[#3c4f42]","border","border-[#dce4de]"],[1,"p-4","flex","items-start","justify-between","gap-3"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]"],[1,"font-display","font-bold","text-base","text-[#14261c]"],[1,"text-xs","text-[#4b5f53]","mt-0.5"],[1,"mt-2","flex","flex-wrap","gap-1.5","font-mono","text-[10px]"],[1,"px-2","py-0.5","rounded","bg-[#f0f5f1]","text-[#284533]","border","border-[#dce6de]"],[1,"px-2","py-0.5","rounded","bg-[#fdf6e7]","text-[#7c5312]","border","border-[#ecd9b0]","capitalize"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-lg","bg-[#fceaea]","text-[#9b2626]","hover:bg-[#f7d8d8]","text-xs","font-semibold","transition-colors",3,"click"],[1,"flex","items-center","gap-2","px-2.5","py-1.5","rounded-lg","text-xs","border"],[1,"w-2","h-2","rounded-full","shrink-0"],[1,"truncate"],[1,"w-full","rounded-t-md","transition-all","duration-200",3,"title"],[1,"rounded-lg","bg-[#fceaea]","border","border-[#efc4c4]","px-3","py-2","text-xs","text-[#8a2323]"],[1,"rounded-lg","bg-[#eef6f0]","border","border-[#d2e8d8]","px-3","py-1.5","text-xs","text-[#1a4d30]"]],template:function(t,i){if(t&1&&(L(0,"div",0),It(1,SN,2,2),L(2,"div",1)(3,"div",2)(4,"div")(5,"p",3),W(6," Guild Resilience "),k(),L(7,"h2",4),W(8,"Ecological Balance"),k()(),L(9,"div",5)(10,"span",6),W(11),k(),L(12,"span",7),W(13,"/100"),k()()(),L(14,"div",8),zt(15,"div",9),k(),L(16,"div")(17,"p",10),W(18),k(),L(19,"div",11),Rt(20,MN,5,5,"div",12,Pi),k()()(),L(22,"div",13)(23,"div",14)(24,"h2",15),W(25,"12-Month Harvest Calendar"),k(),L(26,"span",16),W(27,"Active crops / mo"),k()(),L(28,"div",17),Rt(29,EN,4,6,"div",18,na),k()(),L(31,"div",19)(32,"h2",15),W(33," Spatial Feedback "),L(34,"span",20),W(35),k()(),It(36,TN,3,0,"div",21)(37,CN,2,0,"p",22)(38,IN,3,0,"ul",23),k()()),t&2){let r;H(),bt((r=i.planner.selectedPlant())?1:-1,r),H(10),Ft(i.planner.guildScore()),H(4),Hn("width",i.planner.guildScore(),"%"),H(3),Ze(" Guild Functions Covered (",i.planner.coveredFunctions().size,"/6) "),H(2),Nt(i.allFunctions),H(9),Nt(i.planner.monthlyHarvest()),H(6),Ze(" (",i.planner.spatialLinks().length,") "),H(),bt(i.warnings().length>0?36:-1),H(),bt(i.synergies().length===0?37:38)}},dependencies:[br],encapsulation:2})};var sl=(n,e)=>e.id,Vx=(n,e)=>e.layer,AN=(n,e)=>e.spec.id;function RN(n,e){if(n&1&&(L(0,"option",13),W(1),k()),n&2){let t=e.$implicit,i=_e();At("value",t),H(),Ft(i.soilMeta[t].label)}}function NN(n,e){if(n&1&&(L(0,"option",13),W(1),k()),n&2){let t=e.$implicit,i=_e();At("value",t),H(),Tn("",i.climateMeta[t].label," (",i.climateMeta[t].zone,")")}}function PN(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",53),Me("click",function(){let r=Ae(t).$implicit,s=_e();return Re(s.planner.loadPreset(r.id))}),W(2),k()}if(n&2){let t=e.$implicit,i=_e().planner.activePresetId()===t.id;H(),ct(i?"bg-[#14261c] text-white border-[#14261c] shadow-sm":"bg-white text-[#233d2e] border-[#dce4de] hover:border-[#9ebca8]"),H(),Ze(" ",t.name," ")}}function LN(n,e){if(n&1){let t=_t();L(0,"div",26)(1,"div",54)(2,"div",55)(3,"span",56),W(4),k(),L(5,"span",57),W(6),k()(),L(7,"p",58),W(8),k()(),L(9,"button",59),Me("click",function(){Ae(t);let r=_e();return Re(r.showLibrary.set(!0))}),W(10," Browse All \u2192 "),k()()}if(n&2){let t=e;H(4),Ft(t.name),H(2),Ze(" ",t.site," "),H(2),Ft(t.story)}}function FN(n,e){if(n&1){let t=_t();L(0,"button",60),Me("click",function(){Ae(t);let r=_e();return Re(r.planner.activeBrushSpeciesId.set(null))}),W(1," Done "),k()}}function ON(n,e){if(n&1){let t=_t();L(0,"button",61),Me("click",function(){Ae(t);let r=_e();return Re(r.selectedLayerFilter.set(null))}),W(1," Show All "),k()}}function kN(n,e){n&1&&(L(0,"span",34),W(1,"Swipe \u2192"),k())}function UN(n,e){if(n&1){let t=_t();L(0,"button",67),Me("click",function(){Ae(t);let r=_e(2);return Re(r.selectedLayerFilter.set(null))}),W(1," Reset "),k()}}function BN(n,e){if(n&1){let t=_t();L(0,"button",68),Me("click",function(){let r=Ae(t).$implicit,s=_e(2);return Re(s.toggleLayerFilter(r.layer))}),zt(1,"span",69),L(2,"div",70)(3,"span",71),W(4),k(),L(5,"span",72),W(6),k(),L(7,"p",73),W(8),k()()()}if(n&2){let t=e.$implicit,i=_e(2);ct(i.selectedLayerFilter()===t.layer?"bg-[#e6f5ec] border-[#1b6b43]":"bg-white border-[#e5ece7] hover:border-[#b9ccb9]"),H(),Hn("background-color",t.color),H(3),Tn("L",t.layer," ",t.label,""),H(2),Ze("(",t.height,")"),H(2),Ft(t.role)}}function VN(n,e){if(n&1&&(L(0,"div",35)(1,"div",62)(2,"span",63),W(3,"Food Forest Layers (tap to filter)"),k(),It(4,UN,2,0,"button",64),k(),L(5,"div",65),Rt(6,BN,9,8,"button",66,Vx),k()()),n&2){let t=_e();H(4),bt(t.selectedLayerFilter()!==null?4:-1),H(2),Nt(t.layerMeta)}}function HN(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",74),Me("click",function(){let r=Ae(t).$implicit,s=xr(0),o=_e();return Re(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),L(2,"div",75),zt(3,"img",76),k(),L(4,"span",77),W(5),k(),L(6,"span",78),W(7),k()()}if(n&2){let t=e.$implicit,i=es(_e().planner.activeBrushSpeciesId()===t.id);H(),ct(i?"bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#e4ebe6]"),H(2),At("src","assets/side/"+t.id+".png",Ni)("alt",t.name),H(2),Ze(" ",t.name," "),H(2),Tn(" L",t.layer," \xB7 ",t.layerLabel," ")}}function zN(n,e){if(n&1){let t=_t();L(0,"button",84),Me("click",function(){Ae(t);let r=_e(2);return Re(r.selectedLayerFilter.set(null))}),W(1," Show All "),k()}}function GN(n,e){n&1&&(L(0,"span",81),W(1,"Click to filter"),k())}function WN(n,e){if(n&1){let t=_t();L(0,"button",85),Me("click",function(){let r=Ae(t).$implicit,s=_e(2);return Re(s.toggleLayerFilter(r.layer))}),zt(1,"span",69),L(2,"div",70)(3,"div",86)(4,"span",71),W(5),k(),L(6,"span",81),W(7),k()(),L(8,"p",73),W(9),k()()()}if(n&2){let t=e.$implicit,i=_e(2);ct(i.selectedLayerFilter()===t.layer?"bg-[#e6f5ec] border-[#1b6b43]":"bg-white border-[#e5ece7] hover:border-[#b9ccb9]"),H(),Hn("background-color",t.color),H(4),Tn("L",t.layer," ",t.label,""),H(2),Ft(t.height),H(2),Ft(t.role)}}function jN(n,e){if(n&1&&(L(0,"div",42)(1,"div",79)(2,"span",63),W(3,"7 Food Forest Layers"),k(),It(4,zN,2,0,"button",80)(5,GN,2,0,"span",81),k(),L(6,"div",82),Rt(7,WN,10,8,"button",83,Vx),k()()),n&2){let t=_e();H(4),bt(t.selectedLayerFilter()!==null?4:5),H(3),Nt(t.layerMeta)}}function $N(n,e){if(n&1){let t=_t();L(0,"button",87),Me("click",function(){Ae(t);let r=_e();return Re(r.planner.activeBrushSpeciesId.set(null))}),L(1,"span"),W(2,"\u2715 Cancel Placing"),k(),L(3,"span",88),W(4,"Esc"),k()()}}function qN(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",89),Me("click",function(){let r=Ae(t).$implicit,s=xr(0),o=_e();return Re(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),L(2,"div",90),zt(3,"img",91),k(),L(4,"div",92)(5,"div",93)(6,"span",94),W(7),k(),L(8,"span",95),W(9),k()(),L(10,"p",96),W(11),k()()()}if(n&2){let t=e.$implicit,i=es(_e().planner.activeBrushSpeciesId()===t.id);H(),ct(i?"bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#e4ebe6] hover:border-[#b9ccb9]"),H(2),At("src","assets/botanicals/"+t.id+".jpg",Ni)("alt",t.name),H(4),Ze(" ",t.name," "),H(),At("title","Layer "+t.layer+": "+t.layerLabel),H(),Tn(" L",t.layer," \xB7 ",t.layerLabel," "),H(2),Ze(" ",t.shortNote," ")}}function XN(n,e){if(n&1){let t=_t();L(0,"button",111),Me("click",function(){let r=Ae(t).$implicit,s=_e(2);return Re(s.selectedCategory.set(r))}),W(1),k()}if(n&2){let t=e.$implicit,i=_e(2);ct(i.selectedCategory()===t?"bg-[#1b6b43] text-white":"bg-[#f1f5f2] text-[#284533] hover:bg-[#e4ede7]"),H(),Ze(" ",t," ")}}function YN(n,e){if(n&1){let t=_t();L(0,"div",114)(1,"div",70)(2,"p",115),W(3),k(),L(4,"p",116),W(5),k()(),L(6,"div",117)(7,"button",118),Me("click",function(){let r=Ae(t).$implicit,s=_e(3);return Re(s.loadSaved(r.id))}),W(8," Load "),k(),L(9,"button",119),Me("click",function(){let r=Ae(t).$implicit,s=_e(3);return Re(s.planner.deleteSavedGuild(r.id))}),W(10," \u2715 "),k()()()}if(n&2){let t=e.$implicit,i=_e(3);H(3),Ft(t.name),H(2),Tn(" ",t.plants.length," plants \xB7 ",i.climateMeta[t.climate].label," ")}}function ZN(n,e){if(n&1&&(L(0,"div",108)(1,"h3",112),W(2),k(),L(3,"div",113),Rt(4,YN,11,3,"div",114,sl),k()()),n&2){let t=_e(2);H(2),Ze(" My Saved Guilds (",t.planner.savedGuilds().length,") "),H(2),Nt(t.planner.savedGuilds())}}function JN(n,e){if(n&1&&(L(0,"div",126),zt(1,"img",76),k()),n&2){let t=e.$implicit;H(),At("src","assets/side/"+t+".png",Ni)("alt",t)}}function KN(n,e){if(n&1){let t=_t();Cn(0),L(1,"button",120),Me("click",function(){let r=Ae(t).$implicit,s=_e(2);return Re(s.selectPreset(r))}),L(2,"div",121)(3,"div",28)(4,"span",122),W(5),k(),L(6,"span",116),W(7),k()(),L(8,"h3",123),W(9),k(),L(10,"p",124),W(11),k(),L(12,"p",58),W(13),k()(),L(14,"div",125),Rt(15,JN,2,2,"div",126,Pi),k()()}if(n&2){let t=e.$implicit,i=_e(2),r=i.planner.activePresetId()===t.id;H(),ct(r?"bg-[#ecf7f0] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#dce4de] hover:border-[#9ebca8]"),H(4),Ze(" ",t.category," "),H(2),Ze(" ",t.plants.length," plants "),H(2),Ze(" ",t.name," "),H(2),Ft(t.site),H(2),Ze(" ",t.story," "),H(2),Nt(i.uniquePresetSpecies(t))}}function QN(n,e){if(n&1){let t=_t();L(0,"div",97),Me("click",function(){Ae(t);let r=_e();return Re(r.showLibrary.set(!1))}),L(1,"div",98),Me("click",function(r){return Ae(t),Re(r.stopPropagation())}),L(2,"div",99)(3,"div")(4,"p",30),W(5," Curated Permaculture Guilds "),k(),L(6,"h2",100),W(7," Guild Library & Saved Designs "),k()(),L(8,"button",101),Me("click",function(){Ae(t);let r=_e();return Re(r.showLibrary.set(!1))}),W(9," Close "),k()(),L(10,"div",102)(11,"div",103),Rt(12,XN,2,3,"button",104,Pi),k(),L(14,"div",86)(15,"input",105,0),Me("keydown.enter",function(){Ae(t);let r=ia(16),s=_e();return Re(s.saveGuildFromInput(r))}),k(),L(17,"button",106),Me("click",function(){Ae(t);let r=ia(16),s=_e();return Re(s.saveGuildFromInput(r))}),W(18," Save Current "),k()()(),L(19,"div",107),It(20,ZN,6,1,"div",108),L(21,"div",109),Rt(22,KN,17,7,"button",110,sl),k()()()()}if(n&2){let t=_e();H(12),Nt(t.presetCategories),H(8),bt(t.planner.savedGuilds().length>0?20:-1),H(2),Nt(t.filteredPresets())}}function eP(n,e){n&1&&(L(0,"p",142),W(1,"No plants placed yet."),k())}function tP(n,e){if(n&1&&(L(0,"div",144),zt(1,"input",145),L(2,"div",146),zt(3,"img",147),k(),L(4,"div",92)(5,"div",148)(6,"div")(7,"span",149),W(8),k(),L(9,"span",56),W(10),k(),L(11,"span",150),W(12),k()(),L(13,"span",151),W(14),k()(),L(15,"p",152),W(16),k()()()),n&2){let t=e.$implicit;H(3),At("src","assets/side/"+t.spec.id+".png",Ni)("alt",t.spec.name),H(5),Ze("",t.count,"\xD7"),H(2),Ft(t.spec.name),H(2),Ft(t.spec.scientificName),H(2),Tn(" L",t.spec.layer," \xB7 ",t.spec.layerLabel," "),H(2),Ft(t.plantingTip)}}function nP(n,e){if(n&1&&(L(0,"div",143),Rt(1,tP,17,8,"div",144,AN),k()),n&2){let t=_e(2);H(),Nt(t.planner.nurseryList())}}function iP(n,e){if(n&1&&(L(0,"div",155),W(1),k()),n&2){let t=e.$implicit;ct(t.kind==="warning"?"bg-[#fceaea] border-[#f0c7c7] text-[#8a2323]":"bg-[#edf7f0] border-[#cce6d4] text-[#14472c]"),H(),Tn(" ",t.kind==="warning"?"\u26A0":"\u2713"," ",t.label," ")}}function rP(n,e){if(n&1&&(L(0,"div",108)(1,"h3",56),W(2," Site & Companion Notes "),k(),L(3,"div",153),Rt(4,iP,2,4,"div",154,na),k()()),n&2){let t=_e(2);H(4),Nt(t.planner.spatialLinks())}}function sP(n,e){if(n&1){let t=_t();L(0,"div",127),Me("click",function(){Ae(t);let r=_e();return Re(r.showPlantingPlan.set(!1))}),L(1,"div",128),Me("click",function(r){return Ae(t),Re(r.stopPropagation())}),L(2,"div",129)(3,"div")(4,"p",30),W(5),k(),L(6,"h2",100),W(7),k()(),L(8,"div",130)(9,"button",131),Me("click",function(){Ae(t);let r=_e();return Re(r.printPlan())}),W(10," Print / Save PDF "),k(),L(11,"button",101),Me("click",function(){Ae(t);let r=_e();return Re(r.showPlantingPlan.set(!1))}),W(12," Close "),k()()(),L(13,"div",107)(14,"div",132)(15,"div")(16,"p",133),W(17,"Custom Bed Dimensions (meters)"),k(),L(18,"p",34),W(19," Resize the 3D bed to match your actual yard (5\u201320 m wide \xD7 4\u201314 m deep). "),k()(),L(20,"div",134)(21,"label",135),W(22," W "),zt(23,"input",136,1),k(),L(25,"span",137),W(26,"\xD7"),k(),L(27,"label",135),W(28," D "),zt(29,"input",138,2),k(),L(31,"button",139),Me("click",function(){Ae(t);let r=ia(24),s=ia(30),o=_e();return Re(o.applyCustomSize(r.value,s.value))}),W(32," Apply "),k()()(),L(33,"div",140)(34,"div",62)(35,"h3",56),W(36),k(),L(37,"span",141),W(38),k()(),It(39,eP,2,0,"p",142)(40,nP,3,0,"div",143),k(),It(41,rP,6,0,"div",108),k()()()}if(n&2){let t,i=_e();H(5),Tn(" Homestead Planting Sheet \xB7 ",i.planner.formatBedDimensions()," \xB7 ",i.soilMeta[i.planner.soilType()].label," "),H(2),Ze(" ",(t=(t=i.planner.activePreset())==null?null:t.name)!==null&&t!==void 0?t:"Custom Permaculture Guild"," "),H(16),At("value",i.planner.yardWidth),H(6),At("value",i.planner.yardHeight),H(7),Ze(" Nursery Shopping List (",i.planner.plants().length," total plants) "),H(2),Ze(" Guild Score: ",i.planner.guildScore(),"/100 "),H(),bt(i.planner.nurseryList().length===0?39:40),H(2),bt(i.planner.spatialLinks().length>0?41:-1)}}function oP(n,e){if(n&1){let t=_t();L(0,"div",156),Me("click",function(){Ae(t);let r=_e();return Re(r.lightboxSpecies.set(null))}),L(1,"div",157),Me("click",function(r){return Ae(t),Re(r.stopPropagation())}),L(2,"div",158)(3,"div")(4,"h3",159),W(5),k(),L(6,"p",160),W(7),k()(),L(8,"button",161),Me("click",function(){Ae(t);let r=_e();return Re(r.lightboxSpecies.set(null))}),W(9," Close "),k()(),L(10,"div",162),zt(11,"img",163),k()()()}if(n&2){let t=e;H(5),Ft(t.name),H(2),Ft(t.scientificName),H(4),At("src","assets/botanicals/"+t.id+".jpg",Ni)("alt","Botanical plate of "+t.name)}}var Dd=class n{planner=it(Sr);climateMeta=N_;climateZones=["central-eu","maritime","mediterranean"];soilMeta=A_;soilTypes=["loam","clay","sandy","acidic"];layerMeta=L_;presets=Ls;presetCategories=["All","Orchard","Small Space","Shade & Edge","Soil & Wildlife"];showLayerLegend=nt(!1);showLibrary=nt(!1);showPlantingPlan=nt(!1);selectedCategory=nt("All");selectedLayerFilter=nt(null);shared=nt(!1);lightboxSpecies=nt(null);filteredSpecies=Gt(()=>{let e=this.planner.availableSpecies(),t=this.selectedLayerFilter();return t===null?e:e.filter(i=>i.layer===t)});filteredPresets=Gt(()=>{let e=this.selectedCategory();return e==="All"?this.presets:this.presets.filter(t=>t.category===e)});toggleLayerFilter(e){this.selectedLayerFilter.set(this.selectedLayerFilter()===e?null:e)}selectPreset(e){this.planner.loadPreset(e.id),this.showLibrary.set(!1)}loadSaved(e){this.planner.loadSavedGuild(e),this.showLibrary.set(!1)}saveGuildFromInput(e){let t=e.value.trim();t&&(this.planner.saveCurrentGuild(t),e.value="")}applyCustomSize(e,t){let i=Number(e),r=Number(t);!Number.isNaN(i)&&!Number.isNaN(r)&&this.planner.setCustomDimensions(i,r)}printPlan(){window.print()}uniquePresetSpecies(e){return Array.from(new Set(e.plants.map(t=>t.speciesId)))}onKeyDown(e){(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="z"&&(e.preventDefault(),e.shiftKey?this.planner.redo():this.planner.undo())}onEscape(){this.lightboxSpecies.set(null),this.showLibrary.set(!1),this.showPlantingPlan.set(!1),this.planner.activeBrushSpeciesId.set(null)}onClimateChange(e){let t=e.target.value;this.planner.climate.set(t)}onSoilChange(e){let t=e.target.value;this.planner.soilType.set(t)}copyShareLink(){let e=this.planner.getShareUrl();navigator.clipboard?.writeText(e).catch(()=>{}),this.shared.set(!0),setTimeout(()=>this.shared.set(!1),2200)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=Ps({type:n,selectors:[["app-root"]],hostBindings:function(t,i){t&1&&Me("keydown",function(s){return i.onKeyDown(s)},!1,ta)("keydown.escape",function(){return i.onEscape()},!1,ta)},decls:80,vars:21,consts:[["saveNameInput",""],["customW",""],["customH",""],[1,"min-h-screen","flex","flex-col"],[1,"bg-white/92","backdrop-blur-md","border-b","border-[#dce4de]","sticky","top-0","z-30","print:hidden"],[1,"max-w-[2200px]","mx-auto","px-3.5","sm:px-6","lg:px-8","py-2.5","flex","flex-wrap","items-center","justify-between","gap-2.5"],[1,"hidden","sm:block","font-mono","text-[9px]","uppercase","tracking-[0.2em]","text-[#1b6b43]","font-semibold","leading-none"],[1,"font-display","text-lg","sm:text-xl","font-extrabold","tracking-tight","text-[#14261c]","leading-tight"],[1,"flex","flex-wrap","items-center","gap-1.5","sm:gap-2"],["type","button",1,"px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#1b6b43]","text-white","hover:bg-[#155736]","shadow-sm","transition-colors","flex","items-center","gap-1.5",3,"click"],[1,"font-mono","text-[10px]","px-1.5","py-0.2","rounded-full","bg-white/20"],["type","button","title","Open printable nursery shopping list, planting guide & custom bed size",1,"px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#f5efe2]","text-[#2f2618]","border","border-[#dfd2b9]","hover:bg-[#ece3cf]","transition-colors",3,"click"],["aria-label","Soil type","title","Your site's soil type (checks plant drainage & pH compatibility)",1,"px-2.5","py-1.5","rounded-xl","text-xs","font-medium","bg-[#f4f7f5]","border","border-[#d6e0d9]","text-[#14261c]","focus:outline-none","focus:border-[#1b6b43]",3,"change","value"],[3,"value"],["aria-label","Climate zone",1,"px-2.5","py-1.5","rounded-xl","text-xs","font-medium","bg-[#f4f7f5]","border","border-[#d6e0d9]","text-[#14261c]","focus:outline-none","focus:border-[#1b6b43]",3,"change","value"],[1,"inline-flex","rounded-xl","bg-[#f1f5f2]","p-0.5","border","border-[#d6e0d9]"],["type","button",1,"px-2","py-1","rounded-lg","text-[11px]","font-mono","font-semibold","transition-colors",3,"click"],["type","button","title","Copy a shareable link to this guild layout",1,"px-2.5","sm:px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#f4f7f5]","text-[#14261c]","border","border-[#d6e0d9]","hover:bg-white","transition-colors",3,"click"],["type","button",1,"hidden","sm:inline-flex","px-2.5","py-1.5","rounded-xl","text-xs","font-medium","bg-[#fdf3f3]","text-[#7f2b2b]","border","border-[#f0d0d0]","hover:bg-[#fbe7e7]","transition-colors",3,"click"],[1,"flex-1","max-w-[2200px]","w-full","mx-auto","px-3","sm:px-6","lg:px-8","py-3.5","sm:py-5","print:hidden"],[1,"mb-3.5","flex","items-center","gap-2","overflow-x-auto","pb-1"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold","shrink-0"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-full","text-xs","font-medium","border","transition-all",3,"class"],[1,"grid","grid-cols-1","lg:grid-cols-[290px_minmax(0,1fr)_310px]","xl:grid-cols-[310px_minmax(0,1fr)_330px]","gap-4","lg:gap-6","items-start"],[1,"order-1","lg:order-2","min-w-0","space-y-3"],[3,"zoomPlate"],[1,"studio-panel","px-4","py-3","bg-[#f9fbf8]","border-l-4","border-l-[#1b6b43]","flex","flex-col","sm:flex-row","sm:items-center","justify-between","gap-2"],[1,"lg:hidden","studio-panel","p-3","space-y-2"],[1,"flex","items-center","justify-between","gap-2"],[1,"flex","items-center","gap-2"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#1b6b43]","font-semibold"],["type","button",1,"px-2","py-0.5","rounded-full","text-[10px]","font-semibold","border","transition-colors",3,"click"],["type","button",1,"px-2","py-0.5","rounded-md","bg-[#14261c]","text-white","text-[11px]","font-semibold"],["type","button",1,"text-[11px]","font-semibold","text-[#1b6b43]"],[1,"text-[11px]","text-[#56695d]"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-2.5","space-y-1.5","text-[11px]"],[1,"flex","gap-2","overflow-x-auto","pb-1","snap-x"],["type","button",1,"snap-start","shrink-0","w-24","p-1.5","rounded-xl","border","transition-all","flex","flex-col","items-center","text-center","gap-1",3,"class"],[1,"hidden","lg:block","lg:order-1","min-w-0","studio-panel","p-4","space-y-3"],[1,"flex","items-start","justify-between","gap-2"],[1,"text-xs","text-[#56695d]","mt-0.5"],["type","button","title","Explain the 7 Food Forest Layers (L1\u2013L7)",1,"shrink-0","px-2","py-1","rounded-lg","text-[10px]","font-semibold","border","transition-colors",3,"click"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-2.5","space-y-1.5"],["type","button",1,"w-full","py-2","px-3","rounded-xl","border","text-xs","font-semibold","transition-all","flex","items-center","justify-between","bg-[#14261c]","text-white","border-[#14261c]","hover:bg-[#1f3b2b]"],[1,"space-y-2","max-h-[650px]","overflow-y-auto","pr-1"],["type","button",1,"w-full","text-left","p-2","rounded-xl","border","transition-all","flex","items-center","gap-3",3,"class"],[1,"order-2","lg:order-3","min-w-0"],[1,"border-t","border-[#dce4de]","bg-white/70","py-4","mt-4","print:hidden"],[1,"max-w-[2200px]","mx-auto","px-4","sm:px-8","flex","flex-wrap","items-center","justify-between","gap-2","text-xs","text-[#56695d]"],["href","https://spekachu.github.io/",1,"font-mono","text-[#1b6b43]","hover:underline"],[1,"fixed","inset-0","z-[95]","bg-[#14261c]/75","backdrop-blur-sm","flex","items-center","justify-center","p-3","sm:p-6"],[1,"fixed","inset-0","z-[96]","bg-[#14261c]/75","backdrop-blur-sm","flex","items-center","justify-center","p-3","sm:p-6","print:static","print:bg-white","print:p-0"],[1,"fixed","inset-0","z-[100]","bg-[#14261c]/80","backdrop-blur-sm","flex","items-center","justify-center","p-4","sm:p-8"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-full","text-xs","font-medium","border","transition-all",3,"click"],[1,"space-y-0.5"],[1,"flex","flex-wrap","items-center","gap-2"],[1,"font-display","font-bold","text-sm","text-[#14261c]"],[1,"font-mono","text-[10px]","px-2","py-0.5","rounded-full","bg-[#e8f4ec]","text-[#145334]"],[1,"text-xs","text-[#4b5f53]","leading-relaxed"],["type","button",1,"shrink-0","self-start","sm:self-center","px-2.5","py-1","rounded-lg","bg-white","border","border-[#d6e0d9]","text-[11px]","font-semibold","text-[#1b6b43]","hover:bg-[#eef5f0]",3,"click"],["type","button",1,"px-2","py-0.5","rounded-md","bg-[#14261c]","text-white","text-[11px]","font-semibold",3,"click"],["type","button",1,"text-[11px]","font-semibold","text-[#1b6b43]",3,"click"],[1,"flex","items-center","justify-between"],[1,"font-semibold","text-[#14261c]"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-1"],["type","button",1,"text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"class"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]",3,"click"],["type","button",1,"text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"click"],[1,"w-2","h-2","rounded-full","mt-1","shrink-0"],[1,"min-w-0"],[1,"font-mono","font-bold","text-[10px]","text-[#14261c]"],[1,"text-[10px]","text-[#56695d]","ml-1"],[1,"text-[10px]","text-[#56695d]","leading-snug"],["type","button",1,"snap-start","shrink-0","w-24","p-1.5","rounded-xl","border","transition-all","flex","flex-col","items-center","text-center","gap-1",3,"click"],[1,"w-12","h-12","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","flex","items-center","justify-center","overflow-hidden"],["loading","lazy",1,"w-full","h-full","object-contain",3,"src","alt"],[1,"font-display","font-bold","text-[11px]","text-[#14261c]","leading-tight","line-clamp-1","w-full"],[1,"font-mono","text-[9px]","text-[#56695d]","truncate","w-full"],[1,"flex","items-center","justify-between","text-[11px]"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]","hover:underline"],[1,"text-[10px]","text-[#56695d]"],[1,"space-y-1"],["type","button",1,"w-full","text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"class"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]","hover:underline",3,"click"],["type","button",1,"w-full","text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"click"],[1,"flex","items-center","gap-1.5"],["type","button",1,"w-full","py-2","px-3","rounded-xl","border","text-xs","font-semibold","transition-all","flex","items-center","justify-between","bg-[#14261c]","text-white","border-[#14261c]","hover:bg-[#1f3b2b]",3,"click"],[1,"font-mono","text-[10px]","opacity-80"],["type","button",1,"w-full","text-left","p-2","rounded-xl","border","transition-all","flex","items-center","gap-3",3,"click"],[1,"w-11","h-14","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","flex","items-center","justify-center","shrink-0","overflow-hidden"],["loading","lazy",1,"w-full","h-full","object-contain","mix-blend-multiply",3,"src","alt"],[1,"min-w-0","flex-1"],[1,"flex","items-center","justify-between","gap-1"],[1,"font-display","font-bold","text-xs","text-[#14261c]","truncate"],[1,"font-mono","text-[10px]","px-1.5","py-0.5","rounded","bg-[#f1f5f2]","text-[#2d4a39]","shrink-0",3,"title"],[1,"text-[11px]","text-[#56695d]","leading-snug","mt-0.5","line-clamp-2"],[1,"fixed","inset-0","z-[95]","bg-[#14261c]/75","backdrop-blur-sm","flex","items-center","justify-center","p-3","sm:p-6",3,"click"],[1,"studio-panel","max-w-4xl","w-full","max-h-[90vh]","flex","flex-col","overflow-hidden",3,"click"],[1,"px-5","py-4","border-b","border-[#dce4de]","bg-[#f8faf8]","flex","items-center","justify-between","gap-3"],[1,"font-display","text-lg","sm:text-xl","font-extrabold","text-[#14261c]"],["type","button",1,"px-3","py-1.5","rounded-xl","bg-[#eaf0ec]","hover:bg-[#dce6df]","text-xs","font-semibold","text-[#14261c]",3,"click"],[1,"px-5","py-3","border-b","border-[#e6ede8]","bg-white","flex","flex-wrap","items-center","justify-between","gap-2"],[1,"flex","flex-wrap","items-center","gap-1.5"],["type","button",1,"px-2.5","py-1","rounded-full","text-xs","font-semibold","transition-colors",3,"class"],["type","text","placeholder","Name current guild...",1,"px-2.5","py-1","rounded-lg","border","border-[#cfdcd3]","text-xs","bg-[#f9fbf9]","focus:outline-none","focus:border-[#1b6b43]","w-40","sm:w-48",3,"keydown.enter"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#14261c]","text-white","text-xs","font-semibold","hover:bg-[#1f3b2b]",3,"click"],[1,"p-5","overflow-y-auto","space-y-5"],[1,"space-y-2"],[1,"grid","grid-cols-1","md:grid-cols-2","gap-3"],["type","button",1,"text-left","rounded-2xl","border","p-4","transition-all","flex","flex-col","justify-between","gap-3","hover:shadow-md",3,"class"],["type","button",1,"px-2.5","py-1","rounded-full","text-xs","font-semibold","transition-colors",3,"click"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-2.5"],[1,"rounded-xl","border","border-[#d6e2d9]","bg-[#f8fbf9]","p-3","flex","items-center","justify-between","gap-2"],[1,"font-display","font-bold","text-sm","text-[#14261c]","truncate"],[1,"font-mono","text-[10px]","text-[#56695d]"],[1,"flex","items-center","gap-1.5","shrink-0"],["type","button",1,"px-2.5","py-1","rounded-lg","bg-[#1b6b43]","text-white","text-xs","font-semibold",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#fceaea]","text-[#9b2626]","text-xs","font-semibold",3,"click"],["type","button",1,"text-left","rounded-2xl","border","p-4","transition-all","flex","flex-col","justify-between","gap-3","hover:shadow-md",3,"click"],[1,"space-y-1.5"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded-full","bg-[#eef4f0]","text-[#1b6b43]","font-semibold"],[1,"font-display","font-bold","text-base","text-[#14261c]"],[1,"font-mono","text-[10px]","text-[#4c6155]"],[1,"flex","items-center","gap-1","pt-2","border-t","border-[#e8efe9]","overflow-hidden"],[1,"w-8","h-8","rounded-lg","bg-[#f5efe2]","border","border-[#e5dbc7]","p-0.5","shrink-0"],[1,"fixed","inset-0","z-[96]","bg-[#14261c]/75","backdrop-blur-sm","flex","items-center","justify-center","p-3","sm:p-6","print:static","print:bg-white","print:p-0",3,"click"],[1,"studio-panel","max-w-3xl","w-full","max-h-[90vh]","flex","flex-col","overflow-hidden","print:max-h-none","print:shadow-none","print:border-0",3,"click"],[1,"px-5","py-4","border-b","border-[#dce4de]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-3"],[1,"flex","items-center","gap-2","print:hidden"],["type","button",1,"px-3.5","py-1.5","rounded-xl","bg-[#1b6b43]","text-white","hover:bg-[#155736]","text-xs","font-semibold","shadow-sm",3,"click"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-3.5","flex","flex-wrap","items-center","justify-between","gap-3","print:hidden"],[1,"font-semibold","text-xs","text-[#14261c]"],[1,"flex","items-center","gap-2","text-xs"],[1,"flex","items-center","gap-1","font-mono","text-[11px]"],["type","number","min","5","max","20",1,"w-14","px-2","py-1","rounded-lg","border","border-[#cfdcd3]","bg-white","text-center",3,"value"],[1,"text-[#56695d]"],["type","number","min","4","max","14",1,"w-14","px-2","py-1","rounded-lg","border","border-[#cfdcd3]","bg-white","text-center",3,"value"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#14261c]","text-white","font-semibold","hover:bg-[#1f3b2b]",3,"click"],[1,"space-y-2.5"],[1,"font-mono","text-[11px]","text-[#1b6b43]","font-semibold"],[1,"text-xs","text-[#56695d]","italic"],[1,"divide-y","divide-[#e8efe9]","border","border-[#dce4de]","rounded-xl","overflow-hidden"],[1,"p-3","bg-white","flex","items-start","gap-3"],["type","checkbox",1,"mt-1","rounded","border-[#b9ccb9]","text-[#1b6b43]","print:border-black"],[1,"w-10","h-10","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","shrink-0"],[1,"w-full","h-full","object-contain",3,"src","alt"],[1,"flex","flex-wrap","items-center","justify-between","gap-2"],[1,"font-mono","font-bold","text-xs","text-[#1b6b43]","mr-1.5"],[1,"italic","text-[11px]","text-[#56695d]","ml-1.5"],[1,"font-mono","text-[10px]","px-2","py-0.5","rounded","bg-[#f1f5f2]","text-[#2d4a39]"],[1,"text-xs","text-[#4b5f53]","mt-0.5"],[1,"space-y-1.5","text-xs"],[1,"px-3","py-1.5","rounded-lg","border",3,"class"],[1,"px-3","py-1.5","rounded-lg","border"],[1,"fixed","inset-0","z-[100]","bg-[#14261c]/80","backdrop-blur-sm","flex","items-center","justify-center","p-4","sm:p-8",3,"click"],[1,"studio-panel","max-w-2xl","w-full","p-5","sm:p-6","flex","flex-col","items-center","gap-4","max-h-[92vh]",3,"click"],[1,"w-full","flex","items-center","justify-between","gap-4"],[1,"font-display","text-xl","font-bold","text-[#14261c]"],[1,"italic","text-xs","text-[#56695d]"],["type","button",1,"px-3","py-1.5","rounded-xl","bg-[#eef3ef]","hover:bg-[#dfe8e1]","text-xs","font-semibold","text-[#14261c]",3,"click"],[1,"overflow-y-auto","w-full","flex","justify-center","bg-[#f5efe2]","rounded-xl","p-4","border","border-[#e4dac5]"],[1,"max-h-[72vh]","w-auto","object-contain","mix-blend-multiply",3,"src","alt"]],template:function(t,i){if(t&1&&(L(0,"div",3)(1,"header",4)(2,"div",5)(3,"div")(4,"p",6),W(5," Permaculture Guild Studio "),k(),L(6,"h1",7),W(7," GuildCraft "),k()(),L(8,"div",8)(9,"button",9),Me("click",function(){return i.showLibrary.set(!0)}),L(10,"span"),W(11,"Guild Library"),k(),L(12,"span",10),W(13),k()(),L(14,"button",11),Me("click",function(){return i.showPlantingPlan.set(!0)}),W(15," Nursery List "),k(),L(16,"select",12),Me("change",function(s){return i.onSoilChange(s)}),Rt(17,RN,2,2,"option",13,Pi),k(),L(19,"select",14),Me("change",function(s){return i.onClimateChange(s)}),Rt(20,NN,2,3,"option",13,Pi),k(),L(22,"div",15)(23,"button",16),Me("click",function(){return i.planner.unit.set("m")}),W(24," m "),k(),L(25,"button",16),Me("click",function(){return i.planner.unit.set("ft")}),W(26," ft "),k()(),L(27,"button",17),Me("click",function(){return i.copyShareLink()}),W(28),k(),L(29,"button",18),Me("click",function(){return i.planner.loadPreset("blank")}),W(30," Clear "),k()()()(),L(31,"main",19)(32,"div",20)(33,"span",21),W(34," Quick Spin: "),k(),Rt(35,PN,3,3,"button",22,sl),k(),L(37,"div",23)(38,"section",24)(39,"app-guild-turntable-3d",25),Me("zoomPlate",function(s){return i.lightboxSpecies.set(s)}),k(),It(40,LN,11,3,"div",26),L(41,"div",27)(42,"div",28)(43,"div",29)(44,"span",30),W(45," Tap a Plant to Place "),k(),L(46,"button",31),Me("click",function(){return i.showLayerLegend.set(!i.showLayerLegend())}),W(47," ? 7 Layers "),k()(),It(48,FN,2,0,"button",32)(49,ON,2,0,"button",33)(50,kN,2,0,"span",34),k(),It(51,VN,8,1,"div",35),L(52,"div",36),Rt(53,HN,8,8,"button",37,sl),k()()(),L(55,"aside",38)(56,"div",39)(57,"div")(58,"p",30),W(59),k(),L(60,"p",40),W(61," Click any plant to place it on the bed (hold Shift for multiples). "),k()(),L(62,"button",41),Me("click",function(){return i.showLayerLegend.set(!i.showLayerLegend())}),W(63," ? 7 Layers "),k()(),It(64,jN,9,1,"div",42)(65,$N,5,0,"button",43),L(66,"div",44),Rt(67,qN,12,10,"button",45,sl),k()(),L(69,"aside",46)(70,"app-guild-analytics",25),Me("zoomPlate",function(s){return i.lightboxSpecies.set(s)}),k()()()(),L(71,"footer",47)(72,"div",48)(73,"span"),W(74," GuildCraft \xB7 Auto-saved locally. Vintage botanical plates: Public Domain via Wikimedia Commons & original watercolors. "),k(),L(75,"a",49),W(76," Built by Spencer Johnson \u2192 "),k()()(),It(77,QN,24,1,"div",50)(78,sP,42,9,"div",51)(79,oP,12,4,"div",52),k()),t&2){let r,s;H(13),Ze(" ",i.presets.length," "),H(3),At("value",i.planner.soilType()),H(),Nt(i.soilTypes),H(2),At("value",i.planner.climate()),H(),Nt(i.climateZones),H(3),ct(i.planner.unit()==="m"?"bg-[#14261c] text-white":"text-[#4c5f53]"),H(2),ct(i.planner.unit()==="ft"?"bg-[#14261c] text-white":"text-[#4c5f53]"),H(3),Ze(" ",i.shared()?"\u2713 Link Copied":"Share"," "),H(7),Nt(i.presets),H(5),bt((r=i.planner.activePreset())?40:-1,r),H(6),ct(i.showLayerLegend()?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f4f7f5] text-[#284533] border-[#d3e0d7]"),H(2),bt(i.planner.activeBrushSpeciesId()?48:i.selectedLayerFilter()!==null?49:50),H(3),bt(i.showLayerLegend()?51:-1),H(2),Nt(i.filteredSpecies()),H(6),Ze(" Plant Palette (",i.filteredSpecies().length,") "),H(3),ct(i.showLayerLegend()?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f4f7f5] text-[#284533] border-[#d3e0d7] hover:bg-white"),H(2),bt(i.showLayerLegend()?64:-1),H(),bt(i.planner.activeBrushSpeciesId()?65:-1),H(2),Nt(i.filteredSpecies()),H(10),bt(i.showLibrary()?77:-1),H(),bt(i.showPlantingPlan()?78:-1),H(),bt((s=i.lightboxSpecies())?79:-1,s)}},dependencies:[br,Td,Cd],encapsulation:2})};lp(Dd,{providers:[g_()]}).catch(n=>console.error(n));
