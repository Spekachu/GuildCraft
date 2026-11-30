var Wx=Object.defineProperty,jx=Object.defineProperties;var $x=Object.getOwnPropertyDescriptors;var eg=Object.getOwnPropertySymbols;var qx=Object.prototype.hasOwnProperty,Xx=Object.prototype.propertyIsEnumerable;var tg=(n,e,t)=>e in n?Wx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,bt=(n,e)=>{for(var t in e||={})qx.call(e,t)&&tg(n,t,e[t]);if(eg)for(var t of eg(e))Xx.call(e,t)&&tg(n,t,e[t]);return n},Nt=(n,e)=>jx(n,$x(e));function Ud(n,e){return Object.is(n,e)}var Xt=null,al=!1,Bd=1,wi=Symbol("SIGNAL");function Ye(n){let e=Xt;return Xt=n,e}function Vd(){return Xt}var ps={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function cl(n){if(al)throw new Error("");if(Xt===null)return;Xt.consumerOnSignalRead(n);let e=Xt.nextProducerIndex++;if(hl(Xt),e<Xt.producerNode.length&&Xt.producerNode[e]!==n&&To(Xt)){let t=Xt.producerNode[e];fl(t,Xt.producerIndexOfThis[e])}Xt.producerNode[e]!==n&&(Xt.producerNode[e]=n,Xt.producerIndexOfThis[e]=To(Xt)?ig(n,Xt,e):0),Xt.producerLastReadVersion[e]=n.version}function ng(){Bd++}function Hd(n){if(!(To(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===Bd)){if(!n.producerMustRecompute(n)&&!dl(n)){kd(n);return}n.producerRecomputeValue(n),kd(n)}}function zd(n){if(n.liveConsumerNode===void 0)return;let e=al;al=!0;try{for(let t of n.liveConsumerNode)t.dirty||Yx(t)}finally{al=e}}function Gd(){return Xt?.consumerAllowSignalWrites!==!1}function Yx(n){n.dirty=!0,zd(n),n.consumerMarkedDirty?.(n)}function kd(n){n.dirty=!1,n.lastCleanEpoch=Bd}function Co(n){return n&&(n.nextProducerIndex=0),Ye(n)}function ul(n,e){if(Ye(e),!(!n||n.producerNode===void 0||n.producerIndexOfThis===void 0||n.producerLastReadVersion===void 0)){if(To(n))for(let t=n.nextProducerIndex;t<n.producerNode.length;t++)fl(n.producerNode[t],n.producerIndexOfThis[t]);for(;n.producerNode.length>n.nextProducerIndex;)n.producerNode.pop(),n.producerLastReadVersion.pop(),n.producerIndexOfThis.pop()}}function dl(n){hl(n);for(let e=0;e<n.producerNode.length;e++){let t=n.producerNode[e],i=n.producerLastReadVersion[e];if(i!==t.version||(Hd(t),i!==t.version))return!0}return!1}function Do(n){if(hl(n),To(n))for(let e=0;e<n.producerNode.length;e++)fl(n.producerNode[e],n.producerIndexOfThis[e]);n.producerNode.length=n.producerLastReadVersion.length=n.producerIndexOfThis.length=0,n.liveConsumerNode&&(n.liveConsumerNode.length=n.liveConsumerIndexOfThis.length=0)}function ig(n,e,t){if(rg(n),n.liveConsumerNode.length===0&&sg(n))for(let i=0;i<n.producerNode.length;i++)n.producerIndexOfThis[i]=ig(n.producerNode[i],n,i);return n.liveConsumerIndexOfThis.push(t),n.liveConsumerNode.push(e)-1}function fl(n,e){if(rg(n),n.liveConsumerNode.length===1&&sg(n))for(let i=0;i<n.producerNode.length;i++)fl(n.producerNode[i],n.producerIndexOfThis[i]);let t=n.liveConsumerNode.length-1;if(n.liveConsumerNode[e]=n.liveConsumerNode[t],n.liveConsumerIndexOfThis[e]=n.liveConsumerIndexOfThis[t],n.liveConsumerNode.length--,n.liveConsumerIndexOfThis.length--,e<n.liveConsumerNode.length){let i=n.liveConsumerIndexOfThis[e],r=n.liveConsumerNode[e];hl(r),r.producerIndexOfThis[i]=e}}function To(n){return n.consumerIsAlwaysLive||(n?.liveConsumerNode?.length??0)>0}function hl(n){n.producerNode??=[],n.producerIndexOfThis??=[],n.producerLastReadVersion??=[]}function rg(n){n.liveConsumerNode??=[],n.liveConsumerIndexOfThis??=[]}function sg(n){return n.producerNode!==void 0}function Wd(n,e){let t=Object.create(Zx);t.computation=n,e!==void 0&&(t.equal=e);let i=()=>{if(Hd(t),cl(t),t.value===ll)throw t.error;return t.value};return i[wi]=t,i}var Fd=Symbol("UNSET"),Od=Symbol("COMPUTING"),ll=Symbol("ERRORED"),Zx=Nt(bt({},ps),{value:Fd,dirty:!0,error:null,equal:Ud,kind:"computed",producerMustRecompute(n){return n.value===Fd||n.value===Od},producerRecomputeValue(n){if(n.value===Od)throw new Error("Detected cycle in computations.");let e=n.value;n.value=Od;let t=Co(n),i,r=!1;try{i=n.computation(),Ye(null),r=e!==Fd&&e!==ll&&i!==ll&&n.equal(e,i)}catch(s){i=ll,n.error=s}finally{ul(n,t)}if(r){n.value=e;return}n.value=i,n.version++}});function Jx(){throw new Error}var og=Jx;function ag(n){og(n)}function jd(n){og=n}var Kx=null;function $d(n,e){let t=Object.create(Xd);t.value=n,e!==void 0&&(t.equal=e);let i=()=>(cl(t),t.value);return i[wi]=t,i}function pl(n,e){Gd()||ag(n),n.equal(n.value,e)||(n.value=e,Qx(n))}function qd(n,e){Gd()||ag(n),pl(n,e(n.value))}var Xd=Nt(bt({},ps),{equal:Ud,value:void 0,kind:"signal"});function Qx(n){n.version++,ng(),zd(n),Kx?.()}var Yd;function Io(){return Yd}function Gi(n){let e=Yd;return Yd=n,e}var ml=Symbol("NotFound");function Nn(n){return typeof n=="function"}function gl(n){let t=n(i=>{Error.call(i),i.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var _l=gl(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function Ao(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var En=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let s of t)s.remove(this);else t.remove(this);let{initialTeardown:i}=this;if(Nn(i))try{i()}catch(s){e=s instanceof _l?s.errors:[s]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let s of r)try{lg(s)}catch(o){e=e??[],o instanceof _l?e=[...e,...o.errors]:e.push(o)}}if(e)throw new _l(e)}}add(e){var t;if(e&&e!==this)if(this.closed)lg(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&Ao(t,e)}remove(e){let{_finalizers:t}=this;t&&Ao(t,e),e instanceof n&&e._removeParent(this)}};En.EMPTY=(()=>{let n=new En;return n.closed=!0,n})();var Zd=En.EMPTY;function yl(n){return n instanceof En||n&&"closed"in n&&Nn(n.remove)&&Nn(n.add)&&Nn(n.unsubscribe)}function lg(n){Nn(n)?n():n.unsubscribe()}var ri={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var ms={setTimeout(n,e,...t){let{delegate:i}=ms;return i?.setTimeout?i.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=ms;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function cg(n){ms.setTimeout(()=>{let{onUnhandledError:e}=ri;if(e)e(n);else throw n})}function Jd(){}var ug=Kd("C",void 0,void 0);function dg(n){return Kd("E",void 0,n)}function fg(n){return Kd("N",n,void 0)}function Kd(n,e,t){return{kind:n,value:e,error:t}}var zr=null;function gs(n){if(ri.useDeprecatedSynchronousErrorHandling){let e=!zr;if(e&&(zr={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:i}=zr;if(zr=null,t)throw i}}else n()}function hg(n){ri.useDeprecatedSynchronousErrorHandling&&zr&&(zr.errorThrown=!0,zr.error=n)}var Gr=class extends En{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,yl(e)&&e.add(this)):this.destination=oM}static create(e,t,i){return new _s(e,t,i)}next(e){this.isStopped?ef(fg(e),this):this._next(e)}error(e){this.isStopped?ef(dg(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?ef(ug,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},rM=Function.prototype.bind;function Qd(n,e){return rM.call(n,e)}var tf=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(i){vl(i)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(i){vl(i)}else vl(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){vl(t)}}},_s=class extends Gr{constructor(e,t,i){super();let r;if(Nn(e)||!e)r={next:e??void 0,error:t??void 0,complete:i??void 0};else{let s;this&&ri.useDeprecatedNextContext?(s=Object.create(e),s.unsubscribe=()=>this.unsubscribe(),r={next:e.next&&Qd(e.next,s),error:e.error&&Qd(e.error,s),complete:e.complete&&Qd(e.complete,s)}):r=e}this.destination=new tf(r)}};function vl(n){ri.useDeprecatedSynchronousErrorHandling?hg(n):cg(n)}function sM(n){throw n}function ef(n,e){let{onStoppedNotification:t}=ri;t&&ms.setTimeout(()=>t(n,e))}var oM={closed:!0,next:Jd,error:sM,complete:Jd};var pg=typeof Symbol=="function"&&Symbol.observable||"@@observable";function mg(n){return n}function gg(n){return n.length===0?mg:n.length===1?n[0]:function(t){return n.reduce((i,r)=>r(i),t)}}var nf=(()=>{class n{constructor(t){t&&(this._subscribe=t)}lift(t){let i=new n;return i.source=this,i.operator=t,i}subscribe(t,i,r){let s=lM(t)?t:new _s(t,i,r);return gs(()=>{let{operator:o,source:a}=this;s.add(o?o.call(s,a):a?this._subscribe(s):this._trySubscribe(s))}),s}_trySubscribe(t){try{return this._subscribe(t)}catch(i){t.error(i)}}forEach(t,i){return i=_g(i),new i((r,s)=>{let o=new _s({next:a=>{try{t(a)}catch(l){s(l),o.unsubscribe()}},error:s,complete:r});this.subscribe(o)})}_subscribe(t){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(t)}[pg](){return this}pipe(...t){return gg(t)(this)}toPromise(t){return t=_g(t),new t((i,r)=>{let s;this.subscribe(o=>s=o,o=>r(o),()=>i(s))})}}return n.create=e=>new n(e),n})();function _g(n){var e;return(e=n??ri.Promise)!==null&&e!==void 0?e:Promise}function aM(n){return n&&Nn(n.next)&&Nn(n.error)&&Nn(n.complete)}function lM(n){return n&&n instanceof Gr||aM(n)&&yl(n)}function cM(n){return Nn(n?.lift)}function yg(n){return e=>{if(cM(e))return e.lift(function(t){try{return n(t,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function vg(n,e,t,i,r){return new rf(n,e,t,i,r)}var rf=class extends Gr{constructor(e,t,i,r,s,o){super(e),this.onFinalize=s,this.shouldUnsubscribe=o,this._next=t?function(a){try{t(a)}catch(l){e.error(l)}}:super._next,this._error=r?function(a){try{r(a)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(a){e.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var xg=gl(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var pr=(()=>{class n extends nf{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let i=new xl(this,this);return i.operator=t,i}_throwIfClosed(){if(this.closed)throw new xg}next(t){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(t)}})}error(t){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:i}=this;for(;i.length;)i.shift().error(t)}})}complete(){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:i,isStopped:r,observers:s}=this;return i||r?Zd:(this.currentObservers=null,s.push(t),new En(()=>{this.currentObservers=null,Ao(s,t)}))}_checkFinalizedStatuses(t){let{hasError:i,thrownError:r,isStopped:s}=this;i?t.error(r):s&&t.complete()}asObservable(){let t=new nf;return t.source=this,t}}return n.create=(e,t)=>new xl(e,t),n})(),xl=class extends pr{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.next)===null||i===void 0||i.call(t,e)}error(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.error)===null||i===void 0||i.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,i;return(i=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&i!==void 0?i:Zd}};var Ro=class extends pr{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:i}=this;if(e)throw t;return this._throwIfClosed(),i}next(e){super.next(this._value=e)}};function sf(n,e){return yg((t,i)=>{let r=0;t.subscribe(vg(i,s=>{i.next(n.call(e,s,r++))}))})}var i0="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",tt=class extends Error{code;constructor(e,t){super(r0(e,t)),this.code=e}};function uM(n){return`NG0${Math.abs(n)}`}function r0(n,e){return`${uM(n)}${e?": "+e:""}`}function s0(n){return{toString:n}.toString()}function Dt(n){for(let e in n)if(n[e]===Dt)return e;throw Error("Could not find renamed property on target object.")}function Zn(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(Zn).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let i=t.indexOf(`
`);return i>=0?t.slice(0,i):t}function yf(n,e){return n?e?`${n} ${e}`:n:e||""}var dM=Dt({__forward_ref__:Dt});function o0(n){return n.__forward_ref__=o0,n.toString=function(){return Zn(this())},n}function ai(n){return fM(n)?n():n}function fM(n){return typeof n=="function"&&n.hasOwnProperty(dM)&&n.__forward_ref__===o0}function Ut(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function uh(n){return{providers:n.providers||[],imports:n.imports||[]}}function dh(n){return Mg(n,a0)||Mg(n,l0)}function Mg(n,e){return n.hasOwnProperty(e)?n[e]:null}function hM(n){let e=n&&(n[a0]||n[l0]);return e||null}function bg(n){return n&&(n.hasOwnProperty(Sg)||n.hasOwnProperty(pM))?n[Sg]:null}var a0=Dt({\u0275prov:Dt}),Sg=Dt({\u0275inj:Dt}),l0=Dt({ngInjectableDef:Dt}),pM=Dt({ngInjectorDef:Dt}),ct=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=Ut({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function c0(n){return n&&!!n.\u0275providers}var mM=Dt({\u0275cmp:Dt}),gM=Dt({\u0275dir:Dt}),_M=Dt({\u0275pipe:Dt});var Eg=Dt({\u0275fac:Dt}),Fo=Dt({__NG_ELEMENT_ID__:Dt}),wg=Dt({__NG_ENV_ID__:Dt});function bs(n){return typeof n=="string"?n:n==null?"":String(n)}function yM(n){return typeof n=="function"?n.name||n.toString():typeof n=="object"&&n!=null&&typeof n.type=="function"?n.type.name||n.type.toString():bs(n)}function u0(n,e){throw new tt(-200,n)}function fh(n,e){throw new tt(-201,!1)}var et=(function(n){return n[n.Default=0]="Default",n[n.Host=1]="Host",n[n.Self=2]="Self",n[n.SkipSelf=4]="SkipSelf",n[n.Optional=8]="Optional",n})(et||{}),vf;function d0(){return vf}function Yn(n){let e=vf;return vf=n,e}function f0(n,e,t){let i=dh(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(t&et.Optional)return null;if(e!==void 0)return e;fh(n,"Injector")}var vM={},Wr=vM,xM="__NG_DI_FLAG__",Dl=class{injector;constructor(e){this.injector=e}retrieve(e,t){let i=t;return this.injector.get(e,i.optional?ml:Wr,i)}},Il="ngTempTokenPath",MM="ngTokenPath",bM=/\n/gm,SM="\u0275",Tg="__source";function EM(n,e=et.Default){if(Io()===void 0)throw new tt(-203,!1);if(Io()===null)return f0(n,void 0,e);{let t=Io(),i;return t instanceof Dl?i=t.injector:i=t,i.get(n,e&et.Optional?null:void 0,e)}}function _t(n,e=et.Default){return(d0()||EM)(ai(n),e)}function Qe(n,e=et.Default){return _t(n,Kl(e))}function Kl(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function xf(n){let e=[];for(let t=0;t<n.length;t++){let i=ai(n[t]);if(Array.isArray(i)){if(i.length===0)throw new tt(900,!1);let r,s=et.Default;for(let o=0;o<i.length;o++){let a=i[o],l=wM(a);typeof l=="number"?l===-1?r=a.token:s|=l:r=a}e.push(_t(r,s))}else e.push(_t(i))}return e}function wM(n){return n[xM]}function TM(n,e,t,i){let r=n[Il];throw e[Tg]&&r.unshift(e[Tg]),n.message=CM(`
`+n.message,r,t,i),n[MM]=r,n[Il]=null,n}function CM(n,e,t,i=null){n=n&&n.charAt(0)===`
`&&n.charAt(1)==SM?n.slice(2):n;let r=Zn(e);if(Array.isArray(e))r=e.map(Zn).join(" -> ");else if(typeof e=="object"){let s=[];for(let o in e)if(e.hasOwnProperty(o)){let a=e[o];s.push(o+":"+(typeof a=="string"?JSON.stringify(a):Zn(a)))}r=`{${s.join(", ")}}`}return`${t}${i?"("+i+")":""}[${r}]: ${n.replace(bM,`
  `)}`}function Oo(n,e){let t=n.hasOwnProperty(Eg);return t?n[Eg]:null}function DM(n,e,t){if(n.length!==e.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],s=e[i];if(t&&(r=t(r),s=t(s)),s!==r)return!1}return!0}function IM(n){return n.flat(Number.POSITIVE_INFINITY)}function hh(n,e){n.forEach(t=>Array.isArray(t)?hh(t,e):e(t))}function h0(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function Al(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function AM(n,e,t,i){let r=n.length;if(r==e)n.push(t,i);else if(r===1)n.push(i,n[0]),n[0]=t;else{for(r--,n.push(n[r-1],n[r]);r>e;){let s=r-2;n[r]=n[s],r--}n[e]=t,n[e+1]=i}}function ph(n,e,t){let i=Yo(n,e);return i>=0?n[i|1]=t:(i=~i,AM(n,i,e,t)),i}function of(n,e){let t=Yo(n,e);if(t>=0)return n[t|1]}function Yo(n,e){return RM(n,e,1)}function RM(n,e,t){let i=0,r=n.length>>t;for(;r!==i;){let s=i+(r-i>>1),o=n[s<<t];if(e===o)return s<<t;o>e?r=s:i=s+1}return~(r<<t)}var Ss={},kn=[],Rl=new ct(""),p0=new ct("",-1),m0=new ct(""),Nl=class{get(e,t=Wr){if(t===Wr){let i=new Error(`NullInjectorError: No provider for ${Zn(e)}!`);throw i.name="NullInjectorError",i}return t}};function ko(n){return n[mM]||null}function NM(n){return n[gM]||null}function PM(n){return n[_M]||null}function LM(n){return{\u0275providers:n}}function FM(...n){return{\u0275providers:g0(!0,n),\u0275fromNgModule:!0}}function g0(n,...e){let t=[],i=new Set,r,s=o=>{t.push(o)};return hh(e,o=>{let a=o;Mf(a,s,[],i)&&(r||=[],r.push(a))}),r!==void 0&&_0(r,s),t}function _0(n,e){for(let t=0;t<n.length;t++){let{ngModule:i,providers:r}=n[t];mh(r,s=>{e(s,i)})}}function Mf(n,e,t,i){if(n=ai(n),!n)return!1;let r=null,s=bg(n),o=!s&&ko(n);if(!s&&!o){let l=n.ngModule;if(s=bg(l),s)r=l;else return!1}else{if(o&&!o.standalone)return!1;r=n}let a=i.has(r);if(o){if(a)return!1;if(i.add(r),o.dependencies){let l=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let c of l)Mf(c,e,t,i)}}else if(s){if(s.imports!=null&&!a){i.add(r);let c;hh(s.imports,u=>{Mf(u,e,t,i)&&(c||=[],c.push(u))}),c!==void 0&&_0(c,e)}if(!a){let c=Oo(r)||(()=>new r);e({provide:r,useFactory:c,deps:kn},r),e({provide:m0,useValue:r,multi:!0},r),e({provide:Rl,useValue:()=>_t(r),multi:!0},r)}let l=s.providers;if(l!=null&&!a){let c=n;mh(l,u=>{e(u,c)})}}else return!1;return r!==n&&n.providers!==void 0}function mh(n,e){for(let t of n)c0(t)&&(t=t.\u0275providers),Array.isArray(t)?mh(t,e):e(t)}var OM=Dt({provide:String,useValue:Dt});function y0(n){return n!==null&&typeof n=="object"&&OM in n}function kM(n){return!!(n&&n.useExisting)}function UM(n){return!!(n&&n.useFactory)}function bf(n){return typeof n=="function"}var Ql=new ct(""),bl={},Cg={},af;function gh(){return af===void 0&&(af=new Nl),af}var _r=class{},Uo=class extends _r{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,i,r){super(),this.parent=t,this.source=i,this.scopes=r,Ef(e,o=>this.processProvider(o)),this.records.set(p0,ys(void 0,this)),r.has("environment")&&this.records.set(_r,ys(void 0,this));let s=this.records.get(Ql);s!=null&&typeof s.value=="string"&&this.scopes.add(s.value),this.injectorDefTypes=new Set(this.get(m0,kn,et.Self))}retrieve(e,t){let i=t;return this.get(e,i.optional?ml:Wr,i)}destroy(){Po(this),this._destroyed=!0;let e=Ye(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of t)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),Ye(e)}}onDestroy(e){return Po(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){Po(this);let t=Gi(this),i=Yn(void 0),r;try{return e()}finally{Gi(t),Yn(i)}}get(e,t=Wr,i=et.Default){if(Po(this),e.hasOwnProperty(wg))return e[wg](this);i=Kl(i);let r,s=Gi(this),o=Yn(void 0);try{if(!(i&et.SkipSelf)){let l=this.records.get(e);if(l===void 0){let c=WM(e)&&dh(e);c&&this.injectableDefInScope(c)?l=ys(Sf(e),bl):l=null,this.records.set(e,l)}if(l!=null)return this.hydrate(e,l,i)}let a=i&et.Self?gh():this.parent;return t=i&et.Optional&&t===Wr?null:t,a.get(e,t)}catch(a){if(a.name==="NullInjectorError"){if((a[Il]=a[Il]||[]).unshift(Zn(e)),s)throw a;return TM(a,e,"R3InjectorError",this.source)}else throw a}finally{Yn(o),Gi(s)}}resolveInjectorInitializers(){let e=Ye(null),t=Gi(this),i=Yn(void 0),r;try{let s=this.get(Rl,kn,et.Self);for(let o of s)o()}finally{Gi(t),Yn(i),Ye(e)}}toString(){let e=[],t=this.records;for(let i of t.keys())e.push(Zn(i));return`R3Injector[${e.join(", ")}]`}processProvider(e){e=ai(e);let t=bf(e)?e:ai(e&&e.provide),i=VM(e);if(!bf(e)&&e.multi===!0){let r=this.records.get(t);r||(r=ys(void 0,bl,!0),r.factory=()=>xf(r.multi),this.records.set(t,r)),t=e,r.multi.push(e)}this.records.set(t,i)}hydrate(e,t,i){let r=Ye(null);try{return t.value===Cg?u0(Zn(e)):t.value===bl&&(t.value=Cg,t.value=t.factory(void 0,i)),typeof t.value=="object"&&t.value&&GM(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{Ye(r)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=ai(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function Sf(n){let e=dh(n),t=e!==null?e.factory:Oo(n);if(t!==null)return t;if(n instanceof ct)throw new tt(204,!1);if(n instanceof Function)return BM(n);throw new tt(204,!1)}function BM(n){if(n.length>0)throw new tt(204,!1);let t=hM(n);return t!==null?()=>t.factory(n):()=>new n}function VM(n){if(y0(n))return ys(void 0,n.useValue);{let e=HM(n);return ys(e,bl)}}function HM(n,e,t){let i;if(bf(n)){let r=ai(n);return Oo(r)||Sf(r)}else if(y0(n))i=()=>ai(n.useValue);else if(UM(n))i=()=>n.useFactory(...xf(n.deps||[]));else if(kM(n))i=(r,s)=>_t(ai(n.useExisting),s!==void 0&&s&et.Optional?et.Optional:void 0);else{let r=ai(n&&(n.useClass||n.provide));if(zM(n))i=()=>new r(...xf(n.deps));else return Oo(r)||Sf(r)}return i}function Po(n){if(n.destroyed)throw new tt(205,!1)}function ys(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function zM(n){return!!n.deps}function GM(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function WM(n){return typeof n=="function"||typeof n=="object"&&n instanceof ct}function Ef(n,e){for(let t of n)Array.isArray(t)?Ef(t,e):t&&c0(t)?Ef(t.\u0275providers,e):e(t)}function v0(n,e){let t;n instanceof Uo?(Po(n),t=n):t=new Dl(n);let i,r=Gi(t),s=Yn(void 0);try{return e()}finally{Gi(r),Yn(s)}}function x0(){return d0()!==void 0||Io()!=null}function jM(n){if(!x0())throw new tt(-203,!1)}function $M(n){return typeof n=="function"}var qi=0,je=1,Ge=2,yn=3,li=4,ci=5,Bo=6,Pl=7,Yt=8,Es=9,Wi=10,fn=11,Vo=12,Dg=13,As=14,Ci=15,qr=16,vs=17,ji=18,ec=19,M0=20,gr=21,lf=22,Xr=23,Jn=24,cf=25,Pn=26,b0=1;var Yr=7,Ll=8,ws=9,gn=10;function jr(n){return Array.isArray(n)&&typeof n[b0]=="object"}function Xi(n){return Array.isArray(n)&&n[b0]===!0}function S0(n){return(n.flags&4)!==0}function Zo(n){return n.componentOffset>-1}function _h(n){return(n.flags&1)===1}function es(n){return!!n.template}function Fl(n){return(n[Ge]&512)!==0}function Rs(n){return(n[Ge]&256)===256}var wf=class{previousValue;currentValue;firstChange;constructor(e,t,i){this.previousValue=e,this.currentValue=t,this.firstChange=i}isFirstChange(){return this.firstChange}};function E0(n,e,t,i){e!==null?e.applyValueToInputSignal(e,i):n[t]=i}function qM(n){return n.type.prototype.ngOnChanges&&(n.setInput=YM),XM}function XM(){let n=T0(this),e=n?.current;if(e){let t=n.previous;if(t===Ss)n.previous=e;else for(let i in e)t[i]=e[i];n.current=null,this.ngOnChanges(e)}}function YM(n,e,t,i,r){let s=this.declaredInputs[i],o=T0(n)||ZM(n,{previous:Ss,current:null}),a=o.current||(o.current={}),l=o.previous,c=l[s];a[s]=new wf(c&&c.currentValue,t,l===Ss),E0(n,e,r,t)}var w0="__ngSimpleChanges__";function T0(n){return n[w0]||null}function ZM(n,e){return n[w0]=e}var Ig=null;var Ct=function(n,e=null,t){Ig?.(n,e,t)},C0="svg",JM="math";function Di(n){for(;Array.isArray(n);)n=n[qi];return n}function D0(n,e){return Di(e[n])}function Ri(n,e){return Di(e[n.index])}function yh(n,e){return n.data[e]}function KM(n,e){return n[e]}function I0(n,e,t,i){t>=n.data.length&&(n.data[t]=null,n.blueprint[t]=null),e[t]=i}function yr(n,e){let t=e[n];return jr(t)?t:t[qi]}function QM(n){return(n[Ge]&4)===4}function vh(n){return(n[Ge]&128)===128}function eb(n){return Xi(n[yn])}function Ts(n,e){return e==null?null:n[e]}function A0(n){n[vs]=0}function R0(n){n[Ge]&1024||(n[Ge]|=1024,vh(n)&&Jo(n))}function tb(n,e){for(;n>0;)e=e[As],n--;return e}function tc(n){return!!(n[Ge]&9216||n[Jn]?.dirty)}function Tf(n){n[Wi].changeDetectionScheduler?.notify(8),n[Ge]&64&&(n[Ge]|=1024),tc(n)&&Jo(n)}function Jo(n){n[Wi].changeDetectionScheduler?.notify(0);let e=Zr(n);for(;e!==null&&!(e[Ge]&8192||(e[Ge]|=8192,!vh(e)));)e=Zr(e)}function N0(n,e){if(Rs(n))throw new tt(911,!1);n[gr]===null&&(n[gr]=[]),n[gr].push(e)}function nb(n,e){if(n[gr]===null)return;let t=n[gr].indexOf(e);t!==-1&&n[gr].splice(t,1)}function Zr(n){let e=n[yn];return Xi(e)?e[yn]:e}function xh(n){return n[Pl]??=[]}function Mh(n){return n.cleanup??=[]}function ib(n,e,t,i){let r=xh(e);r.push(t),n.firstCreatePass&&Mh(n).push(i,r.length-1)}var Ze={lFrame:V0(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Cf=!1;function rb(){return Ze.lFrame.elementDepthCount}function sb(){Ze.lFrame.elementDepthCount++}function ob(){Ze.lFrame.elementDepthCount--}function P0(){return Ze.bindingsEnabled}function ab(){return Ze.skipHydrationRootTNode!==null}function lb(n){return Ze.skipHydrationRootTNode===n}function cb(){Ze.skipHydrationRootTNode=null}function ut(){return Ze.lFrame.lView}function wn(){return Ze.lFrame.tView}function Oe(n){return Ze.lFrame.contextLView=n,n[Yt]}function ke(n){return Ze.lFrame.contextLView=null,n}function Yi(){let n=L0();for(;n!==null&&n.type===64;)n=n.parent;return n}function L0(){return Ze.lFrame.currentTNode}function ub(){let n=Ze.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function Ns(n,e){let t=Ze.lFrame;t.currentTNode=n,t.isParent=e}function F0(){return Ze.lFrame.isParent}function db(){Ze.lFrame.isParent=!1}function fb(){return Ze.lFrame.contextLView}function O0(){return Cf}function Ol(n){let e=Cf;return Cf=n,e}function hb(){return Ze.lFrame.bindingIndex}function pb(n){return Ze.lFrame.bindingIndex=n}function Ko(){return Ze.lFrame.bindingIndex++}function bh(n){let e=Ze.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function mb(){return Ze.lFrame.inI18n}function gb(n,e){let t=Ze.lFrame;t.bindingIndex=t.bindingRootIndex=n,Df(e)}function _b(){return Ze.lFrame.currentDirectiveIndex}function Df(n){Ze.lFrame.currentDirectiveIndex=n}function yb(n){let e=Ze.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function k0(){return Ze.lFrame.currentQueryIndex}function Sh(n){Ze.lFrame.currentQueryIndex=n}function vb(n){let e=n[je];return e.type===2?e.declTNode:e.type===1?n[ci]:null}function U0(n,e,t){if(t&et.SkipSelf){let r=e,s=n;for(;r=r.parent,r===null&&!(t&et.Host);)if(r=vb(s),r===null||(s=s[As],r.type&10))break;if(r===null)return!1;e=r,n=s}let i=Ze.lFrame=B0();return i.currentTNode=e,i.lView=n,!0}function Eh(n){let e=B0(),t=n[je];Ze.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function B0(){let n=Ze.lFrame,e=n===null?null:n.child;return e===null?V0(n):e}function V0(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function H0(){let n=Ze.lFrame;return Ze.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var z0=H0;function wh(){let n=H0();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function xb(n){return(Ze.lFrame.contextLView=tb(n,Ze.lFrame.contextLView))[Yt]}function Ni(){return Ze.lFrame.selectedIndex}function Jr(n){Ze.lFrame.selectedIndex=n}function G0(){let n=Ze.lFrame;return yh(n.tView,n.selectedIndex)}function Tn(){Ze.lFrame.currentNamespace=C0}function W0(){return Ze.lFrame.currentNamespace}var j0=!0;function Th(){return j0}function Ch(n){j0=n}function Mb(n,e,t){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:s}=e.type.prototype;if(i){let o=qM(e);(t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o)}r&&(t.preOrderHooks??=[]).push(0-n,r),s&&((t.preOrderHooks??=[]).push(n,s),(t.preOrderCheckHooks??=[]).push(n,s))}function $0(n,e){for(let t=e.directiveStart,i=e.directiveEnd;t<i;t++){let s=n.data[t].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:u}=s;o&&(n.contentHooks??=[]).push(-t,o),a&&((n.contentHooks??=[]).push(t,a),(n.contentCheckHooks??=[]).push(t,a)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),u!=null&&(n.destroyHooks??=[]).push(t,u)}}function Sl(n,e,t){q0(n,e,3,t)}function El(n,e,t,i){(n[Ge]&3)===t&&q0(n,e,t,i)}function uf(n,e){let t=n[Ge];(t&3)===e&&(t&=16383,t+=1,n[Ge]=t)}function q0(n,e,t,i){let r=i!==void 0?n[vs]&65535:0,s=i??-1,o=e.length-1,a=0;for(let l=r;l<o;l++)if(typeof e[l+1]=="number"){if(a=e[l],i!=null&&a>=i)break}else e[l]<0&&(n[vs]+=65536),(a<s||s==-1)&&(bb(n,t,e,l),n[vs]=(n[vs]&4294901760)+l+2),l++}function Ag(n,e){Ct(4,n,e);let t=Ye(null);try{e.call(n)}finally{Ye(t),Ct(5,n,e)}}function bb(n,e,t,i){let r=t[i]<0,s=t[i+1],o=r?-t[i]:t[i],a=n[o];r?n[Ge]>>14<n[vs]>>16&&(n[Ge]&3)===e&&(n[Ge]+=16384,Ag(a,s)):Ag(a,s)}var Ms=-1,Ho=class{factory;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,i){this.factory=e,this.canSeeViewProviders=t,this.injectImpl=i}};function Sb(n){return(n.flags&8)!==0}function Eb(n){return(n.flags&16)!==0}function wb(n,e,t){let i=0;for(;i<t.length;){let r=t[i];if(typeof r=="number"){if(r!==0)break;i++;let s=t[i++],o=t[i++],a=t[i++];n.setAttribute(e,o,a,s)}else{let s=r,o=t[++i];Cb(s)?n.setProperty(e,s,o):n.setAttribute(e,s,o),i++}}return i}function Tb(n){return n===3||n===4||n===6}function Cb(n){return n.charCodeAt(0)===64}function Dh(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let i=0;i<e.length;i++){let r=e[i];typeof r=="number"?t=r:t===0||(t===-1||t===2?Rg(n,t,r,null,e[++i]):Rg(n,t,r,null,null))}}return n}function Rg(n,e,t,i,r){let s=0,o=n.length;if(e===-1)o=-1;else for(;s<n.length;){let a=n[s++];if(typeof a=="number"){if(a===e){o=-1;break}else if(a>e){o=s-1;break}}}for(;s<n.length;){let a=n[s];if(typeof a=="number")break;if(a===t){r!==null&&(n[s+1]=r);return}s++,r!==null&&s++}o!==-1&&(n.splice(o,0,e),s=o+1),n.splice(s++,0,t),r!==null&&n.splice(s++,0,r)}function X0(n){return n!==Ms}function kl(n){return n&32767}function Db(n){return n>>16}function Ul(n,e){let t=Db(n),i=e;for(;t>0;)i=i[As],t--;return i}var If=!0;function Ng(n){let e=If;return If=n,e}var Ib=256,Y0=Ib-1,Z0=5,Ab=0,Ti={};function Rb(n,e,t){let i;typeof t=="string"?i=t.charCodeAt(0)||0:t.hasOwnProperty(Fo)&&(i=t[Fo]),i==null&&(i=t[Fo]=Ab++);let r=i&Y0,s=1<<r;e.data[n+(r>>Z0)]|=s}function J0(n,e){let t=K0(n,e);if(t!==-1)return t;let i=e[je];i.firstCreatePass&&(n.injectorIndex=e.length,df(i.data,n),df(e,null),df(i.blueprint,null));let r=Ih(n,e),s=n.injectorIndex;if(X0(r)){let o=kl(r),a=Ul(r,e),l=a[je].data;for(let c=0;c<8;c++)e[s+c]=a[o+c]|l[o+c]}return e[s+8]=r,s}function df(n,e){n.push(0,0,0,0,0,0,0,0,e)}function K0(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function Ih(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,i=null,r=e;for(;r!==null;){if(i=i_(r),i===null)return Ms;if(t++,r=r[As],i.injectorIndex!==-1)return i.injectorIndex|t<<16}return Ms}function Nb(n,e,t){Rb(n,e,t)}function Q0(n,e,t){if(t&et.Optional||n!==void 0)return n;fh(e,"NodeInjector")}function e_(n,e,t,i){if(t&et.Optional&&i===void 0&&(i=null),(t&(et.Self|et.Host))===0){let r=n[Es],s=Yn(void 0);try{return r?r.get(e,i,t&et.Optional):f0(e,i,t&et.Optional)}finally{Yn(s)}}return Q0(i,e,t)}function t_(n,e,t,i=et.Default,r){if(n!==null){if(e[Ge]&2048&&!(i&et.Self)){let o=Ob(n,e,t,i,Ti);if(o!==Ti)return o}let s=n_(n,e,t,i,Ti);if(s!==Ti)return s}return e_(e,t,i,r)}function n_(n,e,t,i,r){let s=Lb(t);if(typeof s=="function"){if(!U0(e,n,i))return i&et.Host?Q0(r,t,i):e_(e,t,i,r);try{let o;if(o=s(i),o==null&&!(i&et.Optional))fh(t);else return o}finally{z0()}}else if(typeof s=="number"){let o=null,a=K0(n,e),l=Ms,c=i&et.Host?e[Ci][ci]:null;for((a===-1||i&et.SkipSelf)&&(l=a===-1?Ih(n,e):e[a+8],l===Ms||!Lg(i,!1)?a=-1:(o=e[je],a=kl(l),e=Ul(l,e)));a!==-1;){let u=e[je];if(Pg(s,a,u.data)){let d=Pb(a,e,t,o,i,c);if(d!==Ti)return d}l=e[a+8],l!==Ms&&Lg(i,e[je].data[a+8]===c)&&Pg(s,a,e)?(o=u,a=kl(l),e=Ul(l,e)):a=-1}}return r}function Pb(n,e,t,i,r,s){let o=e[je],a=o.data[n+8],l=i==null?Zo(a)&&If:i!=o&&(a.type&3)!==0,c=r&et.Host&&s===a,u=wl(a,o,t,l,c);return u!==null?Bl(e,o,u,a,r):Ti}function wl(n,e,t,i,r){let s=n.providerIndexes,o=e.data,a=s&1048575,l=n.directiveStart,c=n.directiveEnd,u=s>>20,d=i?a:a+u,h=r?a+u:c;for(let f=d;f<h;f++){let p=o[f];if(f<l&&t===p||f>=l&&p.type===t)return f}if(r){let f=o[l];if(f&&es(f)&&f.type===t)return l}return null}function Bl(n,e,t,i,r){let s=n[t],o=e.data;if(s instanceof Ho){let a=s;a.resolving&&u0(yM(o[t]));let l=Ng(a.canSeeViewProviders);a.resolving=!0;let c,u=a.injectImpl?Yn(a.injectImpl):null,d=U0(n,i,et.Default);try{s=n[t]=a.factory(void 0,r,o,n,i),e.firstCreatePass&&t>=i.directiveStart&&Mb(t,o[t],e)}finally{u!==null&&Yn(u),Ng(l),a.resolving=!1,z0()}}return s}function Lb(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=n.hasOwnProperty(Fo)?n[Fo]:void 0;return typeof e=="number"?e>=0?e&Y0:Fb:e}function Pg(n,e,t){let i=1<<n;return!!(t[e+(n>>Z0)]&i)}function Lg(n,e){return!(n&et.Self)&&!(n&et.Host&&e)}var $r=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,i){return t_(this._tNode,this._lView,e,Kl(i),t)}};function Fb(){return new $r(Yi(),ut())}function Ob(n,e,t,i,r){let s=n,o=e;for(;s!==null&&o!==null&&o[Ge]&2048&&!Fl(o);){let a=n_(s,o,t,i|et.Self,Ti);if(a!==Ti)return a;let l=s.parent;if(!l){let c=o[M0];if(c){let u=c.get(t,Ti,i);if(u!==Ti)return u}l=i_(o),o=o[As]}s=l}return r}function i_(n){let e=n[je],t=e.type;return t===2?e.declTNode:t===1?n[ci]:null}function Fg(n,e=null,t=null,i){let r=kb(n,e,t,i);return r.resolveInjectorInitializers(),r}function kb(n,e=null,t=null,i,r=new Set){let s=[t||kn,FM(n)];return i=i||(typeof n=="object"?void 0:Zn(n)),new Uo(s,e||gh(),i||null,r)}var Cs=class n{static THROW_IF_NOT_FOUND=Wr;static NULL=new Nl;static create(e,t){if(Array.isArray(e))return Fg({name:""},t,e,"");{let i=e.name??"";return Fg({name:i},e.parent,e.providers,i)}}static \u0275prov=Ut({token:n,providedIn:"any",factory:()=>_t(p0)});static __NG_ELEMENT_ID__=-1};var Ub=new ct("");Ub.__NG_ELEMENT_ID__=n=>{let e=Yi();if(e===null)throw new tt(204,!1);if(e.type&2)return e.value;if(n&et.Optional)return null;throw new tt(204,!1)};var r_=!1,nc=(()=>{class n{static __NG_ELEMENT_ID__=Bb;static __NG_ENV_ID__=t=>t}return n})(),Vl=class extends nc{_lView;constructor(e){super(),this._lView=e}onDestroy(e){let t=this._lView;return Rs(t)?(e(),()=>{}):(N0(t,e),()=>nb(t,e))}};function Bb(){return new Vl(ut())}var Kr=class{},Ah=new ct("",{providedIn:"root",factory:()=>!1});var s_=new ct(""),Rh=new ct(""),ic=(()=>{class n{taskId=0;pendingTasks=new Set;get _hasPendingTasks(){return this.hasPendingTasks.value}hasPendingTasks=new Ro(!1);add(){this._hasPendingTasks||this.hasPendingTasks.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.pendingTasks.size===0&&this._hasPendingTasks&&this.hasPendingTasks.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this._hasPendingTasks&&this.hasPendingTasks.next(!1)}static \u0275prov=Ut({token:n,providedIn:"root",factory:()=>new n})}return n})();var Af=class extends pr{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,x0()&&(this.destroyRef=Qe(nc,{optional:!0})??void 0,this.pendingTasks=Qe(ic,{optional:!0})??void 0)}emit(e){let t=Ye(null);try{super.next(e)}finally{Ye(t)}}subscribe(e,t,i){let r=e,s=t||(()=>null),o=i;if(e&&typeof e=="object"){let l=e;r=l.next?.bind(l),s=l.error?.bind(l),o=l.complete?.bind(l)}this.__isAsync&&(s=this.wrapInTimeout(s),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let a=super.subscribe({next:r,error:s,complete:o});return e instanceof En&&e.add(a),a}wrapInTimeout(e){return t=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},mr=Af;function zo(...n){}function o_(n){let e,t;function i(){n=zo;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),i()})),()=>i()}function Og(n){return queueMicrotask(()=>n()),()=>{n=zo}}var Nh="isAngularZone",Hl=Nh+"_ID",Vb=0,_n=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new mr(!1);onMicrotaskEmpty=new mr(!1);onStable=new mr(!1);onError=new mr(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:s=r_}=e;if(typeof Zone>"u")throw new tt(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=s,Gb(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Nh)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new tt(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new tt(909,!1)}run(e,t,i){return this._inner.run(e,t,i)}runTask(e,t,i,r){let s=this._inner,o=s.scheduleEventTask("NgZoneEvent: "+r,e,Hb,zo,zo);try{return s.runTask(o,t,i)}finally{s.cancelTask(o)}}runGuarded(e,t,i){return this._inner.runGuarded(e,t,i)}runOutsideAngular(e){return this._outer.run(e)}},Hb={};function Ph(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function zb(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){o_(()=>{n.callbackScheduled=!1,Rf(n),n.isCheckStableRunning=!0,Ph(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),Rf(n)}function Gb(n){let e=()=>{zb(n)},t=Vb++;n._inner=n._inner.fork({name:"angular",properties:{[Nh]:!0,[Hl]:t,[Hl+t]:!0},onInvokeTask:(i,r,s,o,a,l)=>{if(Wb(l))return i.invokeTask(s,o,a,l);try{return kg(n),i.invokeTask(s,o,a,l)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),Ug(n)}},onInvoke:(i,r,s,o,a,l,c)=>{try{return kg(n),i.invoke(s,o,a,l,c)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!jb(l)&&e(),Ug(n)}},onHasTask:(i,r,s,o)=>{i.hasTask(s,o),r===s&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,Rf(n),Ph(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(i,r,s,o)=>(i.handleError(s,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function Rf(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function kg(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function Ug(n){n._nesting--,Ph(n)}var zl=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new mr;onMicrotaskEmpty=new mr;onStable=new mr;onError=new mr;run(e,t,i){return e.apply(t,i)}runGuarded(e,t,i){return e.apply(t,i)}runOutsideAngular(e){return e()}runTask(e,t,i,r){return e.apply(t,i)}};function Wb(n){return a_(n,"__ignore_ng_zone__")}function jb(n){return a_(n,"__scheduler_tick__")}function a_(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Ii=class{_console=console;handleError(e){this._console.error("ERROR",e)}},$b=new ct("",{providedIn:"root",factory:()=>{let n=Qe(_n),e=Qe(Ii);return t=>n.runOutsideAngular(()=>e.handleError(t))}}),Nf=class{destroyed=!1;listeners=null;errorHandler=Qe(Ii,{optional:!0});destroyRef=Qe(nc);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(e){if(this.destroyed)throw new tt(953,!1);return(this.listeners??=[]).push(e),{unsubscribe:()=>{let t=this.listeners?.indexOf(e);t!==void 0&&t!==-1&&this.listeners?.splice(t,1)}}}emit(e){if(this.destroyed){console.warn(r0(953,!1));return}if(this.listeners===null)return;let t=Ye(null);try{for(let i of this.listeners)try{i(e)}catch(r){this.errorHandler?.handleError(r)}}finally{Ye(t)}}};function rc(n){return new Nf}function qb(){return Ps(Yi(),ut())}function Ps(n,e){return new Qo(Ri(n,e))}var Qo=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=qb}return n})();function Xb(n){return n instanceof Qo?n.nativeElement:n}function zt(n,e){let t=$d(n,e?.equal),i=t[wi];return t.set=r=>pl(i,r),t.update=r=>qd(i,r),t.asReadonly=Yb.bind(t),t}function Yb(){let n=this[wi];if(n.readonlyFn===void 0){let e=()=>this();e[wi]=n,n.readonlyFn=e}return n.readonlyFn}function Zb(){return this._results[Symbol.iterator]()}var Pf=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new pr}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let i=IM(e);(this._changesDetected=!DM(this._results,i,t))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=Zb};function l_(n){return(n.flags&128)===128}var c_=(function(n){return n[n.OnPush=0]="OnPush",n[n.Default=1]="Default",n})(c_||{}),u_=new Map,Jb=0;function Kb(){return Jb++}function Qb(n){u_.set(n[ec],n)}function Lf(n){u_.delete(n[ec])}var Bg="__ngContext__";function ea(n,e){jr(e)?(n[Bg]=e[ec],Qb(e)):n[Bg]=e}function d_(n){return h_(n[Vo])}function f_(n){return h_(n[li])}function h_(n){for(;n!==null&&!Xi(n);)n=n[li];return n}var Ff;function p_(n){Ff=n}function eS(){if(Ff!==void 0)return Ff;if(typeof document<"u")return document;throw new tt(210,!1)}var Lh=new ct("",{providedIn:"root",factory:()=>tS}),tS="ng",Fh=new ct(""),ta=new ct("",{providedIn:"platform",factory:()=>"unknown"});var Oh=new ct("",{providedIn:"root",factory:()=>eS().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var nS="h",iS="b";var m_=!1,rS=new ct("",{providedIn:"root",factory:()=>m_});var g_=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(g_||{}),sc=new ct(""),Vg=new Set;function na(n){Vg.has(n)||(Vg.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var __=(()=>{class n{view;node;constructor(t,i){this.view=t,this.node=i}static __NG_ELEMENT_ID__=sS}return n})();function sS(){return new __(ut(),Yi())}var oS=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=Ut({token:n,providedIn:"root",factory:()=>new n})}return n})();var aS=(n,e,t,i)=>{};function lS(n,e,t,i){aS(n,e,t,i)}var cS=()=>null;function y_(n,e,t=!1){return cS(n,e,t)}function v_(n,e){let t=n.contentQueries;if(t!==null){let i=Ye(null);try{for(let r=0;r<t.length;r+=2){let s=t[r],o=t[r+1];if(o!==-1){let a=n.data[o];Sh(s),a.contentQueries(2,e[o],o)}}}finally{Ye(i)}}}function Of(n,e,t){Sh(0);let i=Ye(null);try{e(n,t)}finally{Ye(i)}}function x_(n,e,t){if(S0(e)){let i=Ye(null);try{let r=e.directiveStart,s=e.directiveEnd;for(let o=r;o<s;o++){let a=n.data[o];if(a.contentQueries){let l=t[o];a.contentQueries(1,l,o)}}}finally{Ye(i)}}}var Ai=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n})(Ai||{});var Gl=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${i0})`}};function kh(n){return n instanceof Gl?n.changingThisBreaksApplicationSecurity:n}function uS(n,e){let t=dS(n);if(t!=null&&t!==e){if(t==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${t} (see ${i0})`)}return t===e}function dS(n){return n instanceof Gl&&n.getTypeName()||null}var fS=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function hS(n){return n=String(n),n.match(fS)?n:"unsafe:"+n}function pS(n,e){return n.createText(e)}function mS(n,e,t){n.setValue(e,t)}function M_(n,e,t){return n.createElement(e,t)}function Wl(n,e,t,i,r){n.insertBefore(e,t,i,r)}function b_(n,e,t){n.appendChild(e,t)}function Hg(n,e,t,i,r){i!==null?Wl(n,e,t,i,r):b_(n,e,t)}function gS(n,e,t){n.removeChild(null,e,t)}function _S(n,e,t){n.setAttribute(e,"style",t)}function yS(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function S_(n,e,t){let{mergedAttrs:i,classes:r,styles:s}=t;i!==null&&wb(n,e,i),r!==null&&yS(n,e,r),s!==null&&_S(n,e,s)}var E_=(function(n){return n[n.NONE=0]="NONE",n[n.HTML=1]="HTML",n[n.STYLE=2]="STYLE",n[n.SCRIPT=3]="SCRIPT",n[n.URL=4]="URL",n[n.RESOURCE_URL=5]="RESOURCE_URL",n[n.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",n})(E_||{});function Ls(n){let e=xS();return e?e.sanitize(E_.URL,n)||"":uS(n,"URL")?kh(n):hS(bs(n))}function vS(n){if(n.toLowerCase().startsWith("on"))throw new tt(306,!1)}function xS(){let n=ut();return n&&n[Wi].sanitizer}function w_(n){return n.ownerDocument.defaultView}function MS(n,e,t){let i=n.length;for(;;){let r=n.indexOf(e,t);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let s=e.length;if(r+s===i||n.charCodeAt(r+s)<=32)return r}t=r+1}}var T_="ng-template";function bS(n,e,t,i){let r=0;if(i){for(;r<e.length&&typeof e[r]=="string";r+=2)if(e[r]==="class"&&MS(e[r+1].toLowerCase(),t,0)!==-1)return!0}else if(Uh(n))return!1;if(r=e.indexOf(1,r),r>-1){let s;for(;++r<e.length&&typeof(s=e[r])=="string";)if(s.toLowerCase()===t)return!0}return!1}function Uh(n){return n.type===4&&n.value!==T_}function SS(n,e,t){let i=n.type===4&&!t?T_:n.value;return e===i}function ES(n,e,t){let i=4,r=n.attrs,s=r!==null?CS(r):0,o=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!o&&!si(i)&&!si(l))return!1;if(o&&si(l))continue;o=!1,i=l|i&1;continue}if(!o)if(i&4){if(i=2|i&1,l!==""&&!SS(n,l,t)||l===""&&e.length===1){if(si(i))return!1;o=!0}}else if(i&8){if(r===null||!bS(n,r,l,t)){if(si(i))return!1;o=!0}}else{let c=e[++a],u=wS(l,r,Uh(n),t);if(u===-1){if(si(i))return!1;o=!0;continue}if(c!==""){let d;if(u>s?d="":d=r[u+1].toLowerCase(),i&2&&c!==d){if(si(i))return!1;o=!0}}}}return si(i)||o}function si(n){return(n&1)===0}function wS(n,e,t,i){if(e===null)return-1;let r=0;if(i||!t){let s=!1;for(;r<e.length;){let o=e[r];if(o===n)return r;if(o===3||o===6)s=!0;else if(o===1||o===2){let a=e[++r];for(;typeof a=="string";)a=e[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=s?1:2}return-1}else return DS(e,n)}function TS(n,e,t=!1){for(let i=0;i<e.length;i++)if(ES(n,e[i],t))return!0;return!1}function CS(n){for(let e=0;e<n.length;e++){let t=n[e];if(Tb(t))return e}return n.length}function DS(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let i=n[t];if(typeof i=="number")return-1;if(i===e)return t;t++}return-1}function zg(n,e){return n?":not("+e.trim()+")":e}function IS(n){let e=n[0],t=1,i=2,r="",s=!1;for(;t<n.length;){let o=n[t];if(typeof o=="string")if(i&2){let a=n[++t];r+="["+o+(a.length>0?'="'+a+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!si(o)&&(e+=zg(s,r),r=""),i=o,s=s||!si(i);t++}return r!==""&&(e+=zg(s,r)),e}function AS(n){return n.map(IS).join(",")}function RS(n){let e=[],t=[],i=1,r=2;for(;i<n.length;){let s=n[i];if(typeof s=="string")r===2?s!==""&&e.push(s,n[++i]):r===8&&t.push(s);else{if(!si(r))break;r=s}i++}return t.length&&e.push(1,...t),e}var ui={};function Bh(n,e,t,i,r,s,o,a,l,c,u){let d=Pn+i,h=d+r,f=NS(d,h),p=typeof c=="function"?c():c;return f[je]={type:n,blueprint:f,template:t,queries:null,viewQuery:a,declTNode:e,data:f.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:h,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof s=="function"?s():s,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:l,consts:p,incompleteFirstPass:!1,ssrId:u}}function NS(n,e){let t=[];for(let i=0;i<e;i++)t.push(i<n?null:ui);return t}function PS(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=Bh(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function Vh(n,e,t,i,r,s,o,a,l,c,u){let d=e.blueprint.slice();return d[qi]=r,d[Ge]=i|4|128|8|64|1024,(c!==null||n&&n[Ge]&2048)&&(d[Ge]|=2048),A0(d),d[yn]=d[As]=n,d[Yt]=t,d[Wi]=o||n&&n[Wi],d[fn]=a||n&&n[fn],d[Es]=l||n&&n[Es]||null,d[ci]=s,d[ec]=Kb(),d[Bo]=u,d[M0]=c,d[Ci]=e.type==2?n[Ci]:d,d}function LS(n,e,t){let i=Ri(e,n),r=PS(t),s=n[Wi].rendererFactory,o=Hh(n,Vh(n,r,null,C_(t),i,e,null,s.createRenderer(i,t),null,null,null));return n[e.index]=o}function C_(n){let e=16;return n.signals?e=4096:n.onPush&&(e=64),e}function D_(n,e,t,i){if(t===0)return-1;let r=e.length;for(let s=0;s<t;s++)e.push(i),n.blueprint.push(i),n.data.push(null);return r}function Hh(n,e){return n[Vo]?n[Dg][li]=e:n[Vo]=e,n[Dg]=e,e}function W(n=1){I_(wn(),ut(),Ni()+n,!1)}function I_(n,e,t,i){if(!i)if((e[Ge]&3)===3){let s=n.preOrderCheckHooks;s!==null&&Sl(e,s,t)}else{let s=n.preOrderHooks;s!==null&&El(e,s,0,t)}Jr(t)}var oc=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(oc||{});function kf(n,e,t,i){let r=Ye(null);try{let[s,o,a]=n.inputs[t],l=null;(o&oc.SignalBased)!==0&&(l=e[s][wi]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):a!==null&&(i=a.call(e,i)),n.setInput!==null?n.setInput(e,l,i,t,s):E0(e,l,s,i)}finally{Ye(r)}}function A_(n,e,t,i,r){let s=Ni(),o=i&2;try{Jr(-1),o&&e.length>Pn&&I_(n,e,Pn,!1),Ct(o?2:0,r),t(i,r)}finally{Jr(s),Ct(o?3:1,r)}}function zh(n,e,t){HS(n,e,t),(t.flags&64)===64&&zS(n,e,t)}function R_(n,e,t=Ri){let i=e.localNames;if(i!==null){let r=e.index+1;for(let s=0;s<i.length;s+=2){let o=i[s+1],a=o===-1?t(e,n):n[o];n[r++]=a}}}function FS(n,e,t,i){let s=i.get(rS,m_)||t===Ai.ShadowDom,o=n.selectRootElement(e,s);if(o?.tagName?.toLowerCase()==="script")throw new tt(905,!1);return OS(o),o}function OS(n){kS(n)}var kS=()=>null;function US(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function BS(n,e,t,i,r,s,o,a){if(!a&&Gh(e,n,t,i,r)){Zo(e)&&VS(t,e.index);return}if(e.type&3){let l=Ri(e,t);i=US(i),r=o!=null?o(r,e.value||"",i):r,s.setProperty(l,i,r)}else e.type&12}function VS(n,e){let t=yr(e,n);t[Ge]&16||(t[Ge]|=64)}function HS(n,e,t){let i=t.directiveStart,r=t.directiveEnd;Zo(t)&&LS(e,t,n.data[i+t.componentOffset]),n.firstCreatePass||J0(t,e);let s=t.initialInputs;for(let o=i;o<r;o++){let a=n.data[o],l=Bl(e,n,o,t);if(ea(l,e),s!==null&&$S(e,o-i,l,a,t,s),es(a)){let c=yr(t.index,e);c[Yt]=Bl(e,n,o,t)}}}function zS(n,e,t){let i=t.directiveStart,r=t.directiveEnd,s=t.index,o=_b();try{Jr(s);for(let a=i;a<r;a++){let l=n.data[a],c=e[a];Df(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&GS(l,c)}}finally{Jr(-1),Df(o)}}function GS(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function N_(n,e){let t=n.directiveRegistry,i=null;if(t)for(let r=0;r<t.length;r++){let s=t[r];TS(e,s.selectors,!1)&&(i??=[],es(s)?i.unshift(s):i.push(s))}return i}function WS(n,e,t,i,r,s){e[je].firstUpdatePass&&vS(t);let o=Ri(n,e);jS(e[fn],o,s,n.value,t,i,r)}function jS(n,e,t,i,r,s,o){if(s==null)n.removeAttribute(e,r,t);else{let a=o==null?bs(s):o(s,i||"",r);n.setAttribute(e,r,a,t)}}function $S(n,e,t,i,r,s){let o=s[e];if(o!==null)for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];kf(i,t,l,c)}}function qS(n,e){let t=n[Es],i=t?t.get(Ii,null):null;i&&i.handleError(e)}function Gh(n,e,t,i,r){let s=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],a=!1;if(o)for(let l=0;l<o.length;l+=2){let c=o[l],u=o[l+1],d=e.data[c];kf(d,t[c],u,r),a=!0}if(s)for(let l of s){let c=t[l],u=e.data[l];kf(u,c,i,r),a=!0}return a}function XS(n,e){let t=yr(e,n),i=t[je];YS(i,t);let r=t[qi];r!==null&&t[Bo]===null&&(t[Bo]=y_(r,t[Es])),Ct(18),Wh(i,t,t[Yt]),Ct(19,t[Yt])}function YS(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function Wh(n,e,t){Eh(e);try{let i=n.viewQuery;i!==null&&Of(1,i,t);let r=n.template;r!==null&&A_(n,e,r,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[ji]?.finishViewCreation(n),n.staticContentQueries&&v_(n,e),n.staticViewQueries&&Of(2,n.viewQuery,t);let s=n.components;s!==null&&ZS(e,s)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{e[Ge]&=-5,wh()}}function ZS(n,e){for(let t=0;t<e.length;t++)XS(n,e[t])}function ac(n,e,t,i){let r=Ye(null);try{let s=e.tView,a=n[Ge]&4096?4096:16,l=Vh(n,s,t,a,null,e,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=n[e.index];l[qr]=c;let u=n[ji];return u!==null&&(l[ji]=u.createEmbeddedView(s)),Wh(s,l,t),l}finally{Ye(r)}}function Go(n,e){return!e||e.firstChild===null||l_(n)}var JS;function jh(n,e){return JS(n,e)}var vr=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(vr||{});function P_(n){return(n.flags&32)===32}function xs(n,e,t,i,r){if(i!=null){let s,o=!1;Xi(i)?s=i:jr(i)&&(o=!0,i=i[qi]);let a=Di(i);n===0&&t!==null?r==null?b_(e,t,a):Wl(e,t,a,r||null,!0):n===1&&t!==null?Wl(e,t,a,r||null,!0):n===2?gS(e,a,o):n===3&&e.destroyNode(a),s!=null&&cE(e,n,s,t,r)}}function KS(n,e){L_(n,e),e[qi]=null,e[ci]=null}function QS(n,e,t,i,r,s){i[qi]=r,i[ci]=e,cc(n,i,t,1,r,s)}function L_(n,e){e[Wi].changeDetectionScheduler?.notify(9),cc(n,e,e[fn],2,null,null)}function eE(n){let e=n[Vo];if(!e)return ff(n[je],n);for(;e;){let t=null;if(jr(e))t=e[Vo];else{let i=e[gn];i&&(t=i)}if(!t){for(;e&&!e[li]&&e!==n;)jr(e)&&ff(e[je],e),e=e[yn];e===null&&(e=n),jr(e)&&ff(e[je],e),t=e&&e[li]}e=t}}function $h(n,e){let t=n[ws],i=t.indexOf(e);t.splice(i,1)}function lc(n,e){if(Rs(e))return;let t=e[fn];t.destroyNode&&cc(n,e,t,3,null,null),eE(e)}function ff(n,e){if(Rs(e))return;let t=Ye(null);try{e[Ge]&=-129,e[Ge]|=256,e[Jn]&&Do(e[Jn]),nE(n,e),tE(n,e),e[je].type===1&&e[fn].destroy();let i=e[qr];if(i!==null&&Xi(e[yn])){i!==e[yn]&&$h(i,e);let r=e[ji];r!==null&&r.detachView(n)}Lf(e)}finally{Ye(t)}}function tE(n,e){let t=n.cleanup,i=e[Pl];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]=="string"){let a=t[o+3];a>=0?i[a]():i[-a].unsubscribe(),o+=2}else{let a=i[t[o+1]];t[o].call(a)}i!==null&&(e[Pl]=null);let r=e[gr];if(r!==null){e[gr]=null;for(let o=0;o<r.length;o++){let a=r[o];a()}}let s=e[Xr];if(s!==null){e[Xr]=null;for(let o of s)o.destroy()}}function nE(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let i=0;i<t.length;i+=2){let r=e[t[i]];if(!(r instanceof Ho)){let s=t[i+1];if(Array.isArray(s))for(let o=0;o<s.length;o+=2){let a=r[s[o]],l=s[o+1];Ct(4,a,l);try{l.call(a)}finally{Ct(5,a,l)}}else{Ct(4,r,s);try{s.call(r)}finally{Ct(5,r,s)}}}}}function iE(n,e,t){return rE(n,e.parent,t)}function rE(n,e,t){let i=e;for(;i!==null&&i.type&168;)e=i,i=e.parent;if(i===null)return t[qi];if(Zo(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===Ai.None||r===Ai.Emulated)return null}return Ri(i,t)}function sE(n,e,t){return aE(n,e,t)}function oE(n,e,t){return n.type&40?Ri(n,t):null}var aE=oE,Gg;function qh(n,e,t,i){let r=iE(n,i,e),s=e[fn],o=i.parent||e[ci],a=sE(o,i,e);if(r!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)Hg(s,r,t[l],a,!1);else Hg(s,r,t,a,!1);Gg!==void 0&&Gg(s,i,e,t,r)}function Lo(n,e){if(e!==null){let t=e.type;if(t&3)return Ri(e,n);if(t&4)return Uf(-1,n[e.index]);if(t&8){let i=e.child;if(i!==null)return Lo(n,i);{let r=n[e.index];return Xi(r)?Uf(-1,r):Di(r)}}else{if(t&128)return Lo(n,e.next);if(t&32)return jh(e,n)()||Di(n[e.index]);{let i=F_(n,e);if(i!==null){if(Array.isArray(i))return i[0];let r=Zr(n[Ci]);return Lo(r,i)}else return Lo(n,e.next)}}}return null}function F_(n,e){if(e!==null){let i=n[Ci][ci],r=e.projection;return i.projection[r]}return null}function Uf(n,e){let t=gn+n+1;if(t<e.length){let i=e[t],r=i[je].firstChild;if(r!==null)return Lo(i,r)}return e[Yr]}function Xh(n,e,t,i,r,s,o){for(;t!=null;){if(t.type===128){t=t.next;continue}let a=i[t.index],l=t.type;if(o&&e===0&&(a&&ea(Di(a),i),t.flags|=2),!P_(t))if(l&8)Xh(n,e,t.child,i,r,s,!1),xs(e,n,r,a,s);else if(l&32){let c=jh(t,i),u;for(;u=c();)xs(e,n,r,u,s);xs(e,n,r,a,s)}else l&16?lE(n,e,i,t,r,s):xs(e,n,r,a,s);t=o?t.projectionNext:t.next}}function cc(n,e,t,i,r,s){Xh(t,i,n.firstChild,e,r,s,!1)}function lE(n,e,t,i,r,s){let o=t[Ci],l=o[ci].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let u=l[c];xs(e,n,r,u,s)}else{let c=l,u=o[yn];l_(i)&&(c.flags|=128),Xh(n,e,c,u,r,s,!0)}}function cE(n,e,t,i,r){let s=t[Yr],o=Di(t);s!==o&&xs(e,n,i,s,r);for(let a=gn;a<t.length;a++){let l=t[a];cc(l[je],l,n,e,i,s)}}function uE(n,e,t,i,r){if(e)r?n.addClass(t,i):n.removeClass(t,i);else{let s=i.indexOf("-")===-1?void 0:vr.DashCase;r==null?n.removeStyle(t,i,s):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),s|=vr.Important),n.setStyle(t,i,r,s))}}function jl(n,e,t,i,r=!1){for(;t!==null;){if(t.type===128){t=r?t.projectionNext:t.next;continue}let s=e[t.index];s!==null&&i.push(Di(s)),Xi(s)&&dE(s,i);let o=t.type;if(o&8)jl(n,e,t.child,i);else if(o&32){let a=jh(t,e),l;for(;l=a();)i.push(l)}else if(o&16){let a=F_(e,t);if(Array.isArray(a))i.push(...a);else{let l=Zr(e[Ci]);jl(l[je],l,a,i,!0)}}t=r?t.projectionNext:t.next}return i}function dE(n,e){for(let t=gn;t<n.length;t++){let i=n[t],r=i[je].firstChild;r!==null&&jl(i[je],i,r,e)}n[Yr]!==n[qi]&&e.push(n[Yr])}function O_(n){if(n[cf]!==null){for(let e of n[cf])e.impl.addSequence(e);n[cf].length=0}}var k_=[];function fE(n){return n[Jn]??hE(n)}function hE(n){let e=k_.pop()??Object.create(mE);return e.lView=n,e}function pE(n){n.lView[Jn]!==n&&(n.lView=null,k_.push(n))}var mE=Nt(bt({},ps),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{Jo(n.lView)},consumerOnSignalRead(){this.lView[Jn]=this}});function gE(n){let e=n[Jn]??Object.create(_E);return e.lView=n,e}var _E=Nt(bt({},ps),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=Zr(n.lView);for(;e&&!U_(e[je]);)e=Zr(e);e&&R0(e)},consumerOnSignalRead(){this.lView[Jn]=this}});function U_(n){return n.type!==2}function B_(n){if(n[Xr]===null)return;let e=!0;for(;e;){let t=!1;for(let i of n[Xr])i.dirty&&(t=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));e=t&&!!(n[Ge]&8192)}}var yE=100;function V_(n,e=!0,t=0){let r=n[Wi].rendererFactory,s=!1;s||r.begin?.();try{vE(n,t)}catch(o){throw e&&qS(n,o),o}finally{s||r.end?.()}}function vE(n,e){let t=O0();try{Ol(!0),Bf(n,e);let i=0;for(;tc(n);){if(i===yE)throw new tt(103,!1);i++,Bf(n,1)}}finally{Ol(t)}}function xE(n,e,t,i){if(Rs(e))return;let r=e[Ge],s=!1,o=!1;Eh(e);let a=!0,l=null,c=null;s||(U_(n)?(c=fE(e),l=Co(c)):Vd()===null?(a=!1,c=gE(e),l=Co(c)):e[Jn]&&(Do(e[Jn]),e[Jn]=null));try{A0(e),pb(n.bindingStartIndex),t!==null&&A_(n,e,t,2,i);let u=(r&3)===3;if(!s)if(u){let f=n.preOrderCheckHooks;f!==null&&Sl(e,f,null)}else{let f=n.preOrderHooks;f!==null&&El(e,f,0,null),uf(e,0)}if(o||ME(e),B_(e),H_(e,0),n.contentQueries!==null&&v_(n,e),!s)if(u){let f=n.contentCheckHooks;f!==null&&Sl(e,f)}else{let f=n.contentHooks;f!==null&&El(e,f,1),uf(e,1)}SE(n,e);let d=n.components;d!==null&&G_(e,d,0);let h=n.viewQuery;if(h!==null&&Of(2,h,i),!s)if(u){let f=n.viewCheckHooks;f!==null&&Sl(e,f)}else{let f=n.viewHooks;f!==null&&El(e,f,2),uf(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[lf]){for(let f of e[lf])f();e[lf]=null}s||(O_(e),e[Ge]&=-73)}catch(u){throw s||Jo(e),u}finally{c!==null&&(ul(c,l),a&&pE(c)),wh()}}function H_(n,e){for(let t=d_(n);t!==null;t=f_(t))for(let i=gn;i<t.length;i++){let r=t[i];z_(r,e)}}function ME(n){for(let e=d_(n);e!==null;e=f_(e)){if(!(e[Ge]&2))continue;let t=e[ws];for(let i=0;i<t.length;i++){let r=t[i];R0(r)}}}function bE(n,e,t){Ct(18);let i=yr(e,n);z_(i,t),Ct(19,i[Yt])}function z_(n,e){vh(n)&&Bf(n,e)}function Bf(n,e){let i=n[je],r=n[Ge],s=n[Jn],o=!!(e===0&&r&16);if(o||=!!(r&64&&e===0),o||=!!(r&1024),o||=!!(s?.dirty&&dl(s)),o||=!1,s&&(s.dirty=!1),n[Ge]&=-9217,o)xE(i,n,i.template,n[Yt]);else if(r&8192){B_(n),H_(n,1);let a=i.components;a!==null&&G_(n,a,1),O_(n)}}function G_(n,e,t){for(let i=0;i<e.length;i++)bE(n,e[i],t)}function SE(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let i=0;i<t.length;i++){let r=t[i];if(r<0)Jr(~r);else{let s=r,o=t[++i],a=t[++i];gb(o,s);let l=e[s];Ct(24,l),a(2,l),Ct(25,l)}}}finally{Jr(-1)}}function Yh(n,e){let t=O0()?64:1088;for(n[Wi].changeDetectionScheduler?.notify(e);n;){n[Ge]|=t;let i=Zr(n);if(Fl(n)&&!i)return n;n=i}return null}function W_(n,e,t,i){return[n,!0,0,e,null,i,null,t,null,null]}function j_(n,e){let t=gn+e;if(t<n.length)return n[t]}function uc(n,e,t,i=!0){let r=e[je];if(EE(r,e,n,t),i){let o=Uf(t,n),a=e[fn],l=a.parentNode(n[Yr]);l!==null&&QS(r,n[ci],a,e,l,o)}let s=e[Bo];s!==null&&s.firstChild!==null&&(s.firstChild=null)}function $_(n,e){let t=Wo(n,e);return t!==void 0&&lc(t[je],t),t}function Wo(n,e){if(n.length<=gn)return;let t=gn+e,i=n[t];if(i){let r=i[qr];r!==null&&r!==n&&$h(r,i),e>0&&(n[t-1][li]=i[li]);let s=Al(n,gn+e);KS(i[je],i);let o=s[ji];o!==null&&o.detachView(s[je]),i[yn]=null,i[li]=null,i[Ge]&=-129}return i}function EE(n,e,t,i){let r=gn+i,s=t.length;i>0&&(t[r-1][li]=e),i<s-gn?(e[li]=t[r],h0(t,gn+i,e)):(t.push(e),e[li]=null),e[yn]=t;let o=e[qr];o!==null&&t!==o&&q_(o,e);let a=e[ji];a!==null&&a.insertView(n),Tf(e),e[Ge]|=128}function q_(n,e){let t=n[ws],i=e[yn];if(jr(i))n[Ge]|=2;else{let r=i[yn][Ci];e[Ci]!==r&&(n[Ge]|=2)}t===null?n[ws]=[e]:t.push(e)}var Zh=class{_lView;_cdRefInjectingView;notifyErrorHandler;_appRef=null;_attachedToViewContainer=!1;get rootNodes(){let e=this._lView,t=e[je];return jl(t,e,t.firstChild,[])}constructor(e,t,i=!0){this._lView=e,this._cdRefInjectingView=t,this.notifyErrorHandler=i}get context(){return this._lView[Yt]}set context(e){this._lView[Yt]=e}get destroyed(){return Rs(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[yn];if(Xi(e)){let t=e[Ll],i=t?t.indexOf(this):-1;i>-1&&(Wo(e,i),Al(t,i))}this._attachedToViewContainer=!1}lc(this._lView[je],this._lView)}onDestroy(e){N0(this._lView,e)}markForCheck(){Yh(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Ge]&=-129}reattach(){Tf(this._lView),this._lView[Ge]|=128}detectChanges(){this._lView[Ge]|=1024,V_(this._lView,this.notifyErrorHandler)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new tt(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=Fl(this._lView),t=this._lView[qr];t!==null&&!e&&$h(t,this._lView),L_(this._lView[je],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new tt(902,!1);this._appRef=e;let t=Fl(this._lView),i=this._lView[qr];i!==null&&!t&&q_(i,this._lView),Tf(this._lView)}};var jo=(()=>{class n{static __NG_ELEMENT_ID__=CE}return n})(),wE=jo,TE=class extends wE{_declarationLView;_declarationTContainer;elementRef;constructor(e,t,i){super(),this._declarationLView=e,this._declarationTContainer=t,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,t){return this.createEmbeddedViewImpl(e,t)}createEmbeddedViewImpl(e,t,i){let r=ac(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:t,dehydratedView:i});return new Zh(r)}};function CE(){return Jh(Yi(),ut())}function Jh(n,e){return n.type&4?new TE(e,n,Ps(n,e)):null}function dc(n,e,t,i,r){let s=n.data[e];if(s===null)s=DE(n,e,t,i,r),mb()&&(s.flags|=32);else if(s.type&64){s.type=t,s.value=i,s.attrs=r;let o=ub();s.injectorIndex=o===null?-1:o.injectorIndex}return Ns(s,!0),s}function DE(n,e,t,i,r){let s=L0(),o=F0(),a=o?s:s&&s.parent,l=n.data[e]=AE(n,a,t,e,i,r);return IE(n,l,s,o),l}function IE(n,e,t,i){n.firstChild===null&&(n.firstChild=e),t!==null&&(i?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function AE(n,e,t,i,r,s){let o=e?e.injectorIndex:-1,a=0;return ab()&&(a|=128),{type:t,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,namespace:W0(),attrs:s,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var PL=new RegExp(`^(\\d+)*(${iS}|${nS})*(.*)`);var RE=()=>null;function $o(n,e){return RE(n,e)}var NE=class{},X_=class{},Vf=class{resolveComponentFactory(e){throw Error(`No component factory found for ${Zn(e)}.`)}},Kh=class{static NULL=new Vf},Ds=class{};var PE=(()=>{class n{static \u0275prov=Ut({token:n,providedIn:"root",factory:()=>null})}return n})();var hf={},Hf=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,i){i=Kl(i);let r=this.injector.get(e,hf,i);return r!==hf||t===hf?r:this.parentInjector.get(e,t,i)}};function Wg(n,e,t){let i=t?n.styles:null,r=t?n.classes:null,s=0;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];if(typeof a=="number")s=a;else if(s==1)r=yf(r,a);else if(s==2){let l=a,c=e[++o];i=yf(i,l+": "+c+";")}}t?n.styles=i:n.stylesWithoutHost=i,t?n.classes=r:n.classesWithoutHost=r}function Y_(n,e=et.Default){let t=ut();if(t===null)return _t(n,e);let i=Yi();return t_(i,t,ai(n),e)}function Z_(n,e,t,i,r){let s=i===null?null:{"":-1},o=r(n,t);if(o!==null){let a,l=null,c=null,u=FE(o);u===null?a=o:[a,l,c]=u,UE(n,e,t,a,s,l,c)}s!==null&&i!==null&&LE(t,i,s)}function LE(n,e,t){let i=n.localNames=[];for(let r=0;r<e.length;r+=2){let s=t[e[r+1]];if(s==null)throw new tt(-301,!1);i.push(e[r],s)}}function FE(n){let e=null,t=!1;for(let o=0;o<n.length;o++){let a=n[o];if(o===0&&es(a)&&(e=a),a.findHostDirectiveDefs!==null){t=!0;break}}if(!t)return null;let i=null,r=null,s=null;for(let o of n)o.findHostDirectiveDefs!==null&&(i??=[],r??=new Map,s??=new Map,OE(o,i,s,r)),o===e&&(i??=[],i.push(o));return i!==null?(i.push(...e===null?n:n.slice(1)),[i,r,s]):null}function OE(n,e,t,i){let r=e.length;n.findHostDirectiveDefs(n,e,i),t.set(n,[r,e.length-1])}function kE(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function UE(n,e,t,i,r,s,o){let a=i.length,l=!1;for(let h=0;h<a;h++){let f=i[h];!l&&es(f)&&(l=!0,kE(n,t,h)),Nb(J0(t,e),n,f.type)}WE(t,n.data.length,a);for(let h=0;h<a;h++){let f=i[h];f.providersResolver&&f.providersResolver(f)}let c=!1,u=!1,d=D_(n,e,a,null);a>0&&(t.directiveToIndex=new Map);for(let h=0;h<a;h++){let f=i[h];if(t.mergedAttrs=Dh(t.mergedAttrs,f.hostAttrs),VE(n,t,e,d,f),GE(d,f,r),o!==null&&o.has(f)){let[v,m]=o.get(f);t.directiveToIndex.set(f.type,[d,v+t.directiveStart,m+t.directiveStart])}else(s===null||!s.has(f))&&t.directiveToIndex.set(f.type,d);f.contentQueries!==null&&(t.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(t.flags|=64);let p=f.type.prototype;!c&&(p.ngOnChanges||p.ngOnInit||p.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!u&&(p.ngOnChanges||p.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),u=!0),d++}BE(n,t,s)}function BE(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++){let r=n.data[i];if(t===null||!t.has(r))jg(0,e,r,i),jg(1,e,r,i),qg(e,i,!1);else{let s=t.get(r);$g(0,e,s,i),$g(1,e,s,i),qg(e,i,!0)}}}function jg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o;n===0?o=e.inputs??={}:o=e.outputs??={},o[s]??=[],o[s].push(i),J_(e,s)}}function $g(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o=r[s],a;n===0?a=e.hostDirectiveInputs??={}:a=e.hostDirectiveOutputs??={},a[o]??=[],a[o].push(i,s),J_(e,o)}}function J_(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function qg(n,e,t){let{attrs:i,inputs:r,hostDirectiveInputs:s}=n;if(i===null||!t&&r===null||t&&s===null||Uh(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,a=0;for(;a<i.length;){let l=i[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!t&&r.hasOwnProperty(l)){let c=r[l];for(let u of c)if(u===e){o??=[],o.push(l,i[a+1]);break}}else if(t&&s.hasOwnProperty(l)){let c=s[l];for(let u=0;u<c.length;u+=2)if(c[u]===e){o??=[],o.push(c[u+1],i[a+1]);break}}a+=2}n.initialInputs??=[],n.initialInputs.push(o)}function VE(n,e,t,i,r){n.data[i]=r;let s=r.factory||(r.factory=Oo(r.type,!0)),o=new Ho(s,es(r),Y_);n.blueprint[i]=o,t[i]=o,HE(n,e,i,D_(n,t,r.hostVars,ui),r)}function HE(n,e,t,i,r){let s=r.hostBindings;if(s){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let a=~e.index;zE(o)!=a&&o.push(a),o.push(t,i,s)}}function zE(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function GE(n,e,t){if(t){if(e.exportAs)for(let i=0;i<e.exportAs.length;i++)t[e.exportAs[i]]=n;es(e)&&(t[""]=n)}}function WE(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function K_(n,e,t,i,r,s,o,a){let l=e.consts,c=Ts(l,o),u=dc(e,n,2,i,c);return s&&Z_(e,t,u,Ts(l,a),r),u.mergedAttrs=Dh(u.mergedAttrs,u.attrs),u.attrs!==null&&Wg(u,u.attrs,!1),u.mergedAttrs!==null&&Wg(u,u.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,u),u}function Q_(n,e){$0(n,e),S0(e)&&n.queries.elementEnd(e)}var zf=class extends Kh{ngModule;constructor(e){super(),this.ngModule=e}resolveComponentFactory(e){let t=ko(e);return new $l(t,this.ngModule)}};function jE(n){return Object.keys(n).map(e=>{let[t,i,r]=n[e],s={propName:t,templateName:e,isSignal:(i&oc.SignalBased)!==0};return r&&(s.transform=r),s})}function $E(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function qE(n,e,t){let i=e instanceof _r?e:e?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new Hf(t,i):t}function XE(n){let e=n.get(Ds,null);if(e===null)throw new tt(407,!1);let t=n.get(PE,null),i=n.get(Kr,null);return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:i}}function YE(n,e){let t=(n.selectors[0][0]||"div").toLowerCase();return M_(e,t,t==="svg"?C0:t==="math"?JM:null)}var $l=class extends X_{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=jE(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=$E(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){super(),this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=AS(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,i,r){Ct(22);let s=Ye(null);try{let o=this.componentDef,a=i?["ng-version","19.2.25"]:RS(this.componentDef.selectors[0]),l=Bh(0,null,null,1,0,null,null,null,null,[a],null),c=qE(o,r||this.ngModule,e),u=XE(c),d=u.rendererFactory.createRenderer(null,o),h=i?FS(d,i,o.encapsulation,c):YE(o,d),f=Vh(null,l,null,512|C_(o),null,null,u,d,c,null,y_(h,c,!0));f[Pn]=h,Eh(f);let p=null;try{let v=K_(Pn,l,f,"#host",()=>[this.componentDef],!0,0);h&&(S_(d,h,v),ea(h,f)),zh(l,f,v),x_(l,v,f),Q_(l,v),t!==void 0&&ZE(v,this.ngContentSelectors,t),p=yr(v.index,f),f[Yt]=p[Yt],Wh(l,f,null)}catch(v){throw p!==null&&Lf(p),Lf(f),v}finally{Ct(23),wh()}return new Gf(this.componentType,f)}finally{Ye(s)}}},Gf=class extends NE{_rootLView;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t){super(),this._rootLView=t,this._tNode=yh(t[je],Pn),this.location=Ps(this._tNode,t),this.instance=yr(this._tNode.index,t)[Yt],this.hostView=this.changeDetectorRef=new Zh(t,void 0,!1),this.componentType=e}setInput(e,t){let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let r=this._rootLView,s=Gh(i,r[je],r,e,t);this.previousInputValues.set(e,t);let o=yr(i.index,r);Yh(o,1)}get injector(){return new $r(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function ZE(n,e,t){let i=n.projection=[];for(let r=0;r<e.length;r++){let s=t[r];i.push(s!=null&&s.length?Array.from(s):null)}}var fc=(()=>{class n{static __NG_ELEMENT_ID__=JE}return n})();function JE(){let n=Yi();return ty(n,ut())}var KE=fc,ey=class extends KE{_lContainer;_hostTNode;_hostLView;constructor(e,t,i){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=i}get element(){return Ps(this._hostTNode,this._hostLView)}get injector(){return new $r(this._hostTNode,this._hostLView)}get parentInjector(){let e=Ih(this._hostTNode,this._hostLView);if(X0(e)){let t=Ul(e,this._hostLView),i=kl(e),r=t[je].data[i+8];return new $r(r,t)}else return new $r(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=Xg(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-gn}createEmbeddedView(e,t,i){let r,s;typeof i=="number"?r=i:i!=null&&(r=i.index,s=i.injector);let o=$o(this._lContainer,e.ssrId),a=e.createEmbeddedViewImpl(t||{},s,o);return this.insertImpl(a,r,Go(this._hostTNode,o)),a}createComponent(e,t,i,r,s){let o=e&&!$M(e),a;if(o)a=t;else{let p=t||{};a=p.index,i=p.injector,r=p.projectableNodes,s=p.environmentInjector||p.ngModuleRef}let l=o?e:new $l(ko(e)),c=i||this.parentInjector;if(!s&&l.ngModule==null){let v=(o?c:this.parentInjector).get(_r,null);v&&(s=v)}let u=ko(l.componentType??{}),d=$o(this._lContainer,u?.id??null),h=d?.firstChild??null,f=l.create(c,r,h,s);return this.insertImpl(f.hostView,a,Go(this._hostTNode,d)),f}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,i){let r=e._lView;if(eb(r)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=r[yn],c=new ey(l,l[ci],l[yn]);c.detach(c.indexOf(e))}}let s=this._adjustIndex(t),o=this._lContainer;return uc(o,r,s,i),e.attachToViewContainerRef(),h0(pf(o),s,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=Xg(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),i=Wo(this._lContainer,t);i&&(Al(pf(this._lContainer),t),lc(i[je],i))}detach(e){let t=this._adjustIndex(e,-1),i=Wo(this._lContainer,t);return i&&Al(pf(this._lContainer),t)!=null?new Zh(i):null}_adjustIndex(e,t=0){return e??this.length+t}};function Xg(n){return n[Ll]}function pf(n){return n[Ll]||(n[Ll]=[])}function ty(n,e){let t,i=e[n.index];return Xi(i)?t=i:(t=W_(i,e,null,n),e[n.index]=t,Hh(e,t)),ew(t,e,n,i),new ey(t,n,e)}function QE(n,e){let t=n[fn],i=t.createComment(""),r=Ri(e,n),s=t.parentNode(r);return Wl(t,s,i,t.nextSibling(r),!1),i}var ew=iw,tw=()=>!1;function nw(n,e,t){return tw(n,e,t)}function iw(n,e,t,i){if(n[Yr])return;let r;t.type&8?r=Di(i):r=QE(e,t),n[Yr]=r}var Wf=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},jf=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let i=e.contentQueries!==null?e.contentQueries[0]:t.length,r=[];for(let s=0;s<i;s++){let o=t.getByIndex(s),a=this.queries[o.indexInDeclarationView];r.push(a.clone())}return new n(r)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)Qh(e,t).matches!==null&&this.queries[t].setDirty()}},$f=class{flags;read;predicate;constructor(e,t,i=null){this.flags=t,this.read=i,typeof e=="string"?this.predicate=dw(e):this.predicate=e}},qf=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let i=0;i<this.length;i++){let r=t!==null?t.length:0,s=this.getByIndex(i).embeddedTView(e,r);s&&(s.indexInDeclarationView=i,t!==null?t.push(s):t=[s])}return t!==null?new n(t):null}template(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Xf=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,i=e.parent;for(;i!==null&&i.type&8&&i.index!==t;)i=i.parent;return t===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let s=i[r];this.matchTNodeWithReadOption(e,t,rw(t,s)),this.matchTNodeWithReadOption(e,t,wl(t,e,s,!1,!1))}else i===jo?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,wl(t,e,i,!1,!1))}matchTNodeWithReadOption(e,t,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===Qo||r===fc||r===jo&&t.type&4)this.addMatch(t.index,-2);else{let s=wl(t,e,r,!1,!1);s!==null&&this.addMatch(t.index,s)}else this.addMatch(t.index,i)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function rw(n,e){let t=n.localNames;if(t!==null){for(let i=0;i<t.length;i+=2)if(t[i]===e)return t[i+1]}return null}function sw(n,e){return n.type&11?Ps(n,e):n.type&4?Jh(n,e):null}function ow(n,e,t,i){return t===-1?sw(e,n):t===-2?aw(n,e,i):Bl(n,n[je],t,e)}function aw(n,e,t){if(t===Qo)return Ps(e,n);if(t===jo)return Jh(e,n);if(t===fc)return ty(e,n)}function ny(n,e,t,i){let r=e[ji].queries[i];if(r.matches===null){let s=n.data,o=t.matches,a=[];for(let l=0;o!==null&&l<o.length;l+=2){let c=o[l];if(c<0)a.push(null);else{let u=s[c];a.push(ow(e,u,o[l+1],t.metadata.read))}}r.matches=a}return r.matches}function Yf(n,e,t,i){let r=n.queries.getByIndex(t),s=r.matches;if(s!==null){let o=ny(n,e,r,t);for(let a=0;a<s.length;a+=2){let l=s[a];if(l>0)i.push(o[a/2]);else{let c=s[a+1],u=e[-l];for(let d=gn;d<u.length;d++){let h=u[d];h[qr]===h[yn]&&Yf(h[je],h,c,i)}if(u[ws]!==null){let d=u[ws];for(let h=0;h<d.length;h++){let f=d[h];Yf(f[je],f,c,i)}}}}}return i}function lw(n,e){return n[ji].queries[e].queryList}function cw(n,e,t){let i=new Pf((t&4)===4);return ib(n,e,i,i.destroy),(e[ji]??=new jf).queries.push(new Wf(i))-1}function uw(n,e,t){let i=wn();return i.firstCreatePass&&(fw(i,new $f(n,e,t),-1),(e&2)===2&&(i.staticViewQueries=!0)),cw(i,ut(),e)}function dw(n){return n.split(",").map(e=>e.trim())}function fw(n,e,t){n.queries===null&&(n.queries=new qf),n.queries.track(new Xf(e,t))}function Qh(n,e){return n.queries.getByIndex(e)}function hw(n,e){let t=n[je],i=Qh(t,e);return i.crossesNgTemplate?Yf(t,n,e,[]):ny(t,n,i,e)}var Zf=class{};var ql=class extends Zf{injector;componentFactoryResolver=new zf(this);instance=null;constructor(e){super();let t=new Uo([...e.providers,{provide:Zf,useValue:this},{provide:Kh,useValue:this.componentFactoryResolver}],e.parent||gh(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function pw(n,e,t=null){return new ql({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var mw=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let i=g0(!1,t.type),r=i.length>0?pw([i],this._injector,`Standalone[${t.type.name}]`):null;this.cachedInjectors.set(t,r)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=Ut({token:n,providedIn:"environment",factory:()=>new n(_t(_r))})}return n})();function xr(n){return s0(()=>{let e=xw(n),t=Nt(bt({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection===c_.OnPush,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?r=>r.get(mw).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,signals:n.signals??!1,data:n.data||{},encapsulation:n.encapsulation||Ai.Emulated,styles:n.styles||kn,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&na("NgStandalone"),Mw(t);let i=n.dependencies;return t.directiveDefs=Yg(i,!1),t.pipeDefs=Yg(i,!0),t.id=bw(t),t})}function gw(n){return ko(n)||NM(n)}function _w(n){return n!==null}function ep(n){return s0(()=>({type:n.type,bootstrap:n.bootstrap||kn,declarations:n.declarations||kn,imports:n.imports||kn,exports:n.exports||kn,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function yw(n,e){if(n==null)return Ss;let t={};for(let i in n)if(n.hasOwnProperty(i)){let r=n[i],s,o,a,l;Array.isArray(r)?(a=r[0],s=r[1],o=r[2]??s,l=r[3]||null):(s=r,o=r,a=oc.None,l=null),t[s]=[i,a,l],e[s]=o}return t}function vw(n){if(n==null)return Ss;let e={};for(let t in n)n.hasOwnProperty(t)&&(e[n[t]]=t);return e}function xw(n){let e={};return{type:n.type,providersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||Ss,exportAs:n.exportAs||null,standalone:n.standalone??!0,signals:n.signals===!0,selectors:n.selectors||kn,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,findHostDirectiveDefs:null,hostDirectives:null,inputs:yw(n.inputs,e),outputs:vw(n.outputs),debugInfo:null}}function Mw(n){n.features?.forEach(e=>e(n))}function Yg(n,e){if(!n)return null;let t=e?PM:gw;return()=>(typeof n=="function"?n():n).map(i=>t(i)).filter(_w)}function bw(n){let e=0,t=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.signals,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let s of i.join("|"))e=Math.imul(31,e)+s.charCodeAt(0)<<0;return e+=2147483648,"c"+e}function $i(n,e,t){let i=n[e];return Object.is(i,t)?!1:(n[e]=t,!0)}function Sw(n,e,t,i){let r=$i(n,e,t);return $i(n,e+1,i)||r}function Ew(n,e,t,i,r,s,o,a,l){let c=e.consts,u=dc(e,n,4,o||null,a||null);P0()&&Z_(e,t,u,Ts(c,l),N_),u.mergedAttrs=Dh(u.mergedAttrs,u.attrs),$0(e,u);let d=u.tView=Bh(2,u,i,r,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,c,null);return e.queries!==null&&(e.queries.template(e,u),d.queries=e.queries.embeddedTView(u)),u}function Jf(n,e,t,i,r,s,o,a,l,c){let u=t+Pn,d=e.firstCreatePass?Ew(u,e,n,i,r,s,o,a,l):e.data[u];Ns(d,!1);let h=ww(e,n,d,t);Th()&&qh(e,n,h,d),ea(h,n);let f=W_(h,n,h,d);return n[u]=f,Hh(n,f),nw(f,d,n),_h(d)&&zh(e,n,d),l!=null&&R_(n,d,c),d}function ft(n,e,t,i,r,s,o,a){let l=ut(),c=wn(),u=Ts(c.consts,s);return Jf(l,c,n,e,t,i,r,u,o,a),ft}var ww=Tw;function Tw(n,e,t,i){return Ch(!0),e[fn].createComment("")}var iy=new ct("");var ry=(()=>{class n{static \u0275prov=Ut({token:n,providedIn:"root",factory:()=>new Kf})}return n})(),Kf=class{queuedEffectCount=0;queues=new Map;schedule(e){this.enqueue(e)}remove(e){let t=e.zone,i=this.queues.get(t);i.has(e)&&(i.delete(e),this.queuedEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let i=this.queues.get(t);i.has(e)||(this.queuedEffectCount++,i.add(e))}flush(){for(;this.queuedEffectCount>0;)for(let[e,t]of this.queues)e===null?this.flushQueue(t):e.run(()=>this.flushQueue(t))}flushQueue(e){for(let t of e)e.delete(t),this.queuedEffectCount--,t.run()}};function sy(n){return!!n&&typeof n.then=="function"}function Cw(n){return!!n&&typeof n.subscribe=="function"}var Dw=new ct("");var oy=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,i)=>{this.resolve=t,this.reject=i});appInits=Qe(Dw,{optional:!0})??[];injector=Qe(Cs);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let r of this.appInits){let s=v0(this.injector,r);if(sy(s))t.push(s);else if(Cw(s)){let o=new Promise((a,l)=>{s.subscribe({complete:a,error:l})});t.push(o)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{i()}).catch(r=>{this.reject(r)}),t.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ut({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Iw=new ct("");function Aw(){jd(()=>{throw new tt(600,!1)})}function Rw(n){return n.isBoundToModule}var Nw=10;var qo=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=Qe($b);afterRenderManager=Qe(oS);zonelessEnabled=Qe(Ah);rootEffectScheduler=Qe(ry);dirtyFlags=0;tracingSnapshot=null;externalTestViews=new Set;afterTick=new pr;get allViews(){return[...this.externalTestViews.keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];isStable=Qe(ic).hasPendingTasks.pipe(sf(t=>!t));constructor(){Qe(sc,{optional:!0})}whenStable(){let t;return new Promise(i=>{t=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{t.unsubscribe()})}_injector=Qe(_r);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,i){return this.bootstrapImpl(t,i)}bootstrapImpl(t,i,r=Cs.NULL){Ct(10);let s=t instanceof X_;if(!this._injector.get(oy).done){let f="";throw new tt(405,f)}let a;s?a=t:a=this._injector.get(Kh).resolveComponentFactory(t),this.componentTypes.push(a.componentType);let l=Rw(a)?void 0:this._injector.get(Zf),c=i||a.selector,u=a.create(r,[],c,l),d=u.location.nativeElement,h=u.injector.get(iy,null);return h?.registerApplication(d),u.onDestroy(()=>{this.detachView(u.hostView),Tl(this.components,u),h?.unregisterApplication(d)}),this._loadComponent(u),Ct(11,u),u}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){Ct(12),this.tracingSnapshot!==null?this.tracingSnapshot.run(g_.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw new tt(101,!1);let t=Ye(null);try{this._runningTick=!0,this.synchronize()}catch(i){this.internalErrorHandler(i)}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,Ye(t),this.afterTick.next(),Ct(13)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Ds,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<Nw;)Ct(14),this.synchronizeOnce(),Ct(15)}synchronizeOnce(){if(this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush()),this.dirtyFlags&7){let t=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i,notifyErrorHandler:r}of this.allViews)Pw(i,r,t,this.zonelessEnabled);if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}else this._rendererFactory?.begin?.(),this._rendererFactory?.end?.();this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>tc(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let i=t;this._views.push(i),i.attachToAppRef(this)}detachView(t){let i=t;Tl(this._views,i),i.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView),this.tick(),this.components.push(t),this._injector.get(Iw,[]).forEach(r=>r(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>Tl(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new tt(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ut({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Tl(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function Pw(n,e,t,i){if(!t&&!tc(n))return;V_(n,e,t&&!i?0:1)}function Pt(n,e,t,i){let r=ut(),s=Ko();if($i(r,s,e)){let o=wn(),a=G0();WS(a,r,n,e,t,i)}return Pt}function Lw(n,e,t,i){return $i(n,Ko(),t)?e+bs(t)+i:ui}function Fw(n,e,t,i,r,s){let o=hb(),a=Sw(n,o,t,r);return bh(2),a?e+bs(t)+i+bs(r)+s:ui}function Ml(n,e){return n<<17|e<<2}function Qr(n){return n>>17&32767}function Ow(n){return(n&2)==2}function kw(n,e){return n&131071|e<<17}function Qf(n){return n|2}function Is(n){return(n&131068)>>2}function mf(n,e){return n&-131069|e<<2}function Uw(n){return(n&1)===1}function eh(n){return n|1}function Bw(n,e,t,i,r,s){let o=s?e.classBindings:e.styleBindings,a=Qr(o),l=Is(o);n[i]=t;let c=!1,u;if(Array.isArray(t)){let d=t;u=d[1],(u===null||Yo(d,u)>0)&&(c=!0)}else u=t;if(r)if(l!==0){let h=Qr(n[a+1]);n[i+1]=Ml(h,a),h!==0&&(n[h+1]=mf(n[h+1],i)),n[a+1]=kw(n[a+1],i)}else n[i+1]=Ml(a,0),a!==0&&(n[a+1]=mf(n[a+1],i)),a=i;else n[i+1]=Ml(l,0),a===0?a=i:n[l+1]=mf(n[l+1],i),l=i;c&&(n[i+1]=Qf(n[i+1])),Zg(n,u,i,!0),Zg(n,u,i,!1),Vw(e,u,n,i,s),o=Ml(a,l),s?e.classBindings=o:e.styleBindings=o}function Vw(n,e,t,i,r){let s=r?n.residualClasses:n.residualStyles;s!=null&&typeof e=="string"&&Yo(s,e)>=0&&(t[i+1]=eh(t[i+1]))}function Zg(n,e,t,i){let r=n[t+1],s=e===null,o=i?Qr(r):Is(r),a=!1;for(;o!==0&&(a===!1||s);){let l=n[o],c=n[o+1];Hw(l,e)&&(a=!0,n[o+1]=i?eh(c):Qf(c)),o=i?Qr(c):Is(c)}a&&(n[t+1]=i?Qf(r):eh(r))}function Hw(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?Yo(n,e)>=0:!1}var oi={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function zw(n){return n.substring(oi.key,oi.keyEnd)}function Gw(n){return Ww(n),ay(n,ly(n,0,oi.textEnd))}function ay(n,e){let t=oi.textEnd;return t===e?-1:(e=oi.keyEnd=jw(n,oi.key=e,t),ly(n,e,t))}function Ww(n){oi.key=0,oi.keyEnd=0,oi.value=0,oi.valueEnd=0,oi.textEnd=n.length}function ly(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function jw(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function Kn(n,e,t){let i=ut(),r=Ko();if($i(i,r,e)){let s=wn(),o=G0();BS(s,o,i,n,e,i[fn],t,!1)}return Kn}function th(n,e,t,i,r){Gh(e,n,t,r?"class":"style",i)}function di(n,e,t){return cy(n,e,t,!1),di}function ts(n,e){return cy(n,e,null,!0),ts}function Lt(n){qw(Qw,$w,n,!0)}function $w(n,e){for(let t=Gw(e);t>=0;t=ay(e,t))ph(n,zw(e),!0)}function cy(n,e,t,i){let r=ut(),s=wn(),o=bh(2);if(s.firstUpdatePass&&dy(s,n,o,i),e!==ui&&$i(r,o,e)){let a=s.data[Ni()];fy(s,a,r,r[fn],n,r[o+1]=tT(e,t),i,o)}}function qw(n,e,t,i){let r=wn(),s=bh(2);r.firstUpdatePass&&dy(r,null,s,i);let o=ut();if(t!==ui&&$i(o,s,t)){let a=r.data[Ni()];if(hy(a,i)&&!uy(r,s)){let l=i?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(t=yf(l,t||"")),th(r,a,o,t,i)}else eT(r,a,o,o[fn],o[s+1],o[s+1]=Kw(n,e,t),i,s)}}function uy(n,e){return e>=n.expandoStartIndex}function dy(n,e,t,i){let r=n.data;if(r[t+1]===null){let s=r[Ni()],o=uy(n,t);hy(s,i)&&e===null&&!o&&(e=!1),e=Xw(r,s,e,i),Bw(r,s,e,t,o,i)}}function Xw(n,e,t,i){let r=yb(n),s=i?e.residualClasses:e.residualStyles;if(r===null)(i?e.classBindings:e.styleBindings)===0&&(t=gf(null,n,e,t,i),t=Xo(t,e.attrs,i),s=null);else{let o=e.directiveStylingLast;if(o===-1||n[o]!==r)if(t=gf(r,n,e,t,i),s===null){let l=Yw(n,e,i);l!==void 0&&Array.isArray(l)&&(l=gf(null,n,e,l[1],i),l=Xo(l,e.attrs,i),Zw(n,e,i,l))}else s=Jw(n,e,i)}return s!==void 0&&(i?e.residualClasses=s:e.residualStyles=s),t}function Yw(n,e,t){let i=t?e.classBindings:e.styleBindings;if(Is(i)!==0)return n[Qr(i)]}function Zw(n,e,t,i){let r=t?e.classBindings:e.styleBindings;n[Qr(r)]=i}function Jw(n,e,t){let i,r=e.directiveEnd;for(let s=1+e.directiveStylingLast;s<r;s++){let o=n[s].hostAttrs;i=Xo(i,o,t)}return Xo(i,e.attrs,t)}function gf(n,e,t,i,r){let s=null,o=t.directiveEnd,a=t.directiveStylingLast;for(a===-1?a=t.directiveStart:a++;a<o&&(s=e[a],i=Xo(i,s.hostAttrs,r),s!==n);)a++;return n!==null&&(t.directiveStylingLast=a),i}function Xo(n,e,t){let i=t?1:2,r=-1;if(e!==null)for(let s=0;s<e.length;s++){let o=e[s];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),ph(n,o,t?!0:e[++s]))}return n===void 0?null:n}function Kw(n,e,t){if(t==null||t==="")return kn;let i=[],r=kh(t);if(Array.isArray(r))for(let s=0;s<r.length;s++)n(i,r[s],!0);else if(typeof r=="object")for(let s in r)r.hasOwnProperty(s)&&n(i,s,r[s]);else typeof r=="string"&&e(i,r);return i}function Qw(n,e,t){let i=String(e);i!==""&&!i.includes(" ")&&ph(n,i,t)}function eT(n,e,t,i,r,s,o,a){r===ui&&(r=kn);let l=0,c=0,u=0<r.length?r[0]:null,d=0<s.length?s[0]:null;for(;u!==null||d!==null;){let h=l<r.length?r[l+1]:void 0,f=c<s.length?s[c+1]:void 0,p=null,v;u===d?(l+=2,c+=2,h!==f&&(p=d,v=f)):d===null||u!==null&&u<d?(l+=2,p=u):(c+=2,p=d,v=f),p!==null&&fy(n,e,t,i,p,v,o,a),u=l<r.length?r[l]:null,d=c<s.length?s[c]:null}}function fy(n,e,t,i,r,s,o,a){if(!(e.type&3))return;let l=n.data,c=l[a+1],u=Uw(c)?Jg(l,e,t,r,Is(c),o):void 0;if(!Xl(u)){Xl(s)||Ow(c)&&(s=Jg(l,null,t,r,a,o));let d=D0(Ni(),t);uE(i,o,d,r,s)}}function Jg(n,e,t,i,r,s){let o=e===null,a;for(;r>0;){let l=n[r],c=Array.isArray(l),u=c?l[1]:l,d=u===null,h=t[r+1];h===ui&&(h=d?kn:void 0);let f=d?of(h,i):u===i?h:void 0;if(c&&!Xl(f)&&(f=of(l,i)),Xl(f)&&(a=f,o))return a;let p=n[r+1];r=o?Qr(p):Is(p)}if(e!==null){let l=s?e.residualClasses:e.residualStyles;l!=null&&(a=of(l,i))}return a}function Xl(n){return n!==void 0}function tT(n,e){return n==null||n===""||(typeof e=="string"?n=n+e:typeof n=="object"&&(n=Zn(kh(n)))),n}function hy(n,e){return(n.flags&(e?8:16))!==0}var nh=class{destroy(e){}updateValue(e,t){}swap(e,t){let i=Math.min(e,t),r=Math.max(e,t),s=this.detach(r);if(r-i>1){let o=this.detach(i);this.attach(i,s),this.attach(r,o)}else this.attach(i,s)}move(e,t){this.attach(t,this.detach(e))}};function _f(n,e,t,i,r){return n===t&&Object.is(e,i)?1:Object.is(r(n,e),r(t,i))?-1:0}function nT(n,e,t){let i,r,s=0,o=n.length-1,a=void 0;if(Array.isArray(e)){let l=e.length-1;for(;s<=o&&s<=l;){let c=n.at(s),u=e[s],d=_f(s,c,s,u,t);if(d!==0){d<0&&n.updateValue(s,u),s++;continue}let h=n.at(o),f=e[l],p=_f(o,h,l,f,t);if(p!==0){p<0&&n.updateValue(o,f),o--,l--;continue}let v=t(s,c),m=t(o,h),g=t(s,u);if(Object.is(g,m)){let M=t(l,f);Object.is(M,v)?(n.swap(s,o),n.updateValue(o,f),l--,o--):n.move(o,s),n.updateValue(s,u),s++;continue}if(i??=new Yl,r??=Qg(n,s,o,t),ih(n,i,s,g))n.updateValue(s,u),s++,o++;else if(r.has(g))i.set(v,n.detach(s)),o--;else{let M=n.create(s,e[s]);n.attach(s,M),s++,o++}}for(;s<=l;)Kg(n,i,t,s,e[s]),s++}else if(e!=null){let l=e[Symbol.iterator](),c=l.next();for(;!c.done&&s<=o;){let u=n.at(s),d=c.value,h=_f(s,u,s,d,t);if(h!==0)h<0&&n.updateValue(s,d),s++,c=l.next();else{i??=new Yl,r??=Qg(n,s,o,t);let f=t(s,d);if(ih(n,i,s,f))n.updateValue(s,d),s++,o++,c=l.next();else if(!r.has(f))n.attach(s,n.create(s,d)),s++,o++,c=l.next();else{let p=t(s,u);i.set(p,n.detach(s)),o--}}}for(;!c.done;)Kg(n,i,t,n.length,c.value),c=l.next()}for(;s<=o;)n.destroy(n.detach(o--));i?.forEach(l=>{n.destroy(l)})}function ih(n,e,t,i){return e!==void 0&&e.has(i)?(n.attach(t,e.get(i)),e.delete(i),!0):!1}function Kg(n,e,t,i,r){if(ih(n,e,i,t(i,r)))n.updateValue(i,r);else{let s=n.create(i,r);n.attach(i,s)}}function Qg(n,e,t,i){let r=new Set;for(let s=e;s<=t;s++)r.add(i(s,n.at(s)));return r}var Yl=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let i=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,i]of this.kvMap)if(e(i,t),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),e(i,t)}}};function ot(n,e){na("NgControlFlow");let t=ut(),i=Ko(),r=t[i]!==ui?t[i]:-1,s=r!==-1?Zl(t,Pn+r):void 0,o=0;if($i(t,i,n)){let a=Ye(null);try{if(s!==void 0&&$_(s,o),n!==-1){let l=Pn+n,c=Zl(t,l),u=ah(t[je],l),d=$o(c,u.tView.ssrId),h=ac(t,u,e,{dehydratedView:d});uc(c,h,o,Go(u,d))}}finally{Ye(a)}}else if(s!==void 0){let a=j_(s,o);a!==void 0&&(a[Yt]=e)}}var rh=class{lContainer;$implicit;$index;constructor(e,t,i){this.lContainer=e,this.$implicit=t,this.$index=i}get $count(){return this.lContainer.length-gn}};function ns(n){return n}function hc(n,e){return e}var sh=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,i){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=i}};function Zt(n,e,t,i,r,s,o,a,l,c,u,d,h){na("NgControlFlow");let f=ut(),p=wn(),v=l!==void 0,m=ut(),g=a?o.bind(m[Ci][Yt]):o,M=new sh(v,g);m[Pn+n]=M,Jf(f,p,n+1,e,t,i,r,Ts(p.consts,s)),v&&Jf(f,p,n+2,l,c,u,d,Ts(p.consts,h))}var oh=class extends nh{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,i){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=i}get length(){return this.lContainer.length-gn}at(e){return this.getLView(e)[Yt].$implicit}attach(e,t){let i=t[Bo];this.needsIndexUpdate||=e!==this.length,uc(this.lContainer,t,e,Go(this.templateTNode,i))}detach(e){return this.needsIndexUpdate||=e!==this.length-1,iT(this.lContainer,e)}create(e,t){let i=$o(this.lContainer,this.templateTNode.tView.ssrId),r=ac(this.hostLView,this.templateTNode,new rh(this.lContainer,t,e),{dehydratedView:i});return this.operationsCounter?.recordCreate(),r}destroy(e){lc(e[je],e),this.operationsCounter?.recordDestroy()}updateValue(e,t){this.getLView(e)[Yt].$implicit=t}reset(){this.needsIndexUpdate=!1,this.operationsCounter?.reset()}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[Yt].$index=e}getLView(e){return rT(this.lContainer,e)}};function Jt(n){let e=Ye(null),t=Ni();try{let i=ut(),r=i[je],s=i[t],o=t+1,a=Zl(i,o);if(s.liveCollection===void 0){let c=ah(r,o);s.liveCollection=new oh(a,i,c)}else s.liveCollection.reset();let l=s.liveCollection;if(nT(l,n,s.trackByFn),l.updateIndexes(),s.hasEmptyBlock){let c=Ko(),u=l.length===0;if($i(i,c,u)){let d=t+2,h=Zl(i,d);if(u){let f=ah(r,d),p=$o(h,f.tView.ssrId),v=ac(i,f,void 0,{dehydratedView:p});uc(h,v,0,Go(f,p))}else $_(h,0)}}}finally{Ye(e)}}function Zl(n,e){return n[e]}function iT(n,e){return Wo(n,e)}function rT(n,e){return j_(n,e)}function ah(n,e){return yh(n,e)}function G(n,e,t,i){let r=ut(),s=wn(),o=Pn+n,a=r[fn],l=s.firstCreatePass?K_(o,s,r,e,N_,P0(),t,i):s.data[o],c=sT(s,r,l,a,e,n);r[o]=c;let u=_h(l);return Ns(l,!0),S_(a,c,l),!P_(l)&&Th()&&qh(s,r,c,l),(rb()===0||u)&&ea(c,r),sb(),u&&(zh(s,r,l),x_(s,l,r)),i!==null&&R_(r,l),G}function X(){let n=Yi();F0()?db():(n=n.parent,Ns(n,!1));let e=n;lb(e)&&cb(),ob();let t=wn();return t.firstCreatePass&&Q_(t,e),e.classesWithoutHost!=null&&Sb(e)&&th(t,e,ut(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&Eb(e)&&th(t,e,ut(),e.stylesWithoutHost,!1),X}function ht(n,e,t,i){return G(n,e,t,i),X(),ht}var sT=(n,e,t,i,r,s)=>(Ch(!0),M_(i,r,W0()));function Vt(){return ut()}var Jl="en-US";var oT=Jl;function aT(n){typeof n=="string"&&(oT=n.toLowerCase().replace(/_/g,"-"))}function e0(n,e,t){return function i(r){if(r===Function)return t;let s=Zo(n)?yr(n.index,e):e;Yh(s,5);let o=e[Yt],a=t0(e,o,t,r),l=i.__ngNextListenerFn__;for(;l;)a=t0(e,o,l,r)&&a,l=l.__ngNextListenerFn__;return a}}function t0(n,e,t,i){let r=Ye(null);try{return Ct(6,e,t),t(i)!==!1}catch(s){return lT(n,s),!1}finally{Ct(7,e,t),Ye(r)}}function lT(n,e){let t=n[Es],i=t?t.get(Ii,null):null;i&&i.handleError(e)}function n0(n,e,t,i,r,s){let o=e[t],a=e[je],c=a.data[t].outputs[i],u=o[c],d=a.firstCreatePass?Mh(a):null,h=xh(e),f=u.subscribe(s),p=h.length;h.push(s,f),d&&d.push(r,n.index,p,-(p+1))}function Ue(n,e,t,i){let r=ut(),s=wn(),o=Yi();return uT(s,r,r[fn],o,n,e,i),Ue}function cT(n,e,t,i){let r=n.cleanup;if(r!=null)for(let s=0;s<r.length-1;s+=2){let o=r[s];if(o===t&&r[s+1]===i){let a=e[Pl],l=r[s+2];return a.length>l?a[l]:null}typeof o=="string"&&(s+=2)}return null}function uT(n,e,t,i,r,s,o){let a=_h(i),c=n.firstCreatePass?Mh(n):null,u=xh(e),d=!0;if(i.type&3||o){let h=Ri(i,e),f=o?o(h):h,p=u.length,v=o?g=>o(Di(g[i.index])):i.index,m=null;if(!o&&a&&(m=cT(n,e,r,i.index)),m!==null){let g=m.__ngLastListenerFn__||m;g.__ngNextListenerFn__=s,m.__ngLastListenerFn__=s,d=!1}else{s=e0(i,e,s),lS(e,f,r,s);let g=t.listen(f,r,s);u.push(s,g),c&&c.push(r,v,p,p+1)}}else s=e0(i,e,s);if(d){let h=i.outputs?.[r],f=i.hostDirectiveOutputs?.[r];if(f&&f.length)for(let p=0;p<f.length;p+=2){let v=f[p],m=f[p+1];n0(i,e,v,m,r,s)}if(h&&h.length)for(let p of h)n0(i,e,p,r,r,s)}}function ue(n=1){return xb(n)}function pc(n,e,t){uw(n,e,t)}function mc(n){let e=ut(),t=wn(),i=k0();Sh(i+1);let r=Qh(t,i);if(n.dirty&&QM(e)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let s=hw(e,i);n.reset(s,Xb),n.notifyOnChanges()}return!0}return!1}function gc(){return lw(ut(),k0())}function ne(n,e=""){let t=ut(),i=wn(),r=n+Pn,s=i.firstCreatePass?dc(i,r,1,e,null):i.data[r],o=dT(i,t,s,e,n);t[r]=o,Th()&&qh(i,t,o,s),Ns(s,!1)}var dT=(n,e,t,i,r)=>(Ch(!0),pS(e[fn],i));function Un(n){return yt("",n,""),Un}function yt(n,e,t){let i=ut(),r=Lw(i,n,e,t);return r!==ui&&py(i,Ni(),r),yt}function Zi(n,e,t,i,r){let s=ut(),o=Fw(s,n,e,t,i,r);return o!==ui&&py(s,Ni(),o),Zi}function py(n,e,t){let i=D0(e,n);mS(n[fn],i,t)}var my={};function vn(n){let e=wn(),t=ut(),i=n+Pn,r=dc(e,i,128,null,null);return Ns(r,!1),I0(e,t,i,my),vn}function Kt(n){na("NgLet");let e=wn(),t=ut(),i=Ni();return I0(e,t,i,n),n}function It(n){let e=fb(),t=KM(e,Pn+n);if(t===my)throw new tt(314,!1);return t}var fT=(()=>{class n{zone=Qe(_n);changeDetectionScheduler=Qe(Kr);applicationRef=Qe(qo);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.zone.run(()=>{this.applicationRef.tick()})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ut({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function hT({ngZoneFactory:n,ignoreChangesOutsideZone:e,scheduleInRootZone:t}){return n??=()=>new _n(Nt(bt({},pT()),{scheduleInRootZone:t})),[{provide:_n,useFactory:n},{provide:Rl,multi:!0,useFactory:()=>{let i=Qe(fT,{optional:!0});return()=>i.initialize()}},{provide:Rl,multi:!0,useFactory:()=>{let i=Qe(mT);return()=>{i.initialize()}}},e===!0?{provide:s_,useValue:!0}:[],{provide:Rh,useValue:t??r_}]}function pT(n){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:n?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:n?.runCoalescing??!1}}var mT=(()=>{class n{subscription=new En;initialized=!1;zone=Qe(_n);pendingTasks=Qe(ic);initialize(){if(this.initialized)return;this.initialized=!0;let t=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(t=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{_n.assertNotInAngularZone(),queueMicrotask(()=>{t!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(t),t=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{_n.assertInAngularZone(),t??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ut({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var gy=(()=>{class n{appRef=Qe(qo);taskService=Qe(ic);ngZone=Qe(_n);zonelessEnabled=Qe(Ah);tracing=Qe(sc,{optional:!0});disableScheduling=Qe(s_,{optional:!0})??!1;zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new En;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Hl):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(Qe(Rh,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{this.runningTick||this.cleanup()})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()})),this.disableScheduling||=!this.zonelessEnabled&&(this.ngZone instanceof zl||!this.zoneIsDefined)}notify(t){if(!this.zonelessEnabled&&t===5)return;let i=!1;switch(t){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2,i=!0;break}case 12:{this.appRef.dirtyFlags|=16,i=!0;break}case 13:{this.appRef.dirtyFlags|=2,i=!0;break}case 11:{i=!0;break}default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick(i))return;let r=this.useMicrotaskScheduler?Og:o_;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(t){return!(this.disableScheduling&&!t||this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Hl+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){throw this.taskService.remove(t),i}finally{this.cleanup()}this.useMicrotaskScheduler=!0,Og(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ut({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function _y(){return na("NgZoneless"),LM([{provide:Kr,useExisting:gy},{provide:_n,useClass:zl},{provide:Ah,useValue:!0},{provide:Rh,useValue:!1},[]])}function gT(){return typeof $localize<"u"&&$localize.locale||Jl}var yy=new ct("",{providedIn:"root",factory:()=>Qe(yy,et.Optional|et.SkipSelf)||gT()});var lh=new ct(""),_T=new ct("");function No(n){return!n.moduleRef}function yT(n){let e=No(n)?n.r3Injector:n.moduleRef.injector,t=e.get(_n);return t.run(()=>{No(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=e.get(Ii,null),r;if(t.runOutsideAngular(()=>{r=t.onError.subscribe({next:s=>{i.handleError(s)}})}),No(n)){let s=()=>e.destroy(),o=n.platformInjector.get(lh);o.add(s),e.onDestroy(()=>{r.unsubscribe(),o.delete(s)})}else{let s=()=>n.moduleRef.destroy(),o=n.platformInjector.get(lh);o.add(s),n.moduleRef.onDestroy(()=>{Tl(n.allPlatformModules,n.moduleRef),r.unsubscribe(),o.delete(s)})}return xT(i,t,()=>{let s=e.get(oy);return s.runInitializers(),s.donePromise.then(()=>{let o=e.get(yy,Jl);if(aT(o||Jl),!e.get(_T,!0))return No(n)?e.get(qo):(n.allPlatformModules.push(n.moduleRef),n.moduleRef);if(No(n)){let l=e.get(qo);return n.rootComponent!==void 0&&l.bootstrap(n.rootComponent),l}else return vT(n.moduleRef,n.allPlatformModules),n.moduleRef})})})}function vT(n,e){let t=n.injector.get(qo);if(n._bootstrapComponents.length>0)n._bootstrapComponents.forEach(i=>t.bootstrap(i));else if(n.instance.ngDoBootstrap)n.instance.ngDoBootstrap(t);else throw new tt(-403,!1);e.push(n)}function xT(n,e,t){try{let i=t();return sy(i)?i.catch(r=>{throw e.runOutsideAngular(()=>n.handleError(r)),r}):i}catch(i){throw e.runOutsideAngular(()=>n.handleError(i)),i}}var Cl=null;function MT(n=[],e){return Cs.create({name:e,providers:[{provide:Ql,useValue:"platform"},{provide:lh,useValue:new Set([()=>Cl=null])},...n]})}function bT(n=[]){if(Cl)return Cl;let e=MT(n);return Cl=e,Aw(),ST(e),e}function ST(n){let e=n.get(Fh,null);v0(n,()=>{e?.forEach(t=>t())})}function vy(n){let{rootComponent:e,appProviders:t,platformProviders:i,platformRef:r}=n;Ct(8);try{let s=r?.injector??bT(i),o=[hT({}),{provide:Kr,useExisting:gy},...t||[]],a=new ql({providers:o,parent:s,debugName:"",runEnvironmentInitializers:!1});return yT({r3Injector:a.injector,platformInjector:s,rootComponent:e})}catch(s){return Promise.reject(s)}finally{Ct(9)}}function Bt(n,e){return Wd(n,e?.equal)}var ch=class{[wi];constructor(e){this[wi]=e}destroy(){this[wi].destroy()}};function ia(n,e){!e?.injector&&jM(ia);let t=e?.injector??Qe(Cs),i=e?.manualCleanup!==!0?t.get(nc):null,r,s=t.get(__,null,{optional:!0}),o=t.get(Kr);return s!==null&&!e?.forceRoot?(r=TT(s.view,o,n),i instanceof Vl&&i._lView===s.view&&(i=null)):r=CT(n,t.get(ry),o),r.injector=t,i!==null&&(r.onDestroyFn=i.onDestroy(()=>r.destroy())),new ch(r)}var xy=Nt(bt({},ps),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,hasRun:!1,cleanupFns:void 0,zone:null,kind:"effect",onDestroyFn:zo,run(){if(this.dirty=!1,this.hasRun&&!dl(this))return;this.hasRun=!0;let n=i=>(this.cleanupFns??=[]).push(i),e=Co(this),t=Ol(!1);try{this.maybeCleanup(),this.fn(n)}finally{Ol(t),ul(this,e)}},maybeCleanup(){if(this.cleanupFns?.length)try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[]}}}),ET=Nt(bt({},xy),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){Do(this),this.onDestroyFn(),this.maybeCleanup(),this.scheduler.remove(this)}}),wT=Nt(bt({},xy),{consumerMarkedDirty(){this.view[Ge]|=8192,Jo(this.view),this.notifier.notify(13)},destroy(){Do(this),this.onDestroyFn(),this.maybeCleanup(),this.view[Xr]?.delete(this)}});function TT(n,e,t){let i=Object.create(wT);return i.view=n,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=e,i.fn=t,n[Xr]??=new Set,n[Xr].add(i),i.consumerMarkedDirty(i),i}function CT(n,e,t){let i=Object.create(ET);return i.fn=n,i.scheduler=e,i.notifier=t,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.schedule(i),i.notifier.notify(12),i}var Pi=new ct("");var My=null;function sa(){return My}function tp(n){My??=n}var ra=class{};var Li=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=ep({type:n});static \u0275inj=uh({})}return n})();function np(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let i=t.indexOf("="),[r,s]=i==-1?[t,""]:[t.slice(0,i),t.slice(i+1)];if(r.trim()===e)return decodeURIComponent(s)}return null}var ip="browser",by="server";function _c(n){return n===by}var oa=class{};var xc=new ct(""),ap=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,i){this._zone=i,t.forEach(r=>{r.manager=this}),this._plugins=t.slice().reverse()}addEventListener(t,i,r,s){return this._findPluginFor(i).addEventListener(t,i,r,s)}getZone(){return this._zone}_findPluginFor(t){let i=this._eventNameToPlugin.get(t);if(i)return i;if(i=this._plugins.find(s=>s.supports(t)),!i)throw new tt(5101,!1);return this._eventNameToPlugin.set(t,i),i}static \u0275fac=function(i){return new(i||n)(_t(xc),_t(_n))};static \u0275prov=Ut({token:n,factory:n.\u0275fac})}return n})(),aa=class{_doc;constructor(e){this._doc=e}manager},yc="ng-app-id";function Sy(n){for(let e of n)e.remove()}function Ey(n,e){let t=e.createElement("style");return t.textContent=n,t}function IT(n,e,t,i){let r=n.head?.querySelectorAll(`style[${yc}="${e}"],link[${yc}="${e}"]`);if(r)for(let s of r)s.removeAttribute(yc),s instanceof HTMLLinkElement?i.set(s.href.slice(s.href.lastIndexOf("/")+1),{usage:0,elements:[s]}):s.textContent&&t.set(s.textContent,{usage:0,elements:[s]})}function sp(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var lp=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;isServer;constructor(t,i,r,s={}){this.doc=t,this.appId=i,this.nonce=r,this.isServer=_c(s),IT(t,i,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,i){for(let r of t)this.addUsage(r,this.inline,Ey);i?.forEach(r=>this.addUsage(r,this.external,sp))}removeStyles(t,i){for(let r of t)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(t,i,r){let s=i.get(t);s?s.usage++:i.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(t,this.doc)))})}removeUsage(t,i){let r=i.get(t);r&&(r.usage--,r.usage<=0&&(Sy(r.elements),i.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])Sy(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(t,Ey(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(t,sp(i,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,i){return this.nonce&&i.setAttribute("nonce",this.nonce),this.isServer&&i.setAttribute(yc,this.appId),t.appendChild(i)}static \u0275fac=function(i){return new(i||n)(_t(Pi),_t(Lh),_t(Oh,8),_t(ta))};static \u0275prov=Ut({token:n,factory:n.\u0275fac})}return n})(),rp={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},cp=/%COMP%/g;var Ty="%COMP%",AT=`_nghost-${Ty}`,RT=`_ngcontent-${Ty}`,NT=!0,PT=new ct("",{providedIn:"root",factory:()=>NT});function LT(n){return RT.replace(cp,n)}function FT(n){return AT.replace(cp,n)}function Cy(n,e){return e.map(t=>t.replace(cp,n))}var up=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;platformId;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;platformIsServer;constructor(t,i,r,s,o,a,l,c=null,u=null){this.eventManager=t,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=s,this.doc=o,this.platformId=a,this.ngZone=l,this.nonce=c,this.tracingService=u,this.platformIsServer=_c(a),this.defaultRenderer=new la(t,o,l,this.platformIsServer,this.tracingService)}createRenderer(t,i){if(!t||!i)return this.defaultRenderer;this.platformIsServer&&i.encapsulation===Ai.ShadowDom&&(i=Nt(bt({},i),{encapsulation:Ai.Emulated}));let r=this.getOrCreateRenderer(t,i);return r instanceof vc?r.applyToHost(t):r instanceof ca&&r.applyStyles(),r}getOrCreateRenderer(t,i){let r=this.rendererByCompId,s=r.get(i.id);if(!s){let o=this.doc,a=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.platformIsServer,h=this.tracingService;switch(i.encapsulation){case Ai.Emulated:s=new vc(l,c,i,this.appId,u,o,a,d,h);break;case Ai.ShadowDom:return new op(l,c,t,i,o,a,this.nonce,d,h);default:s=new ca(l,c,i,u,o,a,d,h);break}r.set(i.id,s)}return s}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(i){return new(i||n)(_t(ap),_t(lp),_t(Lh),_t(PT),_t(Pi),_t(ta),_t(_n),_t(Oh),_t(sc,8))};static \u0275prov=Ut({token:n,factory:n.\u0275fac})}return n})(),la=class{eventManager;doc;ngZone;platformIsServer;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,i,r,s){this.eventManager=e,this.doc=t,this.ngZone=i,this.platformIsServer=r,this.tracingService=s}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(rp[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(wy(e)?e.content:e).appendChild(t)}insertBefore(e,t,i){e&&(wy(e)?e.content:e).insertBefore(t,i)}removeChild(e,t){t.remove()}selectRootElement(e,t){let i=typeof e=="string"?this.doc.querySelector(e):e;if(!i)throw new tt(-5104,!1);return t||(i.textContent=""),i}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,i,r){if(r){t=r+":"+t;let s=rp[r];s?e.setAttributeNS(s,t,i):e.setAttribute(t,i)}else e.setAttribute(t,i)}removeAttribute(e,t,i){if(i){let r=rp[i];r?e.removeAttributeNS(r,t):e.removeAttribute(`${i}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,i,r){r&(vr.DashCase|vr.Important)?e.style.setProperty(t,i,r&vr.Important?"important":""):e.style[t]=i}removeStyle(e,t,i){i&vr.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,i){e!=null&&(e[t]=i)}setValue(e,t){e.nodeValue=t}listen(e,t,i,r){if(typeof e=="string"&&(e=sa().getGlobalEventTarget(this.doc,e),!e))throw new tt(5102,!1);let s=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(s=this.tracingService.wrapEventListener(e,t,s)),this.eventManager.addEventListener(e,t,s,r)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;(this.platformIsServer?this.ngZone.runGuarded(()=>e(t)):e(t))===!1&&t.preventDefault()}}};function wy(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var op=class extends la{sharedStylesHost;hostEl;shadowRoot;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,l,c),this.sharedStylesHost=t,this.hostEl=i,this.shadowRoot=i.attachShadow({mode:"open"}),this.sharedStylesHost.addHost(this.shadowRoot);let u=r.styles;u=Cy(r.id,u);for(let h of u){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=h,this.shadowRoot.appendChild(f)}let d=r.getExternalStyles?.();if(d)for(let h of d){let f=sp(h,s);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,i){return super.insertBefore(this.nodeOrShadowRoot(e),t,i)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost.removeHost(this.shadowRoot)}},ca=class extends la{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,a,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=r;let u=i.styles;this.styles=c?Cy(c,u):u,this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},vc=class extends ca{contentAttr;hostAttr;constructor(e,t,i,r,s,o,a,l,c){let u=r+"-"+i.id;super(e,t,i,s,o,a,l,c,u),this.contentAttr=LT(u),this.hostAttr=FT(u)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let i=super.createElement(e,t);return super.setAttribute(i,this.contentAttr,""),i}};var Mc=class n extends ra{supportsDOMEvents=!0;static makeCurrent(){tp(new n)}onAndCancel(e,t,i,r){return e.addEventListener(t,i,r),()=>{e.removeEventListener(t,i,r)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=OT();return t==null?null:kT(t)}resetBaseElement(){ua=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return np(document.cookie,e)}},ua=null;function OT(){return ua=ua||document.head.querySelector("base"),ua?ua.getAttribute("href"):null}function kT(n){return new URL(n,document.baseURI).pathname}var UT=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ut({token:n,factory:n.\u0275fac})}return n})(),Iy=(()=>{class n extends aa{constructor(t){super(t)}supports(t){return!0}addEventListener(t,i,r,s){return t.addEventListener(i,r,s),()=>this.removeEventListener(t,i,r,s)}removeEventListener(t,i,r,s){return t.removeEventListener(i,r,s)}static \u0275fac=function(i){return new(i||n)(_t(Pi))};static \u0275prov=Ut({token:n,factory:n.\u0275fac})}return n})(),Dy=["alt","control","meta","shift"],BT={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},VT={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},Ay=(()=>{class n extends aa{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,i,r,s){let o=n.parseEventName(i),a=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>sa().onAndCancel(t,o.domEventName,a,s))}static parseEventName(t){let i=t.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let s=n._normalizeKey(i.pop()),o="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),o="code."),Dy.forEach(c=>{let u=i.indexOf(c);u>-1&&(i.splice(u,1),o+=c+".")}),o+=s,i.length!=0||s.length===0)return null;let l={};return l.domEventName=r,l.fullKey=o,l}static matchEventFullKeyCode(t,i){let r=BT[t.key]||t.key,s="";return i.indexOf("code.")>-1&&(r=t.code,s="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),Dy.forEach(o=>{if(o!==r){let a=VT[o];a(t)&&(s+=o+".")}}),s+=r,s===i)}static eventCallback(t,i,r){return s=>{n.matchEventFullKeyCode(s,t)&&r.runGuarded(()=>i(s))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(i){return new(i||n)(_t(Pi))};static \u0275prov=Ut({token:n,factory:n.\u0275fac})}return n})();function dp(n,e,t){return vy(bt({rootComponent:n,platformRef:t?.platformRef},HT(e)))}function HT(n){return{appProviders:[...$T,...n?.providers??[]],platformProviders:jT}}function zT(){Mc.makeCurrent()}function GT(){return new Ii}function WT(){return p_(document),document}var jT=[{provide:ta,useValue:ip},{provide:Fh,useValue:zT,multi:!0},{provide:Pi,useFactory:WT}];var $T=[{provide:Ql,useValue:"root"},{provide:Ii,useFactory:GT},{provide:xc,useClass:Iy,multi:!0,deps:[Pi]},{provide:xc,useClass:Ay,multi:!0,deps:[Pi]},up,lp,ap,{provide:Ds,useExisting:up},{provide:oa,useClass:UT},[]];var Ry={"central-eu":{label:"Central Europe / Austria",zone:"USDA 6b\u20137a"},maritime:{label:"Temperate Maritime / PNW",zone:"USDA 8a\u20138b"},mediterranean:{label:"Mediterranean / Warm Dry",zone:"USDA 9b\u201310a"}},Ny={canopy:{label:"Canopy Anchor",color:"#2b6e44"},"nitrogen-fixer":{label:"Nitrogen Fixer",color:"#1fa35b"},accumulator:{label:"Dynamic Accumulator",color:"#7c52b8"},pollinator:{label:"Pollinator Magnet",color:"#d4941e"},mulch:{label:"Living Mulch",color:"#4c9450"},"pest-confuser":{label:"Pest Confuser",color:"#c44d63"}},Py=[{layer:1,label:"Canopy",height:"3.5m+",role:"Tall focal fruit/nut trees casting dappled shade",color:"#1f6a40"},{layer:2,label:"Sub-Canopy",height:"~2.5m",role:"Smaller trees & woody nitrogen-fixers",color:"#3b804e"},{layer:3,label:"Shrub",height:"~1.8m",role:"Berry bushes placed around the sunny drip line",color:"#5b8a42"},{layer:4,label:"Herbaceous",height:"~1.0m",role:"Mineral-mining, aromatic & pollinator herbs",color:"#7c52b8"},{layer:5,label:"Groundcover",height:"<0.4m",role:"Spreading living mulch that holds soil moisture",color:"#4c9450"},{layer:6,label:"Root / Bulb",height:"Underground",role:"Shade-tolerant bulbs & edible roots below trees",color:"#a06938"},{layer:7,label:"Vine / Climber",height:"Vertical",role:"Climbs poles or tree edges for vertical harvest",color:"#c85a32"}],Ly=["J","F","M","A","M","J","J","A","S","O","N","D"],fp=[{id:"apple",name:"Heritage Apple",scientificName:"Malus domestica",layer:1,layerLabel:"Canopy",radiusMeters:1.8,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#c94545",shortNote:"Classic temperate guild anchor; casts dappled shade northward."},{id:"fig",name:"Hardy Fig",scientificName:"Ficus carica",layer:1,layerLabel:"Canopy",radiusMeters:1.7,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["maritime","mediterranean","central-eu"],harvestMonths:[7,8,9],color:"#7f4c7a",shortNote:"Loves warm sunny spots; generous late-summer fruit."},{id:"hazelnut",name:"Hazelnut",scientificName:"Corylus avellana",layer:2,layerLabel:"Sub-Canopy",radiusMeters:1.35,castsShade:!0,sunNeed:"partial",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#9c6b39",shortNote:"Protein-rich autumn nuts; thrives on sunny or partly shaded edges."},{id:"autumn_olive",name:"Sea Buckthorn / Goumi",scientificName:"Elaeagnus multiflora",layer:3,layerLabel:"Shrub",radiusMeters:1.05,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8],color:"#d97a2b",shortNote:"Woody nitrogen-fixing berry shrub that supercharges neighboring fruit trees."},{id:"elderberry",name:"Elderberry",scientificName:"Sambucus nigra",layer:3,layerLabel:"Shrub",radiusMeters:1.1,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[5,6,8,9],color:"#5c2d73",shortNote:"Spring blossoms and late-summer berries; wildlife magnet."},{id:"comfrey",name:"Bocking 14 Comfrey",scientificName:"Symphytum \xD7 uplandicum",layer:4,layerLabel:"Herbaceous",radiusMeters:.65,castsShade:!1,sunNeed:"partial",functions:["accumulator","mulch","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[4,5,6,7,8,9],color:"#7d5eb8",shortNote:"Deep taproot mines potassium & minerals; chop-and-drop mulch powerhouse."},{id:"lavender",name:"Lavender",scientificName:"Lavandula angustifolia",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["pollinator","pest-confuser"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8],color:"#8e6ce0",shortNote:"Aromatic bee magnet that confuses orchard pests on sunny southern edges."},{id:"chives",name:"Chives & Alliums",scientificName:"Allium schoenoprasum",layer:4,layerLabel:"Herbaceous",radiusMeters:.45,castsShade:!1,sunNeed:"full",functions:["pest-confuser","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[4,5,6,7,8,9],color:"#c75b82",shortNote:"Classic apple-tree companion that deters aphids and apple scab."},{id:"clover",name:"White Clover",scientificName:"Trifolium repens",layer:5,layerLabel:"Groundcover",radiusMeters:.8,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","mulch","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8],color:"#4ea352",shortNote:"Living carpet that fixes atmospheric nitrogen and holds soil moisture."},{id:"strawberry",name:"Alpine Strawberry",scientificName:"Fragaria vesca",layer:5,layerLabel:"Groundcover",radiusMeters:.55,castsShade:!1,sunNeed:"partial",functions:["mulch"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8,9],color:"#cf3c4e",shortNote:"Edible groundcover that fruits happily in dappled orchard light."},{id:"wild_garlic",name:"Wild Garlic (B\xE4rlauch)",scientificName:"Allium ursinum",layer:6,layerLabel:"Root / Shade",radiusMeters:.6,castsShade:!1,sunNeed:"shade",functions:["pest-confuser","mulch"],climates:["central-eu","maritime"],harvestMonths:[3,4,5],color:"#2e8247",shortNote:"Thrives on the cool northern shade side of canopy trees in early spring."},{id:"runner_bean",name:"Scarlet Runner Bean",scientificName:"Phaseolus coccineus",layer:7,layerLabel:"Vine",radiusMeters:.5,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[7,8,9,10],color:"#d94848",shortNote:"Climbs upward for light while fixing nitrogen and feeding hummingbirds/bees."}],St=Object.fromEntries(fp.map(n=>[n.id,n])),hp={apple_guild:[{speciesId:"apple",x:5,y:4},{speciesId:"comfrey",x:3.4,y:4.8},{speciesId:"clover",x:5.4,y:5.7},{speciesId:"lavender",x:6.7,y:5.2},{speciesId:"chives",x:4.2,y:5.6},{speciesId:"wild_garlic",x:4.8,y:2.1},{speciesId:"strawberry",x:6.4,y:3.4},{speciesId:"autumn_olive",x:2,y:3.4}],woodland_edge:[{speciesId:"hazelnut",x:3.4,y:3.2},{speciesId:"elderberry",x:6.8,y:3.4},{speciesId:"wild_garlic",x:3.4,y:1.7},{speciesId:"comfrey",x:5.1,y:4.2},{speciesId:"strawberry",x:6.4,y:5.1},{speciesId:"clover",x:4.6,y:5.6}]};var Fy="guildcraft_layout_v1",Fi=class n{yardWidth=10;yardHeight=8;climate=zt("central-eu");activeBrushSpeciesId=zt(null);selectedPlantUid=zt(null);showSynergies=zt(!0);showShade=zt(!0);plants=zt(this.loadInitialPlants());uidCounter=100;availableSpecies=Bt(()=>{let e=this.climate();return fp.filter(t=>t.climates.includes(e))});selectedPlant=Bt(()=>{let e=this.selectedPlantUid();return this.plants().find(t=>t.uid===e)??null});spatialLinks=Bt(()=>{let e=this.plants(),t=[];for(let i=0;i<e.length;i++){let r=e[i],s=St[r.speciesId];if(!s)continue;let o=!1;for(let a=i+1;a<e.length;a++){let l=e[a],c=St[l.speciesId];if(!c)continue;let u=Math.hypot(r.x-l.x,r.y-l.y),d=`${u.toFixed(1)} m`;if(s.layer<=2&&c.layer!==7&&u<.6?t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${c.name} is too close to ${s.name} trunk (${d}) \u2014 leave 0.6 m clear`}):c.layer<=2&&s.layer!==7&&u<.6&&t.push({fromUid:l.uid,toUid:r.uid,kind:"warning",label:`${s.name} is too close to ${c.name} trunk (${d}) \u2014 leave 0.6 m clear`}),s.layer<=3&&c.layer===s.layer){let p=(s.radiusMeters+c.radiusMeters)*.82;u<p&&t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${s.name} & ${c.name} are crowded (${d}) \u2014 aim for ~${(s.radiusMeters+c.radiusMeters).toFixed(1)} m`})}s.layer<=2&&c.layer===3&&u<s.radiusMeters*.9?t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${c.name} is under ${s.name} canopy \u2014 move shrub outside drip line`}):c.layer<=2&&s.layer===3&&u<c.radiusMeters*.9&&t.push({fromUid:l.uid,toUid:r.uid,kind:"warning",label:`${s.name} is under ${c.name} canopy \u2014 move shrub outside drip line`});let h=s.radiusMeters+c.radiusMeters+1.25;if(u<=h&&u>=.55){let p=s.layer<=3,v=c.layer<=3;p&&c.functions.includes("nitrogen-fixer")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} feeds nitrogen to ${s.name} (${d})`}):v&&s.functions.includes("nitrogen-fixer")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} feeds nitrogen to ${c.name} (${d})`}),p&&c.functions.includes("accumulator")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} mines minerals for ${s.name} (${d})`}):v&&s.functions.includes("accumulator")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} mines minerals for ${c.name} (${d})`}),p&&c.functions.includes("pest-confuser")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} protects ${s.name} from pests (${d})`}):v&&s.functions.includes("pest-confuser")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} protects ${c.name} from pests (${d})`})}let f=(p,v,m,g)=>{if(!v.castsShade||g.castsShade)return!1;let M=Math.abs(m.x-p.x)<v.radiusMeters*.95,T=m.y<p.y&&m.y>p.y-v.radiusMeters*1.45;return M&&T?(g.sunNeed==="shade"?t.push({fromUid:p.uid,toUid:m.uid,kind:"synergy",label:`${v.name} shelters ${g.name} in cool northern shade`}):g.sunNeed==="full"&&t.push({fromUid:p.uid,toUid:m.uid,kind:"warning",label:`${g.name} gets too much shade under ${v.name} \u2014 move South`}),!0):!1};f(r,s,l,c),f(l,c,r,s)&&(o=!0)}s.sunNeed==="shade"&&(o||e.some(l=>{if(l.uid===r.uid)return!1;let c=St[l.speciesId];return c?.castsShade?Math.abs(r.x-l.x)<c.radiusMeters*.95&&r.y<l.y&&r.y>l.y-c.radiusMeters*1.45:!1})||t.push({fromUid:r.uid,toUid:r.uid,kind:"warning",label:`${s.name} gets too much direct sun \u2014 move to the cool North side of a tree`}))}return t});coveredFunctions=Bt(()=>{let e=new Set;for(let t of this.plants())St[t.speciesId]?.functions.forEach(r=>e.add(r));return e});guildScore=Bt(()=>{let e=this.coveredFunctions().size/6*55,t=this.spatialLinks().filter(s=>s.kind==="synergy").length,i=this.spatialLinks().filter(s=>s.kind==="warning").length,r=e+Math.min(45,t*7)-i*10;return Math.max(0,Math.min(100,Math.round(r)))});monthlyHarvest=Bt(()=>{let e=new Array(12).fill(0);for(let t of this.plants()){let i=St[t.speciesId];if(i)for(let r of i.harvestMonths)e[r-1]+=1}return e});evaluatePlacement(e,t,i,r){let s=St[e];if(!s)return{status:"ok",headline:"Click to place",reasons:[],previewLinks:[]};let o=[],a=[],l=[],c=!1;for(let u of this.plants()){if(r&&u.uid===r)continue;let d=St[u.speciesId];if(!d)continue;let h=Math.hypot(t-u.x,i-u.y),f=`${h.toFixed(1)} m`;if(d.layer<=2&&s.layer!==7&&h<.6?(a.push(`Too close to ${d.name} trunk (${f}) \u2014 leave 0.6 m clear`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})):s.layer<=2&&d.layer!==7&&h<.6&&(a.push(`Trunk too close to ${d.name} (${f}) \u2014 leave 0.6 m clear`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})),s.layer<=3&&d.layer===s.layer){let v=(s.radiusMeters+d.radiusMeters)*.82;if(h<v){let m=(s.radiusMeters+d.radiusMeters).toFixed(1);a.push(`Too close to ${d.name} (${f}) \u2014 aim for ~${m} m apart`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})}}if(s.layer===3&&d.layer<=2&&h<d.radiusMeters*.9&&(a.push(`Too deep under ${d.name} (${f}) \u2014 place shrub outside drip line`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})),d.castsShade&&!s.castsShade){let v=Math.abs(t-u.x)<d.radiusMeters*.95,m=i<u.y&&i>u.y-d.radiusMeters*1.45;v&&m&&(c=!0,s.sunNeed==="shade"?(o.push(`Loves cool northern shade from ${d.name} (${f})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):s.sunNeed==="full"&&(a.push(`Too much shade under ${d.name} \u2014 move to sunny South side`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})))}if(s.castsShade&&!d.castsShade){let v=Math.abs(u.x-t)<s.radiusMeters*.95,m=u.y<i&&u.y>i-s.radiusMeters*1.45;v&&m&&d.sunNeed==="full"&&(a.push(`Will cast too much shade on sun-loving ${d.name}`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h}))}let p=s.radiusMeters+d.radiusMeters+1.25;if(h<=p&&h>=.6){let m=d.layer<=2&&h>=d.radiusMeters*.65&&h<=d.radiusMeters*1.35?`ideal drip line, ${f}`:f;d.layer<=3&&s.functions.includes("nitrogen-fixer")?(o.push(`Feeds nitrogen to ${d.name} (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):s.layer<=3&&d.functions.includes("nitrogen-fixer")?(o.push(`Gets nitrogen from ${d.name} (${f})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):d.layer<=3&&s.functions.includes("accumulator")?(o.push(`Mines deep minerals for ${d.name} (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):d.layer<=3&&s.functions.includes("pest-confuser")&&(o.push(`Protects ${d.name} from pests (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h}))}}return s.sunNeed==="shade"&&!c&&a.push("Too much direct sun \u2014 tuck on the cool North side of a canopy tree"),a.length>0?{status:"warning",headline:`\u26A0 ${a[0]}`,reasons:[...a,...o],previewLinks:l}:o.length>0?{status:"great",headline:`\u2713 Great spot: ${o[0]}`,reasons:o,previewLinks:l}:{status:"ok",headline:s.layer<=2?"Good open sun for a canopy anchor (~3.5\u20134m from other trees)":"Open sun \u2014 move near a tree drip line (green ring) to form a guild",reasons:[],previewLinks:l}}nextUid(){return`g_${Date.now()}_${this.uidCounter++}`}placePlant(e,t,i,r=!1){let s=Math.max(.5,Math.min(this.yardWidth-.5,Number(t.toFixed(2)))),o=Math.max(.5,Math.min(this.yardHeight-.5,Number(i.toFixed(2)))),a=this.nextUid();this.plants.update(l=>[...l,{uid:a,speciesId:e,x:s,y:o}]),this.selectedPlantUid.set(a),r||this.activeBrushSpeciesId.set(null),this.persist()}movePlant(e,t,i){let r=Math.max(.4,Math.min(this.yardWidth-.4,Number(t.toFixed(2)))),s=Math.max(.4,Math.min(this.yardHeight-.4,Number(i.toFixed(2))));this.plants.update(o=>o.map(a=>a.uid===e?Nt(bt({},a),{x:r,y:s}):a)),this.persist()}removePlant(e){this.plants.update(t=>t.filter(i=>i.uid!==e)),this.selectedPlantUid()===e&&this.selectedPlantUid.set(null),this.persist()}loadPreset(e){if(e==="blank"){this.plants.set([]),this.selectedPlantUid.set(null),this.persist();return}let t=hp[e]??[];this.plants.set(t.map(i=>({uid:this.nextUid(),speciesId:i.speciesId,x:i.x,y:i.y}))),this.selectedPlantUid.set(null),this.persist()}exportPlanJson(){return JSON.stringify({climate:this.climate(),yardMeters:{width:this.yardWidth,height:this.yardHeight},guildScore:this.guildScore(),plants:this.plants().map(e=>({species:St[e.speciesId]?.name??e.speciesId,scientificName:St[e.speciesId]?.scientificName,xMeters:e.x,yMeters:e.y}))},null,2)}persist(){try{localStorage.setItem(Fy,JSON.stringify(this.plants()))}catch{}}loadInitialPlants(){try{let e=localStorage.getItem(Fy);if(e){let t=JSON.parse(e);if(Array.isArray(t)){let i=new Set;return t.map(r=>{if(!r.uid||i.has(r.uid)){let s=this.nextUid();return i.add(s),Nt(bt({},r),{uid:s})}return i.add(r.uid),r})}}}catch{}return hp.apple_guild.map((e,t)=>({uid:`g_init_${t}`,speciesId:e.speciesId,x:e.x,y:e.y}))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Ut({token:n,factory:n.\u0275fac,providedIn:"root"})};var qT=["svgEl"],bc=(n,e)=>e.uid;function XT(n,e){n&1&&ne(0),n&2&&yt(" ",e.headline," ")}function YT(n,e){n&1&&ne(0," Move over the yard to preview placement, then click to plant. ")}function ZT(n,e){n&1&&ne(0," Click any plant to inspect, drag to move, or pick a species on the left to plant. ")}function JT(n,e){if(n&1){let t=Vt();G(0,"button",25),Ue("click",function(){Oe(t);let r=ue();return ke(r.planner.activeBrushSpeciesId.set(null))}),ne(1," Done Placing (Esc) "),X()}}function KT(n,e){if(n&1&&(Tn(),ht(0,"ellipse",26)),n&2){let t=ue().$implicit,i=It(0),r=ue(2);Pt("cx",t.x*r.scale)("cy",(t.y-i.radiusMeters*.65)*r.scale)("rx",i.radiusMeters*r.scale*.96)("ry",i.radiusMeters*r.scale*.85)}}function QT(n,e){if(n&1&&(vn(0),ft(1,KT,1,4,":svg:ellipse",26)),n&2){let t=e.$implicit,i=Kt(ue(2).speciesMap[t.speciesId]);W(),ot(i!=null&&i.castsShade?1:-1)}}function eC(n,e){if(n&1&&Zt(0,QT,2,2,null,null,bc),n&2){let t=ue();Jt(t.sortedPlants())}}function tC(n,e){if(n&1&&(Tn(),ht(0,"line",27)),n&2){let t=e.$implicit;Pt("x1",t.x1)("y1",t.y1)("x2",t.x2)("y2",t.y2)("stroke",t.kind==="synergy"?"#1b8a54":"#d64545")("stroke-width",t.kind==="warning"?2.6:1.8)}}function nC(n,e){if(n&1&&Zt(0,tC,1,6,":svg:line",27,ns),n&2){let t=ue();Jt(t.renderedLinks())}}function iC(n,e){if(n&1&&(Tn(),ht(0,"circle",30)),n&2){let t=ue(2).$implicit,i=It(0),r=It(1),s=It(3),o=It(4),a=ue();Pt("cx",t.x*a.scale)("cy",t.y*a.scale)("r",o)("fill",s?"#dc2626":i.color)("fill-opacity",s?.14:.08)("stroke",s?"#dc2626":r?"#14261c":i.color)("stroke-width",r||s?2.4:1.5)}}function rC(n,e){if(n&1){let t=Vt();Tn(),G(0,"g",29),Ue("pointerenter",function(){Oe(t);let r=ue().$implicit,s=ue();return ke(s.onPlantPointerEnter(r.uid))})("pointerleave",function(){Oe(t);let r=ue().$implicit,s=ue();return ke(s.onPlantPointerLeave(r.uid))})("pointerdown",function(r){Oe(t);let s=ue().$implicit,o=ue();return ke(o.onPlantPointerDown(r,s))})("click",function(r){Oe(t);let s=ue().$implicit,o=ue();return ke(o.onPlantClick(r,s.uid))}),ft(1,iC,1,7,":svg:circle",30),ht(2,"image",31),X()}if(n&2){let t=ue().$implicit,i=It(0),r=It(1),s=It(2),o=It(3),a=It(4),l=ue();ts("cursor-grab",!l.planner.activeBrushSpeciesId())("active:cursor-grabbing",!l.planner.activeBrushSpeciesId()),Pt("pointer-events",l.planner.activeBrushSpeciesId()?"none":"auto"),W(),ot(r||s||o?1:-1),W(),Pt("href","assets/topdown/"+i.id+".png")("x",t.x*l.scale-a*1.06)("y",t.y*l.scale-a*1.06)("width",a*2.12)("height",a*2.12)("opacity",i.layer<=2?.84:.96)}}function sC(n,e){if(n&1&&(vn(0)(1)(2)(3)(4),ft(5,rC,3,12,":svg:g",28)),n&2){let t=e.$implicit,i=ue(),r=Kt(i.speciesMap[t.speciesId]);W(),Kt(i.planner.selectedPlantUid()===t.uid),W(),Kt(i.hoveredPlantUid()===t.uid),W(),Kt(i.warningUids().has(t.uid)),W(),Kt((r?r.radiusMeters:.7)*i.scale),W(),ot(r?5:-1)}}function oC(n,e){if(n&1&&(Tn(),ht(0,"circle",34),G(1,"text",35),ne(2," ! "),X()),n&2){let t=ue(2).$implicit,i=It(4),r=ue();Pt("cx",t.x*r.scale+r.Math.min(i*.52,46))("cy",t.y*r.scale-r.Math.min(i*.52,46)),W(),Pt("x",t.x*r.scale+r.Math.min(i*.52,46))("y",t.y*r.scale-r.Math.min(i*.52,46)+4)}}function aC(n,e){if(n&1){let t=Vt();Tn(),G(0,"g",29),Ue("pointerenter",function(){Oe(t);let r=ue().$implicit,s=ue();return ke(s.onPlantPointerEnter(r.uid))})("pointerleave",function(){Oe(t);let r=ue().$implicit,s=ue();return ke(s.onPlantPointerLeave(r.uid))})("pointerdown",function(r){Oe(t);let s=ue().$implicit,o=ue();return ke(o.onPlantPointerDown(r,s))})("click",function(r){Oe(t);let s=ue().$implicit,o=ue();return ke(o.onPlantClick(r,s.uid))}),ft(1,oC,3,4),G(2,"g"),ht(3,"rect",32),G(4,"text",33),ne(5),X()()()}if(n&2){let t=ue().$implicit,i=It(0),r=It(1),s=It(2),o=It(3),a=It(4),l=ue();ts("cursor-grab",!l.planner.activeBrushSpeciesId())("active:cursor-grabbing",!l.planner.activeBrushSpeciesId()),Pt("pointer-events",l.planner.activeBrushSpeciesId()?"none":"auto"),W(),ot(o?1:-1),W(),Pt("opacity",r||s?1:.92),W(),Pt("x",t.x*l.scale-50)("y",t.y*l.scale+l.Math.min(a*.65,58))("fill",r?"#14261c":"#ffffff")("fill-opacity",r?.95:.92)("stroke",o?"#dc2626":r?"#14261c":"#c8d6cc"),W(),Pt("x",t.x*l.scale)("y",t.y*l.scale+l.Math.min(a*.65,58)+12.5)("fill",r?"#ffffff":"#14261c"),W(),yt(" ",i.name," ")}}function lC(n,e){if(n&1&&(vn(0)(1)(2)(3)(4),ft(5,aC,6,16,":svg:g",28)),n&2){let t=e.$implicit,i=ue(),r=Kt(i.speciesMap[t.speciesId]);W(),Kt(i.planner.selectedPlantUid()===t.uid),W(),Kt(i.hoveredPlantUid()===t.uid),W(),Kt(i.warningUids().has(t.uid)),W(),Kt((r?r.radiusMeters:.7)*i.scale),W(),ot(r?5:-1)}}function cC(n,e){if(n&1&&(Tn(),ht(0,"circle",36)),n&2){let t=ue(2).$implicit,i=ue(2);Pt("cx",t.x*i.scale)("cy",t.y*i.scale)("r",.6*i.scale)}}function uC(n,e){if(n&1&&(Tn(),ht(0,"circle",37)(1,"circle",38)),n&2){ue();let t=It(0),i=ue().$implicit,r=ue(2);Pt("cx",i.x*r.scale)("cy",i.y*r.scale)("r",t)("stroke-width",t*.55),W(),Pt("cx",i.x*r.scale)("cy",i.y*r.scale)("r",t)}}function dC(n,e){if(n&1&&(vn(0),ft(1,cC,1,3,":svg:circle",36)(2,uC,2,7)),n&2){ue();let t=It(0),i=ue(),r=ue();Kt(t.radiusMeters*r.scale),W(),ot(i.layer!==7?1:-1),W(),ot(i.layer>=4&&i.layer<=6&&i.sunNeed!=="shade"?2:-1)}}function fC(n,e){if(n&1&&(vn(0),ft(1,dC,3,3)),n&2){let t=e.$implicit,i=ue(2),r=Kt(i.speciesMap[t.speciesId]);W(),ot(r&&r.layer<=2&&t.uid!==i.draggingUid()?1:-1)}}function hC(n,e){if(n&1&&(Tn(),G(0,"g",24),Zt(1,fC,2,2,null,null,bc),X()),n&2){let t=ue();W(),Jt(t.sortedPlants())}}function pC(n,e){if(n&1&&(vn(0)(1),Tn(),ht(2,"line",41)(3,"rect",42),G(4,"text",43),ne(5),X()),n&2){let t=e.$implicit,i=ue(),r=ue(),s=(i.x+t.x)/2*r.scale,o=(i.y+t.y)/2*r.scale;W(2),Pt("x1",i.x*r.scale)("y1",i.y*r.scale)("x2",t.x*r.scale)("y2",t.y*r.scale)("stroke",t.kind==="synergy"?"#16a34a":"#dc2626"),W(),Pt("x",s-20)("y",o-9)("fill",t.kind==="synergy"?"#16a34a":"#dc2626"),W(),Pt("x",s)("y",o+2.5),W(),yt(" ",t.distanceMeters.toFixed(1),"m ")}}function mC(n,e){if(n&1&&(vn(0),Tn(),G(1,"g",24),Zt(2,pC,6,11,null,null,ns),ht(4,"circle",39)(5,"image",40),X()),n&2){let t=e,i=ue(),r=t.spec.radiusMeters*i.scale;W(2),Jt(t.eval.previewLinks),W(2),Pt("cx",t.x*i.scale)("cy",t.y*i.scale)("r",r)("fill",t.eval.status==="great"?"#22c55e":t.eval.status==="warning"?"#ef4444":"#64748b")("stroke",t.eval.status==="great"?"#16a34a":t.eval.status==="warning"?"#dc2626":"#475569"),W(),Pt("href","assets/topdown/"+t.spec.id+".png")("x",t.x*i.scale-r*1.06)("y",t.y*i.scale-r*1.06)("width",r*2.12)("height",r*2.12)}}function gC(n,e){if(n&1&&(vn(0)(1),Tn(),ht(2,"line",41)(3,"rect",42),G(4,"text",43),ne(5),X()),n&2){let t=e.$implicit,i=ue(),r=ue(),s=(i.x+t.x)/2*r.scale,o=(i.y+t.y)/2*r.scale;W(2),Pt("x1",i.x*r.scale)("y1",i.y*r.scale)("x2",t.x*r.scale)("y2",t.y*r.scale)("stroke",t.kind==="synergy"?"#16a34a":"#dc2626"),W(),Pt("x",s-20)("y",o-9)("fill",t.kind==="synergy"?"#16a34a":"#dc2626"),W(),Pt("x",s)("y",o+2.5),W(),yt(" ",t.distanceMeters.toFixed(1),"m ")}}function _C(n,e){n&1&&(Tn(),G(0,"g",24),Zt(1,gC,6,11,null,null,ns),X()),n&2&&(W(),Jt(e.links))}var da=80,Sc=class n{svgEl;Math=Math;planner=Qe(Fi);speciesMap=St;scale=da;draggingUid=zt(null);dragOffset={x:0,y:0};hoveredPlantUid=zt(null);hoverPos=zt(null);didDrag=!1;layerHeightRank={6:1,5:2,4:3,3:4,2:5,1:6,7:7};sortedPlants=Bt(()=>[...this.planner.plants()].sort((e,t)=>{let i=St[e.speciesId]?.layer??5,r=St[t.speciesId]?.layer??5,s=(this.layerHeightRank[i]??2)-(this.layerHeightRank[r]??2);return s!==0?s:e.y-t.y}));warningUids=Bt(()=>{let e=new Set;for(let t of this.planner.spatialLinks())t.kind==="warning"&&e.add(t.toUid);return e});renderedLinks=Bt(()=>{let e=new Map(this.planner.plants().map(t=>[t.uid,t]));return this.planner.spatialLinks().filter(t=>t.fromUid!==t.toUid).map(t=>{let i=e.get(t.fromUid),r=e.get(t.toUid);return!i||!r?null:Nt(bt({},t),{x1:i.x*da,y1:i.y*da,x2:r.x*da,y2:r.y*da})}).filter(t=>t!==null)});activeMovingSpec=Bt(()=>{let e=this.planner.activeBrushSpeciesId();if(e)return St[e]??null;let t=this.draggingUid();if(t){let i=this.planner.plants().find(r=>r.uid===t);if(i)return St[i.speciesId]??null}return null});dragPreviewLinks=Bt(()=>{let e=this.draggingUid();if(!e)return null;let t=this.planner.plants().find(r=>r.uid===e);if(!t)return null;let i=this.planner.evaluatePlacement(t.speciesId,t.x,t.y,t.uid);return{x:t.x,y:t.y,links:i.previewLinks}});hoverPreview=Bt(()=>{let e=this.planner.activeBrushSpeciesId();if(!e||this.draggingUid())return null;let t=this.hoverPos();if(!t)return null;let i=St[e];return i?{x:t.x,y:t.y,spec:i,eval:this.planner.evaluatePlacement(e,t.x,t.y)}:null});activeFeedback=Bt(()=>{if(this.planner.activeBrushSpeciesId())return this.hoverPreview()?.eval??null;let e=this.draggingUid();if(e){let i=this.planner.plants().find(r=>r.uid===e);if(i){let r=this.planner.evaluatePlacement(i.speciesId,i.x,i.y,i.uid),s=St[i.speciesId]?.name??i.speciesId;return Nt(bt({},r),{headline:`${s}: ${r.headline}`})}}let t=this.hoveredPlantUid();if(t){let i=this.planner.plants().find(r=>r.uid===t);if(i){let r=this.planner.evaluatePlacement(i.speciesId,i.x,i.y,i.uid),s=St[i.speciesId]?.name??i.speciesId;return Nt(bt({},r),{headline:`${s}: ${r.headline}`})}}return null});onPlantPointerEnter(e){this.planner.activeBrushSpeciesId()||this.draggingUid()||this.hoveredPlantUid.set(e)}onPlantPointerLeave(e){this.hoveredPlantUid()===e&&this.hoveredPlantUid.set(null)}onPlantPointerDown(e,t){if(this.planner.activeBrushSpeciesId()||this.draggingUid())return;e.stopPropagation();let i=this.clientToMeters(e);this.dragOffset={x:t.x-i.x,y:t.y-i.y},this.draggingUid.set(t.uid),this.hoveredPlantUid.set(null),this.didDrag=!1,this.planner.selectedPlantUid.set(t.uid)}onPlantClick(e,t){this.planner.activeBrushSpeciesId()||(e.stopPropagation(),this.planner.selectedPlantUid.set(t))}onPointerMove(e){let{x:t,y:i}=this.clientToMeters(e),r=this.draggingUid();if(r){this.didDrag=!0,this.planner.movePlant(r,t+this.dragOffset.x,i+this.dragOffset.y);return}this.hoverPos.set({x:t,y:i})}onPointerUp(){this.draggingUid.set(null)}onPointerLeave(){this.draggingUid.set(null),this.hoverPos.set(null),this.hoveredPlantUid.set(null)}onCanvasClick(e){if(this.didDrag){this.didDrag=!1;return}let t=this.planner.activeBrushSpeciesId();if(!t)return;let{x:i,y:r}=this.clientToMeters(e);this.planner.placePlant(t,i,r,e.shiftKey),e.shiftKey||this.hoverPos.set(null)}clientToMeters(e){let t=this.svgEl.nativeElement.getBoundingClientRect(),i=(e.clientX-t.left)/t.width*this.planner.yardWidth,r=(e.clientY-t.top)/t.height*this.planner.yardHeight;return{x:i,y:r}}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=xr({type:n,selectors:[["app-guild-canvas"]],viewQuery:function(t,i){if(t&1&&pc(qT,7),t&2){let r;mc(r=gc())&&(i.svgEl=r.first)}},decls:49,vars:20,consts:[["svgEl",""],[1,"studio-panel","overflow-hidden","flex","flex-col"],[1,"px-4","py-3","border-b","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-2","text-xs"],[1,"flex","items-center","gap-3"],[1,"font-mono","text-[11px]","font-semibold","text-[#1b6b43]"],[1,"text-[#56695d]","hidden","sm:inline"],[1,"flex","items-center","gap-2"],["type","button",1,"px-2.5","py-1","rounded-lg","font-medium","border","transition-colors",3,"click"],[1,"px-4","py-2","border-b","text-xs","font-medium","flex","flex-wrap","items-center","justify-between","gap-2","transition-colors"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded","font-semibold"],[1,"flex","items-center","gap-2","shrink-0"],["type","button",1,"px-2","py-0.5","rounded-md","bg-white/90","border","border-[#c4d3c9]","text-[#14261c]","hover:bg-white","font-semibold","text-[11px]"],[1,"font-mono","text-[10px]","opacity-75"],[1,"relative","bg-[#eff4ee]","select-none","touch-none"],["viewBox","0 0 800 640",1,"w-full","h-auto","block",3,"pointermove","pointerup","pointerleave","click"],["id","yardGrid","width","80","height","80","patternUnits","userSpaceOnUse"],["d","M 80 0 L 0 0 0 80","fill","none","stroke","#d9e3da","stroke-width","1"],["id","sunEdge","x1","0","y1","0","x2","0","y2","1"],["offset","0%","stop-color","#f7c852","stop-opacity","0"],["offset","100%","stop-color","#f7c852","stop-opacity","0.22"],["x","0","y","0","width","800","height","640","fill","url(#yardGrid)"],["x","0","y","570","width","800","height","70","fill","url(#sunEdge)","pointer-events","none"],["x","400","y","22","text-anchor","middle","fill","#637a6c","font-size","11","font-family","JetBrains Mono, monospace"],["x","400","y","626","text-anchor","middle","fill","#9c6c12","font-size","11","font-weight","600","font-family","JetBrains Mono, monospace"],["pointer-events","none"],["type","button",1,"px-2","py-0.5","rounded-md","bg-white/90","border","border-[#c4d3c9]","text-[#14261c]","hover:bg-white","font-semibold","text-[11px]",3,"click"],["fill","#29485e","opacity","0.14","pointer-events","none"],["stroke-dasharray","6 5","opacity","0.72","pointer-events","none"],[3,"cursor-grab","active:cursor-grabbing"],[3,"pointerenter","pointerleave","pointerdown","click"],["stroke-dasharray","5 4"],["preserveAspectRatio","xMidYMid meet",2,"filter","drop-shadow(0 3px 4px rgba(20, 38, 28, 0.14))"],["width","100","height","18","rx","9","stroke-width","1.2"],["text-anchor","middle","font-size","9.5","font-weight","600","font-family","Plus Jakarta Sans, sans-serif","pointer-events","none"],["r","10","fill","#dc2626","stroke","#ffffff","stroke-width","2"],["text-anchor","middle","fill","#ffffff","font-size","11","font-weight","700","pointer-events","none"],["fill","#dc2626","fill-opacity","0.1","stroke","#dc2626","stroke-width","1.2","stroke-dasharray","3 3"],["fill","none","stroke","#16a34a","stroke-opacity","0.14"],["fill","none","stroke","#16a34a","stroke-width","1.2","stroke-dasharray","4 4","stroke-opacity","0.55"],["fill-opacity","0.16","stroke-width","2.5","stroke-dasharray","6 4"],["preserveAspectRatio","xMidYMid meet","opacity","0.62"],["stroke-width","2.4","stroke-dasharray","5 4"],["width","40","height","16","rx","8"],["text-anchor","middle","fill","#ffffff","font-size","9.5","font-weight","600","font-family","JetBrains Mono, monospace"]],template:function(t,i){if(t&1){let r=Vt();G(0,"div",1)(1,"div",2)(2,"div",3)(3,"span",4),ne(4," 10m \xD7 8m Yard Plan "),X(),G(5,"span",5),ne(6," Hover to check placement \xB7 Click to plant \xB7 Drag to move "),X()(),G(7,"div",6)(8,"button",7),Ue("click",function(){return Oe(r),ke(i.planner.showShade.set(!i.planner.showShade()))}),ne(9," North Shade "),X(),G(10,"button",7),Ue("click",function(){return Oe(r),ke(i.planner.showSynergies.set(!i.planner.showSynergies()))}),ne(11," Synergy Lines "),X()()(),G(12,"div",8)(13,"div",6)(14,"span",9),ne(15),X(),G(16,"span"),ft(17,XT,1,1)(18,YT,1,0)(19,ZT,1,0),X()(),G(20,"div",10),ft(21,JT,2,0,"button",11),G(22,"span",12),ne(23," 1 sq = 1m \xD7 1m "),X()()(),G(24,"div",13),Tn(),G(25,"svg",14,0),Ue("pointermove",function(o){return Oe(r),ke(i.onPointerMove(o))})("pointerup",function(){return Oe(r),ke(i.onPointerUp())})("pointerleave",function(){return Oe(r),ke(i.onPointerLeave())})("click",function(o){return Oe(r),ke(i.onCanvasClick(o))}),G(27,"defs")(28,"pattern",15),ht(29,"path",16),X(),G(30,"linearGradient",17),ht(31,"stop",18)(32,"stop",19),X()(),ht(33,"rect",20)(34,"rect",21),G(35,"text",22),ne(36," NORTH \xB7 COOL SHADE SIDE "),X(),G(37,"text",23),ne(38," \u2600 SOUTH \xB7 PRIMARY SUNLIGHT DIRECTION "),X(),ft(39,eC,2,0)(40,nC,2,0),Zt(41,sC,6,6,null,null,bc),G(43,"g"),Zt(44,lC,6,6,null,null,bc),X(),ft(46,hC,3,0,":svg:g",24)(47,mC,6,10,":svg:g",24)(48,_C,3,0,":svg:g",24),X()()()}if(t&2){let r,s,o,a,l;W(8),Lt(i.planner.showShade()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),W(2),Lt(i.planner.showSynergies()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),W(2),Lt(((r=i.activeFeedback())==null?null:r.status)==="great"?"bg-[#e6f6ec] border-[#b7e2c7] text-[#14532d]":((r=i.activeFeedback())==null?null:r.status)==="warning"?"bg-[#fdecec] border-[#f3c2c2] text-[#8a2323]":i.planner.activeBrushSpeciesId()?"bg-[#eef5ff] border-[#c4daf7] text-[#1d4273]":"bg-[#f4f7f4] border-[#e5ebe6] text-[#45594d]"),W(2),Lt(i.planner.activeBrushSpeciesId()?"bg-[#1b6b43] text-white":"bg-[#dfe7e1] text-[#263d30]"),W(),yt(" ",i.planner.activeBrushSpeciesId()?"Placing: "+i.speciesMap[i.planner.activeBrushSpeciesId()].name:"Select / Move"," "),W(2),ot((s=i.activeFeedback())?17:i.planner.activeBrushSpeciesId()?18:19,s),W(4),ot(i.planner.activeBrushSpeciesId()?21:-1),W(4),ts("cursor-crosshair",!!i.planner.activeBrushSpeciesId())("cursor-default",!i.planner.activeBrushSpeciesId()),W(14),ot(i.planner.showShade()?39:-1),W(),ot(i.planner.showSynergies()?40:-1),W(),Jt(i.sortedPlants()),W(3),Jt(i.sortedPlants()),W(2),ot((o=i.activeMovingSpec())?46:-1,o),W(),ot((a=i.hoverPreview())?47:-1,a),W(),ot((l=i.dragPreviewLinks())?48:-1,l)}},dependencies:[Li],encapsulation:2})};var Fr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mv=0,Xp=1,gv=2;var qa=1,_v=2,vo=3,Or=0,An=1,cn=2,cs=0,xo=1,Yp=2,Zp=3,Jp=4,yv=5;var us=100,vv=101,xv=102,Mv=103,bv=104,Sv=200,Ev=201,wv=202,Tv=203,Kp=204,Qp=205,Cv=206,Dv=207,Iv=208,Av=209,Rv=210,Nv=211,Pv=212,Lv=213,Fv=214,Zc=0,Jc=1,Kc=2,eo=3,Qc=4,eu=5,tu=6,nu=7,em=0,Ov=1,kv=2,Bi=0,tm=1,nm=2,im=3,rm=4,sm=5,om=6,am=7;var Bp=300,ds=301,Mo=302,Fu=303,Ou=304,iu=1e3,ki=1001,ru=1002,ln=1003,Uv=1004;var Xa=1005;var In=1006,ku=1007;var cr=1008;var Fn=1009,lm=1010,cm=1011,bo=1012,Uu=1013,vi=1014,xi=1015,Mi=1016,Bu=1017,Vu=1018,fs=1020,um=35902,dm=35899,fm=1021,hm=1022,bi=1023,rr=1026,ur=1027,pm=1028,Hu=1029,kr=1030,zu=1031;var Gu=1033,Ya=33776,Za=33777,Ja=33778,Ka=33779,Wu=35840,ju=35841,$u=35842,qu=35843,Xu=36196,Yu=37492,Zu=37496,Ju=37488,Ku=37489,Qa=37490,Qu=37491,ed=37808,td=37809,nd=37810,id=37811,rd=37812,sd=37813,od=37814,ad=37815,ld=37816,cd=37817,ud=37818,dd=37819,fd=37820,hd=37821,pd=36492,md=36494,gd=36495,_d=36283,yd=36284,el=36285,vd=36286;var Ea=2300,su=2301,qc=2302,Vp=2303,Hp=2400,zp=2401,Gp=2402;var Bv=3200;var xd=0,Vv=1,dr="",an="srgb",wa="srgb-linear",Ta="linear",pt="srgb";var Xc=7680;var Hv=519,zv=512,Gv=513,Wv=514,mm=515,jv=516,$v=517,gm=518,_m=519,ym=35044;var vm="300 es",ei=2e3,to=2001;function yC(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vC(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qv(){let n=no("canvas");return n.style.display="block",n}var Oy={},io=null;function Ca(...n){let e="THREE."+n.shift();io?io("log",e,...n):console.log(e,...n)}function Xv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pe(...n){n=Xv(n);let e="THREE."+n.shift();if(io)io("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=Xv(n);let e="THREE."+n.shift();if(io)io("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function va(...n){let e=n.join(" ");e in Oy||(Oy[e]=!0,Pe(...n))}function Yv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Zv={[Zc]:Zc,[Kc]:tu,[Qc]:Qc,[eo]:eu,[Jc]:Jc,[tu]:Kc,[nu]:nu,[eu]:eo},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ky=1234567,xa=Math.PI/180,ro=180/Math.PI;function Ur(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function xm(n,e){return(n%e+e)%e}function xC(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function MC(n,e,t){return n!==e?(t-n)/(e-n):0}function Ma(n,e,t){return(1-t)*n+t*e}function bC(n,e,t,i){return Ma(n,e,1-Math.exp(-t*i))}function SC(n,e=1){return e-Math.abs(xm(n,e*2)-e)}function EC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function wC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function TC(n,e){return n+Math.floor(Math.random()*(e-n+1))}function CC(n,e){return n+Math.random()*(e-n)}function DC(n){return n*(.5-Math.random())}function IC(n){n!==void 0&&(ky=n);let e=ky+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function AC(n){return n*xa}function RC(n){return n*ro}function NC(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function PC(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Mm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function LC(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Md(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bm(n,e){if(e.constructor===Float32Array)return n;let t=Md(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Sm(n,e){if(e.constructor===Float32Array)return n;let t=Md(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Em={DEG2RAD:xa,RAD2DEG:ro,generateUUID:Ur,clamp:Je,euclideanModulo:xm,mapLinear:xC,inverseLerp:MC,lerp:Ma,damp:bC,pingpong:SC,smoothstep:EC,smootherstep:wC,randInt:TC,randFloat:CC,randFloatSpread:DC,seededRandom:IC,degToRad:AC,radToDeg:RC,isPowerOfTwo:NC,ceilPowerOfTwo:PC,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:LC,normalize:Sm,denormalize:bm},_e=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],p=s[o+2],v=s[o+3];if(d!==v||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*v;m<0&&(h=-h,f=-f,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+v*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+v*a;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uy.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uy.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return mp.copy(this).projectOnVector(e),this.sub(mp)}reflect(e){return this.sub(mp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mp=new A,Uy=new zn,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],v=r[0],m=r[3],g=r[6],M=r[1],T=r[4],S=r[7],C=r[2],w=r[5],_=r[8];return s[0]=o*v+a*M+l*C,s[3]=o*m+a*T+l*w,s[6]=o*g+a*S+l*_,s[1]=c*v+u*M+d*C,s[4]=c*m+u*T+d*w,s[7]=c*g+u*S+d*_,s[2]=h*v+f*M+p*C,s[5]=h*m+f*T+p*w,s[8]=h*g+f*S+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+i*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=d*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=h*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gp.makeScale(e,t)),this}rotate(e){return va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gp.makeRotation(-e)),this}translate(e,t){return va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gp=new Be,By=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vy=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function FC(){let n={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===pt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===dr?Ta:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[wa]:{primaries:e,whitePoint:i,transfer:Ta,toXYZ:By,fromXYZ:Vy,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:By,fromXYZ:Vy,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var st=FC();function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,ou=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=no("canvas")),Fs.width=e.width,Fs.height=e.height;let r=Fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ir(t[i]/255)*255):t[i]=ir(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},OC=0,so=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:OC++}),this.uuid=Ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_p(r[o].image)):s.push(_p(r[o]))}else s=_p(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function _p(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ou.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var kC=0,yp=new A,Si=(()=>{class n extends _i{constructor(t=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,r=ki,s=ki,o=In,a=cr,l=bi,c=Fn,u=n.DEFAULT_ANISOTROPY,d=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kC++}),this.uuid=Ur(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yp).x}get height(){return this.source.getSize(yp).y}get depth(){return this.source.getSize(yp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Pe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){Pe(`Texture.setValues(): property '${i}' does not exist.`);continue}s&&r&&s.isVector2&&r.isVector2||s&&r&&s.isVector3&&r.isVector3||s&&r&&s.isMatrix3&&r.isMatrix3?s.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case iu:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case ru:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case iu:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case ru:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}return n.DEFAULT_IMAGE=null,n.DEFAULT_MAPPING=Bp,n.DEFAULT_ANISOTROPY=1,n})(),Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(f+1)/2,C=(g+1)/2,w=(u+h)/4,_=(d+v)/4,b=(p+m)/4;return T>S&&T>C?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=w/i,s=_/i):S>C?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=b/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=_/s,r=b/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-v)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},au=class extends _i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Si({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new so(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends au{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Da=class extends Si{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lu=class extends Si{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,h,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,h,f,p,v,m)}set(e,t,i,r,s,o,a,l,c,u,d,h,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Os.setFromMatrixColumn(e,0).length(),s=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;t[0]=h+v*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,v=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(UC,e,BC)}lookAt(e,t,i){let r=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),br.crossVectors(i,Bn),br.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),br.crossVectors(i,Bn)),br.normalize(),Ec.crossVectors(Bn,br),r[0]=br.x,r[4]=Ec.x,r[8]=Bn.x,r[1]=br.y,r[5]=Ec.y,r[9]=Bn.y,r[2]=br.z,r[6]=Ec.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],M=i[3],T=i[7],S=i[11],C=i[15],w=r[0],_=r[4],b=r[8],F=r[12],N=r[1],L=r[5],k=r[9],j=r[13],R=r[2],z=r[6],Q=r[10],V=r[14],se=r[3],q=r[7],te=r[11],ie=r[15];return s[0]=o*w+a*N+l*R+c*se,s[4]=o*_+a*L+l*z+c*q,s[8]=o*b+a*k+l*Q+c*te,s[12]=o*F+a*j+l*V+c*ie,s[1]=u*w+d*N+h*R+f*se,s[5]=u*_+d*L+h*z+f*q,s[9]=u*b+d*k+h*Q+f*te,s[13]=u*F+d*j+h*V+f*ie,s[2]=p*w+v*N+m*R+g*se,s[6]=p*_+v*L+m*z+g*q,s[10]=p*b+v*k+m*Q+g*te,s[14]=p*F+v*j+m*V+g*ie,s[3]=M*w+T*N+S*R+C*se,s[7]=M*_+T*L+S*z+C*q,s[11]=M*b+T*k+S*Q+C*te,s[15]=M*F+T*j+S*V+C*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],M=l*f-c*h,T=a*f-c*d,S=a*h-l*d,C=o*f-c*u,w=o*h-l*u,_=o*d-a*u;return t*(v*M-m*T+g*S)-i*(p*M-m*C+g*w)+r*(p*T-v*C+g*_)-s*(p*S-v*w+m*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],M=t*a-i*o,T=t*l-r*o,S=t*c-s*o,C=i*l-r*a,w=i*c-s*a,_=r*c-s*l,b=u*v-d*p,F=u*m-h*p,N=u*g-f*p,L=d*m-h*v,k=d*g-f*v,j=h*g-f*m,R=M*j-T*k+S*L+C*N-w*F+_*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/R;return e[0]=(a*j-l*k+c*L)*z,e[1]=(r*k-i*j-s*L)*z,e[2]=(v*_-m*w+g*C)*z,e[3]=(h*w-d*_-f*C)*z,e[4]=(l*N-o*j-c*F)*z,e[5]=(t*j-r*N+s*F)*z,e[6]=(m*S-p*_-g*T)*z,e[7]=(u*_-h*S+f*T)*z,e[8]=(o*k-a*N+c*b)*z,e[9]=(i*N-t*k-s*b)*z,e[10]=(p*w-v*S+g*M)*z,e[11]=(d*S-u*w-f*M)*z,e[12]=(a*F-o*L-l*b)*z,e[13]=(t*L-i*F+r*b)*z,e[14]=(v*T-p*C-m*M)*z,e[15]=(u*C-d*T+h*M)*z,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,v=o*u,m=o*d,g=a*d,M=l*c,T=l*u,S=l*d,C=i.x,w=i.y,_=i.z;return r[0]=(1-(v+g))*C,r[1]=(f+S)*C,r[2]=(p-T)*C,r[3]=0,r[4]=(f-S)*w,r[5]=(1-(h+g))*w,r[6]=(m+M)*w,r[7]=0,r[8]=(p+T)*_,r[9]=(m-M)*_,r[10]=(1-(h+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Os.set(r[0],r[1],r[2]).length(),a=Os.set(r[4],r[5],r[6]).length(),l=Os.set(r[8],r[9],r[10]).length();s<0&&(o=-o),fi.copy(this);let c=1/o,u=1/a,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,t.setFromRotationMatrix(fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ei,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),p,v;if(l)p=s/(o-s),v=o*s/(o-s);else if(a===ei)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===to)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ei,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),p,v;if(l)p=1/(o-s),v=o/(o-s);else if(a===ei)p=-2/(o-s),v=-(o+s)/(o-s);else if(a===to)p=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new A,fi=new Et,UC=new A(0,0,0),BC=new A(1,1,1),br=new A,Ec=new A,Bn=new A,Hy=new Et,zy=new zn,oo=(()=>{class n{constructor(t=0,i=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,s=this._order){return this._x=t,this._y=i,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let s=t.elements,o=s[0],a=s[4],l=s[8],c=s[1],u=s[5],d=s[9],h=s[2],f=s[6],p=s[10];switch(i){case"XYZ":this._y=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Hy.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hy,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return zy.setFromEuler(this),this.setFromQuaternion(zy,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}return n.DEFAULT_ORDER="XYZ",n})(),ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},VC=0,Gy=new A,ks=new zn,Ji=new Et,wc=new A,fa=new A,HC=new A,zC=new zn,Wy=new A(1,0,0),jy=new A(0,1,0),$y=new A(0,0,1),qy={type:"added"},GC={type:"removed"},Us={type:"childadded",child:null},vp={type:"childremoved",child:null},ti=(()=>{class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VC++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new A,i=new oo,r=new zn,s=new A(1,1,1);function o(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new Be}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ks.setFromAxisAngle(t,i),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,i){return ks.setFromAxisAngle(t,i),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Wy,t)}rotateY(t){return this.rotateOnAxis(jy,t)}rotateZ(t){return this.rotateOnAxis($y,t)}translateOnAxis(t,i){return Gy.copy(t).applyQuaternion(this.quaternion),this.position.add(Gy.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Wy,t)}translateY(t){return this.translateOnAxis(jy,t)}translateZ(t){return this.translateOnAxis($y,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?wc.copy(t):wc.set(t,i,r);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(fa,wc,this.up):Ji.lookAt(wc,fa,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Ji),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qy),Us.child=t,this.dispatchEvent(Us),Us.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(GC),vp.child=t,this.dispatchEvent(vp),vp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qy),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,s=this.children.length;r<s;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,HC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,zC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,s=t.z,o=this.matrix.elements;o[12]+=i-o[0]*i-o[4]*r-o[8]*s,o[13]+=r-o[1]*i-o[5]*r-o[9]*s,o[14]+=s-o[2]*i-o[6]*r-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>Nt(bt({},l),{boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>bt({},l)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let h=c[u];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(o(t.materials,this.material[c]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(o(t.animations,c))}}if(i){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),d=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),v=a(t.nodes);l.length>0&&(r.geometries=l),c.length>0&&(r.materials=c),u.length>0&&(r.textures=u),d.length>0&&(r.images=d),h.length>0&&(r.shapes=h),f.length>0&&(r.skeletons=f),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=s,r;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}return n.DEFAULT_UP=new A(0,1,0),n.DEFAULT_MATRIX_AUTO_UPDATE=!0,n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,n})(),mi=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},WC={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(WC)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new mi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Tc={h:0,s:0,l:0};function xp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=xm(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=xp(o,s,e+1/3),this.g=xp(o,s,e),this.b=xp(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=an){function i(s){s!==void 0&&parseFloat(s)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=Jv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return st.workingToColorSpace(Mn.copy(this),e),Math.round(Je(Mn.r*255,0,255))*65536+Math.round(Je(Mn.g*255,0,255))*256+Math.round(Je(Mn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Mn.copy(this),t);let i=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=an){st.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,i=Mn.g,r=Mn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Tc);let i=Ma(Sr.h,Tc.h,t),r=Ma(Sr.s,Tc.s,t),s=Ma(Sr.l,Tc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new qe;qe.NAMES=Jv;var Ia=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Aa=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oo,this.environmentIntensity=1,this.environmentRotation=new oo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new A,Ki=new A,Mp=new A,Qi=new A,Bs=new A,Vs=new A,Xy=new A,bp=new A,Sp=new A,Ep=new A,wp=new Ft,Tp=new Ft,Cp=new Ft,nr=class n{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),hi.subVectors(e,t),r.cross(hi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){hi.subVectors(r,t),Ki.subVectors(i,t),Mp.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Ki),l=hi.dot(Mp),c=Ki.dot(Ki),u=Ki.dot(Mp),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return wp.setScalar(0),Tp.setScalar(0),Cp.setScalar(0),wp.fromBufferAttribute(e,t),Tp.fromBufferAttribute(e,i),Cp.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(wp,s.x),o.addScaledVector(Tp,s.y),o.addScaledVector(Cp,s.z),o}static isFrontFacing(e,t,i,r){return hi.subVectors(i,t),Ki.subVectors(e,t),hi.cross(Ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),hi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Bs.subVectors(r,i),Vs.subVectors(s,i),bp.subVectors(e,i);let l=Bs.dot(bp),c=Vs.dot(bp);if(l<=0&&c<=0)return t.copy(i);Sp.subVectors(e,r);let u=Bs.dot(Sp),d=Vs.dot(Sp);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Bs,o);Ep.subVectors(e,s);let f=Bs.dot(Ep),p=Vs.dot(Ep);if(p>=0&&f<=p)return t.copy(s);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Vs,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Xy.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(Xy,a);let g=1/(m+v+h);return o=v*g,a=h*g,t.copy(i).addScaledVector(Bs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cr=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(s,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cc.copy(i.boundingBox)),Cc.applyMatrix4(e.matrixWorld),this.union(Cc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),Dc.subVectors(this.max,ha),Hs.subVectors(e.a,ha),zs.subVectors(e.b,ha),Gs.subVectors(e.c,ha),Er.subVectors(zs,Hs),wr.subVectors(Gs,zs),is.subVectors(Hs,Gs);let t=[0,-Er.z,Er.y,0,-wr.z,wr.y,0,-is.z,is.y,Er.z,0,-Er.x,wr.z,0,-wr.x,is.z,0,-is.x,-Er.y,Er.x,0,-wr.y,wr.x,0,-is.y,is.x,0];return!Dp(t,Hs,zs,Gs,Dc)||(t=[1,0,0,0,1,0,0,0,1],!Dp(t,Hs,zs,Gs,Dc))?!1:(Ic.crossVectors(Er,wr),t=[Ic.x,Ic.y,Ic.z],Dp(t,Hs,zs,Gs,Dc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},er=[new A,new A,new A,new A,new A,new A,new A,new A],pi=new A,Cc=new Cr,Hs=new A,zs=new A,Gs=new A,Er=new A,wr=new A,is=new A,ha=new A,Dc=new A,Ic=new A,rs=new A;function Dp(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){rs.fromArray(n,s);let a=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var jt=new A,Ac=new _e,jC=0,gi=class extends _i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jC++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ym,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?Md(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ac.fromBufferAttribute(this,t),Ac.applyMatrix3(e),this.setXY(t,Ac.x,Ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sm(e,this.array)}};var Ra=class extends gi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Na=class extends gi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends gi{constructor(e,t,i){super(new Float32Array(e),t,i)}},$C=new Cr,pa=new A,Ip=new A,co=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$C.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ip.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Ip)),this.expandByPoint(pa.copy(e.center).sub(Ip))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qC=0,Qn=new Et,Ap=new ti,Ws=new A,Vn=new Cr,ma=new Cr,on=new A,Ln=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qC++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yC(e)?Na:Ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,i){return Qn.makeTranslation(e,t,i),this.applyMatrix4(Qn),this}scale(e,t,i){return Qn.makeScale(e,t,i),this.applyMatrix4(Qn),this}lookAt(e){return Ap.lookAt(e),Ap.updateMatrix(),this.applyMatrix4(Ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Vn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Vn.min,ma.min),Vn.expandByPoint(on),on.addVectors(Vn.max,ma.max),Vn.expandByPoint(on)):(Vn.expandByPoint(ma.min),Vn.expandByPoint(ma.max))}Vn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),on.add(Ws)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new gi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)a[F]=new A,l[F]=new A;let u=new A,d=new A,h=new A,f=new _e,p=new _e,v=new _e,m=new A,g=new A;function M(F,N,L){c[F]=c[N]=c[L]=1,u.fromBufferAttribute(i,F),d.fromBufferAttribute(i,N),h.fromBufferAttribute(i,L),f.fromBufferAttribute(s,F),p.fromBufferAttribute(s,N),v.fromBufferAttribute(s,L),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(k),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),a[F].add(m),a[N].add(m),a[L].add(m),l[F].add(g),l[N].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,N=T.length;F<N;++F){let L=T[F],k=L.start,j=L.count;for(let R=k,z=k+j;R<z;R+=3)M(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let S=new A,C=new A,w=new A,_=new A;function b(F){w.fromBufferAttribute(r,F),_.copy(w);let N=a[F];S.copy(N),S.sub(w.multiplyScalar(w.dot(N))).normalize(),C.crossVectors(_,N);let k=C.dot(l[F])<0?-1:1;o.setXYZW(F,S.x,S.y,S.z,k)}for(let F=0,N=i.count;F<N;++F)c[F]&&b(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new gi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new A,s=new A,o=new A,a=new A,l=new A,c=new A,u=new A,d=new A;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new gi(h,u,d)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ym,this.updateRanges=[],this.version=0,this.uuid=Ur()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Yy(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Yy(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ur()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Cn=new A,Pa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Md(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new gi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sm(e,this.data.array)}},Rp=new A,XC=new A,YC=new Be,Hn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Rp.subVectors(i,t).cross(XC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Rp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||YC.getNormalMatrix(e),r=this.coplanarPoint(Rp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ZC=0,sr=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZC++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=xo,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kp,this.blendDst=Qp,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xc,this.stencilZFail=Xc,this.stencilZPass=Xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},uo=class extends sr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,ga=new A,$s=new A,qs=new A,Xs=new _e,_a=new _e,Kv=new Et,Rc=new A,ya=new A,Nc=new A,Zy=new _e,Np=new _e,Jy=new _e,fo=class extends ti{constructor(e=new uo){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Ln;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cu(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Pa(i,3,0,!1)),js.setAttribute("uv",new Pa(i,2,3,!1))}this.geometry=js,this.material=e,this.center=new _e(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Kv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-qs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Pc(Rc.set(-.5,-.5,0),qs,o,$s,r,s),Pc(ya.set(.5,-.5,0),qs,o,$s,r,s),Pc(Nc.set(.5,.5,0),qs,o,$s,r,s),Zy.set(0,0),Np.set(1,0),Jy.set(1,1);let a=e.ray.intersectTriangle(Rc,ya,Nc,!1,ga);if(a===null&&(Pc(ya.set(-.5,.5,0),qs,o,$s,r,s),Np.set(0,1),a=e.ray.intersectTriangle(Rc,Nc,ya,!1,ga),a===null))return;let l=e.ray.origin.distanceTo(ga);l<e.near||l>e.far||t.push({distance:l,point:ga.clone(),uv:nr.getInterpolation(ga,Rc,ya,Nc,Zy,Np,Jy,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Pc(n,e,t,i,r,s){Xs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(_a.x=s*Xs.x-r*Xs.y,_a.y=r*Xs.x+s*Xs.y):_a.copy(Xs),n.copy(e),n.x+=_a.x,n.y+=_a.y,n.applyMatrix4(Kv)}var tr=new A,Pp=new A,Lc=new A,Fc=new A,as=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pp.copy(e).add(t).multiplyScalar(.5),Lc.copy(t).sub(e).normalize(),Fc.copy(this.origin).sub(Pp);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Lc),a=Fc.dot(this.direction),l=-Fc.dot(Lc),c=Fc.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Pp).addScaledVector(Lc,h),f}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);let i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=i.x-o.x,M=i.y-o.y,T=i.z-o.z,S=Math.abs(l),C=Math.abs(c),w=Math.abs(u),_,b,F,N,L,k,j,R,z,Q,V,se;if(S>=C&&S>=w?(F=l,k=d,z=p,se=g,l>=0?(_=c,b=u,N=h,L=f,j=v,R=m,Q=M,V=T):(_=u,b=c,N=f,L=h,j=m,R=v,Q=T,V=M)):C>=w?(F=c,k=h,z=v,se=M,c>=0?(_=u,b=l,N=f,L=d,j=m,R=p,Q=T,V=g):(_=l,b=u,N=d,L=f,j=p,R=m,Q=g,V=T)):(F=u,k=f,z=m,se=T,u>=0?(_=l,b=c,N=d,L=h,j=p,R=v,Q=g,V=M):(_=c,b=l,N=h,L=d,j=v,R=p,Q=M,V=g)),F===0)return null;let q=_/F,te=b/F,ie=1/F,Ce=N-q*k,He=L-te*k,J=j-q*z,xe=R-te*z,Ee=Q-q*se,Re=V-te*se,Me=Ee*xe-Re*J,We=Ce*Re-He*Ee,Gt=J*He-xe*Ce;if(r){if(Me<0||We<0||Gt<0)return null}else if((Me<0||We<0||Gt<0)&&(Me>0||We>0||Gt>0))return null;let Le=Me+We+Gt;if(Le===0)return null;let mt=ie*(Me*k+We*z+Gt*se);return(Le>0?mt<0:mt>0)?null:this.at(mt/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends sr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.combine=em,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ky=new Et,ss=new as,Oc=new co,Qy=new A,kc=new A,Uc=new A,Bc=new A,Lp=new A,Vc=new A,ev=new A,Hc=new A,vt=class extends ti{constructor(e=new Ln,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Vc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Lp.fromBufferAttribute(d,e),o?Vc.addScaledVector(Lp,u):Vc.addScaledVector(Lp.sub(t),u))}t.add(Vc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Oc.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Oc,Qy)===null||ss.origin.distanceToSquared(Qy)>(e.far-e.near)**2))&&(Ky.copy(s).invert(),ss.copy(e.ray).applyMatrix4(Ky),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,C=T;S<C;S+=3){let w=a.getX(S),_=a.getX(S+1),b=a.getX(S+2);r=zc(this,g,e,i,c,u,d,w,_,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let M=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);r=zc(this,o,e,i,c,u,d,M,T,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,C=T;S<C;S+=3){let w=S,_=S+1,b=S+2;r=zc(this,g,e,i,c,u,d,w,_,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let M=m,T=m+1,S=m+2;r=zc(this,o,e,i,c,u,d,M,T,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function JC(n,e,t,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Or,a),l===null)return null;Hc.copy(a),Hc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Hc);return c<t.near||c>t.far?null:{distance:c,point:Hc.clone(),object:n}}function zc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,kc),n.getVertexPosition(l,Uc),n.getVertexPosition(c,Bc);let u=JC(n,e,t,i,kc,Uc,Bc,ev);if(u){let d=new A;nr.getBarycoord(ev,kc,Uc,Bc,d),r&&(u.uv=nr.getInterpolatedAttribute(r,a,l,c,d,new _e)),s&&(u.uv1=nr.getInterpolatedAttribute(s,a,l,c,d,new _e)),o&&(u.normal=nr.getInterpolatedAttribute(o,a,l,c,d,new A),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new A,materialIndex:0};nr.getNormal(kc,Uc,Bc,h.normal),u.face=h,u.barycoord=d}return u}var uu=class extends Si{constructor(e=null,t=1,i=1,r,s,o,a,l,c=ln,u=ln,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=new co,KC=new _e(.5,.5),Gc=new A,Dr=class{constructor(e=new Hn,t=new Hn,i=new Hn,r=new Hn,s=new Hn,o=new Hn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],v=s[9],m=s[10],g=s[11],M=s[12],T=s[13],S=s[14],C=s[15];if(r[0].setComponents(c-o,f-u,g-p,C-M).normalize(),r[1].setComponents(c+o,f+u,g+p,C+M).normalize(),r[2].setComponents(c+a,f+d,g+v,C+T).normalize(),r[3].setComponents(c-a,f-d,g-v,C-T).normalize(),i)r[4].setComponents(l,h,m,S).normalize(),r[5].setComponents(c-l,f-h,g-m,C-S).normalize();else if(r[4].setComponents(c-l,f-h,g-m,C-S).normalize(),t===ei)r[5].setComponents(c+l,f+h,g+m,C+S).normalize();else if(t===to)r[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=KC.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Gc.x=r.normal.x>0?e.max.x:e.min.x,Gc.y=r.normal.y>0?e.max.y:e.min.y,Gc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tv=new Et,du=class n{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];tv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Dr),i[r].setFromProjectionMatrix(tv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Dr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var La=class extends Si{constructor(e=[],t=ds,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ho=class extends Si{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var or=class extends Si{constructor(e,t,i=vi,r,s,o,a=ln,l=ln,c,u=rr,d=1){if(u!==rr&&u!==ur)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fa=class extends or{constructor(e,t=vi,i=ds,r,s,o=ln,a=ln,l,c=rr){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Oa=class extends Si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},po=class n extends Ln{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2));function p(v,m,g,M,T,S,C,w,_,b,F){let N=S/_,L=C/b,k=S/2,j=C/2,R=w/2,z=_+1,Q=b+1,V=0,se=0,q=new A;for(let te=0;te<Q;te++){let ie=te*L-j;for(let Ce=0;Ce<z;Ce++){let He=Ce*N-k;q[v]=He*M,q[m]=ie*T,q[g]=R,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=w>0?1:-1,u.push(q.x,q.y,q.z),d.push(Ce/_),d.push(1-te/b),V+=1}}for(let te=0;te<b;te++)for(let ie=0;ie<_;ie++){let Ce=h+ie+z*te,He=h+ie+z*(te+1),J=h+(ie+1)+z*(te+1),xe=h+(ie+1)+z*te;l.push(Ce,He,xe),l.push(He,J,xe),se+=6}a.addGroup(f,se,F),f+=se,h+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class n extends Ln{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new A,u=new _e;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new wt(o,3)),this.setAttribute("normal",new wt(a,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ls=class n extends Ln{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,v=[],m=i/2,g=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function M(){let S=new A,C=new A,w=0,_=(t-e)/i;for(let b=0;b<=s;b++){let F=[],N=b/s,L=N*(t-e)+e;for(let k=0;k<=r;k++){let j=k/r,R=j*l+a,z=Math.sin(R),Q=Math.cos(R);C.x=L*z,C.y=-N*i+m,C.z=L*Q,d.push(C.x,C.y,C.z),S.set(z,_,Q).normalize(),h.push(S.x,S.y,S.z),f.push(j,1-N),F.push(p++)}v.push(F)}for(let b=0;b<r;b++)for(let F=0;F<s;F++){let N=v[F][b],L=v[F+1][b],k=v[F+1][b+1],j=v[F][b+1];(e>0||F!==0)&&(u.push(N,L,j),w+=3),(t>0||F!==s-1)&&(u.push(L,k,j),w+=3)}c.addGroup(g,w,0),g+=w}function T(S){let C=p,w=new _e,_=new A,b=0,F=S===!0?e:t,N=S===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,m*N,0),h.push(0,N,0),f.push(.5,.5),p++;let L=p;for(let k=0;k<=r;k++){let R=k/r*l+a,z=Math.cos(R),Q=Math.sin(R);_.x=F*Q,_.y=m*N,_.z=F*z,d.push(_.x,_.y,_.z),h.push(0,N,0),w.x=z*.5+.5,w.y=Q*.5*N+.5,f.push(w.x,w.y),p++}for(let k=0;k<r;k++){let j=C+k,R=L+k;S===!0?u.push(R,R+1,j):u.push(R+1,R,j),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Pe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new _e:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,r=[],s=[],o=[],a=new A,l=new Et;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Je(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Je(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ka=class extends ni{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fu=class extends ka{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var nv=new A,iv=new A,Fp=new wm,Op=new wm,kp=new wm,hu=class extends ni{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new A){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(iv.subVectors(r[0],r[1]).add(r[0]),c=iv);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(nv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=nv),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Fp.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,v,m),Op.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,v,m),kp.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(Fp.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Op.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),kp.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(Fp.calc(l),Op.calc(l),kp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new A().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function QC(n,e){let t=1-n;return t*t*e}function eD(n,e){return 2*(1-n)*n*e}function tD(n,e){return n*n*e}function ba(n,e,t,i){return QC(n,e)+eD(n,t)+tD(n,i)}function nD(n,e){let t=1-n;return t*t*t*e}function iD(n,e){let t=1-n;return 3*t*t*n*e}function rD(n,e){return 3*(1-n)*n*n*e}function sD(n,e){return n*n*n*e}function Sa(n,e,t,i,r){return nD(n,e)+iD(n,t)+rD(n,i)+sD(n,r)}var pu=class extends ni{constructor(e=new _e,t=new _e,i=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new _e){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Sa(e,r.x,s.x,o.x,a.x),Sa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mu=class extends ni{constructor(e=new A,t=new A,i=new A,r=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new A){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Sa(e,r.x,s.x,o.x,a.x),Sa(e,r.y,s.y,o.y,a.y),Sa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gu=class extends ni{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_u=class extends ni{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends ni{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ba(e,r.x,s.x,o.x),ba(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends ni{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ba(e,r.x,s.x,o.x),ba(e,r.y,s.y,o.y),ba(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vu=class extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(rv(a,l.x,c.x,u.x,d.x),rv(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new _e().fromArray(r))}return this}},oD=Object.freeze({__proto__:null,ArcCurve:fu,CatmullRomCurve3:hu,CubicBezierCurve:pu,CubicBezierCurve3:mu,EllipseCurve:ka,LineCurve:gu,LineCurve3:_u,QuadraticBezierCurve:yu,QuadraticBezierCurve3:Ar,SplineCurve:vu});var Rr=class n extends Ln{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let M=g*h-o;for(let T=0;T<c;T++){let S=T*d-s;p.push(S,-M,0),v.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let T=M+c*g,S=M+c*(g+1),C=M+1+c*(g+1),w=M+1+c*g;f.push(T,S,w),f.push(S,C,w)}this.setIndex(f),this.setAttribute("position",new wt(p,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ar=class n extends Ln{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/r,f=new A,p=new _e;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let g=s+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let v=0;v<r;v++){let m=v*(i+1);for(let g=0;g<i;g++){let M=g+m,T=M,S=M+i+1,C=M+i+2,w=M+1;a.push(T,S,w),a.push(S,C,w)}}this.setIndex(a),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ua=class n extends Ln{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],h=new A,f=new A,p=new A;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let g=0;g<=r;g++){let M=g/r*s;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/r),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=r;m++){let g=(r+1)*v+m-1,M=(r+1)*(v-1)+m-1,T=(r+1)*(v-1)+m,S=(r+1)*v+m;l.push(g,M,S),l.push(M,T,S)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var mo=class n extends Ln{constructor(e=new Ar(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new _e,u=new A,d=[],h=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new wt(d,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function v(){for(let T=0;T<t;T++)m(T);m(s===!1?t:0),M(),g()}function m(T){u=e.getPointAt(T/t,u);let S=o.normals[T],C=o.binormals[T];for(let w=0;w<=r;w++){let _=w/r*Math.PI*2,b=Math.sin(_),F=-Math.cos(_);l.x=F*S.x+b*C.x,l.y=F*S.y+b*C.y,l.z=F*S.z+b*C.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let S=1;S<=r;S++){let C=(r+1)*(T-1)+(S-1),w=(r+1)*T+(S-1),_=(r+1)*T+S,b=(r+1)*(T-1)+S;p.push(C,w,b),p.push(w,_,b)}}function M(){for(let T=0;T<=t;T++)for(let S=0;S<=r;S++)c.x=T/t,c.y=S/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new oD[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(sv(r))r.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(sv(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=hs(n[t]);for(let r in i)e[r]=i[r]}return e}function sv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function aD(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Tm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Qv={clone:hs,merge:bn},lD=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cD=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends sr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lD,this.fragmentShader=cD,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=aD(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new _e().fromArray(r.value);break;case"v3":this.uniforms[i].value=new A().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xu=class extends Ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},lr=class extends sr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xd,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mu=class extends sr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bu=class extends sr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Wc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Nr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Su=class extends Nr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hp,endingEnd:Hp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case zp:s=e,a=2*t-i;break;case Gp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zp:o=e,l=2*i-t;break;case Gp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,M=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,T=(-1-f)*m+(1.5+f)*v+.5*p,S=f*m-f*v;for(let C=0;C!==a;++C)s[C]=g*o[u+C]+M*o[c+C]+T*o[l+C]+S*o[d+C];return s}},Eu=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},wu=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tu=class extends Nr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(r-t),v=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*v+o[l+m]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=f*h+p*2,M=d[g],T=d[g+1],S=e*h+p*2,C=u[S],w=u[S+1],_=dD(i,t,M,C,r);s[p]=ex(_,v,T,w,m)}return s}};function ex(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function uD(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function dD(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=ex(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=uD(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Wn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Wc(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case su:t=this.InterpolantFactoryMethodLinear;break;case qc:t=this.InterpolantFactoryMethodSmooth;break;case Vp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return su;case this.InterpolantFactoryMethodSmooth:return qc;case this.InterpolantFactoryMethodBezier:return Vp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Wc(this.settings)&&(ov(this.settings.inTangents,e),ov(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Wc(this.settings)&&(av(this.settings.inTangents,e),av(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Fe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&vC(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===qc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let v=t[d+p];if(v!==t[h+p]||v!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Wc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ov(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function av(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=su;var Pr=class extends Wn{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Ea;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};Cu.prototype.ValueTypeName="color";var Du=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};Du.prototype.ValueTypeName="number";var Iu=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)zn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ba=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}};Ba.prototype.ValueTypeName="quaternion";Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Wn{constructor(e,t,i){super(e,t,i)}};Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Ea;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Au=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};Au.prototype.ValueTypeName="vector";var Yc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(lv(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!lv(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function lv(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ru=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tx=new Ru,Cm=(()=>{class n{constructor(t){this.manager=t!==void 0?t:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){let r=this;return new Promise(function(s,o){r.load(t,s,i,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}return n.DEFAULT_MATERIAL_NAME="__DEFAULT",n})();var Zs=new WeakMap,Nu=class extends Cm{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Yc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Zs.get(o);d===void 0&&(d=[],Zs.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=no("img");function l(){u(),t&&t(this);let d=Zs.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Zs.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Yc.remove(`image:${e}`);let h=Zs.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Zs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Yc.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Va=class extends Cm{constructor(e){super(e)}load(e,t,i,r){let s=new Si,o=new Nu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ha=class extends ti{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},za=class extends Ha{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Up=new Et,cv=new A,uv=new A,Pu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cv.setFromMatrixPosition(e.matrixWorld),t.position.copy(cv),uv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Up.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Up,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===to||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Up)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jc=new A,$c=new zn,Oi=new A,Ga=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jc,$c,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,$c,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jc,$c,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jc,$c,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tr=new A,dv=new _e,fv=new _e,Dn=class extends Ga{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,dv,fv),t.subVectors(fv,dv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wa=class extends Ga{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wp=class extends Pu{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends Ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.shadow=new Wp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=-90,Ks=1,_o=class extends ti{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Dn(Js,Ks,e,t);r.layers=this.layers,this.add(r);let s=new Dn(Js,Ks,e,t);s.layers=this.layers,this.add(s);let o=new Dn(Js,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Dn(Js,Ks,e,t);a.layers=this.layers,this.add(a);let l=new Dn(Js,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Dn(Js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Lu=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dm="\\[\\]\\.:\\/",fD=new RegExp("["+Dm+"]","g"),Im="[^"+Dm+"]",hD="[^"+Dm.replace("\\.","")+"]",pD=/((?:WC+[\/:])*)/.source.replace("WC",Im),mD=/(WCOD+)?/.source.replace("WCOD",hD),gD=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Im),_D=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Im),yD=new RegExp("^"+pD+mD+gD+_D+"$"),vD=["material","materials","bones","map"],jp=class{constructor(e,t,i){let r=i||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ht=(()=>{class n{constructor(t,i,r){this.path=i,this.parsedPath=r||n.parseTrackName(i),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,i,r):new n(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fD,"")}static parseTrackName(t){let i=yD.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=r.nodeName.substring(s+1);vD.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===i||l.uuid===i)return l;let c=r(l.children);if(c)return c}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)t[i++]=r[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,s=i.propertyName,o=i.propertyIndex;if(t||(t=n.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=i.nodeName;Fe("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}return n.Composite=jp,n})();Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _O=new Float32Array(1);var hv=new Et,ja=class{constructor(e,t,i=0,r=1/0){this.ray=new as(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hv),this}intersectObject(e,t=!0,i=[]){return $p(e,this,i,t),i.sort(pv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)$p(e[r],this,i,t);return i.sort(pv),i}};function pv(n,e){return n.distance-e.distance}function $p(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)$p(s[o],e,t,!0)}}var yo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var $a=class extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Am(n,e,t,i){let r=xD(i);switch(t){case fm:return n*e;case pm:return n*e/r.components*r.byteLength;case Hu:return n*e/r.components*r.byteLength;case kr:return n*e*2/r.components*r.byteLength;case zu:return n*e*2/r.components*r.byteLength;case hm:return n*e*3/r.components*r.byteLength;case bi:return n*e*4/r.components*r.byteLength;case Gu:return n*e*4/r.components*r.byteLength;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ja:case Ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ju:case qu:return Math.max(n,16)*Math.max(e,8)/4;case Wu:case $u:return Math.max(n,8)*Math.max(e,8)/2;case Xu:case Yu:case Ju:case Ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zu:case Qa:case Qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case td:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case id:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case rd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case od:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ad:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ld:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ud:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pd:case md:case gd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case _d:case yd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case el:case vd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xD(n){switch(n){case Fn:case lm:return{byteLength:1,components:1};case bo:case cm:case Mi:return{byteLength:2,components:1};case Bu:case Vu:return{byteLength:2,components:4};case vi:case Uu:case xi:return{byteLength:4,components:1};case um:case dm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sx(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function bD(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let v=d[f];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var SD=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ED=`#ifdef USE_ALPHAHASH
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
#endif`,wD=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TD=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,CD=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DD=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ID=`#ifdef USE_AOMAP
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
#endif`,AD=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RD=`#ifdef USE_BATCHING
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
#endif`,ND=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,PD=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,LD=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,FD=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,OD=`#ifdef USE_IRIDESCENCE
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
#endif`,kD=`#ifdef USE_BUMPMAP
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
#endif`,UD=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,VD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HD=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,WD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$D=`#define PI 3.141592653589793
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
} // validated`,qD=`vec3 transformedNormal = objectNormal;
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
#endif`,XD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ZD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,KD="gl_FragColor = linearToOutputTexel( gl_FragColor );",QD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e1=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c1=`#ifdef USE_GRADIENTMAP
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
}`,u1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v1=`PhysicalMaterial material;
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
#endif`,x1=`uniform sampler2D dfgLUT;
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
}`,M1=`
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N1=`#if defined( USE_POINTS_UV )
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
#endif`,P1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O1=`#if defined( USE_MORPHCOLORS )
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
#endif`,k1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`#ifdef USE_MORPHTARGETS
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
#endif`,B1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eI=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tI=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nI=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iI=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oI=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,aI=`float getShadowMask() {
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
}`,lI=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cI=`#ifdef USE_SKINNING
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
#endif`,uI=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dI=`#ifdef USE_SKINNING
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
#endif`,fI=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hI=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pI=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mI=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gI=`#ifdef USE_TRANSMISSION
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
#endif`,_I=`#ifdef USE_TRANSMISSION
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
#endif`,yI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bI=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SI=`uniform sampler2D t2D;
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
}`,EI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wI=`uniform float backgroundBlurriness;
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
}`,TI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DI=`#include <common>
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
}`,II=`#if DEPTH_PACKING == 3200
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
}`,AI=`#define DISTANCE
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
}`,RI=`#define DISTANCE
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
}`,NI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LI=`uniform float scale;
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
}`,FI=`uniform vec3 diffuse;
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
}`,OI=`#include <common>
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
}`,kI=`uniform vec3 diffuse;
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
}`,UI=`#define LAMBERT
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
}`,BI=`#define LAMBERT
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
}`,VI=`#define MATCAP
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
}`,HI=`#define MATCAP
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
}`,zI=`#define NORMAL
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
}`,GI=`#define NORMAL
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
}`,WI=`#define PHONG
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
}`,jI=`#define PHONG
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
}`,$I=`#define STANDARD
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
}`,qI=`#define STANDARD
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
}`,XI=`#define TOON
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
}`,YI=`#define TOON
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
}`,ZI=`uniform float size;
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
}`,JI=`uniform vec3 diffuse;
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
}`,KI=`#include <common>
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
}`,QI=`uniform vec3 color;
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
}`,eA=`uniform float rotation;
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
}`,tA=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:SD,alphahash_pars_fragment:ED,alphamap_fragment:wD,alphamap_pars_fragment:TD,alphatest_fragment:CD,alphatest_pars_fragment:DD,aomap_fragment:ID,aomap_pars_fragment:AD,batching_pars_vertex:RD,batching_vertex:ND,begin_vertex:PD,beginnormal_vertex:LD,bsdfs:FD,iridescence_fragment:OD,bumpmap_pars_fragment:kD,clipping_planes_fragment:UD,clipping_planes_pars_fragment:BD,clipping_planes_pars_vertex:VD,clipping_planes_vertex:HD,color_fragment:zD,color_pars_fragment:GD,color_pars_vertex:WD,color_vertex:jD,common:$D,defaultnormal_vertex:qD,displacementmap_pars_vertex:XD,displacementmap_vertex:YD,emissivemap_fragment:ZD,emissivemap_pars_fragment:JD,colorspace_fragment:KD,colorspace_pars_fragment:QD,envmap_fragment:e1,envmap_common_pars_fragment:t1,envmap_pars_fragment:n1,envmap_pars_vertex:i1,envmap_physical_pars_fragment:p1,envmap_vertex:r1,fog_vertex:s1,fog_pars_vertex:o1,fog_fragment:a1,fog_pars_fragment:l1,gradientmap_pars_fragment:c1,lightmap_pars_fragment:u1,lights_lambert_fragment:d1,lights_lambert_pars_fragment:f1,lights_pars_begin:h1,lights_toon_fragment:m1,lights_toon_pars_fragment:g1,lights_phong_fragment:_1,lights_phong_pars_fragment:y1,lights_physical_fragment:v1,lights_physical_pars_fragment:x1,lights_fragment_begin:M1,lights_fragment_maps:b1,lights_fragment_end:S1,lightprobes_pars_fragment:E1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:T1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:D1,map_fragment:I1,map_pars_fragment:A1,map_particle_fragment:R1,map_particle_pars_fragment:N1,metalnessmap_fragment:P1,metalnessmap_pars_fragment:L1,morphinstance_vertex:F1,morphcolor_vertex:O1,morphnormal_vertex:k1,morphtarget_pars_vertex:U1,morphtarget_vertex:B1,normal_fragment_begin:V1,normal_fragment_maps:H1,normal_pars_fragment:z1,normal_pars_vertex:G1,normal_vertex:W1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:q1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:Y1,opaque_fragment:Z1,packing:J1,premultiplied_alpha_fragment:K1,project_vertex:Q1,dithering_fragment:eI,dithering_pars_fragment:tI,roughnessmap_fragment:nI,roughnessmap_pars_fragment:iI,shadowmap_pars_fragment:rI,shadowmap_pars_vertex:sI,shadowmap_vertex:oI,shadowmask_pars_fragment:aI,skinbase_vertex:lI,skinning_pars_vertex:cI,skinning_vertex:uI,skinnormal_vertex:dI,specularmap_fragment:fI,specularmap_pars_fragment:hI,tonemapping_fragment:pI,tonemapping_pars_fragment:mI,transmission_fragment:gI,transmission_pars_fragment:_I,uv_pars_fragment:yI,uv_pars_vertex:vI,uv_vertex:xI,worldpos_vertex:MI,background_vert:bI,background_frag:SI,backgroundCube_vert:EI,backgroundCube_frag:wI,cube_vert:TI,cube_frag:CI,depth_vert:DI,depth_frag:II,distance_vert:AI,distance_frag:RI,equirect_vert:NI,equirect_frag:PI,linedashed_vert:LI,linedashed_frag:FI,meshbasic_vert:OI,meshbasic_frag:kI,meshlambert_vert:UI,meshlambert_frag:BI,meshmatcap_vert:VI,meshmatcap_frag:HI,meshnormal_vert:zI,meshnormal_frag:GI,meshphong_vert:WI,meshphong_frag:jI,meshphysical_vert:$I,meshphysical_frag:qI,meshtoon_vert:XI,meshtoon_frag:YI,points_vert:ZI,points_frag:JI,shadow_vert:KI,shadow_frag:QI,sprite_vert:eA,sprite_frag:tA},ve={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Hi={basic:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:bn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:bn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:bn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:bn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:bn([ve.points,ve.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:bn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:bn([ve.common,ve.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:bn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:bn([ve.sprite,ve.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:bn([ve.common,ve.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:bn([ve.lights,ve.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Hi.physical={uniforms:bn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var bd={r:0,b:0,g:0},nA=new Et,Ex=new Be;Ex.set(-1,0,0,0,1,0,0,0,1);function iA(n,e,t,i,r,s){let o=new qe(0),a=r===!0?0:1,l,c,u=null,d=0,h=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let S=M.backgroundBlurriness>0;T=e.get(T,S)}return T}function p(M){let T=!1,S=f(M);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,T){let S=f(T);S&&S.isCubeTexture?(c===void 0&&(c=new vt(new po(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:hs(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(nA.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ex),c.material.toneMapped=st.getTransfer(S.colorSpace)!==pt,(u!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new vt(new Rr(2,2),new Ui({name:"BackgroundMaterial",uniforms:hs(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=st.getTransfer(S.colorSpace)!==pt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(bd,Tm(n)),t.buffers.color.setClear(bd.r,bd.g,bd.b,T,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:p,addToRenderList:v,dispose:g}}function rA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(L,k,j,R,z){let Q=!1,V=d(L,R,j,k);s!==V&&(s=V,c(s.object)),Q=f(L,R,j,z),Q&&p(L,R,j,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,S(L,k,j,R),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,k,j,R){let z=R.wireframe===!0,Q=i[k.id];Q===void 0&&(Q={},i[k.id]=Q);let V=L.isInstancedMesh===!0?L.id:0,se=Q[V];se===void 0&&(se={},Q[V]=se);let q=se[j.id];q===void 0&&(q={},se[j.id]=q);let te=q[z];return te===void 0&&(te=h(l()),q[z]=te),te}function h(L){let k=[],j=[],R=[];for(let z=0;z<t;z++)k[z]=0,j[z]=0,R[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:j,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,k,j,R){let z=s.attributes,Q=k.attributes,V=0,se=j.getAttributes();for(let q in se)if(se[q].location>=0){let ie=z[q],Ce=Q[q];if(Ce===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),ie===void 0||ie.attribute!==Ce||Ce&&ie.data!==Ce.data)return!0;V++}return s.attributesNum!==V||s.index!==R}function p(L,k,j,R){let z={},Q=k.attributes,V=0,se=j.getAttributes();for(let q in se)if(se[q].location>=0){let ie=Q[q];ie===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));let Ce={};Ce.attribute=ie,ie&&ie.data&&(Ce.data=ie.data),z[q]=Ce,V++}s.attributes=z,s.attributesNum=V,s.index=R}function v(){let L=s.newAttributes;for(let k=0,j=L.length;k<j;k++)L[k]=0}function m(L){g(L,0)}function g(L,k){let j=s.newAttributes,R=s.enabledAttributes,z=s.attributeDivisors;j[L]=1,R[L]===0&&(n.enableVertexAttribArray(L),R[L]=1),z[L]!==k&&(n.vertexAttribDivisor(L,k),z[L]=k)}function M(){let L=s.newAttributes,k=s.enabledAttributes;for(let j=0,R=k.length;j<R;j++)k[j]!==L[j]&&(n.disableVertexAttribArray(j),k[j]=0)}function T(L,k,j,R,z,Q,V){V===!0?n.vertexAttribIPointer(L,k,j,z,Q):n.vertexAttribPointer(L,k,j,R,z,Q)}function S(L,k,j,R){v();let z=R.attributes,Q=j.getAttributes(),V=k.defaultAttributeValues;for(let se in Q){let q=Q[se];if(q.location>=0){let te=z[se];if(te===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),te!==void 0){let ie=te.normalized,Ce=te.itemSize,He=e.get(te);if(He===void 0)continue;let J=He.buffer,xe=He.type,Ee=He.bytesPerElement,Re=xe===n.INT||xe===n.UNSIGNED_INT||te.gpuType===Uu;if(te.isInterleavedBufferAttribute){let Me=te.data,We=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Gt=te.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)g(q.location+Le,Me.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Le=0;Le<q.locationSize;Le++)m(q.location+Le);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Le=0;Le<q.locationSize;Le++)T(q.location+Le,Ce/q.locationSize,xe,ie,We*Ee,(Gt+Ce/q.locationSize*Le)*Ee,Re)}else{if(te.isInstancedBufferAttribute){for(let Me=0;Me<q.locationSize;Me++)g(q.location+Me,te.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<q.locationSize;Me++)m(q.location+Me);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Me=0;Me<q.locationSize;Me++)T(q.location+Me,Ce/q.locationSize,xe,ie,Ce*Ee,Ce/q.locationSize*Me*Ee,Re)}}else if(V!==void 0){let ie=V[se];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(q.location,ie);break;case 3:n.vertexAttrib3fv(q.location,ie);break;case 4:n.vertexAttrib4fv(q.location,ie);break;default:n.vertexAttrib1fv(q.location,ie)}}}}M()}function C(){F();for(let L in i){let k=i[L];for(let j in k){let R=k[j];for(let z in R){let Q=R[z];for(let V in Q)u(Q[V].object),delete Q[V];delete R[z]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let j in k){let R=k[j];for(let z in R){let Q=R[z];for(let V in Q)u(Q[V].object),delete Q[V];delete R[z]}}delete i[L.id]}function _(L){for(let k in i){let j=i[k];for(let R in j){let z=j[R];if(z[L.id]===void 0)continue;let Q=z[L.id];for(let V in Q)u(Q[V].object),delete Q[V];delete z[L.id]}}}function b(L){for(let k in i){let j=i[k],R=L.isInstancedMesh===!0?L.id:0,z=j[R];if(z!==void 0){for(let Q in z){let V=z[Q];for(let se in V)u(V[se].object),delete V[se];delete z[Q]}delete j[R],Object.keys(j).length===0&&delete i[k]}}}function F(){N(),o=!0,s!==r&&(s=r,c(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:F,resetDefaultState:N,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function sA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function oA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==bi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Fn&&_!==xi&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Pe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:C,samples:w}}function aA(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Hn,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let M=s?0:i,T=M*4,S=g.clippingState||null;l.value=S,S=u(p,h,T,f);for(let C=0;C!==T;++C)S[C]=t[C];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=f;T!==v;++T,S+=4)o.copy(d[T]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var il=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new La(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new po(5,5,5),s=new Ui({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:cs});s.uniforms.tEquirect.value=t;let o=new vt(r,s),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=In),new _o(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},nx=256,lA=3,cA=20,wx=256,Tx=16,uA=3,dA=new A,fA=new qe,Ed=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _o(1,10,null),this._boxMesh=new vt(new po(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=dA}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(fA));let m=new _o(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nx,Mm(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Mo?this._setSize(e.image.length===0?nx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ix(e,!1,!1),i=Math.log2(e)-lA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ix(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===Mo?(this._cubemapMaterial===null&&(this._cubemapMaterial=sx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hA(),this._integrationMaterial=pA());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Tx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-uA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(wx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mA());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function ix(n,e,t){return new il(n,{minFilter:cr,generateMipmaps:e,type:Mi,colorSpace:wa,depthBuffer:t})}function rl(n,e,t){return new Ui({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:An,blending:cs,depthTest:!1,depthWrite:!1})}function hA(){return rl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wx}u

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
	`)}function pA(){return rl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tx}},`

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
	`)}function mA(){return rl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cA}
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
	`)}function rx(){return rl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sx(){return rl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Fu||f===Ou)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new il(p.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Fu||f===Ou,v=f===ds||f===Mo;if(p||v){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Ed(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Ed(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Fu?h.mapping=ds:f===Ou&&(h.mapping=Mo),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function _A(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&va("WebGLRenderer: "+i+" extension not supported."),r}}}function yA(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let v=s.get(p);v&&(e.remove(v),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,v){return r[v.id]!==void 0||(v.addEventListener("dispose",a),r[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?Na:Ra,S=new T(Math.ceil(M/3)*6,1),C=S.array;if(v!==null){let _=v.array;g=v.version;for(let b=0,F=0;b<M;b+=3){let N=_[b+0],L=_[b+1],k=_[b+2];C[F++]=N,C[F++]=L,C[F++]=L,C[F++]=k,C[F++]=k,C[F++]=N}}else{g=m.version;for(let _=0,b=0;_<M;_+=3){let F=_+0,N=_+1,L=_+2;C[b++]=F,C[b++]=N,C[b++]=N,C[b++]=L,C[b++]=L,C[b++]=F}}S.version=g;let w=s.get(p);w&&e.remove(w),s.set(p,S)}function h(p){let v=s.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in r){let v=r[p].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function vA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];t.update(v,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function xA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Fe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function MA(n,e,t){let i=new WeakMap,r=new Ft;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let N=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",N)};var f=N;h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;p===!0&&(S=1),v===!0&&(S=2),m===!0&&(S=3);let C=a.attributes.position.count*S,w=1;C>e.maxTextureSize&&(w=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let _=new Float32Array(C*w*4*d),b=new Da(_,C,w,d);b.type=xi,b.needsUpdate=!0;let F=S*4;for(let L=0;L<d;L++){let k=g[L],j=M[L],R=T[L],z=C*w*4*L;for(let Q=0;Q<k.count;Q++){let V=Q*F;p===!0&&(r.fromBufferAttribute(k,Q),_[z+V+0]=r.x,_[z+V+1]=r.y,_[z+V+2]=r.z,_[z+V+3]=0),v===!0&&(r.fromBufferAttribute(j,Q),_[z+V+4]=r.x,_[z+V+5]=r.y,_[z+V+6]=r.z,_[z+V+7]=0),m===!0&&(r.fromBufferAttribute(R,Q),_[z+V+8]=r.x,_[z+V+9]=r.y,_[z+V+10]=r.z,_[z+V+11]=R.itemSize===4?r.w:1)}}h={count:d,texture:b,size:new _e(C,w)},i.set(a,h),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];let v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function bA(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var SA={[tm]:"LINEAR_TONE_MAPPING",[nm]:"REINHARD_TONE_MAPPING",[im]:"CINEON_TONE_MAPPING",[rm]:"ACES_FILMIC_TONE_MAPPING",[om]:"AGX_TONE_MAPPING",[am]:"NEUTRAL_TONE_MAPPING",[sm]:"CUSTOM_TONE_MAPPING"};function EA(n,e,t,i,r,s){let o=new Gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Ln;u.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new wt([0,2,0,0,2,0],2));let d=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new vt(u,d),f=new Wa(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,M=null,T=[],S=!1;this.setSize=function(C,w){o.setSize(C,w),a!==null&&a.setSize(C,w),l!==null&&l.setSize(C,w);for(let _=0;_<T.length;_++){let b=T[_];b.setSize&&b.setSize(C,w)}},this.setEffects=function(C){T=C,S=T.length>0&&T[0].isRenderPass===!0;let w=o.width,_=o.height;T.length>0&&a===null&&(a=new Gn(w,_,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(w,_,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&T.some(F=>F.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new or(w,_),s===!0&&(c.format=ur,c.type=fs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let F=0;F<T.length;F++){let N=T[F];N.setSize&&N.setSize(w,_),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(C,w){if(m||C.toneMapping===Bi&&T.length===0)return!1;if(M=w,w!==null){let _=w.width,b=w.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return S===!1&&C.setRenderTarget(o),g=C.toneMapping,C.toneMapping=Bi,!0},this.hasRenderPass=function(){return S},this.end=function(C,w){C.toneMapping=g,m=!0;let _=o,b=a;for(let F=0;F<T.length;F++){let N=T[F];N.enabled!==!1&&(N.render(C,b,_,w),N.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(p!==C.outputColorSpace||v!==C.toneMapping){p=C.outputColorSpace,v=C.toneMapping,d.defines={},st.getTransfer(p)===pt&&(d.defines.SRGB_TRANSFER="");let F=SA[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,C.setRenderTarget(M),C.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cx=new Si,Dx=new or(1,1),Ix=new Fa(1),Ax=new Da,Rx=new lu,Nx=new La,ox=[],ax=[],lx=new Float32Array(16),cx=new Float32Array(9),ux=new Float32Array(4);function Eo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ox[r];if(s===void 0&&(s=new Float32Array(r),ox[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Td(n,e){let t=ax[e];t===void 0&&(t=new Int32Array(e),ax[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function wA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function TA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function CA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function DA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function IA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;ux.set(i),n.uniformMatrix2fv(this.addr,!1,ux),en(t,i)}}function AA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;cx.set(i),n.uniformMatrix3fv(this.addr,!1,cx),en(t,i)}}function RA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;lx.set(i),n.uniformMatrix4fv(this.addr,!1,lx),en(t,i)}}function NA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function PA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function LA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function FA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function OA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function kA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function UA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function BA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Cd(n){return n.version===0&&(n.compareFunction=_m,n.needsUpdate=!0),n}function VA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Cd(Dx):s=Cx,t.setTexture2D(e||s,r)}function HA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rx,r)}function zA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Cd(Ix):s=Nx,t.setTextureCube(e||s,r)}function GA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ax,r)}function WA(n){switch(n){case 5126:return wA;case 35664:return TA;case 35665:return CA;case 35666:return DA;case 35674:return IA;case 35675:return AA;case 35676:return RA;case 5124:case 35670:return NA;case 35667:case 35671:return PA;case 35668:case 35672:return LA;case 35669:case 35673:return FA;case 5125:return OA;case 36294:return kA;case 36295:return UA;case 36296:return BA;case 35678:case 36198:case 36298:case 36306:case 35682:return VA;case 35679:case 36299:case 36307:return HA;case 35680:case 36300:case 36308:case 36293:return zA;case 36289:case 36303:case 36311:case 36292:return GA}}function jA(n,e){n.uniform1fv(this.addr,e)}function $A(n,e){let t=Eo(e,this.size,2);n.uniform2fv(this.addr,t)}function qA(n,e){let t=Eo(e,this.size,3);n.uniform3fv(this.addr,t)}function XA(n,e){let t=Eo(e,this.size,4);n.uniform4fv(this.addr,t)}function YA(n,e){let t=Eo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ZA(n,e){let t=Eo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function JA(n,e){let t=Eo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function KA(n,e){n.uniform1iv(this.addr,e)}function QA(n,e){n.uniform2iv(this.addr,e)}function eR(n,e){n.uniform3iv(this.addr,e)}function tR(n,e){n.uniform4iv(this.addr,e)}function nR(n,e){n.uniform1uiv(this.addr,e)}function iR(n,e){n.uniform2uiv(this.addr,e)}function rR(n,e){n.uniform3uiv(this.addr,e)}function sR(n,e){n.uniform4uiv(this.addr,e)}function oR(n,e,t){let i=this.cache,r=e.length,s=Td(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Cd(Dx):o=Cx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function aR(n,e,t){let i=this.cache,r=e.length,s=Td(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Rx,s[o])}function lR(n,e,t){let i=this.cache,r=e.length,s=Td(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Cd(Ix):o=Nx;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function cR(n,e,t){let i=this.cache,r=e.length,s=Td(t,r);Qt(i,s)||(n.uniform1iv(this.addr,s),en(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ax,s[o])}function uR(n){switch(n){case 5126:return jA;case 35664:return $A;case 35665:return qA;case 35666:return XA;case 35674:return YA;case 35675:return ZA;case 35676:return JA;case 5124:case 35670:return KA;case 35667:case 35671:return QA;case 35668:case 35672:return eR;case 35669:case 35673:return tR;case 5125:return nR;case 36294:return iR;case 36295:return rR;case 36296:return sR;case 35678:case 36198:case 36298:case 36306:case 35682:return oR;case 35679:case 36299:case 36307:return aR;case 35680:case 36300:case 36308:case 36293:return lR;case 36289:case 36303:case 36311:case 36292:return cR}}var Pm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=WA(t.type)}},Lm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uR(t.type)}},Fm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Rm=/(\w+)(\])?(\[|\.)?/g;function dx(n,e){n.seq.push(e),n.map[e.id]=e}function dR(n,e,t){let i=n.name,r=i.length;for(Rm.lastIndex=0;;){let s=Rm.exec(i),o=Rm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){dx(t,c===void 0?new Pm(a,n,e):new Lm(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Fm(a),dx(t,d)),t=d}}}var So=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);dR(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function fx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var fR=37297,hR=0;function pR(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var hx=new Be;function mR(n){st._getMatrix(hx,st.workingColorSpace,n);let e=`mat3( ${hx.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Ta:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function px(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+pR(n.getShaderSource(e),a)}else return s}function gR(n,e){let t=mR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _R={[tm]:"Linear",[nm]:"Reinhard",[im]:"Cineon",[rm]:"ACESFilmic",[om]:"AgX",[am]:"Neutral",[sm]:"Custom"};function yR(n,e){let t=_R[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sd=new A;function vR(){st.getLuminanceCoefficients(Sd);let n=Sd.x.toFixed(4),e=Sd.y.toFixed(4),t=Sd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nl).join(`
`)}function MR(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function bR(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function nl(n){return n!==""}function mx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Om(n){return n.replace(SR,ER)}function ER(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Om(t)}var wR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _x(n){return n.replace(wR,TR)}function TR(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var CR={[qa]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};function DR(n){return CR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var IR={[Mo]:"ENVMAP_MODE_REFRACTION"};function AR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":IR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RR={[em]:"ENVMAP_BLENDING_MULTIPLY",[Ov]:"ENVMAP_BLENDING_MIX",[kv]:"ENVMAP_BLENDING_ADD"};function NR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":RR[n.combine]||"ENVMAP_BLENDING_NONE"}function PR(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=DR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=AR(t),d=NR(t),h=xR(t),f=MR(s),p=r.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nl).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(nl).join(`
`),m.length>0&&(m+=`
`)):(v=[yx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nl).join(`
`),m=[yx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Bi?yR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,gR("linearToOutputTexel",t.outputColorSpace),vR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nl).join(`
`)),o=Om(o),o=mx(o,t),o=gx(o,t),a=Om(a),a=mx(a,t),a=gx(a,t),o=_x(o),a=_x(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+v+o,T=g+m+a,S=fx(r,r.VERTEX_SHADER,M),C=fx(r,r.FRAGMENT_SHADER,T);r.attachShader(p,S),r.attachShader(p,C),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(N){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(p)||"",k=r.getShaderInfoLog(S)||"",j=r.getShaderInfoLog(C)||"",R=L.trim(),z=k.trim(),Q=j.trim(),V=!0,se=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,C);else{let q=px(r,S,"vertex"),te=px(r,C,"fragment");Fe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+R+`
`+q+`
`+te)}else R!==""?Pe("WebGLProgram: Program Info Log:",R):(z===""||Q==="")&&(se=!1);se&&(N.diagnostics={runnable:V,programLog:R,vertexShader:{log:z,prefix:v},fragmentShader:{log:Q,prefix:m}})}r.deleteShader(S),r.deleteShader(C),_=new So(r,p),b=bR(r,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(p,fR)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hR++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=C,this}var LR=0,km=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Um(e),t.set(e,i)),i}},Um=class{constructor(e){this.id=LR++,this.code=e,this.usedTimes=0}};function FR(n){return n===kr||n===Qa||n===el}function OR(n,e,t,i,r,s){let o=new ao,a=new km,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,F,N,L,k){let j=N.fog,R=L.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=e.get(_.envMap||z,Q),se=h[_.type],q=i.precision;_.precision!==null&&(q=i.getMaxPrecision(_.precision),q!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let te=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ie=te!==void 0?te.length:0,Ce=0;R.morphAttributes.position!==void 0&&(Ce=1),R.morphAttributes.normal!==void 0&&(Ce=2),R.morphAttributes.color!==void 0&&(Ce=3);let He,J,xe,Ee;if(se){let ye=Hi[se];He=ye.vertexShader,J=ye.fragmentShader}else{He=_.vertexShader,J=_.fragmentShader;let ye=a.getVertexShaderStage(_),gt=a.getFragmentShaderStage(_);a.update(_,ye,gt),xe=ye.id,Ee=gt.id}let Re=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,Gt=L.isBatchedMesh===!0,Le=!!_.map,mt=!!_.matcap,xt=!!V,nt=xt&&V.isPMREMTexture===!0,un=!!_.aoMap,$t=!!_.lightMap,Rn=!!_.bumpMap&&_.wireframe===!1,Ot=!!_.normalMap,Ei=!!_.displacementMap,nn=!!_.emissiveMap,jn=!!_.metalnessMap,$n=!!_.roughnessMap,qn=_.anisotropy>0,P=_.clearcoat>0,Xn=_.diffuseRoughness>0,At=_.dispersion>0,Rt=_.retroreflectivity>0,ge=_.iridescence>0,qt=_.sheen>0,Ne=_.transmission>0,Ve=qn&&!!_.anisotropyMap,E=P&&!!_.clearcoatMap,y=P&&!!_.clearcoatNormalMap,U=P&&!!_.clearcoatRoughnessMap,re=Xn&&!!_.diffuseRoughnessMap,ee=ge&&!!_.iridescenceMap,le=ge&&!!_.iridescenceThicknessMap,pe=qt&&!!_.sheenColorMap,Y=qt&&!!_.sheenRoughnessMap,Z=!!_.specularMap,de=!!_.specularColorMap,D=!!_.specularIntensityMap,K=Ne&&!!_.transmissionMap,$=Ne&&!!_.thicknessMap,fe=!!_.gradientMap,ae=!!_.alphaMap,ce=_.alphaTest>0,Ie=!!_.alphaHash,Xe=!!_.extensions,oe=Bi;_.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Ae=nt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,$e={shaderID:se,shaderType:_.type,shaderName:_.name,vertexShader:He,fragmentShader:J,defines:_.defines,customVertexShaderID:xe,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:Gt,batchingColor:Gt&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Le,matcap:mt,envMap:xt,envMapMode:xt&&V.mapping,envMapPMREM:nt,envMapMaxLod:nt?Ae.length-1:null,envMapSize:nt?Ae[0].width:null,aoMap:un,lightMap:$t,bumpMap:Rn,normalMap:Ot,displacementMap:Ei,emissiveMap:nn,normalMapObjectSpace:Ot&&_.normalMapType===Vv,normalMapTangentSpace:Ot&&_.normalMapType===xd,packedNormalMap:Ot&&_.normalMapType===xd&&FR(_.normalMap.format),metalnessMap:jn,roughnessMap:$n,anisotropy:qn,anisotropyMap:Ve,clearcoat:P,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:Xn,diffuseRoughnessMap:re,dispersion:At,retroreflection:Rt,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:qt,sheenColorMap:pe,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:de,specularIntensityMap:D,transmission:Ne,transmissionMap:K,thicknessMap:$,gradientMap:fe,opaque:_.transparent===!1&&_.blending===xo&&_.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Ie,combine:_.combine,mapUv:Le&&f(_.map.channel),aoMapUv:un&&f(_.aoMap.channel),lightMapUv:$t&&f(_.lightMap.channel),bumpMapUv:Rn&&f(_.bumpMap.channel),normalMapUv:Ot&&f(_.normalMap.channel),displacementMapUv:Ei&&f(_.displacementMap.channel),emissiveMapUv:nn&&f(_.emissiveMap.channel),metalnessMapUv:jn&&f(_.metalnessMap.channel),roughnessMapUv:$n&&f(_.roughnessMap.channel),anisotropyMapUv:Ve&&f(_.anisotropyMap.channel),clearcoatMapUv:E&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(_.sheenRoughnessMap.channel),specularMapUv:Z&&f(_.specularMap.channel),specularColorMapUv:de&&f(_.specularColorMap.channel),specularIntensityMapUv:D&&f(_.specularIntensityMap.channel),transmissionMapUv:K&&f(_.transmissionMap.channel),thicknessMapUv:$&&f(_.thicknessMap.channel),alphaMapUv:ae&&f(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ot||qn),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Le||ae),fog:!!j,useFog:_.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&Ot===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:k.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Le&&_.map.isVideoTexture===!0&&st.getTransfer(_.map.colorSpace)===pt,decodeVideoTextureEmissive:nn&&_.emissiveMap.isVideoTexture===!0&&st.getTransfer(_.emissiveMap.colorSpace)===pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&_.extensions.multiDraw===!0||Gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)b.push(F),b.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(b,_),g(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function M(_){let b=h[_.type],F;if(b){let N=Hi[b];F=Qv.clone(N.uniforms)}else F=_.uniforms;return F}function T(_,b){let F=u.get(b);return F!==void 0?++F.usedTimes:(F=new PR(n,b,_,r),c.push(F),u.set(b,F)),F}function S(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function C(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:w}}function kR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function UR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xx(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,v,m,g){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=o(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=m,M.group=g),e++,M}function l(h,f,p,v,m,g,M){M.reversedDepth===!0&&(m=-m);let T=a(h,f,p,v,m,g);p.transmission>0?i.push(T):p.transparent===!0?r.push(T):t.push(T)}function c(h,f,p,v,m,g){let M=a(h,f,p,v,m,g);p.transmission>0?i.unshift(M):p.transparent===!0?r.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||UR),i.length>1&&i.sort(f||vx),r.length>1&&r.sort(f||vx)}function d(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function BR(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new xx,n.set(i,[o])):r>=s.length?(o=new xx,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function VR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new A,color:new qe};break;case"SpotLight":t={position:new A,direction:new A,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new A,halfWidth:new A,halfHeight:new A};break}return n[e.id]=t,t}}}function HR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zR=0;function GR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function WR(n){let e=new VR,t=HR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new A);let r=new A,s=new Et,o=new Et;function a(c){let u=0,d=0,h=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,M=0,T=0,S=0,C=0,w=0,_=0,b=0,F=0,N=0;c.sort(GR);for(let k=0,j=c.length;k<j;k++){let R=c[k],z=R.color,Q=R.intensity,V=R.distance,se=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===kr?se=R.shadow.map.texture:se=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=z.r*Q,d+=z.g*Q,h+=z.b*Q;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],Q);N++}else if(R.isSunLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,ie=t.get(R);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[p]=ie,i.sunShadowMap[p]=se;let Ce=te.getViewportCount();for(let He=0;He<Ce;He++)i.sunShadowMatrix[v+He]=te.getMatrix(He),i.sunShadowCascade[v+He]=te._cascadeData[He];v+=Ce,p++}i.sun[f]=q,f++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,ie=t.get(R);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=R.shadow.matrix,C++}i.directional[m]=q,m++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(z).multiplyScalar(Q),q.distance=V,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[M]=q;let te=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,te.updateMatrices(R),R.castShadow&&F++),i.spotLightMatrix[M]=te.matrix,R.castShadow){let ie=t.get(R);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.spotShadow[M]=ie,i.spotShadowMap[M]=se,_++}M++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(z).multiplyScalar(Q),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[T]=q,T++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let te=R.shadow,ie=t.get(R);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=q,g++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(Q),q.groundColor.copy(R.groundColor).multiplyScalar(Q),i.hemi[S]=q,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==M||L.rectAreaLength!==T||L.hemiLength!==S||L.numSunShadows!==p||L.numDirectionalShadows!==C||L.numPointShadows!==w||L.numSpotShadows!==_||L.numSpotMaps!==b||L.numLightProbes!==N)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=T,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-F,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=N,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=M,L.rectAreaLength=T,L.hemiLength=S,L.numSunShadows=p,L.numDirectionalShadows=C,L.numPointShadows=w,L.numSpotShadows=_,L.numSpotMaps=b,L.numLightProbes=N,i.version=zR++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),h++}else if(S.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let C=i.point[f];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Mx(n){let e=new WR(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jR(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Mx(n),e.set(r,[a])):s>=o.length?(a=new Mx(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var $R=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qR=`uniform sampler2D shadow_pass;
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
}`,XR=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],YR=[new A(0,-1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1),new A(0,-1,0),new A(0,-1,0)],bx=new Et,tl=new A,Nm=new A;function ZR(n,e,t){let i=new Dr,r=new _e,s=new _e,o=new Ft,a=new Mu,l=new bu,c={},u=t.maxTextureSize,d={[Or]:An,[An]:Or,[cn]:cn},h=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:$R,fragmentShader:qR}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ln;p.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new vt(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let g=this.type;this.render=function(w,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===_v&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qa);let F=n.getRenderTarget(),N=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(cs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let j=g!==this.type;j&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(z=>z.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,z=w.length;R<z;R++){let Q=w[R],V=Q.shadow;if(V===void 0){Pe("WebGLShadowMap:",Q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;r.copy(V.mapSize);let se=V.getFrameExtents();r.multiply(se),s.copy(V.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,V.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,V.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||j===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===vo){if(Q.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Gn(r.x,r.y,{format:kr,type:Mi,minFilter:In,magFilter:In,generateMipmaps:!1}),V.map.texture.name=Q.name+".shadowMap",V.map.depthTexture=new or(r.x,r.y,xi),V.map.depthTexture.name=Q.name+".shadowMapDepth",V.map.depthTexture.format=rr,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln}else Q.isPointLight?(V.map=new il(r.x),V.map.depthTexture=new Fa(r.x,vi)):(V.map=new Gn(r.x,r.y),V.map.depthTexture=new or(r.x,r.y,vi)),V.map.depthTexture.name=Q.name+".shadowMap",V.map.depthTexture.format=rr,this.type===qa?(V.map.depthTexture.compareFunction=q?gm:mm,V.map.depthTexture.minFilter=In,V.map.depthTexture.magFilter=In):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ln,V.map.depthTexture.magFilter=ln);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==r.x||V.map.height!==r.y)&&V.map.setSize(r.x,r.y);let te=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Q.isPointLight!==!0&&V.updateMatrices(Q,b);let ie=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let Ce=0;Ce<te;Ce++){let He=V.getCamera(Ce);if(Q.isPointLight){let J=V.camera,xe=V.matrix,Ee=Q.distance||J.far;Ee!==J.far&&(J.far=Ee,J.updateProjectionMatrix()),tl.setFromMatrixPosition(Q.matrixWorld),J.position.copy(tl),Nm.copy(J.position),Nm.add(XR[Ce]),J.up.copy(YR[Ce]),J.lookAt(Nm),J.updateMatrixWorld(),xe.makeTranslation(-tl.x,-tl.y,-tl.z),bx.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V._frustum.setFromProjectionMatrix(bx,J.coordinateSystem,J.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(V.map),n.clear());let J=V.getViewport(Ce);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),k.viewport(o)}i=V.getFrustum(Ce),S(_,b,He,Q,ie,this.type)}V.isPointLightShadow!==!0&&this.type===vo&&M(V,b),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(F,N,L)};function M(w,_){let b=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Gn(r.x,r.y,{format:kr,type:Mi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,b,h,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,b,f,v,null)}function T(w,_,b,F){let N=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)N=L;else if(N=b.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=N.uuid,j=_.uuid,R=c[k];R===void 0&&(R={},c[k]=R);let z=R[j];z===void 0&&(z=N.clone(),R[j]=z,_.addEventListener("dispose",C)),N=z}if(N.visible=_.visible,N.wireframe=_.wireframe,F===vo?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:d[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let k=n.properties.get(N);k.light=b}return N}function S(w,_,b,F,N,L){if(w.visible===!1)return;if(w.layers.test(N)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===vo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let R=e.update(w),z=w.material;if(Array.isArray(z)){let Q=R.groups;for(let V=0,se=Q.length;V<se;V++){let q=Q[V],te=z[q.materialIndex];if(te&&te.visible){let ie=T(w,te,F,L);w.onBeforeShadow(n,w,_,b,R,ie,q),n.renderBufferDirect(b,null,R,ie,w,q),w.onAfterShadow(n,w,_,b,R,ie,q)}}}else if(z.visible){let Q=T(w,z,F,L);w.onBeforeShadow(n,w,_,b,R,Q,null),n.renderBufferDirect(b,null,R,Q,w,null),w.onAfterShadow(n,w,_,b,R,Q,null)}}let j=w.children;for(let R=0,z=j.length;R<z;R++)S(j[R],_,b,F,N,L)}function C(w){w.target.removeEventListener("dispose",C);for(let b in c){let F=c[b],N=w.target.uuid;N in F&&(F[N].dispose(),delete F[N])}}}function JR(n,e){function t(){let D=!1,K=new Ft,$=null,fe=new Ft(0,0,0,0);return{setMask:function(ae){$!==ae&&!D&&(n.colorMask(ae,ae,ae,ae),$=ae)},setLocked:function(ae){D=ae},setClear:function(ae,ce,Ie,Xe,oe){oe===!0&&(ae*=Xe,ce*=Xe,Ie*=Xe),K.set(ae,ce,Ie,Xe),fe.equals(K)===!1&&(n.clearColor(ae,ce,Ie,Xe),fe.copy(K))},reset:function(){D=!1,$=null,fe.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,$=null,fe=null,ae=null;return{setReversed:function(ce){if(K!==ce){let Ie=e.get("EXT_clip_control");ce?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),K=ce;let Xe=ae;ae=null,this.setClear(Xe)}},getReversed:function(){return K},setTest:function(ce){ce?Me(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(ce){$!==ce&&!D&&(n.depthMask(ce),$=ce)},setFunc:function(ce){if(K&&(ce=Zv[ce]),fe!==ce){switch(ce){case Zc:n.depthFunc(n.NEVER);break;case Jc:n.depthFunc(n.ALWAYS);break;case Kc:n.depthFunc(n.LESS);break;case eo:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case eu:n.depthFunc(n.GEQUAL);break;case tu:n.depthFunc(n.GREATER);break;case nu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ce}},setLocked:function(ce){D=ce},setClear:function(ce){ae!==ce&&(ae=ce,K&&(ce=1-ce),n.clearDepth(ce))},reset:function(){D=!1,$=null,fe=null,ae=null,K=!1}}}function r(){let D=!1,K=null,$=null,fe=null,ae=null,ce=null,Ie=null,Xe=null,oe=null;return{setTest:function(Ae){D||(Ae?Me(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Ae){K!==Ae&&!D&&(n.stencilMask(Ae),K=Ae)},setFunc:function(Ae,$e,ye){($!==Ae||fe!==$e||ae!==ye)&&(n.stencilFunc(Ae,$e,ye),$=Ae,fe=$e,ae=ye)},setOp:function(Ae,$e,ye){(ce!==Ae||Ie!==$e||Xe!==ye)&&(n.stencilOp(Ae,$e,ye),ce=Ae,Ie=$e,Xe=ye)},setLocked:function(Ae){D=Ae},setClear:function(Ae){oe!==Ae&&(n.clearStencil(Ae),oe=Ae)},reset:function(){D=!1,K=null,$=null,fe=null,ae=null,ce=null,Ie=null,Xe=null,oe=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,T=null,S=null,C=null,w=null,_=null,b=new qe(0,0,0),F=0,N=!1,L=null,k=null,j=null,R=null,z=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,se=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=se>=2);let te=null,ie={},Ce=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),J=new Ft().fromArray(Ce),xe=new Ft().fromArray(He);function Ee(D,K,$,fe){let ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(D,ce),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<$;Ie++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(K+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}let Re={};Re[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(n.DEPTH_TEST),o.setFunc(eo),Rn(!1),Ot(Xp),Me(n.CULL_FACE),un(cs);function Me(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function We(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Gt(D,K){return h[D]!==K?(n.bindFramebuffer(D,K),h[D]=K,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=K),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Le(D,K){let $=p,fe=!1;if(D){$=f.get(K),$===void 0&&($=[],f.set(K,$));let ae=D.textures;if($.length!==ae.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ie=ae.length;ce<Ie;ce++)$[ce]=n.COLOR_ATTACHMENT0+ce;$.length=ae.length,fe=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,fe=!0);fe&&n.drawBuffers($)}function mt(D){return v!==D?(n.useProgram(D),v=D,!0):!1}let xt={[us]:n.FUNC_ADD,[vv]:n.FUNC_SUBTRACT,[xv]:n.FUNC_REVERSE_SUBTRACT};xt[Mv]=n.MIN,xt[bv]=n.MAX;let nt={[Sv]:n.ZERO,[Ev]:n.ONE,[wv]:n.SRC_COLOR,[Kp]:n.SRC_ALPHA,[Rv]:n.SRC_ALPHA_SATURATE,[Iv]:n.DST_COLOR,[Cv]:n.DST_ALPHA,[Tv]:n.ONE_MINUS_SRC_COLOR,[Qp]:n.ONE_MINUS_SRC_ALPHA,[Av]:n.ONE_MINUS_DST_COLOR,[Dv]:n.ONE_MINUS_DST_ALPHA,[Nv]:n.CONSTANT_COLOR,[Pv]:n.ONE_MINUS_CONSTANT_COLOR,[Lv]:n.CONSTANT_ALPHA,[Fv]:n.ONE_MINUS_CONSTANT_ALPHA};function un(D,K,$,fe,ae,ce,Ie,Xe,oe,Ae){if(D===cs){m===!0&&(We(n.BLEND),m=!1);return}if(m===!1&&(Me(n.BLEND),m=!0),D!==yv){if(D!==g||Ae!==N){if((M!==us||C!==us)&&(n.blendEquation(n.FUNC_ADD),M=us,C=us),Ae)switch(D){case xo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yp:n.blendFunc(n.ONE,n.ONE);break;case Zp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",D);break}else switch(D){case xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Yp:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zp:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jp:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",D);break}T=null,S=null,w=null,_=null,b.set(0,0,0),F=0,g=D,N=Ae}return}ae=ae||K,ce=ce||$,Ie=Ie||fe,(K!==M||ae!==C)&&(n.blendEquationSeparate(xt[K],xt[ae]),M=K,C=ae),($!==T||fe!==S||ce!==w||Ie!==_)&&(n.blendFuncSeparate(nt[$],nt[fe],nt[ce],nt[Ie]),T=$,S=fe,w=ce,_=Ie),(Xe.equals(b)===!1||oe!==F)&&(n.blendColor(Xe.r,Xe.g,Xe.b,oe),b.copy(Xe),F=oe),g=D,N=!1}function $t(D,K){D.side===cn?We(n.CULL_FACE):Me(n.CULL_FACE);let $=D.side===An;K&&($=!$),Rn($),D.blending===xo&&D.transparent===!1?un(cs):un(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let fe=D.stencilWrite;a.setTest(fe),fe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),nn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rn(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function Ot(D){D!==mv?(Me(n.CULL_FACE),D!==k&&(D===Xp?n.cullFace(n.BACK):D===gv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),k=D}function Ei(D){D!==j&&(V&&n.lineWidth(D),j=D)}function nn(D,K,$){D?(Me(n.POLYGON_OFFSET_FILL),(R!==K||z!==$)&&(R=K,z=$,o.getReversed()&&(K=-K,$=-$),n.polygonOffset(K,$))):We(n.POLYGON_OFFSET_FILL)}function jn(D){D?Me(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function $n(D){D===void 0&&(D=n.TEXTURE0+Q-1),te!==D&&(n.activeTexture(D),te=D)}function qn(D,K,$){$===void 0&&(te===null?$=n.TEXTURE0+Q-1:$=te);let fe=ie[$];fe===void 0&&(fe={type:void 0,texture:void 0},ie[$]=fe),(fe.type!==D||fe.texture!==K)&&(te!==$&&(n.activeTexture($),te=$),n.bindTexture(D,K||Re[D]),fe.type=D,fe.texture=K)}function P(){let D=ie[te];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Xn(){try{n.compressedTexImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function At(){try{n.compressedTexImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function ge(){try{n.texSubImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function Ve(){try{n.texStorage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function E(){try{n.texStorage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function y(){try{n.texImage2D(...arguments)}catch(D){Fe("WebGLState:",D)}}function U(){try{n.texImage3D(...arguments)}catch(D){Fe("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function ee(D,K){d[D]!==K&&(n.pixelStorei(D,K),d[D]=K)}function le(D){J.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function pe(D){xe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function Y(D,K){let $=c.get(K);$===void 0&&($=new WeakMap,c.set(K,$));let fe=$.get(D);fe===void 0&&(fe=n.getUniformBlockIndex(K,D.name),n.uniformBlockBinding(K,fe,fe),$.set(D,fe))}function Z(D,K,$){let ae=c.get(K).get(D);l[ae]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,$),l[ae]=$)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,ie={},h={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,T=null,S=null,C=null,w=null,_=null,b=new qe(0,0,0),F=0,N=!1,L=null,k=null,j=null,R=null,z=null,J.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Me,disable:We,bindFramebuffer:Gt,drawBuffers:Le,useProgram:mt,setBlending:un,setMaterial:$t,setFlipSided:Rn,setCullFace:Ot,setLineWidth:Ei,setPolygonOffset:nn,setScissorTest:jn,activeTexture:$n,bindTexture:qn,unbindTexture:P,compressedTexImage2D:Xn,compressedTexImage3D:At,texImage2D:y,texImage3D:U,pixelStorei:ee,getParameter:re,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ve,texStorage3D:E,texSubImage2D:Rt,texSubImage3D:ge,compressedTexSubImage2D:qt,compressedTexSubImage3D:Ne,scissor:le,viewport:pe,reset:de}}function KR(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,v=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return m?new OffscreenCanvas(E,y):no("canvas")}function M(E,y,U){let re=1,ee=Ve(E);if((ee.width>U||ee.height>U)&&(re=U/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(re*ee.width),pe=Math.floor(re*ee.height);h===void 0&&(h=g(le,pe));let Y=y?g(le,pe):h;return Y.width=le,Y.height=pe,Y.getContext("2d").drawImage(E,0,0,le,pe),Pe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+pe+")."),Y}else return"data"in E&&Pe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),E;return E}function T(E){return E.generateMipmaps}function S(E){n.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(E,y,U,re,ee,le=!1){if(E!==null){if(n[E]!==void 0)return n[E];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===n.RED&&(U===n.FLOAT&&(Y=n.R32F),U===n.HALF_FLOAT&&(Y=n.R16F),U===n.UNSIGNED_BYTE&&(Y=n.R8),U===n.UNSIGNED_SHORT&&pe&&(Y=pe.R16_EXT),U===n.SHORT&&pe&&(Y=pe.R16_SNORM_EXT)),y===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.R8UI),U===n.UNSIGNED_SHORT&&(Y=n.R16UI),U===n.UNSIGNED_INT&&(Y=n.R32UI),U===n.BYTE&&(Y=n.R8I),U===n.SHORT&&(Y=n.R16I),U===n.INT&&(Y=n.R32I)),y===n.RG&&(U===n.FLOAT&&(Y=n.RG32F),U===n.HALF_FLOAT&&(Y=n.RG16F),U===n.UNSIGNED_BYTE&&(Y=n.RG8),U===n.UNSIGNED_SHORT&&pe&&(Y=pe.RG16_EXT),U===n.SHORT&&pe&&(Y=pe.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RG8UI),U===n.UNSIGNED_SHORT&&(Y=n.RG16UI),U===n.UNSIGNED_INT&&(Y=n.RG32UI),U===n.BYTE&&(Y=n.RG8I),U===n.SHORT&&(Y=n.RG16I),U===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),U===n.UNSIGNED_INT&&(Y=n.RGB32UI),U===n.BYTE&&(Y=n.RGB8I),U===n.SHORT&&(Y=n.RGB16I),U===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),U===n.UNSIGNED_INT&&(Y=n.RGBA32UI),U===n.BYTE&&(Y=n.RGBA8I),U===n.SHORT&&(Y=n.RGBA16I),U===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(U===n.UNSIGNED_SHORT&&pe&&(Y=pe.RGB16_EXT),U===n.SHORT&&pe&&(Y=pe.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){let Z=le?Ta:st.getTransfer(ee);U===n.FLOAT&&(Y=n.RGBA32F),U===n.HALF_FLOAT&&(Y=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Y=Z===pt?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&pe&&(Y=pe.RGBA16_EXT),U===n.SHORT&&pe&&(Y=pe.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function _(E,y){let U;return E?y===null||y===vi||y===fs?U=n.DEPTH24_STENCIL8:y===xi?U=n.DEPTH32F_STENCIL8:y===bo&&(U=n.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===vi||y===fs?U=n.DEPTH_COMPONENT24:y===xi?U=n.DEPTH_COMPONENT32F:y===bo&&(U=n.DEPTH_COMPONENT16),U}function b(E,y){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==In?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function F(E){let y=new WeakRef(E);i.get(E).__ref=y,p.add(y),v.register(E,y,y)}function N(E){let y=i.get(E).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function L(E){j(E.target)}function k(E){R(E.target)}function j(E){E.removeEventListener("dispose",L),N(E),Q(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function R(E){E.removeEventListener("dispose",k),N(E),se(E)}function z(){for(let E of p){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?R(y):j(y))}p.clear(),d.clear()}function Q(E){let y=i.get(E);if(y.__webglInit===void 0)return;let U=E.source,re=f.get(U);if(re){let ee=re[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&V(E),Object.keys(re).length===0&&f.delete(U)}i.remove(E)}function V(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let U=E.source,re=f.get(U);delete re[y.__cacheKey],o.memory.textures--}function se(E){let y=i.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&j(U),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let le=0;le<y.__webglFramebuffer[ee].length;le++)n.deleteFramebuffer(y.__webglFramebuffer[ee][le]);else n.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[ee]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let re=E.textures;for(let ee=0,le=re.length;ee<le;ee++){let pe=i.get(re[ee]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(re[ee])}i.remove(E)}let q=0;function te(){q=0}function ie(){return q}function Ce(E){q=E}function He(){let E=q;return E>=r.maxTextures&&Pe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,E}function J(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function xe(E,y){let U=i.get(E);if(E.isVideoTexture&&qt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let re=E.image;if(re===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(U,E,y);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+y)}function Ee(E,y){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){$t(U,E,y);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+y)}function Re(E,y){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){$t(U,E,y);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+y)}function Me(E,y){let U=i.get(E);if(E.version>0&&U.__version!==E.version){Rn(U,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+y)}let We={[iu]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[ru]:n.MIRRORED_REPEAT},Gt={[ln]:n.NEAREST,[Uv]:n.NEAREST_MIPMAP_NEAREST,[Xa]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[ku]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},Le={[zv]:n.NEVER,[_m]:n.ALWAYS,[Gv]:n.LESS,[mm]:n.LEQUAL,[Wv]:n.EQUAL,[gm]:n.GEQUAL,[jv]:n.GREATER,[$v]:n.NOTEQUAL};function mt(E,y){if(y.type===xi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===In||y.magFilter===ku||y.magFilter===Xa||y.magFilter===cr||y.minFilter===In||y.minFilter===ku||y.minFilter===Xa||y.minFilter===cr)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,We[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,We[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,We[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Gt[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Gt[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Le[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==Xa&&y.minFilter!==cr||y.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function xt(E,y){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",L),F(y));let re=y.source,ee=f.get(re);ee===void 0&&(ee={},f.set(re,ee));let le=J(y);if(le!==E.__cacheKey){ee[le]===void 0&&(ee[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),ee[le].usedTimes++;let pe=ee[E.__cacheKey];pe!==void 0&&(ee[E.__cacheKey].usedTimes--,pe.usedTimes===0&&V(y)),E.__cacheKey=le,E.__webglTexture=ee[le].texture}return U}function nt(E,y,U){return Math.floor(Math.floor(E/U)/y)}function un(E,y,U,re){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,U,re,y.data);else{le.sort((D,K)=>D.start-K.start);let pe=0;for(let D=1;D<le.length;D++){let K=le[pe],$=le[D],fe=K.start+K.count,ae=nt($.start,y.width,4),ce=nt(K.start,y.width,4);$.start<=fe+1&&ae===ce&&nt($.start+$.count-1,y.width,4)===ae?K.count=Math.max(K.count,$.start+$.count-K.start):(++pe,le[pe]=$)}le.length=pe+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let D=0,K=le.length;D<K;D++){let $=le[D],fe=Math.floor($.start/4),ae=Math.ceil($.count/4),ce=fe%y.width,Ie=Math.floor(fe/y.width),Xe=ae,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,ce,Ie,Xe,oe,U,re,y.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function $t(E,y,U){let re=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(re=n.TEXTURE_3D);let ee=xt(E,y),le=y.source;t.bindTexture(re,E.__webglTexture,n.TEXTURE0+U);let pe=i.get(le);if(le.version!==pe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),Ae=y.colorSpace===dr?null:st.getPrimaries(y.colorSpace),$e=y.colorSpace===dr||oe===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=M(y.image,!1,r.maxTextureSize);Z=Ne(y,Z);let de=s.convert(y.format,y.colorSpace),D=s.convert(y.type),K=w(y.internalFormat,de,D,y.normalized,y.colorSpace,y.isVideoTexture);mt(re,y);let $,fe=y.mipmaps,ae=y.isVideoTexture!==!0,ce=pe.__version===void 0||ee===!0,Ie=le.dataReady,Xe=b(y,Z);if(y.isDepthTexture)K=_(y.format===ur,y.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,K,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,K,Z.width,Z.height,0,de,D,null));else if(y.isDataTexture)if(fe.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Xe,K,fe[0].width,fe[0].height);for(let oe=0,Ae=fe.length;oe<Ae;oe++)$=fe[oe],ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,D,$.data):t.texImage2D(n.TEXTURE_2D,oe,K,$.width,$.height,0,de,D,$.data);y.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,Xe,K,Z.width,Z.height),Ie&&un(y,Z,de,D)):t.texImage2D(n.TEXTURE_2D,0,K,Z.width,Z.height,0,de,D,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,K,fe[0].width,fe[0].height,Z.depth);for(let oe=0,Ae=fe.length;oe<Ae;oe++)if($=fe[oe],y.format!==bi)if(de!==null)if(ae){if(Ie)if(y.layerUpdates.size>0){let $e=Am($.width,$.height,y.format,y.type);for(let ye of y.layerUpdates){let gt=$.data.subarray(ye*$e/$.data.BYTES_PER_ELEMENT,(ye+1)*$e/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,$.width,$.height,1,de,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Z.depth,de,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,K,$.width,$.height,Z.depth,0,$.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Z.depth,de,D,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,K,$.width,$.height,Z.depth,0,de,D,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Xe,K,fe[0].width,fe[0].height);for(let oe=0,Ae=fe.length;oe<Ae;oe++)$=fe[oe],y.format!==bi?de!==null?ae?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,$.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,K,$.width,$.height,0,$.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,de,D,$.data):t.texImage2D(n.TEXTURE_2D,oe,K,$.width,$.height,0,de,D,$.data)}else if(y.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,K,Z.width,Z.height,Z.depth),Ie)if(y.layerUpdates.size>0){let oe=Am(Z.width,Z.height,y.format,y.type);for(let Ae of y.layerUpdates){let $e=Z.data.subarray(Ae*oe/Z.data.BYTES_PER_ELEMENT,(Ae+1)*oe/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,Z.width,Z.height,1,de,D,$e)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,de,D,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,Z.width,Z.height,Z.depth,0,de,D,Z.data);else if(y.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,Xe,K,Z.width,Z.height,Z.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,de,D,Z.data)):t.texImage3D(n.TEXTURE_3D,0,K,Z.width,Z.height,Z.depth,0,de,D,Z.data);else if(y.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,Xe,K,Z.width,Z.height);else{let oe=Z.width,Ae=Z.height;for(let $e=0;$e<Xe;$e++)t.texImage2D(n.TEXTURE_2D,$e,K,oe,Ae,0,de,D,null),oe>>=1,Ae>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Z.parentNode!==oe){oe.appendChild(Z),d.add(y),oe.onpaint=Ae=>{let $e=Ae.changedElements;for(let ye of d)$e.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let $e=n.RGBA,ye=n.RGBA,gt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,ye,gt,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ae&&ce){let oe=Ve(fe[0]);t.texStorage2D(n.TEXTURE_2D,Xe,K,oe.width,oe.height)}for(let oe=0,Ae=fe.length;oe<Ae;oe++)$=fe[oe],ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,de,D,$):t.texImage2D(n.TEXTURE_2D,oe,K,de,D,$);y.generateMipmaps=!1}else if(ae){if(ce){let oe=Ve(Z);t.texStorage2D(n.TEXTURE_2D,Xe,K,oe.width,oe.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,D,Z)}else t.texImage2D(n.TEXTURE_2D,0,K,de,D,Z);T(y)&&y.mipmapsAutoUpdate===!0&&S(re),pe.__version=le.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Rn(E,y,U){if(y.image.length!==6)return;let re=xt(E,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+U);let le=i.get(ee);if(ee.version!==le.__version||re===!0){t.activeTexture(n.TEXTURE0+U);let pe=st.getPrimaries(st.workingColorSpace),Y=y.colorSpace===dr?null:st.getPrimaries(y.colorSpace),Z=y.colorSpace===dr||pe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let de=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,K=[];for(let ye=0;ye<6;ye++)!de&&!D?K[ye]=M(y.image[ye],!0,r.maxCubemapSize):K[ye]=D?y.image[ye].image:y.image[ye],K[ye]=Ne(y,K[ye]);let $=K[0],fe=s.convert(y.format,y.colorSpace),ae=s.convert(y.type),ce=w(y.internalFormat,fe,ae,y.normalized,y.colorSpace),Ie=y.isVideoTexture!==!0,Xe=le.__version===void 0||re===!0,oe=ee.dataReady,Ae=b(y,$);mt(n.TEXTURE_CUBE_MAP,y);let $e;if(y.isDepthTexture){if(ce=_(y.format===ur,y.type),Xe)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,$.width,$.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,$.width,$.height,0,fe,ae,null)}else if(de){Ie&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ce,$.width,$.height);for(let ye=0;ye<6;ye++){$e=K[ye].mipmaps;for(let gt=0;gt<$e.length;gt++){let rn=$e[gt];y.format!==bi?fe!==null?Ie?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,gt,0,0,rn.width,rn.height,fe,rn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,gt,ce,rn.width,rn.height,0,rn.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,gt,0,0,rn.width,rn.height,fe,ae,rn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,gt,ce,rn.width,rn.height,0,fe,ae,rn.data)}}}else{if($e=y.mipmaps,Ie&&Xe){$e.length>0&&Ae++;let ye=Ve(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ce,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(D){Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,K[ye].width,K[ye].height,fe,ae,K[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,K[ye].width,K[ye].height,0,fe,ae,K[ye].data);for(let gt=0;gt<$e.length;gt++){let fr=$e[gt].image[ye].image;Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,gt+1,0,0,fr.width,fr.height,fe,ae,fr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,gt+1,ce,fr.width,fr.height,0,fe,ae,fr.data)}}else{Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,fe,ae,K[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,fe,ae,K[ye]);for(let gt=0;gt<$e.length;gt++){let rn=$e[gt];Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,gt+1,0,0,fe,ae,rn.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,gt+1,ce,fe,ae,rn.image[ye])}}}T(y)&&y.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),le.__version=ee.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Ot(E,y,U,re,ee,le){let pe=s.convert(U.format,U.colorSpace),Y=s.convert(U.type),Z=w(U.internalFormat,pe,Y,U.normalized,U.colorSpace),de=i.get(y),D=i.get(U);if(D.__renderTarget=y,!de.__hasExternalTextures){let K=Math.max(1,y.width>>le),$=Math.max(1,y.height>>le);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,Z,K,$,y.depth,0,pe,Y,null):t.texImage2D(ee,le,Z,K,$,0,pe,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ge(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ee,D.__webglTexture,0,Rt(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ee,D.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ei(E,y,U){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let re=y.depthTexture,ee=re&&re.isDepthTexture?re.type:null,le=_(y.stencilBuffer,ee),pe=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(y),le,y.width,y.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(y),le,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,le,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,E)}else{let re=y.textures;for(let ee=0;ee<re.length;ee++){let le=re[ee],pe=s.convert(le.format,le.colorSpace),Y=s.convert(le.type),Z=w(le.internalFormat,pe,Y,le.normalized,le.colorSpace);ge(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt(y),Z,y.width,y.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt(y),Z,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Z,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nn(E,y,U){let re=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(y.depthTexture);ee.__renderTarget=y;let le=re?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||le.width!==y.width||le.height!==y.height)&&(le.width=y.width,le.height=y.height,y.depthTexture.needsUpdate=!0),re?Me(y.depthTexture,0):xe(y.depthTexture,0);let pe=ee.__webglTexture,Y=Rt(y),Z=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,de=y.depthTexture.format===ur?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===rr)ge(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Z,pe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,de,Z,pe,0);else if(y.depthTexture.format===ur)ge(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,Z,pe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,de,Z,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jn(E){let y=i.get(E),U=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let re=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),re){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=re}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let re=0;re<6;re++)nn(y.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?nn(y.__webglFramebuffer[0],E,0):nn(y.__webglFramebuffer,E,0);else if(U){y.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[re]),y.__webglDepthbuffer[re]===void 0)y.__webglDepthbuffer[re]=n.createRenderbuffer(),Ei(y.__webglDepthbuffer[re],E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ei(y.__webglDepthbuffer,E,!1);else{let ee=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $n(E,y,U){let re=i.get(E);y!==void 0&&Ot(re.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&jn(E)}function qn(E){let y=E.texture,U=i.get(E),re=i.get(y);E.addEventListener("dispose",k),F(E);let ee=E.textures,le=E.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=y.version,o.memory.textures++),le){U.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0){U.__webglFramebuffer[Y]=[];for(let Z=0;Z<y.mipmaps.length;Z++)U.__webglFramebuffer[Y][Z]=n.createFramebuffer()}else U.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)U.__webglFramebuffer[Y]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Y=0,Z=ee.length;Y<Z;Y++){let de=i.get(ee[Y]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ge(E)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Y=0;Y<ee.length;Y++){let Z=ee[Y];U.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let de=s.convert(Z.format,Z.colorSpace),D=s.convert(Z.type),K=w(Z.internalFormat,de,D,Z.normalized,Z.colorSpace,E.isXRRenderTarget===!0),$=Rt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,U.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Ei(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),mt(n.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)Ot(U.__webglFramebuffer[Y][Z],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else Ot(U.__webglFramebuffer[Y],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(y)?S(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Y=0,Z=ee.length;Y<Z;Y++){let de=ee[Y],D=i.get(de),K=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,D.__webglTexture),mt(K,de),Ot(U.__webglFramebuffer,E,de,n.COLOR_ATTACHMENT0+Y,K,0),T(de)&&S(K)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,re.__webglTexture),mt(Y,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)Ot(U.__webglFramebuffer[Z],E,y,n.COLOR_ATTACHMENT0,Y,Z);else Ot(U.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,Y,0);T(y)?S(Y):y.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&jn(E)}function P(E){let y=E.textures;for(let U=0,re=y.length;U<re;U++){let ee=y[U];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let le=C(E),pe=i.get(ee).__webglTexture;t.bindTexture(le,pe),S(le),t.unbindTexture()}}}let Xn=[];function At(E){if(E.samples>0){if(ge(E)===!1){let y=E.textures,U=E.width,re=E.height,ee=n.COLOR_BUFFER_BIT,le=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(E),Y=y.length>1;if(Y)for(let de=0;de<y.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<y.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let D=i.get(y[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,U,re,0,0,U,re,ee,n.NEAREST),l===!0&&(Xn.length=0,Xn.push(n.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Xn.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let de=0;de<y.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let D=i.get(y[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Rt(E){return Math.min(r.maxSamples,E.samples)}function ge(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function qt(E){let y=o.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function Ne(E,y){let U=E.colorSpace,re=E.format,ee=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==wa&&U!==dr&&(st.getTransfer(U)===pt?(re!==bi||ee!==Fn)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",U)),y}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=Ce,this.setTexture2D=xe,this.setTexture2DArray=Ee,this.setTexture3D=Re,this.setTextureCube=Me,this.rebindTextures=$n,this.setupRenderTarget=qn,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=jn,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=ge,this.dispose=z}function QR(n,e){function t(i,r=dr){let s,o=st.getTransfer(r);if(i===Fn)return n.UNSIGNED_BYTE;if(i===Bu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===um)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===lm)return n.BYTE;if(i===cm)return n.SHORT;if(i===bo)return n.UNSIGNED_SHORT;if(i===Uu)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===fm)return n.ALPHA;if(i===hm)return n.RGB;if(i===bi)return n.RGBA;if(i===rr)return n.DEPTH_COMPONENT;if(i===ur)return n.DEPTH_STENCIL;if(i===pm)return n.RED;if(i===Hu)return n.RED_INTEGER;if(i===kr)return n.RG;if(i===zu)return n.RG_INTEGER;if(i===Gu)return n.RGBA_INTEGER;if(i===Ya||i===Za||i===Ja||i===Ka)if(o===pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wu||i===ju||i===$u||i===qu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ju)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$u)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xu||i===Yu||i===Zu||i===Ju||i===Ku||i===Qa||i===Qu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xu||i===Yu)return o===pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Zu)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ju)return s.COMPRESSED_R11_EAC;if(i===Ku)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Qa)return s.COMPRESSED_RG11_EAC;if(i===Qu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===od||i===ad||i===ld||i===cd||i===ud||i===dd||i===fd||i===hd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ed)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===td)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nd)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===id)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rd)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sd)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===od)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ad)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ld)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cd)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ud)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dd)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fd)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hd)return o===pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pd||i===md||i===gd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pd)return o===pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===md)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_d||i===yd||i===el||i===vd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===_d)return s.COMPRESSED_RED_RGTC1_EXT;if(i===yd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===el)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var eN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tN=`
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

}`,Bm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ui({vertexShader:eN,fragmentShader:tN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vm=class extends _i{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Bm,g={},M=t.getContextAttributes(),T=null,S=null,C=[],w=[],_=new _e,b=null,F=null,N=new Dn;N.viewport=new Ft;let L=new Dn;L.viewport=new Ft;let k=[N,L],j=new Lu,R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xe=C[J];return xe===void 0&&(xe=new lo,C[J]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(J){let xe=C[J];return xe===void 0&&(xe=new lo,C[J]=xe),xe.getGripSpace()},this.getHand=function(J){let xe=C[J];return xe===void 0&&(xe=new lo,C[J]=xe),xe.getHandSpace()};function Q(J){let xe=w.indexOf(J.inputSource);if(xe===-1)return;let Ee=C[xe];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,c||o),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",se);for(let J=0;J<C.length;J++){let xe=w[J];xe!==null&&(w[J]=null,C[J].disconnect(xe))}R=null,z=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(T),f=null,h=null,d=null,r=null,S=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),F!==null){let J=F.camera;J.fov=F.fov,J.zoom=F.zoom,J.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",V),r.addEventListener("inputsourceschange",se),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Re=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=M.stencil?ur:rr,Re=M.stencil?fs:vi);let We={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(We),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Gn(h.textureWidth,h.textureHeight,{format:bi,type:Fn,depthTexture:new or(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Ee),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Gn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(J){for(let xe=0;xe<J.removed.length;xe++){let Ee=J.removed[xe],Re=w.indexOf(Ee);Re>=0&&(w[Re]=null,C[Re].disconnect(Ee))}for(let xe=0;xe<J.added.length;xe++){let Ee=J.added[xe],Re=w.indexOf(Ee);if(Re===-1){for(let We=0;We<C.length;We++)if(We>=w.length){w.push(Ee),Re=We;break}else if(w[We]===null){w[We]=Ee,Re=We;break}if(Re===-1)break}let Me=C[Re];Me&&Me.connect(Ee)}}function q(J,xe){xe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let xe=J.near,Ee=J.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),j.near=L.near=N.near=xe,j.far=L.far=N.far=Ee,(R!==j.near||z!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),R=j.near,z=j.far),j.layers.mask=J.layers.mask|6,N.layers.mask=j.layers.mask&-5,L.layers.mask=j.layers.mask&-3;let Re=J.parent,Me=j.cameras;q(j,Re);for(let We=0;We<Me.length;We++)q(Me[We],Re);j.projectionMatrix.copy(N.projectionMatrix),j.projectionMatrixInverse.copy(N.projectionMatrixInverse),F===null&&J.isPerspectiveCamera&&(F={camera:J,fov:J.fov,zoom:J.zoom}),te(J,j,Re)};function te(J,xe,Ee){Ee===null?J.matrix.copy(xe.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(xe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xe.projectionMatrix),J.projectionMatrixInverse.copy(xe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ro*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(J){l=J,h!==null&&(h.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(J){return g[J]};let ie=null;function Ce(J,xe){if(u=xe.getViewerPose(c||o),p=xe,u!==null){let Ee=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Re=!1;Ee.length!==j.cameras.length&&(j.cameras.length=0,Re=!0);for(let Le=0;Le<Ee.length;Le++){let mt=Ee[Le],xt=null;if(f!==null)xt=f.getViewport(mt);else{let un=d.getViewSubImage(h,mt);xt=un.viewport,Le===0&&(e.setRenderTargetTextures(S,un.colorTexture,un.depthStencilTexture),e.setRenderTarget(S))}let nt=k[Le];nt===void 0&&(nt=new Dn,nt.layers.enable(Le),nt.viewport=new Ft,k[Le]=nt),nt.matrix.fromArray(mt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(mt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(xt.x,xt.y,xt.width,xt.height),Le===0&&(j.matrix.copy(nt.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Re===!0&&j.cameras.push(nt)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Le=d.getDepthInformation(Ee[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,r.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Le=0;Le<Ee.length;Le++){let mt=Ee[Le].camera;if(mt){let xt=g[mt];xt||(xt=new Oa,g[mt]=xt);let nt=d.getCameraImage(mt);xt.sourceTexture=nt}}}}for(let Ee=0;Ee<C.length;Ee++){let Re=w[Ee],Me=C[Ee];Re!==null&&Me!==void 0&&Me.update(Re,xe,c||o)}ie&&ie(J,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let He=new Sx;He.setAnimationLoop(Ce),this.setAnimationLoop=function(J){ie=J},this.dispose=function(){}}},nN=new Et,Px=new Be;Px.set(-1,0,0,0,1,0,0,0,1);function iN(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Tm(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,M,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),T=M.envMap,S=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(nN.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Px),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function rN(n,e,t,i){let r={},s={};function o(M,T){let S=T.program;i.uniformBlockBinding(M,S,r[M.id])}function a(M,T){let S=r[M.id];S===void 0&&(p(M),S=l(M),r[M.id]=S,M.addEventListener("dispose",m));let C=T.program;i.updateUBOMapping(M,C);let w=e.render.frame;s[M.id]!==w&&(c(M),s[M.id]=w)}function l(M){let T=n.createBuffer(),S=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,C),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=r[M.id],S=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,_=S.length;w<_;w++){let b=S[w];if(Array.isArray(b))for(let F=0,N=b.length;F<N;F++)u(b[F],w,F,C);else u(b,w,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,T,S,C){if(h(M,T,S,C)===!0){let w=M.__offset,_=M.value;if(Array.isArray(_)){let b=0;for(let F=0;F<_.length;F++){let N=_[F],L=v(N,!0);d(N,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function d(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function h(M,T,S,C){let w=M.value,_=T+"_"+S;if(Array.isArray(w)){C[_]===void 0&&(C[_]=[]);let b=C[_],F=!1;for(let N=0;N<w.length;N++)f(w[N],b,N)===!0&&(F=!0);return F}return f(w,C,_)}function f(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let C=T[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function p(M){let T=M.uniforms,S=0,C=16;for(let _=0,b=T.length;_<b;_++){let F=Array.isArray(T[_])?T[_]:[T[_]];for(let N=0,L=F.length;N<L;N++){let k=F[N],j=Array.isArray(k.value)?k.value:[k.value],R=Array.isArray(T[_])||Array.isArray(k.value),z=S;for(let V=0,se=j.length;V<se;V++){let q=j[V],te=v(q,R),ie=S%C,Ce=ie%te.boundary,He=ie+Ce;S+=Ce,He!==0&&C-He<te.storage&&(S+=C-He),V===0&&(z=S),S+=te.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((S-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let w=S%C;return w>0&&(S+=C-w),M.__size=S,M.__cache={},this}function v(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let T=M.target;T.removeEventListener("dispose",m),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function g(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:a,dispose:g}}var sN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function oN(){return Vi===null&&(Vi=new uu(sN,16,16,kr,Mi),Vi.name="DFG_LUT",Vi.minFilter=In,Vi.magFilter=In,Vi.wrapS=ki,Vi.wrapT=ki,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var wd=class{constructor(e={}){let{canvas:t=qv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Fn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=f,m=new Set([Gu,zu,Hu]),g=new Set([Fn,vi,bo,fs,Bu,Vu]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},C=null,w=null,_=[],b=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,L=!1,k=null,j=null,R=null,z=null;this._outputColorSpace=an;let Q=0,V=0,se=null,q=-1,te=null,ie=new Ft,Ce=new Ft,He=null,J=new qe(0),xe=0,Ee=t.width,Re=t.height,Me=1,We=null,Gt=null,Le=new Ft(0,0,Ee,Re),mt=new Ft(0,0,Ee,Re),xt=!1,nt=new Dr,un=new du,$t=!1,Rn=!1,Ot=new Et,Ei=new A,nn=new Ft,jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function qn(){return se===null?Me:1}let P=i;function Xn(x,I){return t.getContext(x,I)}let At,Rt,ge,qt,Ne,Ve,E,y,U,re,ee,le,pe,Y,Z,de,D,K,$,fe,ae,ce,Ie;try{let x={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",ye,!1),P===null){let I="webgl2";if(P=Xn(I,x),P===null)throw Xn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(x){throw t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Fe("WebGLRenderer: "+x.message),x}function Xe(){At=new _A(P),At.init(),ae=new QR(P,At),Rt=new oA(P,At,e,ae),ge=new JR(P,At),Rt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),j=P.createFramebuffer(),R=P.createFramebuffer(),z=P.createFramebuffer(),qt=new xA(P),Ne=new kR,Ve=new KR(P,At,ge,Ne,Rt,ae,qt),E=new gA(N),y=new bD(P),ce=new rA(P,y),U=new yA(P,y,qt,ce),re=new bA(P,U,y,ce,qt),K=new MA(P,Rt,Ve),Z=new aA(Ne),ee=new OR(N,E,At,Rt,ce,Z),le=new iN(N,Ne),pe=new BR,Y=new jR(At),D=new iA(N,E,ge,re,p,l),de=new ZR(N,re,Rt),Ie=new rN(P,qt,Rt,ge),$=new sA(P,At,qt),fe=new vA(P,At,qt),qt.programs=ee.programs,N.capabilities=Rt,N.extensions=At,N.properties=Ne,N.renderLists=pe,N.shadowMap=de,N.state=ge,N.info=qt}v!==Fn&&(F=new EA(v,t.width,t.height,a,r,s));let oe=new Vm(N,P);this.xr=oe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let x=At.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=At.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(x){x!==void 0&&(Me=x,this.setSize(Ee,Re,!1))},this.getSize=function(x){return x.set(Ee,Re)},this.setSize=function(x,I,H=!0){if(oe.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=x,Re=I,t.width=Math.floor(x*Me),t.height=Math.floor(I*Me),H===!0&&(t.style.width=x+"px",t.style.height=I+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set(Ee*Me,Re*Me).floor()},this.setDrawingBufferSize=function(x,I,H){Ee=x,Re=I,Me=H,t.width=Math.floor(x*H),t.height=Math.floor(I*H),this.setViewport(0,0,x,I)},this.setEffects=function(x){if(v===Fn){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let I=0;I<x.length;I++)if(x[I].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ie)},this.getViewport=function(x){return x.copy(Le)},this.setViewport=function(x,I,H,O){x.isVector4?Le.set(x.x,x.y,x.z,x.w):Le.set(x,I,H,O),ge.viewport(ie.copy(Le).multiplyScalar(qn()).round())},this.getScissor=function(x){return x.copy(mt)},this.setScissor=function(x,I,H,O){x.isVector4?mt.set(x.x,x.y,x.z,x.w):mt.set(x,I,H,O),ge.scissor(Ce.copy(mt).multiplyScalar(qn()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(x){ge.setScissorTest(xt=x)},this.setOpaqueSort=function(x){We=x},this.setTransparentSort=function(x){Gt=x},this.getClearColor=function(x){return x.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(x=!0,I=!0,H=!0){let O=0;if(x){let B=!1;if(se!==null){let me=se.texture.format;B=m.has(me)}if(B){let me=se.texture.type,Se=g.has(me),he=D.getClearColor(),be=D.getClearAlpha(),De=he.r,ze=he.g,it=he.b;Se?(M[0]=De,M[1]=ze,M[2]=it,M[3]=be,P.clearBufferuiv(P.COLOR,0,M)):(T[0]=De,T[1]=ze,T[2]=it,T[3]=be,P.clearBufferiv(P.COLOR,0,T))}else O|=P.COLOR_BUFFER_BIT}I&&(O|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&P.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),k=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),D.dispose(),pe.dispose(),Y.dispose(),Ve.dispose(),Ne.dispose(),E.dispose(),re.dispose(),U.dispose(),ce.dispose(),Ie.dispose(),ee.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Wm),oe.removeEventListener("sessionend",jm),Br.stop()};function Ae(x){x.preventDefault(),Ca("WebGLRenderer: Context Lost."),L=!0}function $e(){Ca("WebGLRenderer: Context Restored."),L=!1;let x=qt.autoReset,I=de.enabled,H=de.autoUpdate,O=de.needsUpdate,B=de.type;Xe(),qt.autoReset=x,de.enabled=I,de.autoUpdate=H,de.needsUpdate=O,de.type=B}function ye(x){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function gt(x){let I=x.target;I.removeEventListener("dispose",gt),rn(I)}function rn(x){fr(x),Ne.remove(x)}function fr(x){let I=Ne.get(x).programs;I!==void 0&&(I.forEach(function(H){ee.releaseProgram(H)}),x.isShaderMaterial&&ee.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,H,O,B,me){I===null&&(I=jn);let Se=B.isMesh&&B.matrixWorld.determinantAffine()<0,he=Hx(x,I,H,O,B);ge.setMaterial(O,Se);let be=H.index,De=1;if(O.wireframe===!0){if(be=U.getWireframeAttribute(H),be===void 0)return;De=2}let ze=H.drawRange,it=H.attributes.position,we=ze.start*De,rt=(ze.start+ze.count)*De;me!==null&&(we=Math.max(we,me.start*De),rt=Math.min(rt,(me.start+me.count)*De)),be!==null?(we=Math.max(we,0),rt=Math.min(rt,be.count)):it!=null&&(we=Math.max(we,0),rt=Math.min(rt,it.count));let Wt=rt-we;if(Wt<0||Wt===1/0)return;ce.setup(B,O,he,H,be);let Tt,Mt=$;if(be!==null&&(Tt=y.get(be),Mt=fe,Mt.setIndex(Tt)),B.isMesh)O.wireframe===!0?(ge.setLineWidth(O.wireframeLinewidth*qn()),Mt.setMode(P.LINES)):Mt.setMode(P.TRIANGLES);else if(B.isLine){let pn=O.linewidth;pn===void 0&&(pn=1),ge.setLineWidth(pn*qn()),B.isLineSegments?Mt.setMode(P.LINES):B.isLineLoop?Mt.setMode(P.LINE_LOOP):Mt.setMode(P.LINE_STRIP)}else B.isPoints?Mt.setMode(P.POINTS):B.isSprite&&Mt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Mt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let pn=B._multiDrawStarts,Te=B._multiDrawCounts,Sn=B._multiDrawCount,lt=be?y.get(be).bytesPerElement:1,Vr=Ne.get(O).currentProgram.getUniforms();for(let mn=0;mn<Sn;mn++)Vr.setValue(P,"_gl_DrawID",mn),Mt.render(pn[mn]/lt,Te[mn])}else if(B.isInstancedMesh)Mt.renderInstances(we,Wt,B.count);else if(H.isInstancedBufferGeometry){let pn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Te=Math.min(H.instanceCount,pn);Mt.renderInstances(we,Wt,Te)}else Mt.render(we,Wt)};function Gm(x,I,H,O){k!==null&&x.isNodeMaterial&&k.setObject(O,x),$t===!0&&Z.setState(x,H,!1),x.transparent===!0&&x.side===cn&&x.forceSinglePass===!1?(x.side=An,x.needsUpdate=!0,wo(x,I,O),x.side=Or,x.needsUpdate=!0,wo(x,I,O),x.side=cn):wo(x,I,O)}this.compile=function(x,I,H=null){H===null&&(H=x),k!==null&&k.renderStart(x,I,H),w=Y.get(H),w.init(I),b.push(w),H.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),x!==H&&x.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Rn=this.localClippingEnabled,$t=Z.init(this.clippingPlanes,Rn),$t===!0&&Z.setGlobalState(this.clippingPlanes,I),k!==null&&de.render(w.state.shadowsArray,H,I);let O=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let me=B.material;if(me)if(Array.isArray(me))for(let Se=0;Se<me.length;Se++){let he=me[Se];Gm(he,H,I,B),O.add(he)}else Gm(me,H,I,B),O.add(me)}),w=b.pop(),k!==null&&k.renderEnd(),O},this.compileAsync=function(x,I,H=null){let O=this.compile(x,I,H);return new Promise(B=>{function me(){if(O.forEach(function(Se){let be=Ne.get(Se).currentProgram;(be===void 0||be.isReady())&&O.delete(Se)}),O.size===0){B(x);return}setTimeout(me,10)}At.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Pd=null;function Bx(x){Pd&&Pd(x)}function Wm(){Br.stop()}function jm(){Br.start()}let Br=new Sx;Br.setAnimationLoop(Bx),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(x){Pd=x,oe.setAnimationLoop(x),x===null?Br.stop():Br.start()},oe.addEventListener("sessionstart",Wm),oe.addEventListener("sessionend",jm),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(x,I);let H=oe.enabled===!0&&oe.isPresenting===!0,O=F!==null&&(se===null||H)&&F.begin(N,se);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(I),I=oe.getCamera()),x.isScene===!0&&x.onBeforeRender(N,x,I,se),w=Y.get(x,b.length),w.init(I),w.state.textureUnits=Ve.getTextureUnits(),b.push(w),Ot.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?un.setFromArrayCamera(I):nt.setFromProjectionMatrix(Ot,ei,I.reversedDepth),Rn=this.localClippingEnabled,$t=Z.init(this.clippingPlanes,Rn),C=pe.get(x,_.length),C.init(),_.push(C),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Se=N.xr.getDepthSensingMesh();Se!==null&&Ld(Se,I,-1/0,N.sortObjects)}Ld(x,I,0,N.sortObjects),C.finish(),k!==null&&k.updateLights(w.state.lightsArray),N.sortObjects===!0&&C.sort(We,Gt),$n=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,$n&&D.addToRenderList(C,x),this.info.autoReset===!0&&this.info.reset(),$t===!0&&Z.beginShadows();let B=w.state.shadowsArray;if(de.render(B,x,I),$t===!0&&Z.endShadows(),(O&&F.hasRenderPass())===!1){let Se=C.opaque,he=C.transmissive;if(w.setupLights(),I.isArrayCamera){let be=I.cameras;if(he.length>0)for(let De=0,ze=be.length;De<ze;De++){let it=be[De];qm(Se,he,x,it)}$n&&D.render(x);for(let De=0,ze=be.length;De<ze;De++){let it=be[De];$m(C,x,it,it.viewport)}}else he.length>0&&qm(Se,he,x,I),$n&&D.render(x),$m(C,x,I)}se!==null&&V===0&&(Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se)),O&&F.end(N),x.isScene===!0&&x.onAfterRender(N,x,I),ce.resetDefaultState(),q=-1,te=null,b.pop(),b.length>0?(w=b[b.length-1],Ve.setTextureUnits(w.state.textureUnits),$t===!0&&Z.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,k!==null&&k.renderEnd()};function Ld(x,I,H,O){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)H=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){let Se=I.isArrayCamera?un:nt;if(!x.frustumCulled||x.intersectsFrustum(Se)){O&&nn.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ot);let he=re.update(x),be=x.material;be.visible&&C.push(x,he,be,H,nn.z,null,I)}}else if(x.isMesh||x.isLine||x.isPoints){let Se=I.isArrayCamera?un:nt;if(!x.frustumCulled||x.intersectsFrustum(Se)){let he=re.update(x),be=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),nn.copy(x.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),nn.copy(he.boundingSphere.center)),nn.applyMatrix4(x.matrixWorld).applyMatrix4(Ot)),Array.isArray(be)){let De=he.groups;for(let ze=0,it=De.length;ze<it;ze++){let we=De[ze],rt=be[we.materialIndex];rt&&rt.visible&&C.push(x,he,rt,H,nn.z,we,I)}}else be.visible&&C.push(x,he,be,H,nn.z,null,I)}}}let me=x.children;for(let Se=0,he=me.length;Se<he;Se++)Ld(me[Se],I,H,O)}function $m(x,I,H,O){let{opaque:B,transmissive:me,transparent:Se}=x;w.setupLightsView(H),$t===!0&&Z.setGlobalState(N.clippingPlanes,H),O&&ge.viewport(ie.copy(O)),B.length>0&&sl(B,I,H),me.length>0&&sl(me,I,H),Se.length>0&&sl(Se,I,H),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function qm(x,I,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){let we=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new Gn(1,1,{generateMipmaps:!0,type:we?Mi:Fn,minFilter:cr,samples:Math.max(4,Rt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let me=w.state.transmissionRenderTarget[O.id],Se=O.viewport||ie;me.setSize(Se.z*N.transmissionResolutionScale,Se.w*N.transmissionResolutionScale);let he=N.getRenderTarget(),be=N.getActiveCubeFace(),De=N.getActiveMipmapLevel();N.setRenderTarget(me),N.getClearColor(J),xe=N.getClearAlpha(),xe<1&&N.setClearColor(16777215,.5),N.clear(),$n&&D.render(H);let ze=N.toneMapping;N.toneMapping=Bi;let it=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),$t===!0&&Z.setGlobalState(N.clippingPlanes,O),sl(x,H,O),Ve.updateMultisampleRenderTarget(me),Ve.updateRenderTargetMipmap(me),At.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let rt=0,Wt=I.length;rt<Wt;rt++){let Tt=I[rt],{object:Mt,geometry:pn,material:Te,group:Sn}=Tt;if(Te.side===cn&&Mt.layers.test(O.layers)){let lt=Te.side;Te.side=An,Te.needsUpdate=!0,Xm(Mt,H,O,pn,Te,Sn),Te.side=lt,Te.needsUpdate=!0,we=!0}}we===!0&&(Ve.updateMultisampleRenderTarget(me),Ve.updateRenderTargetMipmap(me))}N.setRenderTarget(he,be,De),N.setClearColor(J,xe),it!==void 0&&(O.viewport=it),N.toneMapping=ze}function sl(x,I,H){let O=I.isScene===!0?I.overrideMaterial:null;for(let B=0,me=x.length;B<me;B++){let Se=x[B],{object:he,geometry:be,group:De}=Se,ze=Se.material;ze.allowOverride===!0&&O!==null&&(ze=O),he.layers.test(H.layers)&&Xm(he,I,H,be,ze,De)}}function Xm(x,I,H,O,B,me){k!==null&&B.isNodeMaterial&&k.setObject(x,B),x.onBeforeRender(N,I,H,O,B,me),x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(N,I,H,O,x,me),B.transparent===!0&&B.side===cn&&B.forceSinglePass===!1?(B.side=An,B.needsUpdate=!0,N.renderBufferDirect(H,I,O,B,x,me),B.side=Or,B.needsUpdate=!0,N.renderBufferDirect(H,I,O,B,x,me),B.side=cn):N.renderBufferDirect(H,I,O,B,x,me),x.onAfterRender(N,I,H,O,B,me)}function Ym(x){let I=0;for(let H of x)H.texture!==null&&I++;return I}function wo(x,I,H){I.isScene!==!0&&(I=jn);let O=Ne.get(x),B=w.state.lights,me=w.state.shadowsArray,Se=B.state.version,he=ee.getParameters(x,B.state,me,I,H,w.state.lightProbeGridArray),be=ee.getProgramCacheKey(he),De=O.programs;O.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,O.fog=I.fog;let ze=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;O.envMap=E.get(x.envMap||O.environment,ze),O.envMapRotation=O.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,De===void 0&&(x.addEventListener("dispose",gt),De=new Map,O.programs=De,O.programVariants=new Map);let it=De.get(be);if(it!==void 0){if(O.currentProgram===it&&O.lightsStateVersion===Se)return Jm(x,he),it}else he.uniforms=ee.getUniforms(x),k!==null&&x.isNodeMaterial&&k.build(x,H,he),x.onBeforeCompile(he,N),it=ee.acquireProgram(he,be),De.set(be,it),O.uniforms=he.uniforms;let we=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(we.clippingPlanes=Z.uniform),Jm(x,he),O.needsLights=Gx(x),O.lightsStateVersion=Se,O.needsLights&&(we.ambientLightColor.value=B.state.ambient,we.lightProbe.value=B.state.probe,we.sunLights.value=B.state.sun,we.sunLightShadows.value=B.state.sunShadow,we.directionalLights.value=B.state.directional,we.directionalLightShadows.value=B.state.directionalShadow,we.spotLights.value=B.state.spot,we.spotLightShadows.value=B.state.spotShadow,we.rectAreaLights.value=B.state.rectArea,we.ltc_1.value=B.state.rectAreaLTC1,we.ltc_2.value=B.state.rectAreaLTC2,we.pointLights.value=B.state.point,we.pointLightShadows.value=B.state.pointShadow,we.hemisphereLights.value=B.state.hemi,we.sunShadowMatrix.value=B.state.sunShadowMatrix,we.sunShadowCascade.value=B.state.sunShadowCascade,we.directionalShadowMatrix.value=B.state.directionalShadowMatrix,we.spotLightMatrix.value=B.state.spotLightMatrix,we.spotLightMap.value=B.state.spotLightMap,we.pointShadowMatrix.value=B.state.pointShadowMatrix),O.numLightProbeGrids=Ym(w.state.lightProbeGridArray),O.currentProgram=it,O.uniformsList=null,it}function Vx(x,I,H,O,B){let me=Ne.get(x),Se=me.currentProgram.id+","+O+","+B,he=me.programVariants.get(Se);return he===void 0?(he=wo(x,I,H),me.programVariants.set(Se,he)):(me.currentProgram=he,me.uniformsList=null,me.outputColorSpace=O,me.toneMapping=B),he}function Zm(x){if(x.uniformsList===null){let I=x.currentProgram.getUniforms();x.uniformsList=So.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function Jm(x,I){let H=Ne.get(x);H.outputColorSpace=I.outputColorSpace,H.batching=I.batching,H.batchingColor=I.batchingColor,H.instancing=I.instancing,H.instancingColor=I.instancingColor,H.instancingMorph=I.instancingMorph,H.skinning=I.skinning,H.morphTargets=I.morphTargets,H.morphNormals=I.morphNormals,H.morphColors=I.morphColors,H.morphTargetsCount=I.morphTargetsCount,H.numClippingPlanes=I.numClippingPlanes,H.numIntersection=I.numClipIntersection,H.vertexAlphas=I.vertexAlphas,H.vertexTangents=I.vertexTangents,H.toneMapping=I.toneMapping}function Hx(x,I,H,O,B){I.isScene!==!0&&(I=jn),Ve.resetTextureUnits();let me=I.fog,Se=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?I.environment:null,he=se===null?N.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:st.workingColorSpace,be=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,De=E.get(O.envMap||Se,be),ze=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,it=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),we=!!H.morphAttributes.position,rt=!!H.morphAttributes.normal,Wt=!!H.morphAttributes.color,Tt=Bi;O.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Tt=N.toneMapping);let Mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pn=Mt!==void 0?Mt.length:0,Te=Ne.get(O),Sn=w.state.lights;if($t===!0&&(Rn===!0||x!==te)){let kt=x===te&&O.id===q;Z.setState(O,x,kt)}let lt=!1,Vr=!1;O.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Sn.state.version||B.isBatchedMesh&&Te.batching===!1||!B.isBatchedMesh&&Te.batching===!0||B.isBatchedMesh&&Te.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Te.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Te.instancing===!1||!B.isInstancedMesh&&Te.instancing===!0||B.isSkinnedMesh&&Te.skinning===!1||!B.isSkinnedMesh&&Te.skinning===!0||B.isInstancedMesh&&Te.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Te.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Te.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Te.instancingMorph===!1&&B.morphTexture!==null||Te.envMap!==De||O.fog===!0&&Te.fog!==me||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Z.numPlanes||Te.numIntersection!==Z.numIntersection)||Te.vertexAlphas!==ze||Te.vertexTangents!==it||Te.morphTargets!==we||Te.morphNormals!==rt||Te.morphColors!==Wt||Te.morphTargetsCount!==pn||Te.numLightProbeGrids!==Ym(w.state.lightProbeGridArray)?lt=!0:(Te.outputColorSpace!==he||Te.toneMapping!==Tt)&&(Vr=!0):(lt=!0,Te.__version=O.version);let mn=Te.currentProgram;(lt===!0||Vr===!0)&&(mn=Vr===!0?Vx(O,I,B,he,Tt):wo(O,I,B),k&&O.isNodeMaterial&&k.onUpdateProgram(O,mn,Te));let ol=!1,hr=!1,Hr=!1,at=mn.getUniforms(),dn=Te.uniforms;if(ge.useProgram(mn.program)&&(ol=!0,hr=!0,Hr=!0),O.id!==q&&(q=O.id,hr=!0),ol||te!==x){ge.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),at.setValue(P,"projectionMatrix",x.projectionMatrix),at.setValue(P,"viewMatrix",x.matrixWorldInverse);let sn=at.map.cameraPosition;sn!==void 0&&sn.setValue(P,Ei.setFromMatrixPosition(x.matrixWorld)),Rt.logarithmicDepthBuffer&&at.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&at.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),te!==x&&(te=x,hr=!0,Hr=!0)}if(Te.needsLights&&(Sn.state.sunShadowMap.length>0&&at.setValue(P,"sunShadowMap",Sn.state.sunShadowMap,Ve),Sn.state.directionalShadowMap.length>0&&at.setValue(P,"directionalShadowMap",Sn.state.directionalShadowMap,Ve),Sn.state.spotShadowMap.length>0&&at.setValue(P,"spotShadowMap",Sn.state.spotShadowMap,Ve),Sn.state.pointShadowMap.length>0&&at.setValue(P,"pointShadowMap",Sn.state.pointShadowMap,Ve)),B.isSkinnedMesh){at.setOptional(P,B,"bindMatrix"),at.setOptional(P,B,"bindMatrixInverse");let kt=B.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),at.setValue(P,"boneTexture",kt.boneTexture,Ve))}B.isBatchedMesh&&(at.setOptional(P,B,"batchingTexture"),at.setValue(P,"batchingTexture",B._matricesTexture,Ve),at.setOptional(P,B,"batchingIdTexture"),at.setValue(P,"batchingIdTexture",B._indirectTexture,Ve),at.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&at.setValue(P,"batchingColorTexture",B._colorsTexture,Ve));let ii=H.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&K.update(B,H,mn),(hr||Te.receiveShadow!==B.receiveShadow)&&(Te.receiveShadow=B.receiveShadow,at.setValue(P,"receiveShadow",B.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&I.environment!==null&&(dn.envMapIntensity.value=I.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=oN()),hr){if(at.setValue(P,"toneMappingExposure",N.toneMappingExposure),Te.needsLights&&zx(dn,Hr),me&&O.fog===!0&&le.refreshFogUniforms(dn,me),le.refreshMaterialUniforms(dn,O,Me,Re,w.state.transmissionRenderTarget[x.id]),Te.needsLights&&Te.numLightProbeGrids>0){let kt=S,sn=0;for(let zi of w.state.lightProbeGridArray)zi.texture!==null&&(kt.textures[sn]=zi.texture,kt.min[sn]=zi.boundingBox.min,kt.max[sn]=zi.boundingBox.max,kt.resolution[sn]=zi.resolution,sn++);for(let zi in kt)kt[zi].length=sn;dn.probesSH.value=kt.textures,dn.probesMin.value=kt.min,dn.probesMax.value=kt.max,dn.probesResolution.value=kt.resolution}So.upload(P,Zm(Te),dn,Ve)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(So.upload(P,Zm(Te),dn,Ve),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&at.setValue(P,"center",B.center),at.setValue(P,"modelViewMatrix",B.modelViewMatrix),at.setValue(P,"normalMatrix",B.normalMatrix),at.setValue(P,"modelMatrix",B.matrixWorld),O.uniformsGroups!==void 0){let kt=O.uniformsGroups;for(let sn=0,zi=kt.length;sn<zi;sn++){let Qm=kt[sn];Ie.update(Qm,mn),Ie.bind(Qm,mn)}}return mn}function zx(x,I){x.ambientLightColor.needsUpdate=I,x.lightProbe.needsUpdate=I,x.sunLights.needsUpdate=I,x.sunLightShadows.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function Gx(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(x,I,H){let O=Ne.get(x);O.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ne.get(x.texture).__webglTexture=I,Ne.get(x.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,I){let H=Ne.get(x);H.__webglFramebuffer=I,H.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(x,I=0,H=0){se=x,Q=I,V=H;let O=null,B=!1,me=!1;if(x){let he=Ne.get(x);if(he.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(P.FRAMEBUFFER,he.__webglFramebuffer),ie.copy(x.viewport),Ce.copy(x.scissor),He=x.scissorTest,ge.viewport(ie),ge.scissor(Ce),ge.setScissorTest(He),q=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(x);else if(he.__hasExternalTextures)Ve.rebindTextures(x,Ne.get(x.texture).__webglTexture,Ne.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ze=x.depthTexture;if(he.__boundDepthTexture!==ze){if(ze!==null&&Ne.has(ze)&&(x.width!==ze.image.width||x.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(x)}}let be=x.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let De=Ne.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(De[I])?O=De[I][H]:O=De[I],B=!0):x.samples>0&&Ve.useMultisampledRTT(x)===!1?O=Ne.get(x).__webglMultisampledFramebuffer:Array.isArray(De)?O=De[H]:O=De,ie.copy(x.viewport),Ce.copy(x.scissor),He=x.scissorTest}else ie.copy(Le).multiplyScalar(Me).floor(),Ce.copy(mt).multiplyScalar(Me).floor(),He=xt;if(H!==0&&(O=j),ge.bindFramebuffer(P.FRAMEBUFFER,O)&&ge.drawBuffers(x,O),ge.viewport(ie),ge.scissor(Ce),ge.setScissorTest(He),B){let he=Ne.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,he.__webglTexture,H)}else if(me){let he=I;for(let be=0;be<x.textures.length;be++){let De=Ne.get(x.textures[be]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+be,De.__webglTexture,H,he)}}else if(x!==null&&H!==0){let he=Ne.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,he.__webglTexture,H)}q=-1};function Km(x){let I=Ne.get(x);return(I.__readFormat!==x.format||I.__readType!==x.type)&&(I.__readFormat=x.format,I.__readType=x.type,I.__formatReadable=Rt.textureFormatReadable(x.format),I.__typeReadable=Rt.textureTypeReadable(x.type)),I}this.readRenderTargetPixels=function(x,I,H,O,B,me,Se,he=0){if(!(x&&x.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se],Array.isArray(be)&&(be=be[0])),be){ge.bindFramebuffer(P.FRAMEBUFFER,be);try{let De=x.textures[he],ze=De.format,it=De.type;x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+he);let we=Km(De);if(we.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-O&&H>=0&&H<=x.height-B&&P.readPixels(I,H,O,B,ae.convert(ze),ae.convert(it),me)}finally{let De=se!==null?Ne.get(se).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(x,I,H,O,B,me,Se,he=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ne.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Se!==void 0&&(be=be[Se],Array.isArray(be)&&(be=be[0])),be)if(I>=0&&I<=x.width-O&&H>=0&&H<=x.height-B){ge.bindFramebuffer(P.FRAMEBUFFER,be);let De=x.textures[he],ze=De.format,it=De.type;x.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+he);let we=Km(De);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,rt),P.bufferData(P.PIXEL_PACK_BUFFER,me.byteLength,P.STREAM_READ),P.readPixels(I,H,O,B,ae.convert(ze),ae.convert(it),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Wt=se!==null?Ne.get(se).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,Wt);let Tt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Yv(P,Tt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,rt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,me),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(rt),P.deleteSync(Tt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,I=null,H=0){let O=Math.pow(2,-H),B=Math.floor(x.image.width*O),me=Math.floor(x.image.height*O),Se=I!==null?I.x:0,he=I!==null?I.y:0;Ve.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,Se,he,B,me),ge.unbindTexture()},this.copyTextureToTexture=function(x,I,H=null,O=null,B=0,me=0){let Se,he,be,De,ze,it,we,rt,Wt,Tt=x.isCompressedTexture?x.mipmaps[me]:x.image;if(H!==null)Se=H.max.x-H.min.x,he=H.max.y-H.min.y,be=H.isBox3?H.max.z-H.min.z:1,De=H.min.x,ze=H.min.y,it=H.isBox3?H.min.z:0;else{let at=Math.pow(2,-B);Se=Math.floor(Tt.width*at),he=Math.floor(Tt.height*at),x.isDataArrayTexture?be=Tt.depth:x.isData3DTexture?be=Math.floor(Tt.depth*at):be=1,De=0,ze=0,it=0}O!==null?(we=O.x,rt=O.y,Wt=O.z):(we=0,rt=0,Wt=0);let Mt=ae.convert(I.format),pn=ae.convert(I.type),Te;I.isData3DTexture?(Ve.setTexture3D(I,0),Te=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ve.setTexture2DArray(I,0),Te=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(I,0),Te=P.TEXTURE_2D),ge.activeTexture(P.TEXTURE0),ge.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),ge.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ge.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Sn=ge.getParameter(P.UNPACK_ROW_LENGTH),lt=ge.getParameter(P.UNPACK_IMAGE_HEIGHT),Vr=ge.getParameter(P.UNPACK_SKIP_PIXELS),mn=ge.getParameter(P.UNPACK_SKIP_ROWS),ol=ge.getParameter(P.UNPACK_SKIP_IMAGES);ge.pixelStorei(P.UNPACK_ROW_LENGTH,Tt.width),ge.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tt.height),ge.pixelStorei(P.UNPACK_SKIP_PIXELS,De),ge.pixelStorei(P.UNPACK_SKIP_ROWS,ze),ge.pixelStorei(P.UNPACK_SKIP_IMAGES,it);let hr=x.isDataArrayTexture||x.isData3DTexture,Hr=I.isDataArrayTexture||I.isData3DTexture;if(x.isDepthTexture){let at=Ne.get(x),dn=Ne.get(I),ii=Ne.get(at.__renderTarget),kt=Ne.get(dn.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,ii.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let sn=0;sn<be;sn++)hr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.get(x).__webglTexture,B,it+sn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.get(I).__webglTexture,me,Wt+sn)),P.blitFramebuffer(De,ze,De+Se,ze+he,we,rt,we+Se,rt+he,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||Ne.has(x)){let at=Ne.get(x),dn=Ne.get(I);ge.bindFramebuffer(P.READ_FRAMEBUFFER,R),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let ii=0;ii<be;ii++)hr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,at.__webglTexture,B,it+ii):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,at.__webglTexture,B),Hr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dn.__webglTexture,me,Wt+ii):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dn.__webglTexture,me),B!==0?P.blitFramebuffer(De,ze,De+Se,ze+he,we,rt,we+Se,rt+he,P.COLOR_BUFFER_BIT,P.NEAREST):Hr?P.copyTexSubImage3D(Te,me,we,rt,Wt+ii,De,ze,Se,he):P.copyTexSubImage2D(Te,me,we,rt,De,ze,Se,he);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Hr?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(Te,me,we,rt,Wt,Se,he,be,Mt,pn,Tt.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Te,me,we,rt,Wt,Se,he,be,Mt,Tt.data):P.texSubImage3D(Te,me,we,rt,Wt,Se,he,be,Mt,pn,Tt):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,me,we,rt,Se,he,Mt,pn,Tt.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,me,we,rt,Tt.width,Tt.height,Mt,Tt.data):P.texSubImage2D(P.TEXTURE_2D,me,we,rt,Se,he,Mt,pn,Tt);ge.pixelStorei(P.UNPACK_ROW_LENGTH,Sn),ge.pixelStorei(P.UNPACK_IMAGE_HEIGHT,lt),ge.pixelStorei(P.UNPACK_SKIP_PIXELS,Vr),ge.pixelStorei(P.UNPACK_SKIP_ROWS,mn),ge.pixelStorei(P.UNPACK_SKIP_IMAGES,ol),me===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Te),ge.unbindTexture()},this.initRenderTarget=function(x){Ne.get(x).__webglFramebuffer===void 0&&Ve.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ve.setTextureCube(x,0):x.isData3DTexture?Ve.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ve.setTexture2DArray(x,0):Ve.setTexture2D(x,0),ge.unbindTexture()},this.resetState=function(){Q=0,V=0,se=null,ge.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Lx={type:"change"},zm={type:"start"},Ox={type:"end"},Dd=new as,Fx=new Hn,lN=Math.cos(70*Em.DEG2RAD),tn=new A,On=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Hm=1e-6,Id=class extends $a{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fr.ROTATE,MIDDLE:Fr.DOLLY,RIGHT:Fr.PAN},this.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new zn,this._lastTargetPosition=new A,this._quat=new zn().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yo,this._sphericalDelta=new yo,this._scale=1,this._panOffset=new A,this._rotateStart=new _e,this._rotateEnd=new _e,this._rotateDelta=new _e,this._panStart=new _e,this._panEnd=new _e,this._panDelta=new _e,this._dollyStart=new _e,this._dollyEnd=new _e,this._dollyDelta=new _e,this._dollyDirection=new A,this._mouse=new _e,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uN.bind(this),this._onPointerDown=cN.bind(this),this._onPointerUp=dN.bind(this),this._onContextMenu=yN.bind(this),this._onMouseWheel=pN.bind(this),this._onKeyDown=mN.bind(this),this._onTouchStart=gN.bind(this),this._onTouchMove=_N.bind(this),this._onMouseDown=fN.bind(this),this._onMouseMove=hN.bind(this),this._interceptControlDown=vN.bind(this),this._interceptControlUp=xN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lx),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=On:i>Math.PI&&(i-=On),r<-Math.PI?r+=On:r>Math.PI&&(r-=On),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Dd.origin.copy(this.object.position),Dd.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Dd.direction))<lN?this.object.lookAt(this.target):(Fx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Dd.intersectPlane(Fx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Hm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Hm||this._lastTargetPosition.distanceToSquared(this.target)>Hm?(this.dispatchEvent(Lx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;tn.copy(r).sub(this.target);let s=tn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new _e,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function cN(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function uN(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dN(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ox),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function fN(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Fr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=dt.DOLLY;break;case Fr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}break;case Fr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(zm)}function hN(n){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function pN(n){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(n.preventDefault(),this.dispatchEvent(zm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ox))}function mN(n){this.enabled!==!1&&this._handleKeyDown(n)}function gN(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case yi.ROTATE:if(this.enableRotate===!1){this.state=dt.NONE;break}this._handleTouchStartRotate(n),this.state=dt.TOUCH_ROTATE;break;case yi.PAN:if(this.enablePan===!1){this.state=dt.NONE;break}this._handleTouchStartPan(n),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case yi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=dt.TOUCH_DOLLY_PAN;break;case yi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(zm)}function _N(n){switch(this._trackPointer(n),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=dt.NONE}}function yN(n){this.enabled!==!1&&n.preventDefault()}function vN(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function xN(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var MN=["viewport"];function bN(n,e){if(n&1&&ne(0),n&2){let t=ue();yt(" Placing: ",t.speciesMap[e].name," ")}}function SN(n,e){n&1&&ne(0," Moving ")}function EN(n,e){n&1&&ne(0," Orbit / Inspect ")}function wN(n,e){n&1&&ne(0),n&2&&yt(" ",e.headline," ")}function TN(n,e){n&1&&ne(0," Tap or click the soil disc to plant (auto-returns to Orbit after). ")}function CN(n,e){n&1&&ne(0," Drag to orbit 360\xB0, tap a plant to inspect, or drag the selected plant to move it. ")}function DN(n,e){if(n&1){let t=Vt();G(0,"button",20),Ue("click",function(){Oe(t);let r=ue();return ke(r.planner.activeBrushSpeciesId.set(null))}),ne(1," Cancel "),X()}}function IN(n,e){if(n&1){let t=Vt();G(0,"div",18),ht(1,"span",21),G(2,"div",22)(3,"span",23),ne(4),X(),G(5,"span",24),ne(6," Drag this plant to reposition "),X()(),G(7,"button",25),Ue("click",function(){let r=Oe(t),s=ue();return ke(s.zoomPlate.emit(r.spec))}),ne(8," Plate "),X(),G(9,"button",26),Ue("click",function(){let r=Oe(t),s=ue();return ke(s.planner.removePlant(r.plant.uid))}),ne(10," Remove "),X(),G(11,"button",27),Ue("click",function(){Oe(t);let r=ue();return ke(r.planner.selectedPlantUid.set(null))}),ne(12," \u2715 "),X()()}if(n&2){let t=e;W(),di("background-color",t.spec.color),W(3),yt(" ",t.spec.name," ")}}function AN(n,e){n&1&&(G(0,"div",19)(1,"span",28),ne(2," N \u2191 Shade \xB7 S \u2193 Sun "),X(),G(3,"span",29),ne(4," Green ring = ideal drip line "),X()())}var Ad=class n{planner=Qe(Fi);speciesMap=St;zoomPlate=rc();autoRotate=zt(!1);draggingUid=zt(null);hoverYardPos=zt(null);selectedSpec=Bt(()=>{let e=this.planner.selectedPlant();if(!e)return null;let t=St[e.speciesId];return t?{plant:e,spec:t}:null});activeFeedback=Bt(()=>{let e=this.draggingUid();if(e){let r=this.planner.plants().find(s=>s.uid===e);if(r)return this.planner.evaluatePlacement(r.speciesId,r.x,r.y,r.uid)}let t=this.planner.activeBrushSpeciesId(),i=this.hoverYardPos();return t&&i?this.planner.evaluatePlacement(t,i.x,i.y):null});viewportRef;scene;camera;renderer;controls;resizeObserver;animFrameId=0;groundHitMesh;dynamicGroup=new mi;ghostGroup=new mi;billboards=[];textureLoader=new Va;textureCache=new Map;raycaster=new ja;pointerNdc=new _e;pointerDownPos={x:0,y:0};initialized=!1;halfW=5;halfH=4;constructor(){ia(()=>{let e=this.planner.plants(),t=this.planner.showSynergies(),i=this.planner.showShade(),r=this.planner.selectedPlantUid(),s=this.planner.spatialLinks();this.initialized&&this.rebuildSceneContents(e,s,t,i,r)}),ia(()=>{let e=this.autoRotate();this.controls&&(this.controls.autoRotate=e)}),ia(()=>{let e=this.planner.activeBrushSpeciesId(),t=this.hoverYardPos(),i=this.activeFeedback();this.initialized&&this.updateGhostPreview(e,t,i?.status??"ok")})}ngAfterViewInit(){this.initThree(),this.buildTurntablePedestal(),this.scene.add(this.dynamicGroup),this.scene.add(this.ghostGroup),this.initialized=!0,this.rebuildSceneContents(this.planner.plants(),this.planner.spatialLinks(),this.planner.showSynergies(),this.planner.showShade(),this.planner.selectedPlantUid()),this.animate()}ngOnDestroy(){cancelAnimationFrame(this.animFrameId),this.resizeObserver?.disconnect(),this.controls?.dispose(),this.clearGroup(this.dynamicGroup),this.clearGroup(this.ghostGroup),this.textureCache.forEach(e=>e.dispose()),this.textureCache.clear(),this.renderer?.dispose()}snapCamera(e){!this.camera||!this.controls||(this.autoRotate.set(!1),e==="top"?(this.camera.position.set(0,12.8,.01),this.controls.target.set(0,0,0)):(this.camera.position.set(0,6.2,9.6),this.controls.target.set(0,.65,0)),this.controls.update())}onPointerDown(e){if(this.pointerDownPos={x:e.clientX,y:e.clientY},!this.planner.activeBrushSpeciesId()&&this.planner.selectedPlantUid()){let t=this.raycastPlantCard(e);t&&t===this.planner.selectedPlantUid()&&(this.draggingUid.set(t),this.controls.enabled=!1,this.autoRotate.set(!1),e.currentTarget?.setPointerCapture?.(e.pointerId))}}onPointerMove(e){if(!this.initialized)return;let t=this.draggingUid();if(t){let r=this.raycastGround(e);r&&this.planner.movePlant(t,r.x,r.y);return}if(!this.planner.activeBrushSpeciesId()){this.hoverYardPos()!==null&&this.hoverYardPos.set(null);return}let i=this.raycastGround(e);this.hoverYardPos.set(i)}onPointerLeave(){this.hoverYardPos.set(null)}onPointerUp(e){if(!this.initialized)return;if(this.draggingUid()){this.draggingUid.set(null),this.controls.enabled=!0;return}if(Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>7)return;let i=this.planner.activeBrushSpeciesId();if(i){let s=this.raycastGround(e);s&&(this.planner.placePlant(i,s.x,s.y,e.shiftKey),this.hoverYardPos.set(null));return}let r=this.raycastPlantCard(e);this.planner.selectedPlantUid.set(r)}initThree(){let e=this.viewportRef.nativeElement,t=e.clientWidth||720,i=e.clientHeight||560;this.scene=new Aa,this.scene.background=new qe(15986660),this.scene.fog=new Ia(15986660,18,36),this.camera=new Dn(40,t/i,.1,80),this.camera.position.set(0,6.2,9.6),this.renderer=new wd({antialias:!0,alpha:!1}),this.renderer.setSize(t,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=an,e.appendChild(this.renderer.domElement);let r=new za(16776693,8162414,1.05);this.scene.add(r);let s=new go(16774361,.85);s.position.set(5,11,7),this.scene.add(s);let o=new go(14280949,.35);o.position.set(-7,6,-6),this.scene.add(o),this.controls=new Id(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.target.set(0,.65,0),this.controls.minDistance=4.2,this.controls.maxDistance=18,this.controls.maxPolarAngle=Math.PI/2-.04,this.controls.minPolarAngle=.08,this.controls.autoRotateSpeed=.75,this.controls.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.controls.update(),this.resizeObserver=new ResizeObserver(()=>{let a=e.clientWidth,l=e.clientHeight;a>0&&l>0&&(this.camera.aspect=a/l,this.camera.updateProjectionMatrix(),this.renderer.setSize(a,l))}),this.resizeObserver.observe(e)}buildTurntablePedestal(){let t=this.createMeadowTexture(),i=new Ir(5.65,72),r=new lr({map:t,roughness:.92,metalness:0}),s=new vt(i,r);s.rotation.x=-Math.PI/2,s.position.y=0,this.scene.add(s),this.groundHitMesh=s;let o=new vt(new ls(5.65,5.65*.995,.28,72,1,!1),new lr({color:6046771,roughness:.95}));o.position.y=-.145,this.scene.add(o);let a=new vt(new ls(5.65*.995,5.65*.97,.48,72,1,!1),new lr({color:9398601,roughness:.95}));a.position.y=-.52,this.scene.add(a);let l=new vt(new ls(5.65*.97,5.65*.94,.22,72,1,!1),new lr({color:10791327,roughness:.9}));l.position.y=-.87,this.scene.add(l);let c=new vt(new Ua(5.65,.045,12,72),new lr({color:8032106,roughness:.85}));c.rotation.x=Math.PI/2,c.position.y=.01,this.scene.add(c);let u=new vt(new Ir(5.65*1.06,64),new hn({color:2897961,transparent:!0,opacity:.12}));u.rotation.x=-Math.PI/2,u.position.y=-1,this.scene.add(u)}createMeadowTexture(){let t=document.createElement("canvas");t.width=1024,t.height=1024;let i=t.getContext("2d"),r=1024/2,s=1024/2,o=i.createRadialGradient(r,s,40,r,s,1024*.5);o.addColorStop(0,"#e3edd6"),o.addColorStop(.55,"#d7e5c8"),o.addColorStop(1,"#c5d8b4"),i.fillStyle=o,i.fillRect(0,0,1024,1024);for(let c=0;c<42;c++){let u=c*2.399%(Math.PI*2),d=c*97%420+20,h=r+Math.cos(u)*d,f=s+Math.sin(u)*d,p=40+c%5*26,v=i.createRadialGradient(h,f,4,h,f,p);v.addColorStop(0,c%2===0?"rgba(130, 168, 112, 0.10)":"rgba(235, 224, 186, 0.12)"),v.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=v,i.beginPath(),i.arc(h,f,p,0,Math.PI*2),i.fill()}let a=1024/(5.65*2);i.strokeStyle="rgba(72, 102, 74, 0.16)",i.lineWidth=1.5;for(let c=1;c<=5;c++)i.setLineDash(c===2||c===4?[]:[8,8]),i.beginPath(),i.arc(r,s,c*a,0,Math.PI*2),i.stroke();i.setLineDash([]),i.strokeStyle="rgba(72, 102, 74, 0.14)",i.beginPath(),i.moveTo(r,36),i.lineTo(r,988),i.moveTo(36,s),i.lineTo(988,s),i.stroke(),i.fillStyle="rgba(34, 68, 48, 0.55)",i.font="bold 28px monospace",i.textAlign="center",i.textBaseline="middle",i.fillText("N \xB7 COOL SHADE",r,42),i.fillText("S \xB7 FULL SUN",r,982),i.fillText("W",44,s),i.fillText("E",980,s);let l=new ho(t);return l.colorSpace=an,l.anisotropy=4,l}rebuildSceneContents(e,t,i,r,s){this.clearGroup(this.dynamicGroup),this.billboards=[];let o=new Map;for(let a of e)o.set(a.uid,a);for(let a of e){let l=St[a.speciesId];if(!l)continue;let c=a.x-this.halfW,u=a.y-this.halfH;if(l.layer<=2){let d=new vt(new ar(l.radiusMeters*.78,l.radiusMeters*1.18,56),new hn({color:2789720,transparent:!0,opacity:.16,side:cn,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.set(c,.012,u),this.dynamicGroup.add(d);let h=new vt(new ar(l.radiusMeters-.02,l.radiusMeters+.02,56),new hn({color:1800774,transparent:!0,opacity:.45,side:cn,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.set(c,.015,u),this.dynamicGroup.add(h);let f=new vt(new ar(.56,.61,40),new hn({color:12736831,transparent:!0,opacity:.35,side:cn,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(c,.016,u),this.dynamicGroup.add(f),this.addUndergroundRoots(c,u,l.radiusMeters)}if(r&&l.castsShade){let d=new Ir(l.radiusMeters*.95,40),h=new hn({color:3889264,transparent:!0,opacity:.16,depthWrite:!1}),f=new vt(d,h);f.rotation.x=-Math.PI/2,f.scale.set(1,1.25,1),f.position.set(c,.01,u-l.radiusMeters*.72),this.dynamicGroup.add(f)}}for(let a of e){let l=St[a.speciesId];if(!l)continue;let c=a.x-this.halfW,u=a.y-this.halfH,d=a.uid===s,h=this.getBillboardHeight(l),f=new mi;f.position.set(c,0,u);let p=new vt(new Ir(Math.max(.28,h*.24),28),new hn({color:2504742,transparent:!0,opacity:.18,depthWrite:!1}));if(p.rotation.x=-Math.PI/2,p.position.y=.009,f.add(p),d){let S=new vt(new ar(Math.max(.32,h*.26),Math.max(.42,h*.31),36),new hn({color:1796931,transparent:!0,opacity:.9,side:cn,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.y=.022,f.add(S)}let v=this.getSpeciesTexture(l.id),m=new hn({map:v,transparent:!0,alphaTest:.18,side:cn}),g=new Rr(h,h),M=new vt(g,m);M.position.y=h*.5,M.userData.uid=a.uid,f.add(M);let T=this.createLabelSprite(l.name,d);T.position.y=h+.26,f.add(T),this.dynamicGroup.add(f),this.billboards.push({uid:a.uid,group:f,card:M,label:T,worldX:c,worldZ:u})}if(i){let a=new Set;for(let l of t){let c=o.get(l.fromUid),u=o.get(l.toUid);if(!c||!u||c.uid===u.uid)continue;let d=[c.uid,u.uid,l.kind].sort().join(":");if(a.has(d))continue;a.add(d);let h=c.x-this.halfW,f=c.y-this.halfH,p=u.x-this.halfW,v=u.y-this.halfH,m=Math.hypot(p-h,v-f),g=new A(h,.25,f),M=new A(p,.25,v),T=new A((h+p)*.5,Math.min(2.1,.45+m*.28),(f+v)*.5),S=new Ar(g,T,M),C=new mo(S,24,l.kind==="warning"?.022:.018,6,!1),w=new hn({color:l.kind==="warning"?14239816:1804882,transparent:!0,opacity:l.kind==="warning"?.85:.65});this.dynamicGroup.add(new vt(C,w))}}}addUndergroundRoots(e,t,i){let r=new hn({color:13212770,transparent:!0,opacity:.42});for(let s=0;s<4;s++){let o=s*Math.PI/2+.4,a=Math.min(i*.85,1.5),l=new Ar(new A(e,-.05,t),new A(e+Math.cos(o)*a*.5,-.35,t+Math.sin(o)*a*.5),new A(e+Math.cos(o)*a,-.62,t+Math.sin(o)*a)),c=new vt(new mo(l,10,.018,5,!1),r);this.dynamicGroup.add(c)}}updateGhostPreview(e,t,i){if(this.clearGroup(this.ghostGroup),!e||!t)return;let r=St[e];if(!r)return;let s=t.x-this.halfW,o=t.y-this.halfH,a=this.getBillboardHeight(r),l=i==="great"?1483594:i==="warning"?14427686:2450411,c=new vt(new ar(Math.max(.28,r.radiusMeters*.55),Math.max(.35,r.radiusMeters*.62),36),new hn({color:l,transparent:!0,opacity:.78,side:cn,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(s,.025,o),this.ghostGroup.add(c);let u=this.getSpeciesTexture(r.id),d=new vt(new Rr(a,a),new hn({map:u,transparent:!0,opacity:.62,alphaTest:.15,side:cn,depthWrite:!1}));d.position.set(s,a*.5,o),d.userData.isGhostCard=!0,this.ghostGroup.add(d)}getBillboardHeight(e){switch(e.layer){case 1:return 3.4;case 2:return 2.35;case 3:return 1.75;case 7:return 2.25;case 4:return 1.05;default:return .72}}getSpeciesTexture(e){let t=this.textureCache.get(e);if(t)return t;let i=this.textureLoader.load(`assets/side/${e}.png`);return i.colorSpace=an,i.anisotropy=4,this.textureCache.set(e,i),i}createLabelSprite(e,t){let i=document.createElement("canvas"),r=i.getContext("2d"),s="600 28px system-ui, -apple-system, sans-serif";r.font=s;let o=Math.ceil(r.measureText(e).width),l=Math.max(96,o+22*2),c=48;i.width=l,i.height=c,r.font=s,r.fillStyle=t?"#14261c":"rgba(255, 255, 255, 0.92)",r.strokeStyle=t?"#1b6b43":"#c6d4ca",r.lineWidth=3;let u=22;r.beginPath(),r.moveTo(u,2),r.lineTo(l-u,2),r.quadraticCurveTo(l-2,2,l-2,u),r.lineTo(l-2,c-u),r.quadraticCurveTo(l-2,c-2,l-u,c-2),r.lineTo(u,c-2),r.quadraticCurveTo(2,c-2,2,c-u),r.lineTo(2,u),r.quadraticCurveTo(2,2,u,2),r.closePath(),r.fill(),r.stroke(),r.fillStyle=t?"#ffffff":"#14261c",r.textAlign="center",r.textBaseline="middle",r.fillText(e,l/2,c/2+1);let d=new ho(i);d.colorSpace=an;let h=new uo({map:d,transparent:!0,depthTest:!1}),f=new fo(h);f.renderOrder=999;let p=.28;return f.scale.set(l/c*p,p,1),f}raycastPlantCard(e){this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.billboards.map(r=>r.card),i=this.raycaster.intersectObjects(t,!1);return i.length>0?i[0].object.userData.uid??null:null}raycastGround(e){this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.raycaster.intersectObject(this.groundHitMesh,!1);if(t.length===0)return null;let i=t[0].point,r=Math.max(.5,Math.min(this.planner.yardWidth-.5,i.x+this.halfW)),s=Math.max(.5,Math.min(this.planner.yardHeight-.5,i.z+this.halfH));return{x:r,y:s}}updatePointerNdc(e){let t=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-((e.clientY-t.top)/t.height)*2+1}clearGroup(e){for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.traverse(i=>{i.geometry&&i.geometry.dispose();let r=i.material;Array.isArray(r)?r.forEach(s=>s.dispose()):r&&(i instanceof fo&&r.map&&r.map?.dispose(),r.dispose())})}}animate=()=>{this.animFrameId=requestAnimationFrame(this.animate),this.controls.update();let e=this.camera.position.x,t=this.camera.position.z;for(let i of this.billboards)i.card.rotation.y=Math.atan2(e-i.worldX,t-i.worldZ);for(let i of this.ghostGroup.children)i.userData.isGhostCard&&(i.rotation.y=Math.atan2(e-i.position.x,t-i.position.z));this.renderer.render(this.scene,this.camera)};static \u0275fac=function(t){return new(t||n)};static \u0275cmp=xr({type:n,selectors:[["app-guild-turntable-3d"]],viewQuery:function(t,i){if(t&1&&pc(MN,7),t&2){let r;mc(r=gc())&&(i.viewportRef=r.first)}},outputs:{zoomPlate:"zoomPlate"},decls:37,vars:22,consts:[["viewport",""],[1,"studio-panel","overflow-hidden","flex","flex-col"],[1,"px-3","sm:px-4","py-2.5","border-b","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-2","text-xs"],[1,"flex","items-center","gap-2"],[1,"font-mono","text-[11px]","font-semibold","text-[#1b6b43]"],[1,"text-[#56695d]","hidden","md:inline"],[1,"flex","flex-wrap","items-center","gap-1"],["type","button",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","font-medium","border","bg-white","text-[#56695d]","border-[#dce4de]","hover:bg-[#f4f7f5]","transition-colors","text-[11px]",3,"click"],[1,"px-3","sm:px-4","py-2","border-b","text-xs","font-medium","flex","flex-wrap","items-center","justify-between","gap-2","transition-colors"],[1,"flex","items-center","gap-2","min-w-0"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded","font-semibold","shrink-0"],[1,"truncate"],["type","button",1,"px-2.5","py-0.5","rounded-md","bg-white/90","border","border-[#c9d7cd]","text-[11px]","font-semibold","text-[#14261c]","hover:bg-white","shrink-0"],[1,"relative","w-full","h-[52vh]","min-h-[360px]","max-h-[580px]","lg:h-[580px]","bg-[#f3efe4]","select-none"],[1,"w-full","h-full","touch-none",3,"pointerdown","pointermove","pointerup","pointercancel","pointerleave"],[1,"pointer-events-none","absolute","top-2.5","right-2.5","flex","items-center","gap-1.5","text-[11px]"],[1,"px-2.5","py-1","rounded-full","bg-white/90","backdrop-blur-sm","border","border-[#dce4de]","text-[#1b6b43]","font-mono","font-bold","shadow-sm"],[1,"absolute","bottom-3","left-1/2","-translate-x-1/2","z-10","max-w-[94%]","flex","items-center","gap-2","px-3","py-1.5","rounded-2xl","bg-white/95","backdrop-blur-md","border","border-[#cddad0]","shadow-md","text-xs"],[1,"pointer-events-none","absolute","bottom-2.5","left-2.5","flex","flex-wrap","items-center","gap-1.5","text-[10px]","sm:text-[11px]"],["type","button",1,"px-2.5","py-0.5","rounded-md","bg-white/90","border","border-[#c9d7cd]","text-[11px]","font-semibold","text-[#14261c]","hover:bg-white","shrink-0",3,"click"],[1,"w-2.5","h-2.5","rounded-full","shrink-0"],[1,"min-w-0"],[1,"font-display","font-bold","text-[#14261c]","truncate","block","leading-tight"],[1,"text-[10px]","text-[#56695d]","font-mono","hidden","sm:inline"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#f3eee2]","hover:bg-[#eae2d0]","text-[#3a3326]","font-semibold","text-[11px]","shrink-0","transition-colors",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#fceaea]","hover:bg-[#f7d8d8]","text-[#9b2626]","font-semibold","text-[11px]","shrink-0","transition-colors",3,"click"],["type","button","aria-label","Deselect plant",1,"px-1.5","py-1","rounded-lg","text-[#56695d]","hover:bg-[#eef3ef]","text-[11px]","shrink-0",3,"click"],[1,"px-2.5","py-1","rounded-full","bg-white/85","backdrop-blur-sm","border","border-[#dce4de]","text-[#294234]","font-mono"],[1,"hidden","sm:inline-block","px-2.5","py-1","rounded-full","bg-white/85","backdrop-blur-sm","border","border-[#dce4de]","text-[#1b6b43]","font-medium"]],template:function(t,i){if(t&1){let r=Vt();G(0,"div",1)(1,"div",2)(2,"div",3)(3,"span",4),ne(4," 3D Turntable "),X(),G(5,"span",5),ne(6," Drag to orbit \xB7 Tap plant to select \xB7 Drag selected to move "),X()(),G(7,"div",6)(8,"button",7),Ue("click",function(){return Oe(r),ke(i.autoRotate.set(!i.autoRotate()))}),ne(9),X(),G(10,"button",8),Ue("click",function(){return Oe(r),ke(i.snapCamera("diorama"))}),ne(11," 3/4 "),X(),G(12,"button",8),Ue("click",function(){return Oe(r),ke(i.snapCamera("top"))}),ne(13," Top "),X(),G(14,"button",7),Ue("click",function(){return Oe(r),ke(i.planner.showShade.set(!i.planner.showShade()))}),ne(15," Shade "),X(),G(16,"button",7),Ue("click",function(){return Oe(r),ke(i.planner.showSynergies.set(!i.planner.showSynergies()))}),ne(17," Links "),X()()(),G(18,"div",9)(19,"div",10)(20,"span",11),ft(21,bN,1,1)(22,SN,1,0)(23,EN,1,0),X(),G(24,"span",12),ft(25,wN,1,1)(26,TN,1,0)(27,CN,1,0),X()(),ft(28,DN,2,0,"button",13),X(),G(29,"div",14)(30,"div",15,0),Ue("pointerdown",function(o){return Oe(r),ke(i.onPointerDown(o))})("pointermove",function(o){return Oe(r),ke(i.onPointerMove(o))})("pointerup",function(o){return Oe(r),ke(i.onPointerUp(o))})("pointercancel",function(o){return Oe(r),ke(i.onPointerUp(o))})("pointerleave",function(){return Oe(r),ke(i.onPointerLeave())}),X(),G(32,"div",16)(33,"span",17),ne(34),X()(),ft(35,IN,13,3,"div",18)(36,AN,5,0,"div",19),X()()}if(t&2){let r,s,o,a;W(8),Lt(i.autoRotate()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),W(),yt(" ",(i.autoRotate(),"\u27F3 Spin")," "),W(5),Lt(i.planner.showShade()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),W(2),Lt(i.planner.showSynergies()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),W(2),Lt(((r=i.activeFeedback())==null?null:r.status)==="great"?"bg-[#e6f6ec] border-[#b7e2c7] text-[#14532d]":((r=i.activeFeedback())==null?null:r.status)==="warning"?"bg-[#fdecec] border-[#f3c2c2] text-[#8a2323]":i.planner.activeBrushSpeciesId()?"bg-[#eef5ff] border-[#c4daf7] text-[#1d4273]":"bg-[#f4f7f4] border-[#e5ebe6] text-[#45594d]"),W(2),Lt(i.planner.activeBrushSpeciesId()?"bg-[#1b6b43] text-white":i.draggingUid()?"bg-[#1d4273] text-white":"bg-[#dfe7e1] text-[#263d30]"),W(),ot((s=i.planner.activeBrushSpeciesId())?21:i.draggingUid()?22:23,s),W(4),ot((o=i.activeFeedback())?25:i.planner.activeBrushSpeciesId()?26:27,o),W(3),ot(i.planner.activeBrushSpeciesId()?28:-1),W(2),ts("cursor-crosshair",!!i.planner.activeBrushSpeciesId())("cursor-grabbing",!!i.draggingUid())("cursor-grab",!i.planner.activeBrushSpeciesId()&&!i.draggingUid()),W(4),yt(" Score ",i.planner.guildScore(),"/100 "),W(),ot((a=i.selectedSpec())?35:36,a)}},dependencies:[Li],encapsulation:2})};var RN=(n,e)=>e.label;function NN(n,e){if(n&1){let t=Vt();G(0,"div",25)(1,"button",26),Ue("click",function(){Oe(t),ue();let r=It(0),s=ue();return ke(s.zoomPlate.emit(r))}),ht(2,"img",27),G(3,"span",28),ne(4," Zoom "),X()(),G(5,"div",29)(6,"div")(7,"div",30),ne(8),X(),G(9,"h3",31),ne(10),X(),G(11,"p",32),ne(12),X(),G(13,"div",33)(14,"span",34),ne(15),X(),G(16,"span",35),ne(17),X()()(),G(18,"button",36),Ue("click",function(){Oe(t);let r=ue(),s=ue();return ke(s.planner.removePlant(r.uid))}),ne(19," Remove "),X()()()}if(n&2){ue();let t=It(0);di("border-left-color",t.color),W(),Kn("title","Click to enlarge botanical plate of "+t.name),W(),Kn("src","assets/botanicals/"+t.id+".jpg",Ls)("alt","Botanical illustration of "+t.name),W(6),Zi(" Selected \xB7 L",t.layer," ",t.layerLabel," "),W(2),Un(t.name),W(2),Un(t.shortNote),W(3),yt(" Mature width: ",(t.radiusMeters*2).toFixed(1),"m (circle on map) "),W(2),yt(" Prefers: ",t.sunNeed," sun ")}}function PN(n,e){if(n&1&&(vn(0),ft(1,NN,20,11,"div",24)),n&2){let t=Kt(ue().speciesMap[e.speciesId]);W(),ot(t?1:-1)}}function LN(n,e){if(n&1&&(vn(0),G(1,"div",37),ht(2,"span",38),G(3,"span",39),ne(4),X()()),n&2){let t=e.$implicit,i=ue(),r=i.planner.coveredFunctions().has(t);W(),Lt(r?"bg-[#eaf5ee] border-[#b7dec5] text-[#14472c] font-medium":"bg-[#f8faf8] border-[#e4ebe6] text-[#7a8c81]"),W(),di("background-color",r?i.fnMeta[t].color:"#cbd6ce"),W(2),Un(i.fnMeta[t].label)}}function FN(n,e){if(n&1&&(G(0,"div",18),ht(1,"div",40),G(2,"span",16),ne(3),X()()),n&2){let t=e.$implicit,i=e.$index,r=ue();W(),Lt(t>0?"bg-[#1b6b43]":"bg-[#e6ede7]"),di("height",r.barHeight(t),"%"),Kn("title",t+" harvestable species"),W(2),Un(r.monthLabels[i])}}function ON(n,e){if(n&1&&(G(0,"div",41),ne(1),X()),n&2){let t=e.$implicit;W(),yt(" \u26A0 ",t.label," ")}}function kN(n,e){if(n&1&&(G(0,"div",21),Zt(1,ON,2,1,"div",41,RN),X()),n&2){let t=ue();W(),Jt(t.warnings())}}function UN(n,e){n&1&&(G(0,"p",22),ne(1," Place nitrogen fixers, comfrey, or aromatic herbs near canopy trees to activate guild synergies. "),X())}function BN(n,e){if(n&1&&(G(0,"li",42),ne(1),X()),n&2){let t=e.$implicit;W(),yt(" \u2713 ",t.label," ")}}function VN(n,e){if(n&1&&(G(0,"ul",23),Zt(1,BN,2,1,"li",42,ns),X()),n&2){let t=ue();W(),Jt(t.synergies())}}var Rd=class n{planner=Qe(Fi);zoomPlate=rc();speciesMap=St;fnMeta=Ny;monthLabels=Ly;allFunctions=["canopy","nitrogen-fixer","accumulator","pollinator","mulch","pest-confuser"];synergies=Bt(()=>this.planner.spatialLinks().filter(e=>e.kind==="synergy"));warnings=Bt(()=>this.planner.spatialLinks().filter(e=>e.kind==="warning"));barHeight(e){if(e===0)return 8;let t=Math.max(4,...this.planner.monthlyHarvest());return Math.max(18,Math.round(e/t*100))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=xr({type:n,selectors:[["app-guild-analytics"]],outputs:{zoomPlate:"zoomPlate"},decls:39,vars:8,consts:[[1,"space-y-4"],[1,"studio-panel","p-5","space-y-4"],[1,"flex","items-center","justify-between"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold"],[1,"font-display","text-lg","font-bold","text-[#14261c]"],[1,"text-right"],[1,"font-mono","text-2xl","font-bold","text-[#1b6b43]"],[1,"font-mono","text-xs","text-[#56695d]"],[1,"w-full","h-2","rounded-full","bg-[#e6ede7]","overflow-hidden"],[1,"h-full","bg-[#1b6b43]","transition-all","duration-300"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","mb-2"],[1,"grid","grid-cols-2","gap-1.5"],[1,"flex","items-center","gap-2","px-2.5","py-1.5","rounded-lg","text-xs","border",3,"class"],[1,"studio-panel","p-5"],[1,"flex","items-center","justify-between","mb-3"],[1,"font-display","text-sm","font-bold","text-[#14261c]"],[1,"font-mono","text-[10px]","text-[#56695d]"],[1,"grid","grid-cols-12","gap-1.5","items-end","h-24","pt-2"],[1,"flex","flex-col","items-center","gap-1","h-full","justify-end"],[1,"studio-panel","p-5","space-y-3"],[1,"font-mono","text-xs","font-normal","text-[#56695d]","ml-1"],[1,"space-y-1.5"],[1,"text-xs","text-[#6a7d71]","italic"],[1,"space-y-1.5","max-h-48","overflow-y-auto","pr-1"],[1,"studio-panel","overflow-hidden","border-l-4",3,"borderLeftColor"],[1,"studio-panel","overflow-hidden","border-l-4"],["type","button",1,"group","relative","w-full","bg-[#f5efe2]","border-b","border-[#e4dac5]","p-3","flex","items-center","justify-center","cursor-zoom-in",3,"click","title"],[1,"max-h-40","w-auto","object-contain","mix-blend-multiply","group-hover:scale-[1.03]","transition-transform","duration-200",3,"src","alt"],[1,"absolute","bottom-2","right-2.5","font-mono","text-[10px]","px-2","py-0.5","rounded","bg-white/90","text-[#3c4f42]","border","border-[#dce4de]"],[1,"p-4","flex","items-start","justify-between","gap-3"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]"],[1,"font-display","font-bold","text-base","text-[#14261c]"],[1,"text-xs","text-[#4b5f53]","mt-0.5"],[1,"mt-2","flex","flex-wrap","gap-1.5","font-mono","text-[10px]"],[1,"px-2","py-0.5","rounded","bg-[#f0f5f1]","text-[#284533]","border","border-[#dce6de]"],[1,"px-2","py-0.5","rounded","bg-[#fdf6e7]","text-[#7c5312]","border","border-[#ecd9b0]","capitalize"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-lg","bg-[#fceaea]","text-[#9b2626]","hover:bg-[#f7d8d8]","text-xs","font-semibold","transition-colors",3,"click"],[1,"flex","items-center","gap-2","px-2.5","py-1.5","rounded-lg","text-xs","border"],[1,"w-2","h-2","rounded-full","shrink-0"],[1,"truncate"],[1,"w-full","rounded-t-md","transition-all","duration-200",3,"title"],[1,"rounded-lg","bg-[#fceaea]","border","border-[#efc4c4]","px-3","py-2","text-xs","text-[#8a2323]"],[1,"rounded-lg","bg-[#eef6f0]","border","border-[#d2e8d8]","px-3","py-1.5","text-xs","text-[#1a4d30]"]],template:function(t,i){if(t&1&&(G(0,"div",0),ft(1,PN,2,2),G(2,"div",1)(3,"div",2)(4,"div")(5,"p",3),ne(6," Guild Resilience "),X(),G(7,"h2",4),ne(8,"Ecological Balance"),X()(),G(9,"div",5)(10,"span",6),ne(11),X(),G(12,"span",7),ne(13,"/100"),X()()(),G(14,"div",8),ht(15,"div",9),X(),G(16,"div")(17,"p",10),ne(18),X(),G(19,"div",11),Zt(20,LN,5,5,"div",12,hc),X()()(),G(22,"div",13)(23,"div",14)(24,"h2",15),ne(25,"12-Month Harvest Calendar"),X(),G(26,"span",16),ne(27,"Active crops / mo"),X()(),G(28,"div",17),Zt(29,FN,4,6,"div",18,ns),X()(),G(31,"div",19)(32,"h2",15),ne(33," Spatial Feedback "),G(34,"span",20),ne(35),X()(),ft(36,kN,3,0,"div",21)(37,UN,2,0,"p",22)(38,VN,3,0,"ul",23),X()()),t&2){let r;W(),ot((r=i.planner.selectedPlant())?1:-1,r),W(10),Un(i.planner.guildScore()),W(4),di("width",i.planner.guildScore(),"%"),W(3),yt(" Guild Functions Covered (",i.planner.coveredFunctions().size,"/6) "),W(2),Jt(i.allFunctions),W(9),Jt(i.planner.monthlyHarvest()),W(6),yt(" (",i.planner.spatialLinks().length,") "),W(),ot(i.warnings().length>0?36:-1),W(),ot(i.synergies().length===0?37:38)}},dependencies:[Li],encapsulation:2})};var kx=(n,e)=>e.id,Ux=(n,e)=>e.layer;function HN(n,e){if(n&1&&(G(0,"option",10),ne(1),X()),n&2){let t=e.$implicit,i=ue();Kn("value",t),W(),Zi("",i.climateMeta[t].label," (",i.climateMeta[t].zone,")")}}function zN(n,e){if(n&1){let t=Vt();G(0,"app-guild-turntable-3d",39),Ue("zoomPlate",function(r){Oe(t);let s=ue();return ke(s.lightboxSpecies.set(r))}),X()}}function GN(n,e){n&1&&ht(0,"app-guild-canvas")}function WN(n,e){if(n&1){let t=Vt();G(0,"button",44),Ue("click",function(){Oe(t);let r=ue();return ke(r.planner.activeBrushSpeciesId.set(null))}),ne(1," Done "),X()}}function jN(n,e){if(n&1){let t=Vt();G(0,"button",45),Ue("click",function(){Oe(t);let r=ue();return ke(r.selectedLayerFilter.set(null))}),ne(1," Show All "),X()}}function $N(n,e){n&1&&(G(0,"span",25),ne(1,"Swipe \u2192"),X())}function qN(n,e){if(n&1){let t=Vt();G(0,"button",51),Ue("click",function(){Oe(t);let r=ue(2);return ke(r.selectedLayerFilter.set(null))}),ne(1," Reset "),X()}}function XN(n,e){if(n&1){let t=Vt();G(0,"button",52),Ue("click",function(){let r=Oe(t).$implicit,s=ue(2);return ke(s.toggleLayerFilter(r.layer))}),ht(1,"span",53),G(2,"div",54)(3,"span",55),ne(4),X(),G(5,"span",56),ne(6),X(),G(7,"p",57),ne(8),X()()()}if(n&2){let t=e.$implicit,i=ue(2);Lt(i.selectedLayerFilter()===t.layer?"bg-[#e6f5ec] border-[#1b6b43]":"bg-white border-[#e5ece7] hover:border-[#b9ccb9]"),W(),di("background-color",t.color),W(3),Zi("L",t.layer," ",t.label,""),W(2),yt("(",t.height,")"),W(2),Un(t.role)}}function YN(n,e){if(n&1&&(G(0,"div",26)(1,"div",46)(2,"span",47),ne(3,"Food Forest Layers (tap to filter)"),X(),ft(4,qN,2,0,"button",48),X(),G(5,"div",49),Zt(6,XN,9,8,"button",50,Ux),X()()),n&2){let t=ue();W(4),ot(t.selectedLayerFilter()!==null?4:-1),W(2),Jt(t.layerMeta)}}function ZN(n,e){if(n&1){let t=Vt();vn(0),G(1,"button",58),Ue("click",function(){let r=Oe(t).$implicit,s=It(0),o=ue();return ke(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),G(2,"div",59),ht(3,"img",60),X(),G(4,"span",61),ne(5),X(),G(6,"span",62),ne(7),X()()}if(n&2){let t=e.$implicit,i=Kt(ue().planner.activeBrushSpeciesId()===t.id);W(),Lt(i?"bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#e4ebe6]"),W(2),Kn("src","assets/side/"+t.id+".png",Ls)("alt",t.name),W(2),yt(" ",t.name," "),W(2),Zi(" L",t.layer," \xB7 ",t.layerLabel," ")}}function JN(n,e){if(n&1){let t=Vt();G(0,"button",68),Ue("click",function(){Oe(t);let r=ue(2);return ke(r.selectedLayerFilter.set(null))}),ne(1," Show All "),X()}}function KN(n,e){n&1&&(G(0,"span",65),ne(1,"Click to filter"),X())}function QN(n,e){if(n&1){let t=Vt();G(0,"button",69),Ue("click",function(){let r=Oe(t).$implicit,s=ue(2);return ke(s.toggleLayerFilter(r.layer))}),ht(1,"span",53),G(2,"div",54)(3,"div",70)(4,"span",55),ne(5),X(),G(6,"span",65),ne(7),X()(),G(8,"p",57),ne(9),X()()()}if(n&2){let t=e.$implicit,i=ue(2);Lt(i.selectedLayerFilter()===t.layer?"bg-[#e6f5ec] border-[#1b6b43]":"bg-white border-[#e5ece7] hover:border-[#b9ccb9]"),W(),di("background-color",t.color),W(4),Zi("L",t.layer," ",t.label,""),W(2),Un(t.height),W(2),Un(t.role)}}function eP(n,e){if(n&1&&(G(0,"div",33)(1,"div",63)(2,"span",47),ne(3,"7 Food Forest Layers"),X(),ft(4,JN,2,0,"button",64)(5,KN,2,0,"span",65),X(),G(6,"div",66),Zt(7,QN,10,8,"button",67,Ux),X()()),n&2){let t=ue();W(4),ot(t.selectedLayerFilter()!==null?4:5),W(3),Jt(t.layerMeta)}}function tP(n,e){if(n&1){let t=Vt();vn(0),G(1,"button",71),Ue("click",function(){let r=Oe(t).$implicit,s=It(0),o=ue();return ke(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),G(2,"div",72),ht(3,"img",73),X(),G(4,"div",74)(5,"div",75)(6,"span",76),ne(7),X(),G(8,"span",77),ne(9),X()(),G(10,"p",78),ne(11),X()()()}if(n&2){let t=e.$implicit,i=Kt(ue().planner.activeBrushSpeciesId()===t.id);W(),Lt(i?"bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#e4ebe6] hover:border-[#b9ccb9]"),W(2),Kn("src","assets/botanicals/"+t.id+".jpg",Ls)("alt",t.name),W(4),yt(" ",t.name," "),W(),Kn("title","Layer "+t.layer+": "+t.layerLabel),W(),Zi(" L",t.layer," \xB7 ",t.layerLabel," "),W(2),yt(" ",t.shortNote," ")}}function nP(n,e){if(n&1){let t=Vt();G(0,"div",79),Ue("click",function(){Oe(t);let r=ue();return ke(r.lightboxSpecies.set(null))}),G(1,"div",80),Ue("click",function(r){return Oe(t),ke(r.stopPropagation())}),G(2,"div",81)(3,"div")(4,"h3",82),ne(5),X(),G(6,"p",83),ne(7),X()(),G(8,"button",84),Ue("click",function(){Oe(t);let r=ue();return ke(r.lightboxSpecies.set(null))}),ne(9," Close "),X()(),G(10,"div",85),ht(11,"img",86),X()()()}if(n&2){let t=e;W(5),Un(t.name),W(2),Un(t.scientificName),W(4),Kn("src","assets/botanicals/"+t.id+".jpg",Ls)("alt","Botanical plate of "+t.name)}}var Nd=class n{planner=Qe(Fi);climateMeta=Ry;climateZones=["central-eu","maritime","mediterranean"];layerMeta=Py;viewMode=zt("3d");showLayerLegend=zt(!1);selectedLayerFilter=zt(null);copied=zt(!1);lightboxSpecies=zt(null);filteredSpecies=Bt(()=>{let e=this.planner.availableSpecies(),t=this.selectedLayerFilter();return t===null?e:e.filter(i=>i.layer===t)});toggleLayerFilter(e){this.selectedLayerFilter.set(this.selectedLayerFilter()===e?null:e)}onEscape(){this.lightboxSpecies.set(null),this.planner.activeBrushSpeciesId.set(null)}onClimateChange(e){let t=e.target.value;this.planner.climate.set(t)}copyPlan(){let e=this.planner.exportPlanJson();navigator.clipboard?.writeText(e).catch(()=>{}),this.copied.set(!0),setTimeout(()=>this.copied.set(!1),2200)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=xr({type:n,selectors:[["app-root"]],hostBindings:function(t,i){t&1&&Ue("keydown.escape",function(){return i.onEscape()},!1,w_)},decls:73,vars:18,consts:[[1,"min-h-screen","flex","flex-col"],[1,"bg-white/92","backdrop-blur-md","border-b","border-[#dce4de]","sticky","top-0","z-30"],[1,"max-w-[1600px]","mx-auto","px-3.5","sm:px-6","lg:px-8","py-2.5","flex","flex-wrap","items-center","justify-between","gap-2.5"],[1,"flex","items-center","gap-3"],[1,"hidden","sm:block","font-mono","text-[9px]","uppercase","tracking-[0.2em]","text-[#1b6b43]","font-semibold","leading-none"],[1,"font-display","text-lg","sm:text-xl","font-extrabold","tracking-tight","text-[#14261c]","leading-tight"],[1,"inline-flex","rounded-xl","bg-[#eaf2ec]","p-0.5","border","border-[#c8dacd]"],["type","button",1,"px-2.5","sm:px-3","py-1","rounded-lg","text-xs","font-semibold","transition-all",3,"click"],[1,"flex","flex-wrap","items-center","gap-1.5","sm:gap-2"],["aria-label","Climate zone",1,"px-2.5","py-1.5","rounded-xl","text-xs","font-medium","bg-[#f4f7f5]","border","border-[#d6e0d9]","text-[#14261c]","focus:outline-none","focus:border-[#1b6b43]",3,"change","value"],[3,"value"],[1,"inline-flex","rounded-xl","bg-[#f1f5f2]","p-0.5","border","border-[#dce4de]"],["type","button",1,"px-2","sm:px-2.5","py-1","rounded-lg","text-[11px]","sm:text-xs","font-medium","text-[#1e3a2b]","hover:bg-white","transition-colors",3,"click"],["type","button",1,"px-2","sm:px-2.5","py-1","rounded-lg","text-[11px]","sm:text-xs","font-medium","text-[#6b3434]","hover:bg-white","transition-colors",3,"click"],["type","button",1,"hidden","sm:inline-flex","px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#14261c]","text-white","hover:bg-[#1f3b2b]","transition-colors",3,"click"],[1,"flex-1","max-w-[1600px]","w-full","mx-auto","px-3","sm:px-6","lg:px-8","py-3.5","sm:py-6"],[1,"grid","grid-cols-1","lg:grid-cols-12","gap-4","lg:gap-6","items-start"],[1,"order-1","lg:order-2","lg:col-span-6","space-y-3"],[1,"lg:hidden","studio-panel","p-3","space-y-2"],[1,"flex","items-center","justify-between","gap-2"],[1,"flex","items-center","gap-2"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#1b6b43]","font-semibold"],["type","button",1,"px-2","py-0.5","rounded-full","text-[10px]","font-semibold","border","transition-colors",3,"click"],["type","button",1,"px-2","py-0.5","rounded-md","bg-[#14261c]","text-white","text-[11px]","font-semibold"],["type","button",1,"text-[11px]","font-semibold","text-[#1b6b43]"],[1,"text-[11px]","text-[#56695d]"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-2.5","space-y-1.5","text-[11px]"],[1,"flex","gap-2","overflow-x-auto","pb-1","snap-x"],["type","button",1,"snap-start","shrink-0","w-24","p-1.5","rounded-xl","border","transition-all","flex","flex-col","items-center","text-center","gap-1",3,"class"],[1,"hidden","lg:block","lg:order-1","lg:col-span-3","studio-panel","p-4","space-y-3"],[1,"flex","items-start","justify-between","gap-2"],[1,"text-xs","text-[#56695d]","mt-0.5"],["type","button","title","Explain the 7 Food Forest Layers (L1\u2013L7)",1,"shrink-0","px-2","py-1","rounded-lg","text-[10px]","font-semibold","border","transition-colors",3,"click"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-2.5","space-y-1.5"],["type","button",1,"w-full","py-2","px-3","rounded-xl","border","text-xs","font-semibold","transition-all","flex","items-center","justify-between",3,"click"],[1,"font-mono","text-[10px]","opacity-80"],[1,"space-y-2","max-h-[590px]","overflow-y-auto","pr-1"],["type","button",1,"w-full","text-left","p-2","rounded-xl","border","transition-all","flex","items-center","gap-3",3,"class"],[1,"order-2","lg:order-3","lg:col-span-3"],[3,"zoomPlate"],[1,"border-t","border-[#dce4de]","bg-white/70","py-4","mt-4"],[1,"max-w-[1600px]","mx-auto","px-4","sm:px-8","flex","flex-wrap","items-center","justify-between","gap-2","text-xs","text-[#56695d]"],["href","https://spekachu.github.io/",1,"font-mono","text-[#1b6b43]","hover:underline"],[1,"fixed","inset-0","z-[100]","bg-[#14261c]/80","backdrop-blur-sm","flex","items-center","justify-center","p-4","sm:p-8"],["type","button",1,"px-2","py-0.5","rounded-md","bg-[#14261c]","text-white","text-[11px]","font-semibold",3,"click"],["type","button",1,"text-[11px]","font-semibold","text-[#1b6b43]",3,"click"],[1,"flex","items-center","justify-between"],[1,"font-semibold","text-[#14261c]"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-1"],["type","button",1,"text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"class"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]",3,"click"],["type","button",1,"text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"click"],[1,"w-2","h-2","rounded-full","mt-1","shrink-0"],[1,"min-w-0"],[1,"font-mono","font-bold","text-[10px]","text-[#14261c]"],[1,"text-[10px]","text-[#56695d]","ml-1"],[1,"text-[10px]","text-[#56695d]","leading-snug"],["type","button",1,"snap-start","shrink-0","w-24","p-1.5","rounded-xl","border","transition-all","flex","flex-col","items-center","text-center","gap-1",3,"click"],[1,"w-12","h-12","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","flex","items-center","justify-center","overflow-hidden"],["loading","lazy",1,"w-full","h-full","object-contain",3,"src","alt"],[1,"font-display","font-bold","text-[11px]","text-[#14261c]","leading-tight","line-clamp-1","w-full"],[1,"font-mono","text-[9px]","text-[#56695d]","truncate","w-full"],[1,"flex","items-center","justify-between","text-[11px]"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]","hover:underline"],[1,"text-[10px]","text-[#56695d]"],[1,"space-y-1"],["type","button",1,"w-full","text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"class"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]","hover:underline",3,"click"],["type","button",1,"w-full","text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"click"],[1,"flex","items-center","gap-1.5"],["type","button",1,"w-full","text-left","p-2","rounded-xl","border","transition-all","flex","items-center","gap-3",3,"click"],[1,"w-11","h-14","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","flex","items-center","justify-center","shrink-0","overflow-hidden"],["loading","lazy",1,"w-full","h-full","object-contain","mix-blend-multiply",3,"src","alt"],[1,"min-w-0","flex-1"],[1,"flex","items-center","justify-between","gap-1"],[1,"font-display","font-bold","text-xs","text-[#14261c]","truncate"],[1,"font-mono","text-[10px]","px-1.5","py-0.5","rounded","bg-[#f1f5f2]","text-[#2d4a39]","shrink-0",3,"title"],[1,"text-[11px]","text-[#56695d]","leading-snug","mt-0.5","line-clamp-2"],[1,"fixed","inset-0","z-[100]","bg-[#14261c]/80","backdrop-blur-sm","flex","items-center","justify-center","p-4","sm:p-8",3,"click"],[1,"studio-panel","max-w-2xl","w-full","p-5","sm:p-6","flex","flex-col","items-center","gap-4","max-h-[92vh]",3,"click"],[1,"w-full","flex","items-center","justify-between","gap-4"],[1,"font-display","text-xl","font-bold","text-[#14261c]"],[1,"italic","text-xs","text-[#56695d]"],["type","button",1,"px-3","py-1.5","rounded-xl","bg-[#eef3ef]","hover:bg-[#dfe8e1]","text-xs","font-semibold","text-[#14261c]",3,"click"],[1,"overflow-y-auto","w-full","flex","justify-center","bg-[#f5efe2]","rounded-xl","p-4","border","border-[#e4dac5]"],[1,"max-h-[72vh]","w-auto","object-contain","mix-blend-multiply",3,"src","alt"]],template:function(t,i){if(t&1&&(G(0,"div",0)(1,"header",1)(2,"div",2)(3,"div",3)(4,"div")(5,"p",4),ne(6," Permaculture Guild Planner "),X(),G(7,"h1",5),ne(8," GuildCraft "),X()(),G(9,"div",6)(10,"button",7),Ue("click",function(){return i.viewMode.set("3d")}),ne(11," 3D Turntable "),X(),G(12,"button",7),Ue("click",function(){return i.viewMode.set("2d")}),ne(13," 2D Map "),X()()(),G(14,"div",8)(15,"select",9),Ue("change",function(s){return i.onClimateChange(s)}),Zt(16,HN,2,3,"option",10,hc),X(),G(18,"div",11)(19,"button",12),Ue("click",function(){return i.planner.loadPreset("apple_guild")}),ne(20," Apple "),X(),G(21,"button",12),Ue("click",function(){return i.planner.loadPreset("woodland_edge")}),ne(22," Woodland "),X(),G(23,"button",13),Ue("click",function(){return i.planner.loadPreset("blank")}),ne(24," Clear "),X()(),G(25,"button",14),Ue("click",function(){return i.copyPlan()}),ne(26),X()()()(),G(27,"main",15)(28,"div",16)(29,"section",17),ft(30,zN,1,0,"app-guild-turntable-3d")(31,GN,1,0,"app-guild-canvas"),G(32,"div",18)(33,"div",19)(34,"div",20)(35,"span",21),ne(36," Tap a Plant to Place "),X(),G(37,"button",22),Ue("click",function(){return i.showLayerLegend.set(!i.showLayerLegend())}),ne(38," ? 7 Layers "),X()(),ft(39,WN,2,0,"button",23)(40,jN,2,0,"button",24)(41,$N,2,0,"span",25),X(),ft(42,YN,8,1,"div",26),G(43,"div",27),Zt(44,ZN,8,8,"button",28,kx),X()()(),G(46,"aside",29)(47,"div",30)(48,"div")(49,"p",21),ne(50," Tools & Plant Palette "),X(),G(51,"p",31),ne(52," Pick a plant to place once (hold Shift for multiples), then drag or orbit freely. "),X()(),G(53,"button",32),Ue("click",function(){return i.showLayerLegend.set(!i.showLayerLegend())}),ne(54," ? 7 Layers "),X()(),ft(55,eP,9,1,"div",33),G(56,"button",34),Ue("click",function(){return i.planner.activeBrushSpeciesId.set(null)}),G(57,"span"),ne(58),X(),G(59,"span",35),ne(60,"Esc"),X()(),G(61,"div",36),Zt(62,tP,12,10,"button",37,kx),X()(),G(64,"aside",38)(65,"app-guild-analytics",39),Ue("zoomPlate",function(s){return i.lightboxSpecies.set(s)}),X()()()(),G(66,"footer",40)(67,"div",41)(68,"span"),ne(69," GuildCraft \xB7 Auto-saved locally. Vintage botanical plates: Public Domain via Wikimedia Commons. "),X(),G(70,"a",42),ne(71," Built by Spencer Johnson \u2192 "),X()()(),ft(72,nP,12,4,"div",43),X()),t&2){let r;W(10),Lt(i.viewMode()==="3d"?"bg-[#1b6b43] text-white shadow-sm":"text-[#1e3a2b] hover:bg-white/70"),W(2),Lt(i.viewMode()==="2d"?"bg-[#14261c] text-white shadow-sm":"text-[#1e3a2b] hover:bg-white/70"),W(3),Kn("value",i.planner.climate()),W(),Jt(i.climateZones),W(10),yt(" ",i.copied()?"\u2713 Copied":"Export JSON"," "),W(4),ot(i.viewMode()==="3d"?30:31),W(7),Lt(i.showLayerLegend()?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f4f7f5] text-[#284533] border-[#d3e0d7]"),W(2),ot(i.planner.activeBrushSpeciesId()?39:i.selectedLayerFilter()!==null?40:41),W(3),ot(i.showLayerLegend()?42:-1),W(2),Jt(i.filteredSpecies()),W(9),Lt(i.showLayerLegend()?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f4f7f5] text-[#284533] border-[#d3e0d7] hover:bg-white"),W(2),ot(i.showLayerLegend()?55:-1),W(),Lt(i.planner.activeBrushSpeciesId()===null?"bg-[#14261c] text-white border-[#14261c]":"bg-[#f4f7f5] text-[#14261c] border-[#dce4de] hover:bg-white"),W(2),yt("\u2196 ",i.viewMode()==="3d"?"Orbit / Move Plants":"Select / Move Plants",""),W(4),Jt(i.filteredSpecies()),W(10),ot((r=i.lightboxSpecies())?72:-1,r)}},dependencies:[Li,Sc,Ad,Rd],encapsulation:2})};dp(Nd,{providers:[_y()]}).catch(n=>console.error(n));
