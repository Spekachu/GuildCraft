var jx=Object.defineProperty,$x=Object.defineProperties;var qx=Object.getOwnPropertyDescriptors;var Jm=Object.getOwnPropertySymbols;var Xx=Object.prototype.hasOwnProperty,Yx=Object.prototype.propertyIsEnumerable;var Km=(n,e,t)=>e in n?jx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,It=(n,e)=>{for(var t in e||={})Xx.call(e,t)&&Km(n,t,e[t]);if(Jm)for(var t of Jm(e))Yx.call(e,t)&&Km(n,t,e[t]);return n},Ot=(n,e)=>$x(n,qx(e));function Nd(n,e){return Object.is(n,e)}var qt=null,sl=!1,Pd=1,wi=Symbol("SIGNAL");function Ye(n){let e=qt;return qt=n,e}function Ld(){return qt}var ps={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function al(n){if(sl)throw new Error("");if(qt===null)return;qt.consumerOnSignalRead(n);let e=qt.nextProducerIndex++;if(dl(qt),e<qt.producerNode.length&&qt.producerNode[e]!==n&&Eo(qt)){let t=qt.producerNode[e];ul(t,qt.producerIndexOfThis[e])}qt.producerNode[e]!==n&&(qt.producerNode[e]=n,qt.producerIndexOfThis[e]=Eo(qt)?eg(n,qt,e):0),qt.producerLastReadVersion[e]=n.version}function Qm(){Pd++}function Fd(n){if(!(Eo(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===Pd)){if(!n.producerMustRecompute(n)&&!cl(n)){Rd(n);return}n.producerRecomputeValue(n),Rd(n)}}function Od(n){if(n.liveConsumerNode===void 0)return;let e=sl;sl=!0;try{for(let t of n.liveConsumerNode)t.dirty||Zx(t)}finally{sl=e}}function kd(){return qt?.consumerAllowSignalWrites!==!1}function Zx(n){n.dirty=!0,Od(n),n.consumerMarkedDirty?.(n)}function Rd(n){n.dirty=!1,n.lastCleanEpoch=Pd}function wo(n){return n&&(n.nextProducerIndex=0),Ye(n)}function ll(n,e){if(Ye(e),!(!n||n.producerNode===void 0||n.producerIndexOfThis===void 0||n.producerLastReadVersion===void 0)){if(Eo(n))for(let t=n.nextProducerIndex;t<n.producerNode.length;t++)ul(n.producerNode[t],n.producerIndexOfThis[t]);for(;n.producerNode.length>n.nextProducerIndex;)n.producerNode.pop(),n.producerLastReadVersion.pop(),n.producerIndexOfThis.pop()}}function cl(n){dl(n);for(let e=0;e<n.producerNode.length;e++){let t=n.producerNode[e],i=n.producerLastReadVersion[e];if(i!==t.version||(Fd(t),i!==t.version))return!0}return!1}function To(n){if(dl(n),Eo(n))for(let e=0;e<n.producerNode.length;e++)ul(n.producerNode[e],n.producerIndexOfThis[e]);n.producerNode.length=n.producerLastReadVersion.length=n.producerIndexOfThis.length=0,n.liveConsumerNode&&(n.liveConsumerNode.length=n.liveConsumerIndexOfThis.length=0)}function eg(n,e,t){if(tg(n),n.liveConsumerNode.length===0&&ng(n))for(let i=0;i<n.producerNode.length;i++)n.producerIndexOfThis[i]=eg(n.producerNode[i],n,i);return n.liveConsumerIndexOfThis.push(t),n.liveConsumerNode.push(e)-1}function ul(n,e){if(tg(n),n.liveConsumerNode.length===1&&ng(n))for(let i=0;i<n.producerNode.length;i++)ul(n.producerNode[i],n.producerIndexOfThis[i]);let t=n.liveConsumerNode.length-1;if(n.liveConsumerNode[e]=n.liveConsumerNode[t],n.liveConsumerIndexOfThis[e]=n.liveConsumerIndexOfThis[t],n.liveConsumerNode.length--,n.liveConsumerIndexOfThis.length--,e<n.liveConsumerNode.length){let i=n.liveConsumerIndexOfThis[e],r=n.liveConsumerNode[e];dl(r),r.producerIndexOfThis[i]=e}}function Eo(n){return n.consumerIsAlwaysLive||(n?.liveConsumerNode?.length??0)>0}function dl(n){n.producerNode??=[],n.producerIndexOfThis??=[],n.producerLastReadVersion??=[]}function tg(n){n.liveConsumerNode??=[],n.liveConsumerIndexOfThis??=[]}function ng(n){return n.producerNode!==void 0}function Ud(n,e){let t=Object.create(Jx);t.computation=n,e!==void 0&&(t.equal=e);let i=()=>{if(Fd(t),al(t),t.value===ol)throw t.error;return t.value};return i[wi]=t,i}var Id=Symbol("UNSET"),Ad=Symbol("COMPUTING"),ol=Symbol("ERRORED"),Jx=Ot(It({},ps),{value:Id,dirty:!0,error:null,equal:Nd,kind:"computed",producerMustRecompute(n){return n.value===Id||n.value===Ad},producerRecomputeValue(n){if(n.value===Ad)throw new Error("Detected cycle in computations.");let e=n.value;n.value=Ad;let t=wo(n),i,r=!1;try{i=n.computation(),Ye(null),r=e!==Id&&e!==ol&&i!==ol&&n.equal(e,i)}catch(s){i=ol,n.error=s}finally{ll(n,t)}if(r){n.value=e;return}n.value=i,n.version++}});function Kx(){throw new Error}var ig=Kx;function rg(n){ig(n)}function Bd(n){ig=n}var Qx=null;function Vd(n,e){let t=Object.create(zd);t.value=n,e!==void 0&&(t.equal=e);let i=()=>(al(t),t.value);return i[wi]=t,i}function hl(n,e){kd()||rg(n),n.equal(n.value,e)||(n.value=e,eb(n))}function Hd(n,e){kd()||rg(n),hl(n,e(n.value))}var zd=Ot(It({},ps),{equal:Nd,value:void 0,kind:"signal"});function eb(n){n.version++,Qm(),Od(n),Qx?.()}var Gd;function Co(){return Gd}function Hi(n){let e=Gd;return Gd=n,e}var fl=Symbol("NotFound");function An(n){return typeof n=="function"}function pl(n){let t=n(i=>{Error.call(i),i.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var ml=pl(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function Do(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var Sn=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let s of t)s.remove(this);else t.remove(this);let{initialTeardown:i}=this;if(An(i))try{i()}catch(s){e=s instanceof ml?s.errors:[s]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let s of r)try{sg(s)}catch(o){e=e??[],o instanceof ml?e=[...e,...o.errors]:e.push(o)}}if(e)throw new ml(e)}}add(e){var t;if(e&&e!==this)if(this.closed)sg(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&Do(t,e)}remove(e){let{_finalizers:t}=this;t&&Do(t,e),e instanceof n&&e._removeParent(this)}};Sn.EMPTY=(()=>{let n=new Sn;return n.closed=!0,n})();var Wd=Sn.EMPTY;function gl(n){return n instanceof Sn||n&&"closed"in n&&An(n.remove)&&An(n.add)&&An(n.unsubscribe)}function sg(n){An(n)?n():n.unsubscribe()}var ai={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var ms={setTimeout(n,e,...t){let{delegate:i}=ms;return i?.setTimeout?i.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=ms;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function og(n){ms.setTimeout(()=>{let{onUnhandledError:e}=ai;if(e)e(n);else throw n})}function jd(){}var ag=$d("C",void 0,void 0);function lg(n){return $d("E",void 0,n)}function cg(n){return $d("N",n,void 0)}function $d(n,e,t){return{kind:n,value:e,error:t}}var Vr=null;function gs(n){if(ai.useDeprecatedSynchronousErrorHandling){let e=!Vr;if(e&&(Vr={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:i}=Vr;if(Vr=null,t)throw i}}else n()}function ug(n){ai.useDeprecatedSynchronousErrorHandling&&Vr&&(Vr.errorThrown=!0,Vr.error=n)}var Hr=class extends Sn{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,gl(e)&&e.add(this)):this.destination=ab}static create(e,t,i){return new ys(e,t,i)}next(e){this.isStopped?Xd(cg(e),this):this._next(e)}error(e){this.isStopped?Xd(lg(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?Xd(ag,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},sb=Function.prototype.bind;function qd(n,e){return sb.call(n,e)}var Yd=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(i){yl(i)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(i){yl(i)}else yl(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){yl(t)}}},ys=class extends Hr{constructor(e,t,i){super();let r;if(An(e)||!e)r={next:e??void 0,error:t??void 0,complete:i??void 0};else{let s;this&&ai.useDeprecatedNextContext?(s=Object.create(e),s.unsubscribe=()=>this.unsubscribe(),r={next:e.next&&qd(e.next,s),error:e.error&&qd(e.error,s),complete:e.complete&&qd(e.complete,s)}):r=e}this.destination=new Yd(r)}};function yl(n){ai.useDeprecatedSynchronousErrorHandling?ug(n):og(n)}function ob(n){throw n}function Xd(n,e){let{onStoppedNotification:t}=ai;t&&ms.setTimeout(()=>t(n,e))}var ab={closed:!0,next:jd,error:ob,complete:jd};var dg=typeof Symbol=="function"&&Symbol.observable||"@@observable";function hg(n){return n}function fg(n){return n.length===0?hg:n.length===1?n[0]:function(t){return n.reduce((i,r)=>r(i),t)}}var Zd=(()=>{class n{constructor(t){t&&(this._subscribe=t)}lift(t){let i=new n;return i.source=this,i.operator=t,i}subscribe(t,i,r){let s=cb(t)?t:new ys(t,i,r);return gs(()=>{let{operator:o,source:a}=this;s.add(o?o.call(s,a):a?this._subscribe(s):this._trySubscribe(s))}),s}_trySubscribe(t){try{return this._subscribe(t)}catch(i){t.error(i)}}forEach(t,i){return i=pg(i),new i((r,s)=>{let o=new ys({next:a=>{try{t(a)}catch(l){s(l),o.unsubscribe()}},error:s,complete:r});this.subscribe(o)})}_subscribe(t){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(t)}[dg](){return this}pipe(...t){return fg(t)(this)}toPromise(t){return t=pg(t),new t((i,r)=>{let s;this.subscribe(o=>s=o,o=>r(o),()=>i(s))})}}return n.create=e=>new n(e),n})();function pg(n){var e;return(e=n??ai.Promise)!==null&&e!==void 0?e:Promise}function lb(n){return n&&An(n.next)&&An(n.error)&&An(n.complete)}function cb(n){return n&&n instanceof Hr||lb(n)&&gl(n)}function ub(n){return An(n?.lift)}function mg(n){return e=>{if(ub(e))return e.lift(function(t){try{return n(t,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function gg(n,e,t,i,r){return new Jd(n,e,t,i,r)}var Jd=class extends Hr{constructor(e,t,i,r,s,o){super(e),this.onFinalize=s,this.shouldUnsubscribe=o,this._next=t?function(a){try{t(a)}catch(l){e.error(l)}}:super._next,this._error=r?function(a){try{r(a)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(a){e.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var yg=pl(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var fr=(()=>{class n extends Zd{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let i=new _l(this,this);return i.operator=t,i}_throwIfClosed(){if(this.closed)throw new yg}next(t){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(t)}})}error(t){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:i}=this;for(;i.length;)i.shift().error(t)}})}complete(){gs(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:i,isStopped:r,observers:s}=this;return i||r?Wd:(this.currentObservers=null,s.push(t),new Sn(()=>{this.currentObservers=null,Do(s,t)}))}_checkFinalizedStatuses(t){let{hasError:i,thrownError:r,isStopped:s}=this;i?t.error(r):s&&t.complete()}asObservable(){let t=new Zd;return t.source=this,t}}return n.create=(e,t)=>new _l(e,t),n})(),_l=class extends fr{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.next)===null||i===void 0||i.call(t,e)}error(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.error)===null||i===void 0||i.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,i;return(i=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&i!==void 0?i:Wd}};var Io=class extends fr{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:i}=this;if(e)throw t;return this._throwIfClosed(),i}next(e){super.next(this._value=e)}};function Kd(n,e){return mg((t,i)=>{let r=0;t.subscribe(gg(i,s=>{i.next(n.call(e,s,r++))}))})}var ey="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",rt=class extends Error{code;constructor(e,t){super(ty(e,t)),this.code=e}};function db(n){return`NG0${Math.abs(n)}`}function ty(n,e){return`${db(n)}${e?": "+e:""}`}function ny(n){return{toString:n}.toString()}function Tt(n){for(let e in n)if(n[e]===Tt)return e;throw Error("Could not find renamed property on target object.")}function Zn(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(Zn).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let i=t.indexOf(`
`);return i>=0?t.slice(0,i):t}function dh(n,e){return n?e?`${n} ${e}`:n:e||""}var hb=Tt({__forward_ref__:Tt});function iy(n){return n.__forward_ref__=iy,n.toString=function(){return Zn(this())},n}function ui(n){return fb(n)?n():n}function fb(n){return typeof n=="function"&&n.hasOwnProperty(hb)&&n.__forward_ref__===iy}function Pt(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function rf(n){return{providers:n.providers||[],imports:n.imports||[]}}function sf(n){return _g(n,ry)||_g(n,sy)}function _g(n,e){return n.hasOwnProperty(e)?n[e]:null}function pb(n){let e=n&&(n[ry]||n[sy]);return e||null}function vg(n){return n&&(n.hasOwnProperty(xg)||n.hasOwnProperty(mb))?n[xg]:null}var ry=Tt({\u0275prov:Tt}),xg=Tt({\u0275inj:Tt}),sy=Tt({ngInjectableDef:Tt}),mb=Tt({ngInjectorDef:Tt}),ut=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=Pt({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function oy(n){return n&&!!n.\u0275providers}var gb=Tt({\u0275cmp:Tt}),yb=Tt({\u0275dir:Tt}),_b=Tt({\u0275pipe:Tt});var bg=Tt({\u0275fac:Tt}),Po=Tt({__NG_ELEMENT_ID__:Tt}),Mg=Tt({__NG_ENV_ID__:Tt});function Lo(n){return typeof n=="string"?n:n==null?"":String(n)}function vb(n){return typeof n=="function"?n.name||n.toString():typeof n=="object"&&n!=null&&typeof n.type=="function"?n.type.name||n.type.toString():Lo(n)}function ay(n,e){throw new rt(-200,n)}function of(n,e){throw new rt(-201,!1)}var Qe=(function(n){return n[n.Default=0]="Default",n[n.Host=1]="Host",n[n.Self=2]="Self",n[n.SkipSelf=4]="SkipSelf",n[n.Optional=8]="Optional",n})(Qe||{}),hh;function ly(){return hh}function Yn(n){let e=hh;return hh=n,e}function cy(n,e,t){let i=sf(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(t&Qe.Optional)return null;if(e!==void 0)return e;of(n,"Injector")}var xb={},zr=xb,bb="__NG_DI_FLAG__",Tl=class{injector;constructor(e){this.injector=e}retrieve(e,t){let i=t;return this.injector.get(e,i.optional?fl:zr,i)}},Cl="ngTempTokenPath",Mb="ngTokenPath",Sb=/\n/gm,Eb="\u0275",Sg="__source";function wb(n,e=Qe.Default){if(Co()===void 0)throw new rt(-203,!1);if(Co()===null)return cy(n,void 0,e);{let t=Co(),i;return t instanceof Tl?i=t.injector:i=t,i.get(n,e&Qe.Optional?null:void 0,e)}}function gt(n,e=Qe.Default){return(ly()||wb)(ui(n),e)}function et(n,e=Qe.Default){return gt(n,Zl(e))}function Zl(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function fh(n){let e=[];for(let t=0;t<n.length;t++){let i=ui(n[t]);if(Array.isArray(i)){if(i.length===0)throw new rt(900,!1);let r,s=Qe.Default;for(let o=0;o<i.length;o++){let a=i[o],l=Tb(a);typeof l=="number"?l===-1?r=a.token:s|=l:r=a}e.push(gt(r,s))}else e.push(gt(i))}return e}function Tb(n){return n[bb]}function Cb(n,e,t,i){let r=n[Cl];throw e[Sg]&&r.unshift(e[Sg]),n.message=Db(`
`+n.message,r,t,i),n[Mb]=r,n[Cl]=null,n}function Db(n,e,t,i=null){n=n&&n.charAt(0)===`
`&&n.charAt(1)==Eb?n.slice(2):n;let r=Zn(e);if(Array.isArray(e))r=e.map(Zn).join(" -> ");else if(typeof e=="object"){let s=[];for(let o in e)if(e.hasOwnProperty(o)){let a=e[o];s.push(o+":"+(typeof a=="string"?JSON.stringify(a):Zn(a)))}r=`{${s.join(", ")}}`}return`${t}${i?"("+i+")":""}[${r}]: ${n.replace(Sb,`
  `)}`}function Fo(n,e){let t=n.hasOwnProperty(bg);return t?n[bg]:null}function Ib(n,e,t){if(n.length!==e.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],s=e[i];if(t&&(r=t(r),s=t(s)),s!==r)return!1}return!0}function Ab(n){return n.flat(Number.POSITIVE_INFINITY)}function af(n,e){n.forEach(t=>Array.isArray(t)?af(t,e):e(t))}function uy(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function Dl(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function Rb(n,e,t,i){let r=n.length;if(r==e)n.push(t,i);else if(r===1)n.push(i,n[0]),n[0]=t;else{for(r--,n.push(n[r-1],n[r]);r>e;){let s=r-2;n[r]=n[s],r--}n[e]=t,n[e+1]=i}}function lf(n,e,t){let i=Xo(n,e);return i>=0?n[i|1]=t:(i=~i,Rb(n,i,e,t)),i}function Qd(n,e){let t=Xo(n,e);if(t>=0)return n[t|1]}function Xo(n,e){return Nb(n,e,1)}function Nb(n,e,t){let i=0,r=n.length>>t;for(;r!==i;){let s=i+(r-i>>1),o=n[s<<t];if(e===o)return s<<t;o>e?r=s:i=s+1}return~(r<<t)}var Ms={},kn=[],Il=new ut(""),dy=new ut("",-1),hy=new ut(""),Al=class{get(e,t=zr){if(t===zr){let i=new Error(`NullInjectorError: No provider for ${Zn(e)}!`);throw i.name="NullInjectorError",i}return t}};function Oo(n){return n[gb]||null}function Pb(n){return n[yb]||null}function Lb(n){return n[_b]||null}function Fb(n){return{\u0275providers:n}}function Ob(...n){return{\u0275providers:fy(!0,n),\u0275fromNgModule:!0}}function fy(n,...e){let t=[],i=new Set,r,s=o=>{t.push(o)};return af(e,o=>{let a=o;ph(a,s,[],i)&&(r||=[],r.push(a))}),r!==void 0&&py(r,s),t}function py(n,e){for(let t=0;t<n.length;t++){let{ngModule:i,providers:r}=n[t];cf(r,s=>{e(s,i)})}}function ph(n,e,t,i){if(n=ui(n),!n)return!1;let r=null,s=vg(n),o=!s&&Oo(n);if(!s&&!o){let l=n.ngModule;if(s=vg(l),s)r=l;else return!1}else{if(o&&!o.standalone)return!1;r=n}let a=i.has(r);if(o){if(a)return!1;if(i.add(r),o.dependencies){let l=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let c of l)ph(c,e,t,i)}}else if(s){if(s.imports!=null&&!a){i.add(r);let c;af(s.imports,u=>{ph(u,e,t,i)&&(c||=[],c.push(u))}),c!==void 0&&py(c,e)}if(!a){let c=Fo(r)||(()=>new r);e({provide:r,useFactory:c,deps:kn},r),e({provide:hy,useValue:r,multi:!0},r),e({provide:Il,useValue:()=>gt(r),multi:!0},r)}let l=s.providers;if(l!=null&&!a){let c=n;cf(l,u=>{e(u,c)})}}else return!1;return r!==n&&n.providers!==void 0}function cf(n,e){for(let t of n)oy(t)&&(t=t.\u0275providers),Array.isArray(t)?cf(t,e):e(t)}var kb=Tt({provide:String,useValue:Tt});function my(n){return n!==null&&typeof n=="object"&&kb in n}function Ub(n){return!!(n&&n.useExisting)}function Bb(n){return!!(n&&n.useFactory)}function mh(n){return typeof n=="function"}var Jl=new ut(""),xl={},Eg={},eh;function uf(){return eh===void 0&&(eh=new Al),eh}var gr=class{},ko=class extends gr{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,i,r){super(),this.parent=t,this.source=i,this.scopes=r,yh(e,o=>this.processProvider(o)),this.records.set(dy,_s(void 0,this)),r.has("environment")&&this.records.set(gr,_s(void 0,this));let s=this.records.get(Jl);s!=null&&typeof s.value=="string"&&this.scopes.add(s.value),this.injectorDefTypes=new Set(this.get(hy,kn,Qe.Self))}retrieve(e,t){let i=t;return this.get(e,i.optional?fl:zr,i)}destroy(){Ro(this),this._destroyed=!0;let e=Ye(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of t)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),Ye(e)}}onDestroy(e){return Ro(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){Ro(this);let t=Hi(this),i=Yn(void 0),r;try{return e()}finally{Hi(t),Yn(i)}}get(e,t=zr,i=Qe.Default){if(Ro(this),e.hasOwnProperty(Mg))return e[Mg](this);i=Zl(i);let r,s=Hi(this),o=Yn(void 0);try{if(!(i&Qe.SkipSelf)){let l=this.records.get(e);if(l===void 0){let c=jb(e)&&sf(e);c&&this.injectableDefInScope(c)?l=_s(gh(e),xl):l=null,this.records.set(e,l)}if(l!=null)return this.hydrate(e,l,i)}let a=i&Qe.Self?uf():this.parent;return t=i&Qe.Optional&&t===zr?null:t,a.get(e,t)}catch(a){if(a.name==="NullInjectorError"){if((a[Cl]=a[Cl]||[]).unshift(Zn(e)),s)throw a;return Cb(a,e,"R3InjectorError",this.source)}else throw a}finally{Yn(o),Hi(s)}}resolveInjectorInitializers(){let e=Ye(null),t=Hi(this),i=Yn(void 0),r;try{let s=this.get(Il,kn,Qe.Self);for(let o of s)o()}finally{Hi(t),Yn(i),Ye(e)}}toString(){let e=[],t=this.records;for(let i of t.keys())e.push(Zn(i));return`R3Injector[${e.join(", ")}]`}processProvider(e){e=ui(e);let t=mh(e)?e:ui(e&&e.provide),i=Hb(e);if(!mh(e)&&e.multi===!0){let r=this.records.get(t);r||(r=_s(void 0,xl,!0),r.factory=()=>fh(r.multi),this.records.set(t,r)),t=e,r.multi.push(e)}this.records.set(t,i)}hydrate(e,t,i){let r=Ye(null);try{return t.value===Eg?ay(Zn(e)):t.value===xl&&(t.value=Eg,t.value=t.factory(void 0,i)),typeof t.value=="object"&&t.value&&Wb(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{Ye(r)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=ui(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function gh(n){let e=sf(n),t=e!==null?e.factory:Fo(n);if(t!==null)return t;if(n instanceof ut)throw new rt(204,!1);if(n instanceof Function)return Vb(n);throw new rt(204,!1)}function Vb(n){if(n.length>0)throw new rt(204,!1);let t=pb(n);return t!==null?()=>t.factory(n):()=>new n}function Hb(n){if(my(n))return _s(void 0,n.useValue);{let e=zb(n);return _s(e,xl)}}function zb(n,e,t){let i;if(mh(n)){let r=ui(n);return Fo(r)||gh(r)}else if(my(n))i=()=>ui(n.useValue);else if(Bb(n))i=()=>n.useFactory(...fh(n.deps||[]));else if(Ub(n))i=(r,s)=>gt(ui(n.useExisting),s!==void 0&&s&Qe.Optional?Qe.Optional:void 0);else{let r=ui(n&&(n.useClass||n.provide));if(Gb(n))i=()=>new r(...fh(n.deps));else return Fo(r)||gh(r)}return i}function Ro(n){if(n.destroyed)throw new rt(205,!1)}function _s(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function Gb(n){return!!n.deps}function Wb(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function jb(n){return typeof n=="function"||typeof n=="object"&&n instanceof ut}function yh(n,e){for(let t of n)Array.isArray(t)?yh(t,e):t&&oy(t)?yh(t.\u0275providers,e):e(t)}function gy(n,e){let t;n instanceof ko?(Ro(n),t=n):t=new Tl(n);let i,r=Hi(t),s=Yn(void 0);try{return e()}finally{Hi(r),Yn(s)}}function yy(){return ly()!==void 0||Co()!=null}function $b(n){if(!yy())throw new rt(-203,!1)}function qb(n){return typeof n=="function"}var Wi=0,$e=1,Ge=2,yn=3,di=4,hi=5,Uo=6,Rl=7,Xt=8,Ss=9,zi=10,_n=11,Bo=12,wg=13,Is=14,Ci=15,jr=16,vs=17,Gi=18,Kl=19,_y=20,mr=21,th=22,$r=23,Jn=24,nh=25,En=26,vy=1;var qr=7,Nl=8,Es=9,mn=10;function Gr(n){return Array.isArray(n)&&typeof n[vy]=="object"}function ji(n){return Array.isArray(n)&&n[vy]===!0}function xy(n){return(n.flags&4)!==0}function Yo(n){return n.componentOffset>-1}function df(n){return(n.flags&1)===1}function Kr(n){return!!n.template}function Pl(n){return(n[Ge]&512)!==0}function As(n){return(n[Ge]&256)===256}var _h=class{previousValue;currentValue;firstChange;constructor(e,t,i){this.previousValue=e,this.currentValue=t,this.firstChange=i}isFirstChange(){return this.firstChange}};function by(n,e,t,i){e!==null?e.applyValueToInputSignal(e,i):n[t]=i}function Xb(n){return n.type.prototype.ngOnChanges&&(n.setInput=Zb),Yb}function Yb(){let n=Sy(this),e=n?.current;if(e){let t=n.previous;if(t===Ms)n.previous=e;else for(let i in e)t[i]=e[i];n.current=null,this.ngOnChanges(e)}}function Zb(n,e,t,i,r){let s=this.declaredInputs[i],o=Sy(n)||Jb(n,{previous:Ms,current:null}),a=o.current||(o.current={}),l=o.previous,c=l[s];a[s]=new _h(c&&c.currentValue,t,l===Ms),by(n,e,r,t)}var My="__ngSimpleChanges__";function Sy(n){return n[My]||null}function Jb(n,e){return n[My]=e}var Tg=null;var wt=function(n,e=null,t){Tg?.(n,e,t)},Kb="svg",Qb="math";function Di(n){for(;Array.isArray(n);)n=n[Wi];return n}function Ey(n,e){return Di(e[n])}function $i(n,e){return Di(e[n.index])}function hf(n,e){return n.data[e]}function wy(n,e){return n[e]}function Ty(n,e,t,i){t>=n.data.length&&(n.data[t]=null,n.blueprint[t]=null),e[t]=i}function yr(n,e){let t=e[n];return Gr(t)?t:t[Wi]}function eM(n){return(n[Ge]&4)===4}function ff(n){return(n[Ge]&128)===128}function tM(n){return ji(n[yn])}function ws(n,e){return e==null?null:n[e]}function Cy(n){n[vs]=0}function Dy(n){n[Ge]&1024||(n[Ge]|=1024,ff(n)&&Zo(n))}function nM(n,e){for(;n>0;)e=e[Is],n--;return e}function Ql(n){return!!(n[Ge]&9216||n[Jn]?.dirty)}function vh(n){n[zi].changeDetectionScheduler?.notify(8),n[Ge]&64&&(n[Ge]|=1024),Ql(n)&&Zo(n)}function Zo(n){n[zi].changeDetectionScheduler?.notify(0);let e=Xr(n);for(;e!==null&&!(e[Ge]&8192||(e[Ge]|=8192,!ff(e)));)e=Xr(e)}function Iy(n,e){if(As(n))throw new rt(911,!1);n[mr]===null&&(n[mr]=[]),n[mr].push(e)}function iM(n,e){if(n[mr]===null)return;let t=n[mr].indexOf(e);t!==-1&&n[mr].splice(t,1)}function Xr(n){let e=n[yn];return ji(e)?e[yn]:e}function pf(n){return n[Rl]??=[]}function mf(n){return n.cleanup??=[]}function rM(n,e,t,i){let r=pf(e);r.push(t),n.firstCreatePass&&mf(n).push(i,r.length-1)}var Ke={lFrame:Uy(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var xh=!1;function sM(){return Ke.lFrame.elementDepthCount}function oM(){Ke.lFrame.elementDepthCount++}function aM(){Ke.lFrame.elementDepthCount--}function Ay(){return Ke.bindingsEnabled}function lM(){return Ke.skipHydrationRootTNode!==null}function cM(n){return Ke.skipHydrationRootTNode===n}function uM(){Ke.skipHydrationRootTNode=null}function ht(){return Ke.lFrame.lView}function Rn(){return Ke.lFrame.tView}function Oe(n){return Ke.lFrame.contextLView=n,n[Xt]}function ke(n){return Ke.lFrame.contextLView=null,n}function qi(){let n=Ry();for(;n!==null&&n.type===64;)n=n.parent;return n}function Ry(){return Ke.lFrame.currentTNode}function dM(){let n=Ke.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function Rs(n,e){let t=Ke.lFrame;t.currentTNode=n,t.isParent=e}function Ny(){return Ke.lFrame.isParent}function hM(){Ke.lFrame.isParent=!1}function Py(){return Ke.lFrame.contextLView}function Ly(){return xh}function Ll(n){let e=xh;return xh=n,e}function fM(){return Ke.lFrame.bindingIndex}function pM(n){return Ke.lFrame.bindingIndex=n}function ec(){return Ke.lFrame.bindingIndex++}function gf(n){let e=Ke.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function mM(){return Ke.lFrame.inI18n}function gM(n,e){let t=Ke.lFrame;t.bindingIndex=t.bindingRootIndex=n,bh(e)}function yM(){return Ke.lFrame.currentDirectiveIndex}function bh(n){Ke.lFrame.currentDirectiveIndex=n}function _M(n){let e=Ke.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function Fy(){return Ke.lFrame.currentQueryIndex}function yf(n){Ke.lFrame.currentQueryIndex=n}function vM(n){let e=n[$e];return e.type===2?e.declTNode:e.type===1?n[hi]:null}function Oy(n,e,t){if(t&Qe.SkipSelf){let r=e,s=n;for(;r=r.parent,r===null&&!(t&Qe.Host);)if(r=vM(s),r===null||(s=s[Is],r.type&10))break;if(r===null)return!1;e=r,n=s}let i=Ke.lFrame=ky();return i.currentTNode=e,i.lView=n,!0}function _f(n){let e=ky(),t=n[$e];Ke.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function ky(){let n=Ke.lFrame,e=n===null?null:n.child;return e===null?Uy(n):e}function Uy(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function By(){let n=Ke.lFrame;return Ke.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var Vy=By;function vf(){let n=By();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function xM(n){return(Ke.lFrame.contextLView=nM(n,Ke.lFrame.contextLView))[Xt]}function Ri(){return Ke.lFrame.selectedIndex}function Yr(n){Ke.lFrame.selectedIndex=n}function bM(){let n=Ke.lFrame;return hf(n.tView,n.selectedIndex)}function Hy(){return Ke.lFrame.currentNamespace}var zy=!0;function xf(){return zy}function bf(n){zy=n}function MM(n,e,t){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:s}=e.type.prototype;if(i){let o=Xb(e);(t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o)}r&&(t.preOrderHooks??=[]).push(0-n,r),s&&((t.preOrderHooks??=[]).push(n,s),(t.preOrderCheckHooks??=[]).push(n,s))}function Gy(n,e){for(let t=e.directiveStart,i=e.directiveEnd;t<i;t++){let s=n.data[t].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:u}=s;o&&(n.contentHooks??=[]).push(-t,o),a&&((n.contentHooks??=[]).push(t,a),(n.contentCheckHooks??=[]).push(t,a)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),u!=null&&(n.destroyHooks??=[]).push(t,u)}}function bl(n,e,t){Wy(n,e,3,t)}function Ml(n,e,t,i){(n[Ge]&3)===t&&Wy(n,e,t,i)}function ih(n,e){let t=n[Ge];(t&3)===e&&(t&=16383,t+=1,n[Ge]=t)}function Wy(n,e,t,i){let r=i!==void 0?n[vs]&65535:0,s=i??-1,o=e.length-1,a=0;for(let l=r;l<o;l++)if(typeof e[l+1]=="number"){if(a=e[l],i!=null&&a>=i)break}else e[l]<0&&(n[vs]+=65536),(a<s||s==-1)&&(SM(n,t,e,l),n[vs]=(n[vs]&4294901760)+l+2),l++}function Cg(n,e){wt(4,n,e);let t=Ye(null);try{e.call(n)}finally{Ye(t),wt(5,n,e)}}function SM(n,e,t,i){let r=t[i]<0,s=t[i+1],o=r?-t[i]:t[i],a=n[o];r?n[Ge]>>14<n[vs]>>16&&(n[Ge]&3)===e&&(n[Ge]+=16384,Cg(a,s)):Cg(a,s)}var bs=-1,Vo=class{factory;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,i){this.factory=e,this.canSeeViewProviders=t,this.injectImpl=i}};function EM(n){return(n.flags&8)!==0}function wM(n){return(n.flags&16)!==0}function TM(n,e,t){let i=0;for(;i<t.length;){let r=t[i];if(typeof r=="number"){if(r!==0)break;i++;let s=t[i++],o=t[i++],a=t[i++];n.setAttribute(e,o,a,s)}else{let s=r,o=t[++i];DM(s)?n.setProperty(e,s,o):n.setAttribute(e,s,o),i++}}return i}function CM(n){return n===3||n===4||n===6}function DM(n){return n.charCodeAt(0)===64}function Mf(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let i=0;i<e.length;i++){let r=e[i];typeof r=="number"?t=r:t===0||(t===-1||t===2?Dg(n,t,r,null,e[++i]):Dg(n,t,r,null,null))}}return n}function Dg(n,e,t,i,r){let s=0,o=n.length;if(e===-1)o=-1;else for(;s<n.length;){let a=n[s++];if(typeof a=="number"){if(a===e){o=-1;break}else if(a>e){o=s-1;break}}}for(;s<n.length;){let a=n[s];if(typeof a=="number")break;if(a===t){r!==null&&(n[s+1]=r);return}s++,r!==null&&s++}o!==-1&&(n.splice(o,0,e),s=o+1),n.splice(s++,0,t),r!==null&&n.splice(s++,0,r)}function jy(n){return n!==bs}function Fl(n){return n&32767}function IM(n){return n>>16}function Ol(n,e){let t=IM(n),i=e;for(;t>0;)i=i[Is],t--;return i}var Mh=!0;function Ig(n){let e=Mh;return Mh=n,e}var AM=256,$y=AM-1,qy=5,RM=0,Ti={};function NM(n,e,t){let i;typeof t=="string"?i=t.charCodeAt(0)||0:t.hasOwnProperty(Po)&&(i=t[Po]),i==null&&(i=t[Po]=RM++);let r=i&$y,s=1<<r;e.data[n+(r>>qy)]|=s}function Xy(n,e){let t=Yy(n,e);if(t!==-1)return t;let i=e[$e];i.firstCreatePass&&(n.injectorIndex=e.length,rh(i.data,n),rh(e,null),rh(i.blueprint,null));let r=Sf(n,e),s=n.injectorIndex;if(jy(r)){let o=Fl(r),a=Ol(r,e),l=a[$e].data;for(let c=0;c<8;c++)e[s+c]=a[o+c]|l[o+c]}return e[s+8]=r,s}function rh(n,e){n.push(0,0,0,0,0,0,0,0,e)}function Yy(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function Sf(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,i=null,r=e;for(;r!==null;){if(i=e0(r),i===null)return bs;if(t++,r=r[Is],i.injectorIndex!==-1)return i.injectorIndex|t<<16}return bs}function PM(n,e,t){NM(n,e,t)}function Zy(n,e,t){if(t&Qe.Optional||n!==void 0)return n;of(e,"NodeInjector")}function Jy(n,e,t,i){if(t&Qe.Optional&&i===void 0&&(i=null),(t&(Qe.Self|Qe.Host))===0){let r=n[Ss],s=Yn(void 0);try{return r?r.get(e,i,t&Qe.Optional):cy(e,i,t&Qe.Optional)}finally{Yn(s)}}return Zy(i,e,t)}function Ky(n,e,t,i=Qe.Default,r){if(n!==null){if(e[Ge]&2048&&!(i&Qe.Self)){let o=kM(n,e,t,i,Ti);if(o!==Ti)return o}let s=Qy(n,e,t,i,Ti);if(s!==Ti)return s}return Jy(e,t,i,r)}function Qy(n,e,t,i,r){let s=FM(t);if(typeof s=="function"){if(!Oy(e,n,i))return i&Qe.Host?Zy(r,t,i):Jy(e,t,i,r);try{let o;if(o=s(i),o==null&&!(i&Qe.Optional))of(t);else return o}finally{Vy()}}else if(typeof s=="number"){let o=null,a=Yy(n,e),l=bs,c=i&Qe.Host?e[Ci][hi]:null;for((a===-1||i&Qe.SkipSelf)&&(l=a===-1?Sf(n,e):e[a+8],l===bs||!Rg(i,!1)?a=-1:(o=e[$e],a=Fl(l),e=Ol(l,e)));a!==-1;){let u=e[$e];if(Ag(s,a,u.data)){let d=LM(a,e,t,o,i,c);if(d!==Ti)return d}l=e[a+8],l!==bs&&Rg(i,e[$e].data[a+8]===c)&&Ag(s,a,e)?(o=u,a=Fl(l),e=Ol(l,e)):a=-1}}return r}function LM(n,e,t,i,r,s){let o=e[$e],a=o.data[n+8],l=i==null?Yo(a)&&Mh:i!=o&&(a.type&3)!==0,c=r&Qe.Host&&s===a,u=Sl(a,o,t,l,c);return u!==null?kl(e,o,u,a,r):Ti}function Sl(n,e,t,i,r){let s=n.providerIndexes,o=e.data,a=s&1048575,l=n.directiveStart,c=n.directiveEnd,u=s>>20,d=i?a:a+u,f=r?a+u:c;for(let h=d;h<f;h++){let p=o[h];if(h<l&&t===p||h>=l&&p.type===t)return h}if(r){let h=o[l];if(h&&Kr(h)&&h.type===t)return l}return null}function kl(n,e,t,i,r){let s=n[t],o=e.data;if(s instanceof Vo){let a=s;a.resolving&&ay(vb(o[t]));let l=Ig(a.canSeeViewProviders);a.resolving=!0;let c,u=a.injectImpl?Yn(a.injectImpl):null,d=Oy(n,i,Qe.Default);try{s=n[t]=a.factory(void 0,r,o,n,i),e.firstCreatePass&&t>=i.directiveStart&&MM(t,o[t],e)}finally{u!==null&&Yn(u),Ig(l),a.resolving=!1,Vy()}}return s}function FM(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=n.hasOwnProperty(Po)?n[Po]:void 0;return typeof e=="number"?e>=0?e&$y:OM:e}function Ag(n,e,t){let i=1<<n;return!!(t[e+(n>>qy)]&i)}function Rg(n,e){return!(n&Qe.Self)&&!(n&Qe.Host&&e)}var Wr=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,i){return Ky(this._tNode,this._lView,e,Zl(i),t)}};function OM(){return new Wr(qi(),ht())}function kM(n,e,t,i,r){let s=n,o=e;for(;s!==null&&o!==null&&o[Ge]&2048&&!Pl(o);){let a=Qy(s,o,t,i|Qe.Self,Ti);if(a!==Ti)return a;let l=s.parent;if(!l){let c=o[_y];if(c){let u=c.get(t,Ti,i);if(u!==Ti)return u}l=e0(o),o=o[Is]}s=l}return r}function e0(n){let e=n[$e],t=e.type;return t===2?e.declTNode:t===1?n[hi]:null}function Ng(n,e=null,t=null,i){let r=UM(n,e,t,i);return r.resolveInjectorInitializers(),r}function UM(n,e=null,t=null,i,r=new Set){let s=[t||kn,Ob(n)];return i=i||(typeof n=="object"?void 0:Zn(n)),new ko(s,e||uf(),i||null,r)}var Ts=class n{static THROW_IF_NOT_FOUND=zr;static NULL=new Al;static create(e,t){if(Array.isArray(e))return Ng({name:""},t,e,"");{let i=e.name??"";return Ng({name:i},e.parent,e.providers,i)}}static \u0275prov=Pt({token:n,providedIn:"any",factory:()=>gt(dy)});static __NG_ELEMENT_ID__=-1};var BM=new ut("");BM.__NG_ELEMENT_ID__=n=>{let e=qi();if(e===null)throw new rt(204,!1);if(e.type&2)return e.value;if(n&Qe.Optional)return null;throw new rt(204,!1)};var t0=!1,tc=(()=>{class n{static __NG_ELEMENT_ID__=VM;static __NG_ENV_ID__=t=>t}return n})(),Ul=class extends tc{_lView;constructor(e){super(),this._lView=e}onDestroy(e){let t=this._lView;return As(t)?(e(),()=>{}):(Iy(t,e),()=>iM(t,e))}};function VM(){return new Ul(ht())}var Zr=class{},Ef=new ut("",{providedIn:"root",factory:()=>!1});var n0=new ut(""),wf=new ut(""),nc=(()=>{class n{taskId=0;pendingTasks=new Set;get _hasPendingTasks(){return this.hasPendingTasks.value}hasPendingTasks=new Io(!1);add(){this._hasPendingTasks||this.hasPendingTasks.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.pendingTasks.size===0&&this._hasPendingTasks&&this.hasPendingTasks.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this._hasPendingTasks&&this.hasPendingTasks.next(!1)}static \u0275prov=Pt({token:n,providedIn:"root",factory:()=>new n})}return n})();var Sh=class extends fr{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,yy()&&(this.destroyRef=et(tc,{optional:!0})??void 0,this.pendingTasks=et(nc,{optional:!0})??void 0)}emit(e){let t=Ye(null);try{super.next(e)}finally{Ye(t)}}subscribe(e,t,i){let r=e,s=t||(()=>null),o=i;if(e&&typeof e=="object"){let l=e;r=l.next?.bind(l),s=l.error?.bind(l),o=l.complete?.bind(l)}this.__isAsync&&(s=this.wrapInTimeout(s),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let a=super.subscribe({next:r,error:s,complete:o});return e instanceof Sn&&e.add(a),a}wrapInTimeout(e){return t=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},pr=Sh;function Ho(...n){}function i0(n){let e,t;function i(){n=Ho;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),i()})),()=>i()}function Pg(n){return queueMicrotask(()=>n()),()=>{n=Ho}}var Tf="isAngularZone",Bl=Tf+"_ID",HM=0,gn=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new pr(!1);onMicrotaskEmpty=new pr(!1);onStable=new pr(!1);onError=new pr(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:s=t0}=e;if(typeof Zone>"u")throw new rt(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=s,WM(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(Tf)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new rt(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new rt(909,!1)}run(e,t,i){return this._inner.run(e,t,i)}runTask(e,t,i,r){let s=this._inner,o=s.scheduleEventTask("NgZoneEvent: "+r,e,zM,Ho,Ho);try{return s.runTask(o,t,i)}finally{s.cancelTask(o)}}runGuarded(e,t,i){return this._inner.runGuarded(e,t,i)}runOutsideAngular(e){return this._outer.run(e)}},zM={};function Cf(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function GM(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){i0(()=>{n.callbackScheduled=!1,Eh(n),n.isCheckStableRunning=!0,Cf(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),Eh(n)}function WM(n){let e=()=>{GM(n)},t=HM++;n._inner=n._inner.fork({name:"angular",properties:{[Tf]:!0,[Bl]:t,[Bl+t]:!0},onInvokeTask:(i,r,s,o,a,l)=>{if(jM(l))return i.invokeTask(s,o,a,l);try{return Lg(n),i.invokeTask(s,o,a,l)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),Fg(n)}},onInvoke:(i,r,s,o,a,l,c)=>{try{return Lg(n),i.invoke(s,o,a,l,c)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!$M(l)&&e(),Fg(n)}},onHasTask:(i,r,s,o)=>{i.hasTask(s,o),r===s&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,Eh(n),Cf(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(i,r,s,o)=>(i.handleError(s,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function Eh(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function Lg(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function Fg(n){n._nesting--,Cf(n)}var Vl=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new pr;onMicrotaskEmpty=new pr;onStable=new pr;onError=new pr;run(e,t,i){return e.apply(t,i)}runGuarded(e,t,i){return e.apply(t,i)}runOutsideAngular(e){return e()}runTask(e,t,i,r){return e.apply(t,i)}};function jM(n){return r0(n,"__ignore_ng_zone__")}function $M(n){return r0(n,"__scheduler_tick__")}function r0(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Ii=class{_console=console;handleError(e){this._console.error("ERROR",e)}},qM=new ut("",{providedIn:"root",factory:()=>{let n=et(gn),e=et(Ii);return t=>n.runOutsideAngular(()=>e.handleError(t))}}),wh=class{destroyed=!1;listeners=null;errorHandler=et(Ii,{optional:!0});destroyRef=et(tc);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(e){if(this.destroyed)throw new rt(953,!1);return(this.listeners??=[]).push(e),{unsubscribe:()=>{let t=this.listeners?.indexOf(e);t!==void 0&&t!==-1&&this.listeners?.splice(t,1)}}}emit(e){if(this.destroyed){console.warn(ty(953,!1));return}if(this.listeners===null)return;let t=Ye(null);try{for(let i of this.listeners)try{i(e)}catch(r){this.errorHandler?.handleError(r)}}finally{Ye(t)}}};function ic(n){return new wh}function XM(){return Ns(qi(),ht())}function Ns(n,e){return new Jo($i(n,e))}var Jo=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=XM}return n})();function YM(n){return n instanceof Jo?n.nativeElement:n}function xt(n,e){let t=Vd(n,e?.equal),i=t[wi];return t.set=r=>hl(i,r),t.update=r=>Hd(i,r),t.asReadonly=ZM.bind(t),t}function ZM(){let n=this[wi];if(n.readonlyFn===void 0){let e=()=>this();e[wi]=n,n.readonlyFn=e}return n.readonlyFn}function JM(){return this._results[Symbol.iterator]()}var Th=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new fr}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let i=Ab(e);(this._changesDetected=!Ib(this._results,i,t))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=JM};function s0(n){return(n.flags&128)===128}var o0=(function(n){return n[n.OnPush=0]="OnPush",n[n.Default=1]="Default",n})(o0||{}),a0=new Map,KM=0;function QM(){return KM++}function eS(n){a0.set(n[Kl],n)}function Ch(n){a0.delete(n[Kl])}var Og="__ngContext__";function Ko(n,e){Gr(e)?(n[Og]=e[Kl],eS(e)):n[Og]=e}function l0(n){return u0(n[Bo])}function c0(n){return u0(n[di])}function u0(n){for(;n!==null&&!ji(n);)n=n[di];return n}var Dh;function d0(n){Dh=n}function tS(){if(Dh!==void 0)return Dh;if(typeof document<"u")return document;throw new rt(210,!1)}var Df=new ut("",{providedIn:"root",factory:()=>nS}),nS="ng",If=new ut(""),Qo=new ut("",{providedIn:"platform",factory:()=>"unknown"});var Af=new ut("",{providedIn:"root",factory:()=>tS().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var iS="h",rS="b";var h0=!1,sS=new ut("",{providedIn:"root",factory:()=>h0});var f0=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(f0||{}),rc=new ut(""),kg=new Set;function ea(n){kg.has(n)||(kg.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var p0=(()=>{class n{view;node;constructor(t,i){this.view=t,this.node=i}static __NG_ELEMENT_ID__=oS}return n})();function oS(){return new p0(ht(),qi())}var aS=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=Pt({token:n,providedIn:"root",factory:()=>new n})}return n})();var lS=(n,e,t,i)=>{};function cS(n,e,t,i){lS(n,e,t,i)}var uS=()=>null;function m0(n,e,t=!1){return uS(n,e,t)}function g0(n,e){let t=n.contentQueries;if(t!==null){let i=Ye(null);try{for(let r=0;r<t.length;r+=2){let s=t[r],o=t[r+1];if(o!==-1){let a=n.data[o];yf(s),a.contentQueries(2,e[o],o)}}}finally{Ye(i)}}}function Ih(n,e,t){yf(0);let i=Ye(null);try{e(n,t)}finally{Ye(i)}}function y0(n,e,t){if(xy(e)){let i=Ye(null);try{let r=e.directiveStart,s=e.directiveEnd;for(let o=r;o<s;o++){let a=n.data[o];if(a.contentQueries){let l=t[o];a.contentQueries(1,l,o)}}}finally{Ye(i)}}}var Ai=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n})(Ai||{});var Hl=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${ey})`}};function Rf(n){return n instanceof Hl?n.changingThisBreaksApplicationSecurity:n}function dS(n,e){let t=hS(n);if(t!=null&&t!==e){if(t==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${t} (see ${ey})`)}return t===e}function hS(n){return n instanceof Hl&&n.getTypeName()||null}var fS=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function pS(n){return n=String(n),n.match(fS)?n:"unsafe:"+n}function mS(n,e){return n.createText(e)}function gS(n,e,t){n.setValue(e,t)}function _0(n,e,t){return n.createElement(e,t)}function zl(n,e,t,i,r){n.insertBefore(e,t,i,r)}function v0(n,e,t){n.appendChild(e,t)}function Ug(n,e,t,i,r){i!==null?zl(n,e,t,i,r):v0(n,e,t)}function yS(n,e,t){n.removeChild(null,e,t)}function _S(n,e,t){n.setAttribute(e,"style",t)}function vS(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function x0(n,e,t){let{mergedAttrs:i,classes:r,styles:s}=t;i!==null&&TM(n,e,i),r!==null&&vS(n,e,r),s!==null&&_S(n,e,s)}var b0=(function(n){return n[n.NONE=0]="NONE",n[n.HTML=1]="HTML",n[n.STYLE=2]="STYLE",n[n.SCRIPT=3]="SCRIPT",n[n.URL=4]="URL",n[n.RESOURCE_URL=5]="RESOURCE_URL",n[n.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",n})(b0||{});function Xi(n){let e=xS();return e?e.sanitize(b0.URL,n)||"":dS(n,"URL")?Rf(n):pS(Lo(n))}function xS(){let n=ht();return n&&n[zi].sanitizer}function sc(n){return n.ownerDocument.defaultView}function bS(n,e,t){let i=n.length;for(;;){let r=n.indexOf(e,t);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let s=e.length;if(r+s===i||n.charCodeAt(r+s)<=32)return r}t=r+1}}var M0="ng-template";function MS(n,e,t,i){let r=0;if(i){for(;r<e.length&&typeof e[r]=="string";r+=2)if(e[r]==="class"&&bS(e[r+1].toLowerCase(),t,0)!==-1)return!0}else if(Nf(n))return!1;if(r=e.indexOf(1,r),r>-1){let s;for(;++r<e.length&&typeof(s=e[r])=="string";)if(s.toLowerCase()===t)return!0}return!1}function Nf(n){return n.type===4&&n.value!==M0}function SS(n,e,t){let i=n.type===4&&!t?M0:n.value;return e===i}function ES(n,e,t){let i=4,r=n.attrs,s=r!==null?CS(r):0,o=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!o&&!li(i)&&!li(l))return!1;if(o&&li(l))continue;o=!1,i=l|i&1;continue}if(!o)if(i&4){if(i=2|i&1,l!==""&&!SS(n,l,t)||l===""&&e.length===1){if(li(i))return!1;o=!0}}else if(i&8){if(r===null||!MS(n,r,l,t)){if(li(i))return!1;o=!0}}else{let c=e[++a],u=wS(l,r,Nf(n),t);if(u===-1){if(li(i))return!1;o=!0;continue}if(c!==""){let d;if(u>s?d="":d=r[u+1].toLowerCase(),i&2&&c!==d){if(li(i))return!1;o=!0}}}}return li(i)||o}function li(n){return(n&1)===0}function wS(n,e,t,i){if(e===null)return-1;let r=0;if(i||!t){let s=!1;for(;r<e.length;){let o=e[r];if(o===n)return r;if(o===3||o===6)s=!0;else if(o===1||o===2){let a=e[++r];for(;typeof a=="string";)a=e[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=s?1:2}return-1}else return DS(e,n)}function TS(n,e,t=!1){for(let i=0;i<e.length;i++)if(ES(n,e[i],t))return!0;return!1}function CS(n){for(let e=0;e<n.length;e++){let t=n[e];if(CM(t))return e}return n.length}function DS(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let i=n[t];if(typeof i=="number")return-1;if(i===e)return t;t++}return-1}function Bg(n,e){return n?":not("+e.trim()+")":e}function IS(n){let e=n[0],t=1,i=2,r="",s=!1;for(;t<n.length;){let o=n[t];if(typeof o=="string")if(i&2){let a=n[++t];r+="["+o+(a.length>0?'="'+a+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!li(o)&&(e+=Bg(s,r),r=""),i=o,s=s||!li(i);t++}return r!==""&&(e+=Bg(s,r)),e}function AS(n){return n.map(IS).join(",")}function RS(n){let e=[],t=[],i=1,r=2;for(;i<n.length;){let s=n[i];if(typeof s=="string")r===2?s!==""&&e.push(s,n[++i]):r===8&&t.push(s);else{if(!li(r))break;r=s}i++}return t.length&&e.push(1,...t),e}var fi={};function Pf(n,e,t,i,r,s,o,a,l,c,u){let d=En+i,f=d+r,h=NS(d,f),p=typeof c=="function"?c():c;return h[$e]={type:n,blueprint:h,template:t,queries:null,viewQuery:a,declTNode:e,data:h.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:f,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof s=="function"?s():s,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:l,consts:p,incompleteFirstPass:!1,ssrId:u}}function NS(n,e){let t=[];for(let i=0;i<e;i++)t.push(i<n?null:fi);return t}function PS(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=Pf(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function Lf(n,e,t,i,r,s,o,a,l,c,u){let d=e.blueprint.slice();return d[Wi]=r,d[Ge]=i|4|128|8|64|1024,(c!==null||n&&n[Ge]&2048)&&(d[Ge]|=2048),Cy(d),d[yn]=d[Is]=n,d[Xt]=t,d[zi]=o||n&&n[zi],d[_n]=a||n&&n[_n],d[Ss]=l||n&&n[Ss]||null,d[hi]=s,d[Kl]=QM(),d[Uo]=u,d[_y]=c,d[Ci]=e.type==2?n[Ci]:d,d}function LS(n,e,t){let i=$i(e,n),r=PS(t),s=n[zi].rendererFactory,o=Ff(n,Lf(n,r,null,S0(t),i,e,null,s.createRenderer(i,t),null,null,null));return n[e.index]=o}function S0(n){let e=16;return n.signals?e=4096:n.onPush&&(e=64),e}function E0(n,e,t,i){if(t===0)return-1;let r=e.length;for(let s=0;s<t;s++)e.push(i),n.blueprint.push(i),n.data.push(null);return r}function Ff(n,e){return n[Bo]?n[wg][di]=e:n[Bo]=e,n[wg]=e,e}function X(n=1){w0(Rn(),ht(),Ri()+n,!1)}function w0(n,e,t,i){if(!i)if((e[Ge]&3)===3){let s=n.preOrderCheckHooks;s!==null&&bl(e,s,t)}else{let s=n.preOrderHooks;s!==null&&Ml(e,s,0,t)}Yr(t)}var oc=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(oc||{});function Ah(n,e,t,i){let r=Ye(null);try{let[s,o,a]=n.inputs[t],l=null;(o&oc.SignalBased)!==0&&(l=e[s][wi]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):a!==null&&(i=a.call(e,i)),n.setInput!==null?n.setInput(e,l,i,t,s):by(e,l,s,i)}finally{Ye(r)}}function T0(n,e,t,i,r){let s=Ri(),o=i&2;try{Yr(-1),o&&e.length>En&&w0(n,e,En,!1),wt(o?2:0,r),t(i,r)}finally{Yr(s),wt(o?3:1,r)}}function Of(n,e,t){HS(n,e,t),(t.flags&64)===64&&zS(n,e,t)}function C0(n,e,t=$i){let i=e.localNames;if(i!==null){let r=e.index+1;for(let s=0;s<i.length;s+=2){let o=i[s+1],a=o===-1?t(e,n):n[o];n[r++]=a}}}function FS(n,e,t,i){let s=i.get(sS,h0)||t===Ai.ShadowDom,o=n.selectRootElement(e,s);if(o?.tagName?.toLowerCase()==="script")throw new rt(905,!1);return OS(o),o}function OS(n){kS(n)}var kS=()=>null;function US(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function BS(n,e,t,i,r,s,o,a){if(!a&&kf(e,n,t,i,r)){Yo(e)&&VS(t,e.index);return}if(e.type&3){let l=$i(e,t);i=US(i),r=o!=null?o(r,e.value||"",i):r,s.setProperty(l,i,r)}else e.type&12}function VS(n,e){let t=yr(e,n);t[Ge]&16||(t[Ge]|=64)}function HS(n,e,t){let i=t.directiveStart,r=t.directiveEnd;Yo(t)&&LS(e,t,n.data[i+t.componentOffset]),n.firstCreatePass||Xy(t,e);let s=t.initialInputs;for(let o=i;o<r;o++){let a=n.data[o],l=kl(e,n,o,t);if(Ko(l,e),s!==null&&WS(e,o-i,l,a,t,s),Kr(a)){let c=yr(t.index,e);c[Xt]=kl(e,n,o,t)}}}function zS(n,e,t){let i=t.directiveStart,r=t.directiveEnd,s=t.index,o=yM();try{Yr(s);for(let a=i;a<r;a++){let l=n.data[a],c=e[a];bh(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&GS(l,c)}}finally{Yr(-1),bh(o)}}function GS(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function D0(n,e){let t=n.directiveRegistry,i=null;if(t)for(let r=0;r<t.length;r++){let s=t[r];TS(e,s.selectors,!1)&&(i??=[],Kr(s)?i.unshift(s):i.push(s))}return i}function WS(n,e,t,i,r,s){let o=s[e];if(o!==null)for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];Ah(i,t,l,c)}}function jS(n,e){let t=n[Ss],i=t?t.get(Ii,null):null;i&&i.handleError(e)}function kf(n,e,t,i,r){let s=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],a=!1;if(o)for(let l=0;l<o.length;l+=2){let c=o[l],u=o[l+1],d=e.data[c];Ah(d,t[c],u,r),a=!0}if(s)for(let l of s){let c=t[l],u=e.data[l];Ah(u,c,i,r),a=!0}return a}function $S(n,e){let t=yr(e,n),i=t[$e];qS(i,t);let r=t[Wi];r!==null&&t[Uo]===null&&(t[Uo]=m0(r,t[Ss])),wt(18),Uf(i,t,t[Xt]),wt(19,t[Xt])}function qS(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function Uf(n,e,t){_f(e);try{let i=n.viewQuery;i!==null&&Ih(1,i,t);let r=n.template;r!==null&&T0(n,e,r,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[Gi]?.finishViewCreation(n),n.staticContentQueries&&g0(n,e),n.staticViewQueries&&Ih(2,n.viewQuery,t);let s=n.components;s!==null&&XS(e,s)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{e[Ge]&=-5,vf()}}function XS(n,e){for(let t=0;t<e.length;t++)$S(n,e[t])}function ac(n,e,t,i){let r=Ye(null);try{let s=e.tView,a=n[Ge]&4096?4096:16,l=Lf(n,s,t,a,null,e,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=n[e.index];l[jr]=c;let u=n[Gi];return u!==null&&(l[Gi]=u.createEmbeddedView(s)),Uf(s,l,t),l}finally{Ye(r)}}function zo(n,e){return!e||e.firstChild===null||s0(n)}var YS;function Bf(n,e){return YS(n,e)}var _r=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(_r||{});function I0(n){return(n.flags&32)===32}function xs(n,e,t,i,r){if(i!=null){let s,o=!1;ji(i)?s=i:Gr(i)&&(o=!0,i=i[Wi]);let a=Di(i);n===0&&t!==null?r==null?v0(e,t,a):zl(e,t,a,r||null,!0):n===1&&t!==null?zl(e,t,a,r||null,!0):n===2?yS(e,a,o):n===3&&e.destroyNode(a),s!=null&&aE(e,n,s,t,r)}}function ZS(n,e){A0(n,e),e[Wi]=null,e[hi]=null}function JS(n,e,t,i,r,s){i[Wi]=r,i[hi]=e,cc(n,i,t,1,r,s)}function A0(n,e){e[zi].changeDetectionScheduler?.notify(9),cc(n,e,e[_n],2,null,null)}function KS(n){let e=n[Bo];if(!e)return sh(n[$e],n);for(;e;){let t=null;if(Gr(e))t=e[Bo];else{let i=e[mn];i&&(t=i)}if(!t){for(;e&&!e[di]&&e!==n;)Gr(e)&&sh(e[$e],e),e=e[yn];e===null&&(e=n),Gr(e)&&sh(e[$e],e),t=e&&e[di]}e=t}}function Vf(n,e){let t=n[Es],i=t.indexOf(e);t.splice(i,1)}function lc(n,e){if(As(e))return;let t=e[_n];t.destroyNode&&cc(n,e,t,3,null,null),KS(e)}function sh(n,e){if(As(e))return;let t=Ye(null);try{e[Ge]&=-129,e[Ge]|=256,e[Jn]&&To(e[Jn]),eE(n,e),QS(n,e),e[$e].type===1&&e[_n].destroy();let i=e[jr];if(i!==null&&ji(e[yn])){i!==e[yn]&&Vf(i,e);let r=e[Gi];r!==null&&r.detachView(n)}Ch(e)}finally{Ye(t)}}function QS(n,e){let t=n.cleanup,i=e[Rl];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]=="string"){let a=t[o+3];a>=0?i[a]():i[-a].unsubscribe(),o+=2}else{let a=i[t[o+1]];t[o].call(a)}i!==null&&(e[Rl]=null);let r=e[mr];if(r!==null){e[mr]=null;for(let o=0;o<r.length;o++){let a=r[o];a()}}let s=e[$r];if(s!==null){e[$r]=null;for(let o of s)o.destroy()}}function eE(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let i=0;i<t.length;i+=2){let r=e[t[i]];if(!(r instanceof Vo)){let s=t[i+1];if(Array.isArray(s))for(let o=0;o<s.length;o+=2){let a=r[s[o]],l=s[o+1];wt(4,a,l);try{l.call(a)}finally{wt(5,a,l)}}else{wt(4,r,s);try{s.call(r)}finally{wt(5,r,s)}}}}}function tE(n,e,t){return nE(n,e.parent,t)}function nE(n,e,t){let i=e;for(;i!==null&&i.type&168;)e=i,i=e.parent;if(i===null)return t[Wi];if(Yo(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===Ai.None||r===Ai.Emulated)return null}return $i(i,t)}function iE(n,e,t){return sE(n,e,t)}function rE(n,e,t){return n.type&40?$i(n,t):null}var sE=rE,Vg;function Hf(n,e,t,i){let r=tE(n,i,e),s=e[_n],o=i.parent||e[hi],a=iE(o,i,e);if(r!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)Ug(s,r,t[l],a,!1);else Ug(s,r,t,a,!1);Vg!==void 0&&Vg(s,i,e,t,r)}function No(n,e){if(e!==null){let t=e.type;if(t&3)return $i(e,n);if(t&4)return Rh(-1,n[e.index]);if(t&8){let i=e.child;if(i!==null)return No(n,i);{let r=n[e.index];return ji(r)?Rh(-1,r):Di(r)}}else{if(t&128)return No(n,e.next);if(t&32)return Bf(e,n)()||Di(n[e.index]);{let i=R0(n,e);if(i!==null){if(Array.isArray(i))return i[0];let r=Xr(n[Ci]);return No(r,i)}else return No(n,e.next)}}}return null}function R0(n,e){if(e!==null){let i=n[Ci][hi],r=e.projection;return i.projection[r]}return null}function Rh(n,e){let t=mn+n+1;if(t<e.length){let i=e[t],r=i[$e].firstChild;if(r!==null)return No(i,r)}return e[qr]}function zf(n,e,t,i,r,s,o){for(;t!=null;){if(t.type===128){t=t.next;continue}let a=i[t.index],l=t.type;if(o&&e===0&&(a&&Ko(Di(a),i),t.flags|=2),!I0(t))if(l&8)zf(n,e,t.child,i,r,s,!1),xs(e,n,r,a,s);else if(l&32){let c=Bf(t,i),u;for(;u=c();)xs(e,n,r,u,s);xs(e,n,r,a,s)}else l&16?oE(n,e,i,t,r,s):xs(e,n,r,a,s);t=o?t.projectionNext:t.next}}function cc(n,e,t,i,r,s){zf(t,i,n.firstChild,e,r,s,!1)}function oE(n,e,t,i,r,s){let o=t[Ci],l=o[hi].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let u=l[c];xs(e,n,r,u,s)}else{let c=l,u=o[yn];s0(i)&&(c.flags|=128),zf(n,e,c,u,r,s,!0)}}function aE(n,e,t,i,r){let s=t[qr],o=Di(t);s!==o&&xs(e,n,i,s,r);for(let a=mn;a<t.length;a++){let l=t[a];cc(l[$e],l,n,e,i,s)}}function lE(n,e,t,i,r){if(e)r?n.addClass(t,i):n.removeClass(t,i);else{let s=i.indexOf("-")===-1?void 0:_r.DashCase;r==null?n.removeStyle(t,i,s):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),s|=_r.Important),n.setStyle(t,i,r,s))}}function Gl(n,e,t,i,r=!1){for(;t!==null;){if(t.type===128){t=r?t.projectionNext:t.next;continue}let s=e[t.index];s!==null&&i.push(Di(s)),ji(s)&&cE(s,i);let o=t.type;if(o&8)Gl(n,e,t.child,i);else if(o&32){let a=Bf(t,e),l;for(;l=a();)i.push(l)}else if(o&16){let a=R0(e,t);if(Array.isArray(a))i.push(...a);else{let l=Xr(e[Ci]);Gl(l[$e],l,a,i,!0)}}t=r?t.projectionNext:t.next}return i}function cE(n,e){for(let t=mn;t<n.length;t++){let i=n[t],r=i[$e].firstChild;r!==null&&Gl(i[$e],i,r,e)}n[qr]!==n[Wi]&&e.push(n[qr])}function N0(n){if(n[nh]!==null){for(let e of n[nh])e.impl.addSequence(e);n[nh].length=0}}var P0=[];function uE(n){return n[Jn]??dE(n)}function dE(n){let e=P0.pop()??Object.create(fE);return e.lView=n,e}function hE(n){n.lView[Jn]!==n&&(n.lView=null,P0.push(n))}var fE=Ot(It({},ps),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{Zo(n.lView)},consumerOnSignalRead(){this.lView[Jn]=this}});function pE(n){let e=n[Jn]??Object.create(mE);return e.lView=n,e}var mE=Ot(It({},ps),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=Xr(n.lView);for(;e&&!L0(e[$e]);)e=Xr(e);e&&Dy(e)},consumerOnSignalRead(){this.lView[Jn]=this}});function L0(n){return n.type!==2}function F0(n){if(n[$r]===null)return;let e=!0;for(;e;){let t=!1;for(let i of n[$r])i.dirty&&(t=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));e=t&&!!(n[Ge]&8192)}}var gE=100;function O0(n,e=!0,t=0){let r=n[zi].rendererFactory,s=!1;s||r.begin?.();try{yE(n,t)}catch(o){throw e&&jS(n,o),o}finally{s||r.end?.()}}function yE(n,e){let t=Ly();try{Ll(!0),Nh(n,e);let i=0;for(;Ql(n);){if(i===gE)throw new rt(103,!1);i++,Nh(n,1)}}finally{Ll(t)}}function _E(n,e,t,i){if(As(e))return;let r=e[Ge],s=!1,o=!1;_f(e);let a=!0,l=null,c=null;s||(L0(n)?(c=uE(e),l=wo(c)):Ld()===null?(a=!1,c=pE(e),l=wo(c)):e[Jn]&&(To(e[Jn]),e[Jn]=null));try{Cy(e),pM(n.bindingStartIndex),t!==null&&T0(n,e,t,2,i);let u=(r&3)===3;if(!s)if(u){let h=n.preOrderCheckHooks;h!==null&&bl(e,h,null)}else{let h=n.preOrderHooks;h!==null&&Ml(e,h,0,null),ih(e,0)}if(o||vE(e),F0(e),k0(e,0),n.contentQueries!==null&&g0(n,e),!s)if(u){let h=n.contentCheckHooks;h!==null&&bl(e,h)}else{let h=n.contentHooks;h!==null&&Ml(e,h,1),ih(e,1)}bE(n,e);let d=n.components;d!==null&&B0(e,d,0);let f=n.viewQuery;if(f!==null&&Ih(2,f,i),!s)if(u){let h=n.viewCheckHooks;h!==null&&bl(e,h)}else{let h=n.viewHooks;h!==null&&Ml(e,h,2),ih(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[th]){for(let h of e[th])h();e[th]=null}s||(N0(e),e[Ge]&=-73)}catch(u){throw s||Zo(e),u}finally{c!==null&&(ll(c,l),a&&hE(c)),vf()}}function k0(n,e){for(let t=l0(n);t!==null;t=c0(t))for(let i=mn;i<t.length;i++){let r=t[i];U0(r,e)}}function vE(n){for(let e=l0(n);e!==null;e=c0(e)){if(!(e[Ge]&2))continue;let t=e[Es];for(let i=0;i<t.length;i++){let r=t[i];Dy(r)}}}function xE(n,e,t){wt(18);let i=yr(e,n);U0(i,t),wt(19,i[Xt])}function U0(n,e){ff(n)&&Nh(n,e)}function Nh(n,e){let i=n[$e],r=n[Ge],s=n[Jn],o=!!(e===0&&r&16);if(o||=!!(r&64&&e===0),o||=!!(r&1024),o||=!!(s?.dirty&&cl(s)),o||=!1,s&&(s.dirty=!1),n[Ge]&=-9217,o)_E(i,n,i.template,n[Xt]);else if(r&8192){F0(n),k0(n,1);let a=i.components;a!==null&&B0(n,a,1),N0(n)}}function B0(n,e,t){for(let i=0;i<e.length;i++)xE(n,e[i],t)}function bE(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let i=0;i<t.length;i++){let r=t[i];if(r<0)Yr(~r);else{let s=r,o=t[++i],a=t[++i];gM(o,s);let l=e[s];wt(24,l),a(2,l),wt(25,l)}}}finally{Yr(-1)}}function Gf(n,e){let t=Ly()?64:1088;for(n[zi].changeDetectionScheduler?.notify(e);n;){n[Ge]|=t;let i=Xr(n);if(Pl(n)&&!i)return n;n=i}return null}function V0(n,e,t,i){return[n,!0,0,e,null,i,null,t,null,null]}function H0(n,e){let t=mn+e;if(t<n.length)return n[t]}function uc(n,e,t,i=!0){let r=e[$e];if(ME(r,e,n,t),i){let o=Rh(t,n),a=e[_n],l=a.parentNode(n[qr]);l!==null&&JS(r,n[hi],a,e,l,o)}let s=e[Uo];s!==null&&s.firstChild!==null&&(s.firstChild=null)}function z0(n,e){let t=Go(n,e);return t!==void 0&&lc(t[$e],t),t}function Go(n,e){if(n.length<=mn)return;let t=mn+e,i=n[t];if(i){let r=i[jr];r!==null&&r!==n&&Vf(r,i),e>0&&(n[t-1][di]=i[di]);let s=Dl(n,mn+e);ZS(i[$e],i);let o=s[Gi];o!==null&&o.detachView(s[$e]),i[yn]=null,i[di]=null,i[Ge]&=-129}return i}function ME(n,e,t,i){let r=mn+i,s=t.length;i>0&&(t[r-1][di]=e),i<s-mn?(e[di]=t[r],uy(t,mn+i,e)):(t.push(e),e[di]=null),e[yn]=t;let o=e[jr];o!==null&&t!==o&&G0(o,e);let a=e[Gi];a!==null&&a.insertView(n),vh(e),e[Ge]|=128}function G0(n,e){let t=n[Es],i=e[yn];if(Gr(i))n[Ge]|=2;else{let r=i[yn][Ci];e[Ci]!==r&&(n[Ge]|=2)}t===null?n[Es]=[e]:t.push(e)}var Wf=class{_lView;_cdRefInjectingView;notifyErrorHandler;_appRef=null;_attachedToViewContainer=!1;get rootNodes(){let e=this._lView,t=e[$e];return Gl(t,e,t.firstChild,[])}constructor(e,t,i=!0){this._lView=e,this._cdRefInjectingView=t,this.notifyErrorHandler=i}get context(){return this._lView[Xt]}set context(e){this._lView[Xt]=e}get destroyed(){return As(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[yn];if(ji(e)){let t=e[Nl],i=t?t.indexOf(this):-1;i>-1&&(Go(e,i),Dl(t,i))}this._attachedToViewContainer=!1}lc(this._lView[$e],this._lView)}onDestroy(e){Iy(this._lView,e)}markForCheck(){Gf(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Ge]&=-129}reattach(){vh(this._lView),this._lView[Ge]|=128}detectChanges(){this._lView[Ge]|=1024,O0(this._lView,this.notifyErrorHandler)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new rt(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=Pl(this._lView),t=this._lView[jr];t!==null&&!e&&Vf(t,this._lView),A0(this._lView[$e],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new rt(902,!1);this._appRef=e;let t=Pl(this._lView),i=this._lView[jr];i!==null&&!t&&G0(i,this._lView),vh(this._lView)}};var Wo=(()=>{class n{static __NG_ELEMENT_ID__=wE}return n})(),SE=Wo,EE=class extends SE{_declarationLView;_declarationTContainer;elementRef;constructor(e,t,i){super(),this._declarationLView=e,this._declarationTContainer=t,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,t){return this.createEmbeddedViewImpl(e,t)}createEmbeddedViewImpl(e,t,i){let r=ac(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:t,dehydratedView:i});return new Wf(r)}};function wE(){return jf(qi(),ht())}function jf(n,e){return n.type&4?new EE(e,n,Ns(n,e)):null}function dc(n,e,t,i,r){let s=n.data[e];if(s===null)s=TE(n,e,t,i,r),mM()&&(s.flags|=32);else if(s.type&64){s.type=t,s.value=i,s.attrs=r;let o=dM();s.injectorIndex=o===null?-1:o.injectorIndex}return Rs(s,!0),s}function TE(n,e,t,i,r){let s=Ry(),o=Ny(),a=o?s:s&&s.parent,l=n.data[e]=DE(n,a,t,e,i,r);return CE(n,l,s,o),l}function CE(n,e,t,i){n.firstChild===null&&(n.firstChild=e),t!==null&&(i?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function DE(n,e,t,i,r,s){let o=e?e.injectorIndex:-1,a=0;return lM()&&(a|=128),{type:t,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,namespace:Hy(),attrs:s,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var EL=new RegExp(`^(\\d+)*(${rS}|${iS})*(.*)`);var IE=()=>null;function jo(n,e){return IE(n,e)}var AE=class{},W0=class{},Ph=class{resolveComponentFactory(e){throw Error(`No component factory found for ${Zn(e)}.`)}},$f=class{static NULL=new Ph},Cs=class{};var RE=(()=>{class n{static \u0275prov=Pt({token:n,providedIn:"root",factory:()=>null})}return n})();var oh={},Lh=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,i){i=Zl(i);let r=this.injector.get(e,oh,i);return r!==oh||t===oh?r:this.parentInjector.get(e,t,i)}};function Hg(n,e,t){let i=t?n.styles:null,r=t?n.classes:null,s=0;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];if(typeof a=="number")s=a;else if(s==1)r=dh(r,a);else if(s==2){let l=a,c=e[++o];i=dh(i,l+": "+c+";")}}t?n.styles=i:n.stylesWithoutHost=i,t?n.classes=r:n.classesWithoutHost=r}function j0(n,e=Qe.Default){let t=ht();if(t===null)return gt(n,e);let i=qi();return Ky(i,t,ui(n),e)}function $0(n,e,t,i,r){let s=i===null?null:{"":-1},o=r(n,t);if(o!==null){let a,l=null,c=null,u=PE(o);u===null?a=o:[a,l,c]=u,OE(n,e,t,a,s,l,c)}s!==null&&i!==null&&NE(t,i,s)}function NE(n,e,t){let i=n.localNames=[];for(let r=0;r<e.length;r+=2){let s=t[e[r+1]];if(s==null)throw new rt(-301,!1);i.push(e[r],s)}}function PE(n){let e=null,t=!1;for(let o=0;o<n.length;o++){let a=n[o];if(o===0&&Kr(a)&&(e=a),a.findHostDirectiveDefs!==null){t=!0;break}}if(!t)return null;let i=null,r=null,s=null;for(let o of n)o.findHostDirectiveDefs!==null&&(i??=[],r??=new Map,s??=new Map,LE(o,i,s,r)),o===e&&(i??=[],i.push(o));return i!==null?(i.push(...e===null?n:n.slice(1)),[i,r,s]):null}function LE(n,e,t,i){let r=e.length;n.findHostDirectiveDefs(n,e,i),t.set(n,[r,e.length-1])}function FE(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function OE(n,e,t,i,r,s,o){let a=i.length,l=!1;for(let f=0;f<a;f++){let h=i[f];!l&&Kr(h)&&(l=!0,FE(n,t,f)),PM(Xy(t,e),n,h.type)}zE(t,n.data.length,a);for(let f=0;f<a;f++){let h=i[f];h.providersResolver&&h.providersResolver(h)}let c=!1,u=!1,d=E0(n,e,a,null);a>0&&(t.directiveToIndex=new Map);for(let f=0;f<a;f++){let h=i[f];if(t.mergedAttrs=Mf(t.mergedAttrs,h.hostAttrs),UE(n,t,e,d,h),HE(d,h,r),o!==null&&o.has(h)){let[_,m]=o.get(h);t.directiveToIndex.set(h.type,[d,_+t.directiveStart,m+t.directiveStart])}else(s===null||!s.has(h))&&t.directiveToIndex.set(h.type,d);h.contentQueries!==null&&(t.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(t.flags|=64);let p=h.type.prototype;!c&&(p.ngOnChanges||p.ngOnInit||p.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!u&&(p.ngOnChanges||p.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),u=!0),d++}kE(n,t,s)}function kE(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++){let r=n.data[i];if(t===null||!t.has(r))zg(0,e,r,i),zg(1,e,r,i),Wg(e,i,!1);else{let s=t.get(r);Gg(0,e,s,i),Gg(1,e,s,i),Wg(e,i,!0)}}}function zg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o;n===0?o=e.inputs??={}:o=e.outputs??={},o[s]??=[],o[s].push(i),q0(e,s)}}function Gg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o=r[s],a;n===0?a=e.hostDirectiveInputs??={}:a=e.hostDirectiveOutputs??={},a[o]??=[],a[o].push(i,s),q0(e,o)}}function q0(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function Wg(n,e,t){let{attrs:i,inputs:r,hostDirectiveInputs:s}=n;if(i===null||!t&&r===null||t&&s===null||Nf(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,a=0;for(;a<i.length;){let l=i[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!t&&r.hasOwnProperty(l)){let c=r[l];for(let u of c)if(u===e){o??=[],o.push(l,i[a+1]);break}}else if(t&&s.hasOwnProperty(l)){let c=s[l];for(let u=0;u<c.length;u+=2)if(c[u]===e){o??=[],o.push(c[u+1],i[a+1]);break}}a+=2}n.initialInputs??=[],n.initialInputs.push(o)}function UE(n,e,t,i,r){n.data[i]=r;let s=r.factory||(r.factory=Fo(r.type,!0)),o=new Vo(s,Kr(r),j0);n.blueprint[i]=o,t[i]=o,BE(n,e,i,E0(n,t,r.hostVars,fi),r)}function BE(n,e,t,i,r){let s=r.hostBindings;if(s){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let a=~e.index;VE(o)!=a&&o.push(a),o.push(t,i,s)}}function VE(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function HE(n,e,t){if(t){if(e.exportAs)for(let i=0;i<e.exportAs.length;i++)t[e.exportAs[i]]=n;Kr(e)&&(t[""]=n)}}function zE(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function X0(n,e,t,i,r,s,o,a){let l=e.consts,c=ws(l,o),u=dc(e,n,2,i,c);return s&&$0(e,t,u,ws(l,a),r),u.mergedAttrs=Mf(u.mergedAttrs,u.attrs),u.attrs!==null&&Hg(u,u.attrs,!1),u.mergedAttrs!==null&&Hg(u,u.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,u),u}function Y0(n,e){Gy(n,e),xy(e)&&n.queries.elementEnd(e)}var Fh=class extends $f{ngModule;constructor(e){super(),this.ngModule=e}resolveComponentFactory(e){let t=Oo(e);return new Wl(t,this.ngModule)}};function GE(n){return Object.keys(n).map(e=>{let[t,i,r]=n[e],s={propName:t,templateName:e,isSignal:(i&oc.SignalBased)!==0};return r&&(s.transform=r),s})}function WE(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function jE(n,e,t){let i=e instanceof gr?e:e?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new Lh(t,i):t}function $E(n){let e=n.get(Cs,null);if(e===null)throw new rt(407,!1);let t=n.get(RE,null),i=n.get(Zr,null);return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:i}}function qE(n,e){let t=(n.selectors[0][0]||"div").toLowerCase();return _0(e,t,t==="svg"?Kb:t==="math"?Qb:null)}var Wl=class extends W0{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=GE(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=WE(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){super(),this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=AS(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,i,r){wt(22);let s=Ye(null);try{let o=this.componentDef,a=i?["ng-version","19.2.25"]:RS(this.componentDef.selectors[0]),l=Pf(0,null,null,1,0,null,null,null,null,[a],null),c=jE(o,r||this.ngModule,e),u=$E(c),d=u.rendererFactory.createRenderer(null,o),f=i?FS(d,i,o.encapsulation,c):qE(o,d),h=Lf(null,l,null,512|S0(o),null,null,u,d,c,null,m0(f,c,!0));h[En]=f,_f(h);let p=null;try{let _=X0(En,l,h,"#host",()=>[this.componentDef],!0,0);f&&(x0(d,f,_),Ko(f,h)),Of(l,h,_),y0(l,_,h),Y0(l,_),t!==void 0&&XE(_,this.ngContentSelectors,t),p=yr(_.index,h),h[Xt]=p[Xt],Uf(l,h,null)}catch(_){throw p!==null&&Ch(p),Ch(h),_}finally{wt(23),vf()}return new Oh(this.componentType,h)}finally{Ye(s)}}},Oh=class extends AE{_rootLView;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t){super(),this._rootLView=t,this._tNode=hf(t[$e],En),this.location=Ns(this._tNode,t),this.instance=yr(this._tNode.index,t)[Xt],this.hostView=this.changeDetectorRef=new Wf(t,void 0,!1),this.componentType=e}setInput(e,t){let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let r=this._rootLView,s=kf(i,r[$e],r,e,t);this.previousInputValues.set(e,t);let o=yr(i.index,r);Gf(o,1)}get injector(){return new Wr(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function XE(n,e,t){let i=n.projection=[];for(let r=0;r<e.length;r++){let s=t[r];i.push(s!=null&&s.length?Array.from(s):null)}}var hc=(()=>{class n{static __NG_ELEMENT_ID__=YE}return n})();function YE(){let n=qi();return J0(n,ht())}var ZE=hc,Z0=class extends ZE{_lContainer;_hostTNode;_hostLView;constructor(e,t,i){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=i}get element(){return Ns(this._hostTNode,this._hostLView)}get injector(){return new Wr(this._hostTNode,this._hostLView)}get parentInjector(){let e=Sf(this._hostTNode,this._hostLView);if(jy(e)){let t=Ol(e,this._hostLView),i=Fl(e),r=t[$e].data[i+8];return new Wr(r,t)}else return new Wr(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=jg(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-mn}createEmbeddedView(e,t,i){let r,s;typeof i=="number"?r=i:i!=null&&(r=i.index,s=i.injector);let o=jo(this._lContainer,e.ssrId),a=e.createEmbeddedViewImpl(t||{},s,o);return this.insertImpl(a,r,zo(this._hostTNode,o)),a}createComponent(e,t,i,r,s){let o=e&&!qb(e),a;if(o)a=t;else{let p=t||{};a=p.index,i=p.injector,r=p.projectableNodes,s=p.environmentInjector||p.ngModuleRef}let l=o?e:new Wl(Oo(e)),c=i||this.parentInjector;if(!s&&l.ngModule==null){let _=(o?c:this.parentInjector).get(gr,null);_&&(s=_)}let u=Oo(l.componentType??{}),d=jo(this._lContainer,u?.id??null),f=d?.firstChild??null,h=l.create(c,r,f,s);return this.insertImpl(h.hostView,a,zo(this._hostTNode,d)),h}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,i){let r=e._lView;if(tM(r)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=r[yn],c=new Z0(l,l[hi],l[yn]);c.detach(c.indexOf(e))}}let s=this._adjustIndex(t),o=this._lContainer;return uc(o,r,s,i),e.attachToViewContainerRef(),uy(ah(o),s,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=jg(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),i=Go(this._lContainer,t);i&&(Dl(ah(this._lContainer),t),lc(i[$e],i))}detach(e){let t=this._adjustIndex(e,-1),i=Go(this._lContainer,t);return i&&Dl(ah(this._lContainer),t)!=null?new Wf(i):null}_adjustIndex(e,t=0){return e??this.length+t}};function jg(n){return n[Nl]}function ah(n){return n[Nl]||(n[Nl]=[])}function J0(n,e){let t,i=e[n.index];return ji(i)?t=i:(t=V0(i,e,null,n),e[n.index]=t,Ff(e,t)),KE(t,e,n,i),new Z0(t,n,e)}function JE(n,e){let t=n[_n],i=t.createComment(""),r=$i(e,n),s=t.parentNode(r);return zl(t,s,i,t.nextSibling(r),!1),i}var KE=tw,QE=()=>!1;function ew(n,e,t){return QE(n,e,t)}function tw(n,e,t,i){if(n[qr])return;let r;t.type&8?r=Di(i):r=JE(e,t),n[qr]=r}var kh=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},Uh=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let i=e.contentQueries!==null?e.contentQueries[0]:t.length,r=[];for(let s=0;s<i;s++){let o=t.getByIndex(s),a=this.queries[o.indexInDeclarationView];r.push(a.clone())}return new n(r)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)qf(e,t).matches!==null&&this.queries[t].setDirty()}},Bh=class{flags;read;predicate;constructor(e,t,i=null){this.flags=t,this.read=i,typeof e=="string"?this.predicate=cw(e):this.predicate=e}},Vh=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let i=0;i<this.length;i++){let r=t!==null?t.length:0,s=this.getByIndex(i).embeddedTView(e,r);s&&(s.indexInDeclarationView=i,t!==null?t.push(s):t=[s])}return t!==null?new n(t):null}template(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Hh=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,i=e.parent;for(;i!==null&&i.type&8&&i.index!==t;)i=i.parent;return t===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let s=i[r];this.matchTNodeWithReadOption(e,t,nw(t,s)),this.matchTNodeWithReadOption(e,t,Sl(t,e,s,!1,!1))}else i===Wo?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,Sl(t,e,i,!1,!1))}matchTNodeWithReadOption(e,t,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===Jo||r===hc||r===Wo&&t.type&4)this.addMatch(t.index,-2);else{let s=Sl(t,e,r,!1,!1);s!==null&&this.addMatch(t.index,s)}else this.addMatch(t.index,i)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function nw(n,e){let t=n.localNames;if(t!==null){for(let i=0;i<t.length;i+=2)if(t[i]===e)return t[i+1]}return null}function iw(n,e){return n.type&11?Ns(n,e):n.type&4?jf(n,e):null}function rw(n,e,t,i){return t===-1?iw(e,n):t===-2?sw(n,e,i):kl(n,n[$e],t,e)}function sw(n,e,t){if(t===Jo)return Ns(e,n);if(t===Wo)return jf(e,n);if(t===hc)return J0(e,n)}function K0(n,e,t,i){let r=e[Gi].queries[i];if(r.matches===null){let s=n.data,o=t.matches,a=[];for(let l=0;o!==null&&l<o.length;l+=2){let c=o[l];if(c<0)a.push(null);else{let u=s[c];a.push(rw(e,u,o[l+1],t.metadata.read))}}r.matches=a}return r.matches}function zh(n,e,t,i){let r=n.queries.getByIndex(t),s=r.matches;if(s!==null){let o=K0(n,e,r,t);for(let a=0;a<s.length;a+=2){let l=s[a];if(l>0)i.push(o[a/2]);else{let c=s[a+1],u=e[-l];for(let d=mn;d<u.length;d++){let f=u[d];f[jr]===f[yn]&&zh(f[$e],f,c,i)}if(u[Es]!==null){let d=u[Es];for(let f=0;f<d.length;f++){let h=d[f];zh(h[$e],h,c,i)}}}}}return i}function ow(n,e){return n[Gi].queries[e].queryList}function aw(n,e,t){let i=new Th((t&4)===4);return rM(n,e,i,i.destroy),(e[Gi]??=new Uh).queries.push(new kh(i))-1}function lw(n,e,t){let i=Rn();return i.firstCreatePass&&(uw(i,new Bh(n,e,t),-1),(e&2)===2&&(i.staticViewQueries=!0)),aw(i,ht(),e)}function cw(n){return n.split(",").map(e=>e.trim())}function uw(n,e,t){n.queries===null&&(n.queries=new Vh),n.queries.track(new Hh(e,t))}function qf(n,e){return n.queries.getByIndex(e)}function dw(n,e){let t=n[$e],i=qf(t,e);return i.crossesNgTemplate?zh(t,n,e,[]):K0(t,n,i,e)}var Gh=class{};var jl=class extends Gh{injector;componentFactoryResolver=new Fh(this);instance=null;constructor(e){super();let t=new ko([...e.providers,{provide:Gh,useValue:this},{provide:$f,useValue:this.componentFactoryResolver}],e.parent||uf(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function hw(n,e,t=null){return new jl({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var fw=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let i=fy(!1,t.type),r=i.length>0?hw([i],this._injector,`Standalone[${t.type.name}]`):null;this.cachedInjectors.set(t,r)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=Pt({token:n,providedIn:"environment",factory:()=>new n(gt(gr))})}return n})();function Ps(n){return ny(()=>{let e=_w(n),t=Ot(It({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection===o0.OnPush,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?r=>r.get(fw).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,signals:n.signals??!1,data:n.data||{},encapsulation:n.encapsulation||Ai.Emulated,styles:n.styles||kn,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&ea("NgStandalone"),vw(t);let i=n.dependencies;return t.directiveDefs=$g(i,!1),t.pipeDefs=$g(i,!0),t.id=xw(t),t})}function pw(n){return Oo(n)||Pb(n)}function mw(n){return n!==null}function Xf(n){return ny(()=>({type:n.type,bootstrap:n.bootstrap||kn,declarations:n.declarations||kn,imports:n.imports||kn,exports:n.exports||kn,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function gw(n,e){if(n==null)return Ms;let t={};for(let i in n)if(n.hasOwnProperty(i)){let r=n[i],s,o,a,l;Array.isArray(r)?(a=r[0],s=r[1],o=r[2]??s,l=r[3]||null):(s=r,o=r,a=oc.None,l=null),t[s]=[i,a,l],e[s]=o}return t}function yw(n){if(n==null)return Ms;let e={};for(let t in n)n.hasOwnProperty(t)&&(e[n[t]]=t);return e}function _w(n){let e={};return{type:n.type,providersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||Ms,exportAs:n.exportAs||null,standalone:n.standalone??!0,signals:n.signals===!0,selectors:n.selectors||kn,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,findHostDirectiveDefs:null,hostDirectives:null,inputs:gw(n.inputs,e),outputs:yw(n.outputs),debugInfo:null}}function vw(n){n.features?.forEach(e=>e(n))}function $g(n,e){if(!n)return null;let t=e?Lb:pw;return()=>(typeof n=="function"?n():n).map(i=>t(i)).filter(mw)}function xw(n){let e=0,t=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.signals,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let s of i.join("|"))e=Math.imul(31,e)+s.charCodeAt(0)<<0;return e+=2147483648,"c"+e}function vr(n,e,t){let i=n[e];return Object.is(i,t)?!1:(n[e]=t,!0)}function bw(n,e,t,i){let r=vr(n,e,t);return vr(n,e+1,i)||r}function Mw(n,e,t,i,r,s,o,a,l){let c=e.consts,u=dc(e,n,4,o||null,a||null);Ay()&&$0(e,t,u,ws(c,l),D0),u.mergedAttrs=Mf(u.mergedAttrs,u.attrs),Gy(e,u);let d=u.tView=Pf(2,u,i,r,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,c,null);return e.queries!==null&&(e.queries.template(e,u),d.queries=e.queries.embeddedTView(u)),u}function Wh(n,e,t,i,r,s,o,a,l,c){let u=t+En,d=e.firstCreatePass?Mw(u,e,n,i,r,s,o,a,l):e.data[u];Rs(d,!1);let f=Sw(e,n,d,t);xf()&&Hf(e,n,f,d),Ko(f,n);let h=V0(f,n,f,d);return n[u]=h,Ff(n,h),ew(h,d,n),df(d)&&Of(e,n,d),l!=null&&C0(n,d,c),d}function kt(n,e,t,i,r,s,o,a){let l=ht(),c=Rn(),u=ws(c.consts,s);return Wh(l,c,n,e,t,i,r,u,o,a),kt}var Sw=Ew;function Ew(n,e,t,i){return bf(!0),e[_n].createComment("")}var Q0=new ut("");var e_=(()=>{class n{static \u0275prov=Pt({token:n,providedIn:"root",factory:()=>new jh})}return n})(),jh=class{queuedEffectCount=0;queues=new Map;schedule(e){this.enqueue(e)}remove(e){let t=e.zone,i=this.queues.get(t);i.has(e)&&(i.delete(e),this.queuedEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let i=this.queues.get(t);i.has(e)||(this.queuedEffectCount++,i.add(e))}flush(){for(;this.queuedEffectCount>0;)for(let[e,t]of this.queues)e===null?this.flushQueue(t):e.run(()=>this.flushQueue(t))}flushQueue(e){for(let t of e)e.delete(t),this.queuedEffectCount--,t.run()}};function t_(n){return!!n&&typeof n.then=="function"}function ww(n){return!!n&&typeof n.subscribe=="function"}var Tw=new ut("");var n_=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,i)=>{this.resolve=t,this.reject=i});appInits=et(Tw,{optional:!0})??[];injector=et(Ts);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let r of this.appInits){let s=gy(this.injector,r);if(t_(s))t.push(s);else if(ww(s)){let o=new Promise((a,l)=>{s.subscribe({complete:a,error:l})});t.push(o)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{i()}).catch(r=>{this.reject(r)}),t.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Pt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Cw=new ut("");function Dw(){Bd(()=>{throw new rt(600,!1)})}function Iw(n){return n.isBoundToModule}var Aw=10;var $o=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=et(qM);afterRenderManager=et(aS);zonelessEnabled=et(Ef);rootEffectScheduler=et(e_);dirtyFlags=0;tracingSnapshot=null;externalTestViews=new Set;afterTick=new fr;get allViews(){return[...this.externalTestViews.keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];isStable=et(nc).hasPendingTasks.pipe(Kd(t=>!t));constructor(){et(rc,{optional:!0})}whenStable(){let t;return new Promise(i=>{t=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{t.unsubscribe()})}_injector=et(gr);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,i){return this.bootstrapImpl(t,i)}bootstrapImpl(t,i,r=Ts.NULL){wt(10);let s=t instanceof W0;if(!this._injector.get(n_).done){let h="";throw new rt(405,h)}let a;s?a=t:a=this._injector.get($f).resolveComponentFactory(t),this.componentTypes.push(a.componentType);let l=Iw(a)?void 0:this._injector.get(Gh),c=i||a.selector,u=a.create(r,[],c,l),d=u.location.nativeElement,f=u.injector.get(Q0,null);return f?.registerApplication(d),u.onDestroy(()=>{this.detachView(u.hostView),El(this.components,u),f?.unregisterApplication(d)}),this._loadComponent(u),wt(11,u),u}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){wt(12),this.tracingSnapshot!==null?this.tracingSnapshot.run(f0.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw new rt(101,!1);let t=Ye(null);try{this._runningTick=!0,this.synchronize()}catch(i){this.internalErrorHandler(i)}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,Ye(t),this.afterTick.next(),wt(13)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Cs,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<Aw;)wt(14),this.synchronizeOnce(),wt(15)}synchronizeOnce(){if(this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush()),this.dirtyFlags&7){let t=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i,notifyErrorHandler:r}of this.allViews)Rw(i,r,t,this.zonelessEnabled);if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}else this._rendererFactory?.begin?.(),this._rendererFactory?.end?.();this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>Ql(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let i=t;this._views.push(i),i.attachToAppRef(this)}detachView(t){let i=t;El(this._views,i),i.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView),this.tick(),this.components.push(t),this._injector.get(Cw,[]).forEach(r=>r(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>El(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new rt(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Pt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function El(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function Rw(n,e,t,i){if(!t&&!Ql(n))return;O0(n,e,t&&!i?0:1)}function Nw(n,e,t,i){return vr(n,ec(),t)?e+Lo(t)+i:fi}function Pw(n,e,t,i,r,s){let o=fM(),a=bw(n,o,t,r);return gf(2),a?e+Lo(t)+i+Lo(r)+s:fi}function vl(n,e){return n<<17|e<<2}function Jr(n){return n>>17&32767}function Lw(n){return(n&2)==2}function Fw(n,e){return n&131071|e<<17}function $h(n){return n|2}function Ds(n){return(n&131068)>>2}function lh(n,e){return n&-131069|e<<2}function Ow(n){return(n&1)===1}function qh(n){return n|1}function kw(n,e,t,i,r,s){let o=s?e.classBindings:e.styleBindings,a=Jr(o),l=Ds(o);n[i]=t;let c=!1,u;if(Array.isArray(t)){let d=t;u=d[1],(u===null||Xo(d,u)>0)&&(c=!0)}else u=t;if(r)if(l!==0){let f=Jr(n[a+1]);n[i+1]=vl(f,a),f!==0&&(n[f+1]=lh(n[f+1],i)),n[a+1]=Fw(n[a+1],i)}else n[i+1]=vl(a,0),a!==0&&(n[a+1]=lh(n[a+1],i)),a=i;else n[i+1]=vl(l,0),a===0?a=i:n[l+1]=lh(n[l+1],i),l=i;c&&(n[i+1]=$h(n[i+1])),qg(n,u,i,!0),qg(n,u,i,!1),Uw(e,u,n,i,s),o=vl(a,l),s?e.classBindings=o:e.styleBindings=o}function Uw(n,e,t,i,r){let s=r?n.residualClasses:n.residualStyles;s!=null&&typeof e=="string"&&Xo(s,e)>=0&&(t[i+1]=qh(t[i+1]))}function qg(n,e,t,i){let r=n[t+1],s=e===null,o=i?Jr(r):Ds(r),a=!1;for(;o!==0&&(a===!1||s);){let l=n[o],c=n[o+1];Bw(l,e)&&(a=!0,n[o+1]=i?qh(c):$h(c)),o=i?Jr(c):Ds(c)}a&&(n[t+1]=i?$h(r):qh(r))}function Bw(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?Xo(n,e)>=0:!1}var ci={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function Vw(n){return n.substring(ci.key,ci.keyEnd)}function Hw(n){return zw(n),i_(n,r_(n,0,ci.textEnd))}function i_(n,e){let t=ci.textEnd;return t===e?-1:(e=ci.keyEnd=Gw(n,ci.key=e,t),r_(n,e,t))}function zw(n){ci.key=0,ci.keyEnd=0,ci.value=0,ci.valueEnd=0,ci.textEnd=n.length}function r_(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function Gw(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function sn(n,e,t){let i=ht(),r=ec();if(vr(i,r,e)){let s=Rn(),o=bM();BS(s,o,i,n,e,i[_n],t,!1)}return sn}function Xh(n,e,t,i,r){kf(e,n,t,r?"class":"style",i)}function Kn(n,e,t){return s_(n,e,t,!1),Kn}function Yf(n,e){return s_(n,e,null,!0),Yf}function yt(n){jw(Jw,Ww,n,!0)}function Ww(n,e){for(let t=Hw(e);t>=0;t=i_(e,t))lf(n,Vw(e),!0)}function s_(n,e,t,i){let r=ht(),s=Rn(),o=gf(2);if(s.firstUpdatePass&&a_(s,n,o,i),e!==fi&&vr(r,o,e)){let a=s.data[Ri()];l_(s,a,r,r[_n],n,r[o+1]=Qw(e,t),i,o)}}function jw(n,e,t,i){let r=Rn(),s=gf(2);r.firstUpdatePass&&a_(r,null,s,i);let o=ht();if(t!==fi&&vr(o,s,t)){let a=r.data[Ri()];if(c_(a,i)&&!o_(r,s)){let l=i?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(t=dh(l,t||"")),Xh(r,a,o,t,i)}else Kw(r,a,o,o[_n],o[s+1],o[s+1]=Zw(n,e,t),i,s)}}function o_(n,e){return e>=n.expandoStartIndex}function a_(n,e,t,i){let r=n.data;if(r[t+1]===null){let s=r[Ri()],o=o_(n,t);c_(s,i)&&e===null&&!o&&(e=!1),e=$w(r,s,e,i),kw(r,s,e,t,o,i)}}function $w(n,e,t,i){let r=_M(n),s=i?e.residualClasses:e.residualStyles;if(r===null)(i?e.classBindings:e.styleBindings)===0&&(t=ch(null,n,e,t,i),t=qo(t,e.attrs,i),s=null);else{let o=e.directiveStylingLast;if(o===-1||n[o]!==r)if(t=ch(r,n,e,t,i),s===null){let l=qw(n,e,i);l!==void 0&&Array.isArray(l)&&(l=ch(null,n,e,l[1],i),l=qo(l,e.attrs,i),Xw(n,e,i,l))}else s=Yw(n,e,i)}return s!==void 0&&(i?e.residualClasses=s:e.residualStyles=s),t}function qw(n,e,t){let i=t?e.classBindings:e.styleBindings;if(Ds(i)!==0)return n[Jr(i)]}function Xw(n,e,t,i){let r=t?e.classBindings:e.styleBindings;n[Jr(r)]=i}function Yw(n,e,t){let i,r=e.directiveEnd;for(let s=1+e.directiveStylingLast;s<r;s++){let o=n[s].hostAttrs;i=qo(i,o,t)}return qo(i,e.attrs,t)}function ch(n,e,t,i,r){let s=null,o=t.directiveEnd,a=t.directiveStylingLast;for(a===-1?a=t.directiveStart:a++;a<o&&(s=e[a],i=qo(i,s.hostAttrs,r),s!==n);)a++;return n!==null&&(t.directiveStylingLast=a),i}function qo(n,e,t){let i=t?1:2,r=-1;if(e!==null)for(let s=0;s<e.length;s++){let o=e[s];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),lf(n,o,t?!0:e[++s]))}return n===void 0?null:n}function Zw(n,e,t){if(t==null||t==="")return kn;let i=[],r=Rf(t);if(Array.isArray(r))for(let s=0;s<r.length;s++)n(i,r[s],!0);else if(typeof r=="object")for(let s in r)r.hasOwnProperty(s)&&n(i,s,r[s]);else typeof r=="string"&&e(i,r);return i}function Jw(n,e,t){let i=String(e);i!==""&&!i.includes(" ")&&lf(n,i,t)}function Kw(n,e,t,i,r,s,o,a){r===fi&&(r=kn);let l=0,c=0,u=0<r.length?r[0]:null,d=0<s.length?s[0]:null;for(;u!==null||d!==null;){let f=l<r.length?r[l+1]:void 0,h=c<s.length?s[c+1]:void 0,p=null,_;u===d?(l+=2,c+=2,f!==h&&(p=d,_=h)):d===null||u!==null&&u<d?(l+=2,p=u):(c+=2,p=d,_=h),p!==null&&l_(n,e,t,i,p,_,o,a),u=l<r.length?r[l]:null,d=c<s.length?s[c]:null}}function l_(n,e,t,i,r,s,o,a){if(!(e.type&3))return;let l=n.data,c=l[a+1],u=Ow(c)?Xg(l,e,t,r,Ds(c),o):void 0;if(!$l(u)){$l(s)||Lw(c)&&(s=Xg(l,null,t,r,a,o));let d=Ey(Ri(),t);lE(i,o,d,r,s)}}function Xg(n,e,t,i,r,s){let o=e===null,a;for(;r>0;){let l=n[r],c=Array.isArray(l),u=c?l[1]:l,d=u===null,f=t[r+1];f===fi&&(f=d?kn:void 0);let h=d?Qd(f,i):u===i?f:void 0;if(c&&!$l(h)&&(h=Qd(l,i)),$l(h)&&(a=h,o))return a;let p=n[r+1];r=o?Jr(p):Ds(p)}if(e!==null){let l=s?e.residualClasses:e.residualStyles;l!=null&&(a=Qd(l,i))}return a}function $l(n){return n!==void 0}function Qw(n,e){return n==null||n===""||(typeof e=="string"?n=n+e:typeof n=="object"&&(n=Zn(Rf(n)))),n}function c_(n,e){return(n.flags&(e?8:16))!==0}var Yh=class{destroy(e){}updateValue(e,t){}swap(e,t){let i=Math.min(e,t),r=Math.max(e,t),s=this.detach(r);if(r-i>1){let o=this.detach(i);this.attach(i,s),this.attach(r,o)}else this.attach(i,s)}move(e,t){this.attach(t,this.detach(e))}};function uh(n,e,t,i,r){return n===t&&Object.is(e,i)?1:Object.is(r(n,e),r(t,i))?-1:0}function eT(n,e,t){let i,r,s=0,o=n.length-1,a=void 0;if(Array.isArray(e)){let l=e.length-1;for(;s<=o&&s<=l;){let c=n.at(s),u=e[s],d=uh(s,c,s,u,t);if(d!==0){d<0&&n.updateValue(s,u),s++;continue}let f=n.at(o),h=e[l],p=uh(o,f,l,h,t);if(p!==0){p<0&&n.updateValue(o,h),o--,l--;continue}let _=t(s,c),m=t(o,f),g=t(s,u);if(Object.is(g,m)){let S=t(l,h);Object.is(S,_)?(n.swap(s,o),n.updateValue(o,h),l--,o--):n.move(o,s),n.updateValue(s,u),s++;continue}if(i??=new ql,r??=Zg(n,s,o,t),Zh(n,i,s,g))n.updateValue(s,u),s++,o++;else if(r.has(g))i.set(_,n.detach(s)),o--;else{let S=n.create(s,e[s]);n.attach(s,S),s++,o++}}for(;s<=l;)Yg(n,i,t,s,e[s]),s++}else if(e!=null){let l=e[Symbol.iterator](),c=l.next();for(;!c.done&&s<=o;){let u=n.at(s),d=c.value,f=uh(s,u,s,d,t);if(f!==0)f<0&&n.updateValue(s,d),s++,c=l.next();else{i??=new ql,r??=Zg(n,s,o,t);let h=t(s,d);if(Zh(n,i,s,h))n.updateValue(s,d),s++,o++,c=l.next();else if(!r.has(h))n.attach(s,n.create(s,d)),s++,o++,c=l.next();else{let p=t(s,u);i.set(p,n.detach(s)),o--}}}for(;!c.done;)Yg(n,i,t,n.length,c.value),c=l.next()}for(;s<=o;)n.destroy(n.detach(o--));i?.forEach(l=>{n.destroy(l)})}function Zh(n,e,t,i){return e!==void 0&&e.has(i)?(n.attach(t,e.get(i)),e.delete(i),!0):!1}function Yg(n,e,t,i,r){if(Zh(n,e,i,t(i,r)))n.updateValue(i,r);else{let s=n.create(i,r);n.attach(i,s)}}function Zg(n,e,t,i){let r=new Set;for(let s=e;s<=t;s++)r.add(i(s,n.at(s)));return r}var ql=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let i=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,i]of this.kvMap)if(e(i,t),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),e(i,t)}}};function Lt(n,e){ea("NgControlFlow");let t=ht(),i=ec(),r=t[i]!==fi?t[i]:-1,s=r!==-1?Xl(t,En+r):void 0,o=0;if(vr(t,i,n)){let a=Ye(null);try{if(s!==void 0&&z0(s,o),n!==-1){let l=En+n,c=Xl(t,l),u=ef(t[$e],l),d=jo(c,u.tView.ssrId),f=ac(t,u,e,{dehydratedView:d});uc(c,f,o,zo(u,d))}}finally{Ye(a)}}else if(s!==void 0){let a=H0(s,o);a!==void 0&&(a[Xt]=e)}}var Jh=class{lContainer;$implicit;$index;constructor(e,t,i){this.lContainer=e,this.$implicit=t,this.$index=i}get $count(){return this.lContainer.length-mn}};function Zf(n){return n}function Yi(n,e){return e}var Kh=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,i){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=i}};function Ut(n,e,t,i,r,s,o,a,l,c,u,d,f){ea("NgControlFlow");let h=ht(),p=Rn(),_=l!==void 0,m=ht(),g=a?o.bind(m[Ci][Xt]):o,S=new Kh(_,g);m[En+n]=S,Wh(h,p,n+1,e,t,i,r,ws(p.consts,s)),_&&Wh(h,p,n+2,l,c,u,d,ws(p.consts,f))}var Qh=class extends Yh{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,i){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=i}get length(){return this.lContainer.length-mn}at(e){return this.getLView(e)[Xt].$implicit}attach(e,t){let i=t[Uo];this.needsIndexUpdate||=e!==this.length,uc(this.lContainer,t,e,zo(this.templateTNode,i))}detach(e){return this.needsIndexUpdate||=e!==this.length-1,tT(this.lContainer,e)}create(e,t){let i=jo(this.lContainer,this.templateTNode.tView.ssrId),r=ac(this.hostLView,this.templateTNode,new Jh(this.lContainer,t,e),{dehydratedView:i});return this.operationsCounter?.recordCreate(),r}destroy(e){lc(e[$e],e),this.operationsCounter?.recordDestroy()}updateValue(e,t){this.getLView(e)[Xt].$implicit=t}reset(){this.needsIndexUpdate=!1,this.operationsCounter?.reset()}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[Xt].$index=e}getLView(e){return nT(this.lContainer,e)}};function Bt(n){let e=Ye(null),t=Ri();try{let i=ht(),r=i[$e],s=i[t],o=t+1,a=Xl(i,o);if(s.liveCollection===void 0){let c=ef(r,o);s.liveCollection=new Qh(a,i,c)}else s.liveCollection.reset();let l=s.liveCollection;if(eT(l,n,s.trackByFn),l.updateIndexes(),s.hasEmptyBlock){let c=ec(),u=l.length===0;if(vr(i,c,u)){let d=t+2,f=Xl(i,d);if(u){let h=ef(r,d),p=jo(f,h.tView.ssrId),_=ac(i,h,void 0,{dehydratedView:p});uc(f,_,0,zo(h,p))}else z0(f,0)}}}finally{Ye(e)}}function Xl(n,e){return n[e]}function tT(n,e){return Go(n,e)}function nT(n,e){return H0(n,e)}function ef(n,e){return hf(n,e)}function V(n,e,t,i){let r=ht(),s=Rn(),o=En+n,a=r[_n],l=s.firstCreatePass?X0(o,s,r,e,D0,Ay(),t,i):s.data[o],c=iT(s,r,l,a,e,n);r[o]=c;let u=df(l);return Rs(l,!0),x0(a,c,l),!I0(l)&&xf()&&Hf(s,r,c,l),(sM()===0||u)&&Ko(c,r),oM(),u&&(Of(s,r,l),y0(s,l,r)),i!==null&&C0(r,l),V}function z(){let n=qi();Ny()?hM():(n=n.parent,Rs(n,!1));let e=n;cM(e)&&uM(),aM();let t=Rn();return t.firstCreatePass&&Y0(t,e),e.classesWithoutHost!=null&&EM(e)&&Xh(t,e,ht(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&wM(e)&&Xh(t,e,ht(),e.stylesWithoutHost,!1),z}function dn(n,e,t,i){return V(n,e,t,i),z(),dn}var iT=(n,e,t,i,r,s)=>(bf(!0),_0(i,r,Hy()));function bt(){return ht()}var Yl="en-US";var rT=Yl;function sT(n){typeof n=="string"&&(rT=n.toLowerCase().replace(/_/g,"-"))}function Jg(n,e,t){return function i(r){if(r===Function)return t;let s=Yo(n)?yr(n.index,e):e;Gf(s,5);let o=e[Xt],a=Kg(e,o,t,r),l=i.__ngNextListenerFn__;for(;l;)a=Kg(e,o,l,r)&&a,l=l.__ngNextListenerFn__;return a}}function Kg(n,e,t,i){let r=Ye(null);try{return wt(6,e,t),t(i)!==!1}catch(s){return oT(n,s),!1}finally{wt(7,e,t),Ye(r)}}function oT(n,e){let t=n[Ss],i=t?t.get(Ii,null):null;i&&i.handleError(e)}function Qg(n,e,t,i,r,s){let o=e[t],a=e[$e],c=a.data[t].outputs[i],u=o[c],d=a.firstCreatePass?mf(a):null,f=pf(e),h=u.subscribe(s),p=f.length;f.push(s,h),d&&d.push(r,n.index,p,-(p+1))}function Ae(n,e,t,i){let r=ht(),s=Rn(),o=qi();return lT(s,r,r[_n],o,n,e,i),Ae}function aT(n,e,t,i){let r=n.cleanup;if(r!=null)for(let s=0;s<r.length-1;s+=2){let o=r[s];if(o===t&&r[s+1]===i){let a=e[Rl],l=r[s+2];return a.length>l?a[l]:null}typeof o=="string"&&(s+=2)}return null}function lT(n,e,t,i,r,s,o){let a=df(i),c=n.firstCreatePass?mf(n):null,u=pf(e),d=!0;if(i.type&3||o){let f=$i(i,e),h=o?o(f):f,p=u.length,_=o?g=>o(Di(g[i.index])):i.index,m=null;if(!o&&a&&(m=aT(n,e,r,i.index)),m!==null){let g=m.__ngLastListenerFn__||m;g.__ngNextListenerFn__=s,m.__ngLastListenerFn__=s,d=!1}else{s=Jg(i,e,s),cS(e,h,r,s);let g=t.listen(h,r,s);u.push(s,g),c&&c.push(r,_,p,p+1)}}else s=Jg(i,e,s);if(d){let f=i.outputs?.[r],h=i.hostDirectiveOutputs?.[r];if(h&&h.length)for(let p=0;p<h.length;p+=2){let _=h[p],m=h[p+1];Qg(i,e,_,m,r,s)}if(f&&f.length)for(let p of f)Qg(i,e,p,r,r,s)}}function Te(n=1){return xM(n)}function u_(n,e,t){lw(n,e,t)}function d_(n){let e=ht(),t=Rn(),i=Fy();yf(i+1);let r=qf(t,i);if(n.dirty&&eM(e)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let s=dw(e,i);n.reset(s,YM),n.notifyOnChanges()}return!0}return!1}function h_(){return ow(ht(),Fy())}function Jf(n){let e=Py();return wy(e,En+n)}function ee(n,e=""){let t=ht(),i=Rn(),r=n+En,s=i.firstCreatePass?dc(i,r,1,e,null):i.data[r],o=cT(i,t,s,e,n);t[r]=o,xf()&&Hf(i,t,o,s),Rs(s,!1)}var cT=(n,e,t,i,r)=>(bf(!0),mS(e[_n],i));function zt(n){return at("",n,""),zt}function at(n,e,t){let i=ht(),r=Nw(i,n,e,t);return r!==fi&&f_(i,Ri(),r),at}function Qn(n,e,t,i,r){let s=ht(),o=Pw(s,n,e,t,i,r);return o!==fi&&f_(s,Ri(),o),Qn}function f_(n,e,t){let i=Ey(e,n);gS(n[_n],i,t)}var p_={};function Nn(n){let e=Rn(),t=ht(),i=n+En,r=dc(e,i,128,null,null);return Rs(r,!1),Ty(e,t,i,p_),Nn}function Qr(n){ea("NgLet");let e=Rn(),t=ht(),i=Ri();return Ty(e,t,i,n),n}function xr(n){let e=Py(),t=wy(e,En+n);if(t===p_)throw new rt(314,!1);return t}var uT=(()=>{class n{zone=et(gn);changeDetectionScheduler=et(Zr);applicationRef=et($o);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.zone.run(()=>{this.applicationRef.tick()})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Pt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function dT({ngZoneFactory:n,ignoreChangesOutsideZone:e,scheduleInRootZone:t}){return n??=()=>new gn(Ot(It({},hT()),{scheduleInRootZone:t})),[{provide:gn,useFactory:n},{provide:Il,multi:!0,useFactory:()=>{let i=et(uT,{optional:!0});return()=>i.initialize()}},{provide:Il,multi:!0,useFactory:()=>{let i=et(fT);return()=>{i.initialize()}}},e===!0?{provide:n0,useValue:!0}:[],{provide:wf,useValue:t??t0}]}function hT(n){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:n?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:n?.runCoalescing??!1}}var fT=(()=>{class n{subscription=new Sn;initialized=!1;zone=et(gn);pendingTasks=et(nc);initialize(){if(this.initialized)return;this.initialized=!0;let t=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(t=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{gn.assertNotInAngularZone(),queueMicrotask(()=>{t!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(t),t=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{gn.assertInAngularZone(),t??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Pt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var m_=(()=>{class n{appRef=et($o);taskService=et(nc);ngZone=et(gn);zonelessEnabled=et(Ef);tracing=et(rc,{optional:!0});disableScheduling=et(n0,{optional:!0})??!1;zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new Sn;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Bl):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(et(wf,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{this.runningTick||this.cleanup()})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()})),this.disableScheduling||=!this.zonelessEnabled&&(this.ngZone instanceof Vl||!this.zoneIsDefined)}notify(t){if(!this.zonelessEnabled&&t===5)return;let i=!1;switch(t){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2,i=!0;break}case 12:{this.appRef.dirtyFlags|=16,i=!0;break}case 13:{this.appRef.dirtyFlags|=2,i=!0;break}case 11:{i=!0;break}default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick(i))return;let r=this.useMicrotaskScheduler?Pg:i0;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(t){return!(this.disableScheduling&&!t||this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Bl+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){throw this.taskService.remove(t),i}finally{this.cleanup()}this.useMicrotaskScheduler=!0,Pg(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Pt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function g_(){return ea("NgZoneless"),Fb([{provide:Zr,useExisting:m_},{provide:gn,useClass:Vl},{provide:Ef,useValue:!0},{provide:wf,useValue:!1},[]])}function pT(){return typeof $localize<"u"&&$localize.locale||Yl}var y_=new ut("",{providedIn:"root",factory:()=>et(y_,Qe.Optional|Qe.SkipSelf)||pT()});var tf=new ut(""),mT=new ut("");function Ao(n){return!n.moduleRef}function gT(n){let e=Ao(n)?n.r3Injector:n.moduleRef.injector,t=e.get(gn);return t.run(()=>{Ao(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=e.get(Ii,null),r;if(t.runOutsideAngular(()=>{r=t.onError.subscribe({next:s=>{i.handleError(s)}})}),Ao(n)){let s=()=>e.destroy(),o=n.platformInjector.get(tf);o.add(s),e.onDestroy(()=>{r.unsubscribe(),o.delete(s)})}else{let s=()=>n.moduleRef.destroy(),o=n.platformInjector.get(tf);o.add(s),n.moduleRef.onDestroy(()=>{El(n.allPlatformModules,n.moduleRef),r.unsubscribe(),o.delete(s)})}return _T(i,t,()=>{let s=e.get(n_);return s.runInitializers(),s.donePromise.then(()=>{let o=e.get(y_,Yl);if(sT(o||Yl),!e.get(mT,!0))return Ao(n)?e.get($o):(n.allPlatformModules.push(n.moduleRef),n.moduleRef);if(Ao(n)){let l=e.get($o);return n.rootComponent!==void 0&&l.bootstrap(n.rootComponent),l}else return yT(n.moduleRef,n.allPlatformModules),n.moduleRef})})})}function yT(n,e){let t=n.injector.get($o);if(n._bootstrapComponents.length>0)n._bootstrapComponents.forEach(i=>t.bootstrap(i));else if(n.instance.ngDoBootstrap)n.instance.ngDoBootstrap(t);else throw new rt(-403,!1);e.push(n)}function _T(n,e,t){try{let i=t();return t_(i)?i.catch(r=>{throw e.runOutsideAngular(()=>n.handleError(r)),r}):i}catch(i){throw e.runOutsideAngular(()=>n.handleError(i)),i}}var wl=null;function vT(n=[],e){return Ts.create({name:e,providers:[{provide:Jl,useValue:"platform"},{provide:tf,useValue:new Set([()=>wl=null])},...n]})}function xT(n=[]){if(wl)return wl;let e=vT(n);return wl=e,Dw(),bT(e),e}function bT(n){let e=n.get(If,null);gy(n,()=>{e?.forEach(t=>t())})}function __(n){let{rootComponent:e,appProviders:t,platformProviders:i,platformRef:r}=n;wt(8);try{let s=r?.injector??xT(i),o=[dT({}),{provide:Zr,useExisting:m_},...t||[]],a=new jl({providers:o,parent:s,debugName:"",runEnvironmentInitializers:!1});return gT({r3Injector:a.injector,platformInjector:s,rootComponent:e})}catch(s){return Promise.reject(s)}finally{wt(9)}}function on(n,e){return Ud(n,e?.equal)}var nf=class{[wi];constructor(e){this[wi]=e}destroy(){this[wi].destroy()}};function es(n,e){!e?.injector&&$b(es);let t=e?.injector??et(Ts),i=e?.manualCleanup!==!0?t.get(tc):null,r,s=t.get(p0,null,{optional:!0}),o=t.get(Zr);return s!==null&&!e?.forceRoot?(r=ET(s.view,o,n),i instanceof Ul&&i._lView===s.view&&(i=null)):r=wT(n,t.get(e_),o),r.injector=t,i!==null&&(r.onDestroyFn=i.onDestroy(()=>r.destroy())),new nf(r)}var v_=Ot(It({},ps),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,hasRun:!1,cleanupFns:void 0,zone:null,kind:"effect",onDestroyFn:Ho,run(){if(this.dirty=!1,this.hasRun&&!cl(this))return;this.hasRun=!0;let n=i=>(this.cleanupFns??=[]).push(i),e=wo(this),t=Ll(!1);try{this.maybeCleanup(),this.fn(n)}finally{Ll(t),ll(this,e)}},maybeCleanup(){if(this.cleanupFns?.length)try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[]}}}),MT=Ot(It({},v_),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){To(this),this.onDestroyFn(),this.maybeCleanup(),this.scheduler.remove(this)}}),ST=Ot(It({},v_),{consumerMarkedDirty(){this.view[Ge]|=8192,Zo(this.view),this.notifier.notify(13)},destroy(){To(this),this.onDestroyFn(),this.maybeCleanup(),this.view[$r]?.delete(this)}});function ET(n,e,t){let i=Object.create(ST);return i.view=n,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=e,i.fn=t,n[$r]??=new Set,n[$r].add(i),i.consumerMarkedDirty(i),i}function wT(n,e,t){let i=Object.create(MT);return i.fn=n,i.scheduler=e,i.notifier=t,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.schedule(i),i.notifier.notify(12),i}var Ni=new ut("");var x_=null;function na(){return x_}function Kf(n){x_??=n}var ta=class{};var br=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=Xf({type:n});static \u0275inj=rf({})}return n})();function Qf(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let i=t.indexOf("="),[r,s]=i==-1?[t,""]:[t.slice(0,i),t.slice(i+1)];if(r.trim()===e)return decodeURIComponent(s)}return null}var ep="browser",b_="server";function fc(n){return n===b_}var ia=class{};var gc=new ut(""),rp=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,i){this._zone=i,t.forEach(r=>{r.manager=this}),this._plugins=t.slice().reverse()}addEventListener(t,i,r,s){return this._findPluginFor(i).addEventListener(t,i,r,s)}getZone(){return this._zone}_findPluginFor(t){let i=this._eventNameToPlugin.get(t);if(i)return i;if(i=this._plugins.find(s=>s.supports(t)),!i)throw new rt(5101,!1);return this._eventNameToPlugin.set(t,i),i}static \u0275fac=function(i){return new(i||n)(gt(gc),gt(gn))};static \u0275prov=Pt({token:n,factory:n.\u0275fac})}return n})(),ra=class{_doc;constructor(e){this._doc=e}manager},pc="ng-app-id";function M_(n){for(let e of n)e.remove()}function S_(n,e){let t=e.createElement("style");return t.textContent=n,t}function CT(n,e,t,i){let r=n.head?.querySelectorAll(`style[${pc}="${e}"],link[${pc}="${e}"]`);if(r)for(let s of r)s.removeAttribute(pc),s instanceof HTMLLinkElement?i.set(s.href.slice(s.href.lastIndexOf("/")+1),{usage:0,elements:[s]}):s.textContent&&t.set(s.textContent,{usage:0,elements:[s]})}function np(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var sp=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;isServer;constructor(t,i,r,s={}){this.doc=t,this.appId=i,this.nonce=r,this.isServer=fc(s),CT(t,i,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,i){for(let r of t)this.addUsage(r,this.inline,S_);i?.forEach(r=>this.addUsage(r,this.external,np))}removeStyles(t,i){for(let r of t)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(t,i,r){let s=i.get(t);s?s.usage++:i.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(t,this.doc)))})}removeUsage(t,i){let r=i.get(t);r&&(r.usage--,r.usage<=0&&(M_(r.elements),i.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])M_(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(t,S_(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(t,np(i,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,i){return this.nonce&&i.setAttribute("nonce",this.nonce),this.isServer&&i.setAttribute(pc,this.appId),t.appendChild(i)}static \u0275fac=function(i){return new(i||n)(gt(Ni),gt(Df),gt(Af,8),gt(Qo))};static \u0275prov=Pt({token:n,factory:n.\u0275fac})}return n})(),tp={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},op=/%COMP%/g;var w_="%COMP%",DT=`_nghost-${w_}`,IT=`_ngcontent-${w_}`,AT=!0,RT=new ut("",{providedIn:"root",factory:()=>AT});function NT(n){return IT.replace(op,n)}function PT(n){return DT.replace(op,n)}function T_(n,e){return e.map(t=>t.replace(op,n))}var ap=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;platformId;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;platformIsServer;constructor(t,i,r,s,o,a,l,c=null,u=null){this.eventManager=t,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=s,this.doc=o,this.platformId=a,this.ngZone=l,this.nonce=c,this.tracingService=u,this.platformIsServer=fc(a),this.defaultRenderer=new sa(t,o,l,this.platformIsServer,this.tracingService)}createRenderer(t,i){if(!t||!i)return this.defaultRenderer;this.platformIsServer&&i.encapsulation===Ai.ShadowDom&&(i=Ot(It({},i),{encapsulation:Ai.Emulated}));let r=this.getOrCreateRenderer(t,i);return r instanceof mc?r.applyToHost(t):r instanceof oa&&r.applyStyles(),r}getOrCreateRenderer(t,i){let r=this.rendererByCompId,s=r.get(i.id);if(!s){let o=this.doc,a=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.platformIsServer,f=this.tracingService;switch(i.encapsulation){case Ai.Emulated:s=new mc(l,c,i,this.appId,u,o,a,d,f);break;case Ai.ShadowDom:return new ip(l,c,t,i,o,a,this.nonce,d,f);default:s=new oa(l,c,i,u,o,a,d,f);break}r.set(i.id,s)}return s}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(i){return new(i||n)(gt(rp),gt(sp),gt(Df),gt(RT),gt(Ni),gt(Qo),gt(gn),gt(Af),gt(rc,8))};static \u0275prov=Pt({token:n,factory:n.\u0275fac})}return n})(),sa=class{eventManager;doc;ngZone;platformIsServer;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,i,r,s){this.eventManager=e,this.doc=t,this.ngZone=i,this.platformIsServer=r,this.tracingService=s}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(tp[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(E_(e)?e.content:e).appendChild(t)}insertBefore(e,t,i){e&&(E_(e)?e.content:e).insertBefore(t,i)}removeChild(e,t){t.remove()}selectRootElement(e,t){let i=typeof e=="string"?this.doc.querySelector(e):e;if(!i)throw new rt(-5104,!1);return t||(i.textContent=""),i}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,i,r){if(r){t=r+":"+t;let s=tp[r];s?e.setAttributeNS(s,t,i):e.setAttribute(t,i)}else e.setAttribute(t,i)}removeAttribute(e,t,i){if(i){let r=tp[i];r?e.removeAttributeNS(r,t):e.removeAttribute(`${i}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,i,r){r&(_r.DashCase|_r.Important)?e.style.setProperty(t,i,r&_r.Important?"important":""):e.style[t]=i}removeStyle(e,t,i){i&_r.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,i){e!=null&&(e[t]=i)}setValue(e,t){e.nodeValue=t}listen(e,t,i,r){if(typeof e=="string"&&(e=na().getGlobalEventTarget(this.doc,e),!e))throw new rt(5102,!1);let s=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(s=this.tracingService.wrapEventListener(e,t,s)),this.eventManager.addEventListener(e,t,s,r)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;(this.platformIsServer?this.ngZone.runGuarded(()=>e(t)):e(t))===!1&&t.preventDefault()}}};function E_(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var ip=class extends sa{sharedStylesHost;hostEl;shadowRoot;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,l,c),this.sharedStylesHost=t,this.hostEl=i,this.shadowRoot=i.attachShadow({mode:"open"}),this.sharedStylesHost.addHost(this.shadowRoot);let u=r.styles;u=T_(r.id,u);for(let f of u){let h=document.createElement("style");a&&h.setAttribute("nonce",a),h.textContent=f,this.shadowRoot.appendChild(h)}let d=r.getExternalStyles?.();if(d)for(let f of d){let h=np(f,s);a&&h.setAttribute("nonce",a),this.shadowRoot.appendChild(h)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,i){return super.insertBefore(this.nodeOrShadowRoot(e),t,i)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost.removeHost(this.shadowRoot)}},oa=class extends sa{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,a,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=r;let u=i.styles;this.styles=c?T_(c,u):u,this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},mc=class extends oa{contentAttr;hostAttr;constructor(e,t,i,r,s,o,a,l,c){let u=r+"-"+i.id;super(e,t,i,s,o,a,l,c,u),this.contentAttr=NT(u),this.hostAttr=PT(u)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let i=super.createElement(e,t);return super.setAttribute(i,this.contentAttr,""),i}};var yc=class n extends ta{supportsDOMEvents=!0;static makeCurrent(){Kf(new n)}onAndCancel(e,t,i,r){return e.addEventListener(t,i,r),()=>{e.removeEventListener(t,i,r)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=LT();return t==null?null:FT(t)}resetBaseElement(){aa=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return Qf(document.cookie,e)}},aa=null;function LT(){return aa=aa||document.head.querySelector("base"),aa?aa.getAttribute("href"):null}function FT(n){return new URL(n,document.baseURI).pathname}var OT=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Pt({token:n,factory:n.\u0275fac})}return n})(),D_=(()=>{class n extends ra{constructor(t){super(t)}supports(t){return!0}addEventListener(t,i,r,s){return t.addEventListener(i,r,s),()=>this.removeEventListener(t,i,r,s)}removeEventListener(t,i,r,s){return t.removeEventListener(i,r,s)}static \u0275fac=function(i){return new(i||n)(gt(Ni))};static \u0275prov=Pt({token:n,factory:n.\u0275fac})}return n})(),C_=["alt","control","meta","shift"],kT={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},UT={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},I_=(()=>{class n extends ra{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,i,r,s){let o=n.parseEventName(i),a=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>na().onAndCancel(t,o.domEventName,a,s))}static parseEventName(t){let i=t.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let s=n._normalizeKey(i.pop()),o="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),o="code."),C_.forEach(c=>{let u=i.indexOf(c);u>-1&&(i.splice(u,1),o+=c+".")}),o+=s,i.length!=0||s.length===0)return null;let l={};return l.domEventName=r,l.fullKey=o,l}static matchEventFullKeyCode(t,i){let r=kT[t.key]||t.key,s="";return i.indexOf("code.")>-1&&(r=t.code,s="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),C_.forEach(o=>{if(o!==r){let a=UT[o];a(t)&&(s+=o+".")}}),s+=r,s===i)}static eventCallback(t,i,r){return s=>{n.matchEventFullKeyCode(s,t)&&r.runGuarded(()=>i(s))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(i){return new(i||n)(gt(Ni))};static \u0275prov=Pt({token:n,factory:n.\u0275fac})}return n})();function lp(n,e,t){return __(It({rootComponent:n,platformRef:t?.platformRef},BT(e)))}function BT(n){return{appProviders:[...WT,...n?.providers??[]],platformProviders:GT}}function VT(){yc.makeCurrent()}function HT(){return new Ii}function zT(){return d0(document),document}var GT=[{provide:Qo,useValue:ep},{provide:If,useValue:VT,multi:!0},{provide:Ni,useFactory:zT}];var WT=[{provide:Jl,useValue:"root"},{provide:Ii,useFactory:HT},{provide:gc,useClass:D_,multi:!0,deps:[Ni]},{provide:gc,useClass:I_,multi:!0,deps:[Ni]},ap,sp,rp,{provide:Cs,useExisting:ap},{provide:ia,useClass:OT},[]];var la={circle:{label:"Circle",width:10,height:8,note:"Classic single-guild circular turntable (10m \xD7 8m)"},row:{label:"Long Row",width:14,height:5,note:"Fence-line hedgerow or alley-cropping strip (14m \xD7 5m)"},multi:{label:"Multi-Guild",width:14,height:8,note:"Wide plot for 2\u20133 overlapping guilds & shared bridges (14m \xD7 8m)"}},A_={woodchips:{label:"Woodchips",note:"Fungal-rich arborist mulch that locks in moisture & suppresses weeds",bgHex:"#dfd3be",dotHex:"#a98960"},meadow:{label:"Meadow",note:"Soft orchard grass & wildflowers for pollinator alleys",bgHex:"#d7e5c6",dotHex:"#7fa364"},humus:{label:"Leaf Mold",note:"Dark woodland humus & compost for shade-loving roots",bgHex:"#cfc7b8",dotHex:"#6b5542"},gravel:{label:"Warm Gravel",note:"Free-draining limestone gravel for dry Mediterranean sun-traps",bgHex:"#e8e0cf",dotHex:"#b8a88a"}},R_={"central-eu":{label:"Central Europe / Austria",zone:"USDA 6b\u20137a"},maritime:{label:"Temperate Maritime / PNW",zone:"USDA 8a\u20138b"},mediterranean:{label:"Mediterranean / Warm Dry",zone:"USDA 9b\u201310a"}},N_={canopy:{label:"Canopy Anchor",color:"#2b6e44"},"nitrogen-fixer":{label:"Nitrogen Fixer",color:"#1fa35b"},accumulator:{label:"Dynamic Accumulator",color:"#7c52b8"},pollinator:{label:"Pollinator Magnet",color:"#d4941e"},mulch:{label:"Living Mulch",color:"#4c9450"},"pest-confuser":{label:"Pest Confuser",color:"#c44d63"}},P_=[{layer:1,label:"Canopy",height:"3.5m+",role:"Tall focal fruit/nut trees casting dappled shade",color:"#1f6a40"},{layer:2,label:"Sub-Canopy",height:"~2.5m",role:"Smaller trees & woody nitrogen-fixers",color:"#3b804e"},{layer:3,label:"Shrub",height:"~1.8m",role:"Berry bushes placed around the sunny drip line",color:"#5b8a42"},{layer:4,label:"Herbaceous",height:"~1.0m",role:"Mineral-mining, aromatic & pollinator herbs",color:"#7c52b8"},{layer:5,label:"Groundcover",height:"<0.4m",role:"Spreading living mulch that holds soil moisture",color:"#4c9450"},{layer:6,label:"Root / Bulb",height:"Underground",role:"Shade-tolerant bulbs & edible roots below trees",color:"#a06938"},{layer:7,label:"Vine / Climber",height:"Vertical",role:"Climbs poles or tree edges for vertical harvest",color:"#c85a32"}],L_=["J","F","M","A","M","J","J","A","S","O","N","D"],cp=[{id:"apple",name:"Heritage Apple",scientificName:"Malus domestica",layer:1,layerLabel:"Canopy",radiusMeters:1.8,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#c94545",shortNote:"Classic temperate guild anchor; casts dappled shade northward."},{id:"fig",name:"Hardy Fig",scientificName:"Ficus carica",layer:1,layerLabel:"Canopy",radiusMeters:1.7,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["maritime","mediterranean","central-eu"],harvestMonths:[7,8,9],color:"#7f4c7a",shortNote:"Loves warm sunny spots; generous late-summer fruit."},{id:"hazelnut",name:"Hazelnut",scientificName:"Corylus avellana",layer:2,layerLabel:"Sub-Canopy",radiusMeters:1.35,castsShade:!0,sunNeed:"partial",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#9c6b39",shortNote:"Protein-rich autumn nuts; thrives on sunny or partly shaded edges."},{id:"autumn_olive",name:"Sea Buckthorn / Goumi",scientificName:"Elaeagnus multiflora",layer:3,layerLabel:"Shrub",radiusMeters:1.05,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8],color:"#d97a2b",shortNote:"Woody nitrogen-fixing berry shrub that supercharges neighboring fruit trees."},{id:"elderberry",name:"Elderberry",scientificName:"Sambucus nigra",layer:3,layerLabel:"Shrub",radiusMeters:1.1,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[5,6,8,9],color:"#5c2d73",shortNote:"Spring blossoms and late-summer berries; wildlife magnet."},{id:"comfrey",name:"Bocking 14 Comfrey",scientificName:"Symphytum \xD7 uplandicum",layer:4,layerLabel:"Herbaceous",radiusMeters:.65,castsShade:!1,sunNeed:"partial",functions:["accumulator","mulch","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[4,5,6,7,8,9],color:"#7d5eb8",shortNote:"Deep taproot mines potassium & minerals; chop-and-drop mulch powerhouse."},{id:"lavender",name:"Lavender",scientificName:"Lavandula angustifolia",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["pollinator","pest-confuser"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8],color:"#8e6ce0",shortNote:"Aromatic bee magnet that confuses orchard pests on sunny southern edges."},{id:"chives",name:"Chives & Alliums",scientificName:"Allium schoenoprasum",layer:4,layerLabel:"Herbaceous",radiusMeters:.45,castsShade:!1,sunNeed:"full",functions:["pest-confuser","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[4,5,6,7,8,9],color:"#c75b82",shortNote:"Classic apple-tree companion that deters aphids and apple scab."},{id:"clover",name:"White Clover",scientificName:"Trifolium repens",layer:5,layerLabel:"Groundcover",radiusMeters:.8,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","mulch","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8],color:"#4ea352",shortNote:"Living carpet that fixes atmospheric nitrogen and holds soil moisture."},{id:"strawberry",name:"Alpine Strawberry",scientificName:"Fragaria vesca",layer:5,layerLabel:"Groundcover",radiusMeters:.55,castsShade:!1,sunNeed:"partial",functions:["mulch"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8,9],color:"#cf3c4e",shortNote:"Edible groundcover that fruits happily in dappled orchard light."},{id:"wild_garlic",name:"Wild Garlic (B\xE4rlauch)",scientificName:"Allium ursinum",layer:6,layerLabel:"Root / Shade",radiusMeters:.6,castsShade:!1,sunNeed:"shade",functions:["pest-confuser","mulch"],climates:["central-eu","maritime"],harvestMonths:[3,4,5],color:"#2e8247",shortNote:"Thrives on the cool northern shade side of canopy trees in early spring."},{id:"runner_bean",name:"Scarlet Runner Bean",scientificName:"Phaseolus coccineus",layer:7,layerLabel:"Vine",radiusMeters:.5,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[7,8,9,10],color:"#d94848",shortNote:"Climbs upward for light while fixing nitrogen and feeding hummingbirds/bees."},{id:"black_currant",name:"Black Currant",scientificName:"Ribes nigrum",layer:3,layerLabel:"Shrub",radiusMeters:.95,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[6,7],color:"#432954",shortNote:"Shade-tolerant vitamin-C berry shrub that fruits happily along northern tree edges."},{id:"rhubarb",name:"Garden Rhubarb",scientificName:"Rheum rhabarbarum",layer:4,layerLabel:"Herbaceous",radiusMeters:.75,castsShade:!1,sunNeed:"partial",functions:["mulch","accumulator"],climates:["central-eu","maritime"],harvestMonths:[4,5,6],color:"#b8374a",shortNote:"Giant umbrella leaves smother weeds naturally while yielding tart ruby spring stalks."},{id:"borage",name:"Starflower Borage",scientificName:"Borago officinalis",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["pollinator","accumulator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8,9],color:"#2e64c4",shortNote:"Refills nectar every 2 minutes for bees; deep taproot mines potassium and calcium."},{id:"pear",name:"European Pear",scientificName:"Pyrus communis",layer:1,layerLabel:"Canopy",radiusMeters:1.75,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#9e9c34",shortNote:"Graceful upright orchard tree with lighter, narrower shade than heritage apple."},{id:"gooseberry",name:"European Gooseberry",scientificName:"Ribes uva-crispa",layer:3,layerLabel:"Shrub",radiusMeters:.85,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[6,7],color:"#889941",shortNote:"Classic cool-climate understory berry that fruits reliably in dappled tree shade."},{id:"rosemary",name:"Woody Rosemary",scientificName:"Salvia rosmarinus",layer:4,layerLabel:"Herbaceous",radiusMeters:.65,castsShade:!1,sunNeed:"full",functions:["pollinator","pest-confuser"],climates:["mediterranean","maritime","central-eu"],harvestMonths:[3,4,5,6,7,8,9,10,11],color:"#3f6e5c",shortNote:"Evergreen aromatic shrub-herb that deters orchard moths and feeds early bees."},{id:"yarrow",name:"Common Yarrow",scientificName:"Achillea millefolium",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["accumulator","pollinator","pest-confuser"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8,9],color:"#c9a64b",shortNote:"Dynamic accumulator whose flat flower heads summon ladybugs and hoverflies."},{id:"grape",name:"Hardy Grapevine",scientificName:"Vitis vinifera",layer:7,layerLabel:"Vine",radiusMeters:.85,castsShade:!1,sunNeed:"full",functions:["pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[8,9,10],color:"#5f377a",shortNote:"Vertical climbing vine that turns sunlit trellises and warm edges into heavy autumn yield."}],Gt=Object.fromEntries(cp.map(n=>[n.id,n])),Ls=[{id:"apple_guild",name:"Heritage Apple Guild",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Classic Tree Guild",story:"Text-book temperate fruit tree guild: comfrey mines minerals, clover & autumn olive fix nitrogen, chives confuse aphids, and wild garlic tucks into the cool northern shade.",plants:[{speciesId:"apple",x:5,y:4},{speciesId:"comfrey",x:3.4,y:4.8},{speciesId:"clover",x:5.4,y:5.7},{speciesId:"lavender",x:6.7,y:5.2},{speciesId:"chives",x:4.2,y:5.6},{speciesId:"wild_garlic",x:4.8,y:2.1},{speciesId:"strawberry",x:6.4,y:3.4},{speciesId:"autumn_olive",x:2,y:3.4}]},{id:"fig_sun_trap",name:"Mediterranean Fig Sun-Trap",category:"Orchard",climate:"mediterranean",site:"Warm South-Facing \xB7 Drought-Tolerant",story:"Built for hot, dry yards: Hardy Fig anchors the center while drought-loving Lavender, Borage, and Chives draw pollinators and White Clover shades the soil from baking sun.",plants:[{speciesId:"fig",x:5,y:3.6},{speciesId:"lavender",x:3.6,y:5.2},{speciesId:"lavender",x:6.4,y:5.2},{speciesId:"borage",x:5,y:5.6},{speciesId:"clover",x:4.2,y:4.8},{speciesId:"chives",x:6.2,y:4.4},{speciesId:"strawberry",x:3.6,y:3.8},{speciesId:"runner_bean",x:7,y:3.6}]},{id:"hazelnut_coppice",name:"Hazelnut & Currant Coppice",category:"Orchard",climate:"central-eu",site:"Sun to Part-Shade \xB7 Nut & Berry",story:"A productive mid-height nut guild that fits medium yards: Hazelnut pairs with shade-tolerant Black Currant, Rhubarb living mulch, and nitrogen-fixing Autumn Olive.",plants:[{speciesId:"hazelnut",x:4.8,y:3.8},{speciesId:"autumn_olive",x:2.3,y:4.3},{speciesId:"black_currant",x:7,y:3.2},{speciesId:"rhubarb",x:3.5,y:5.1},{speciesId:"comfrey",x:6,y:4.9},{speciesId:"wild_garlic",x:4.8,y:2.3},{speciesId:"clover",x:4.8,y:5.4}]},{id:"berry_pollinator_border",name:"Sunny Berry & Pollinator Border",category:"Small Space",climate:"central-eu",site:"No Tall Tree \xB7 Courtyard / Small Yard",story:"Proof you do not need a canopy tree! Elderberry and Black Currant anchor a compact berry border ringed with Borage, Lavender, Alpine Strawberries, and Chives.",plants:[{speciesId:"elderberry",x:3.8,y:3.4},{speciesId:"black_currant",x:6.5,y:3.6},{speciesId:"borage",x:5.1,y:4.8},{speciesId:"lavender",x:3.3,y:5.1},{speciesId:"strawberry",x:6.4,y:5.2},{speciesId:"chives",x:4.4,y:5.7},{speciesId:"clover",x:5.6,y:5.8}]},{id:"kitchen_herb_patch",name:"Kitchen Pantry & Bean Trellis",category:"Small Space",climate:"maritime",site:"Compact Full Sun \xB7 Daily Cooking Yield",story:"High-yield edible border with zero tall trees: vertical Scarlet Runner Beans climb behind Rhubarb, Chives, Lavender, Borage, and ever-bearing Alpine Strawberries.",plants:[{speciesId:"runner_bean",x:4.1,y:2.8},{speciesId:"runner_bean",x:5.9,y:2.8},{speciesId:"rhubarb",x:3.4,y:4.4},{speciesId:"borage",x:5,y:4.3},{speciesId:"lavender",x:6.6,y:4.4},{speciesId:"chives",x:4.3,y:5.5},{speciesId:"strawberry",x:5.7,y:5.5},{speciesId:"clover",x:5,y:6.1}]},{id:"woodland_edge",name:"Shady Woodland Edge Glade",category:"Shade & Edge",climate:"central-eu",site:"Dappled / Partial Shade \xB7 Cool North Side",story:"Designed for cooler or north-facing slopes: Wild Garlic carpets the northern tree shadow while Black Currant, Rhubarb, Comfrey, and Alpine Strawberry thrive in dappled light.",plants:[{speciesId:"hazelnut",x:3.6,y:3.4},{speciesId:"elderberry",x:6.9,y:3.5},{speciesId:"wild_garlic",x:3.6,y:1.9},{speciesId:"black_currant",x:5.4,y:2.8},{speciesId:"rhubarb",x:4.6,y:4.6},{speciesId:"comfrey",x:6.2,y:4.7},{speciesId:"strawberry",x:5.2,y:5.6}]},{id:"soil_pioneer",name:"Soil-Repair Pioneer Guild",category:"Soil & Wildlife",climate:"central-eu",site:"Compacted Clay / Tired Lawn Restoration",story:"Supercharges dead soil in 2\u20133 seasons: Autumn Olive, White Clover, and Runner Beans pump in nitrogen while deep Comfrey and Borage taproots break clay and cycle minerals.",plants:[{speciesId:"autumn_olive",x:5,y:3.8},{speciesId:"comfrey",x:3.5,y:4.4},{speciesId:"comfrey",x:6.5,y:4.4},{speciesId:"borage",x:4.3,y:5.4},{speciesId:"borage",x:5.7,y:5.4},{speciesId:"clover",x:5,y:5},{speciesId:"rhubarb",x:3.9,y:2.6},{speciesId:"runner_bean",x:6.3,y:2.8}]},{id:"all_season_pantry",name:"All-Season Harvest Pantry",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Continuous Mar\u2013Oct Harvest",story:"Tuned for the 12-month calendar: Wild Garlic & Rhubarb open spring, Black Currant & Strawberries carry summer, and Heritage Apple, Runner Beans & Autumn Olive close autumn.",plants:[{speciesId:"apple",x:5,y:4},{speciesId:"wild_garlic",x:5,y:2.1},{speciesId:"rhubarb",x:3.3,y:4.5},{speciesId:"black_currant",x:7.4,y:3.4},{speciesId:"strawberry",x:6.3,y:5.2},{speciesId:"chives",x:4.4,y:5.6},{speciesId:"runner_bean",x:5.8,y:5.8},{speciesId:"autumn_olive",x:2.1,y:3.3},{speciesId:"borage",x:3.8,y:5.5}]},{id:"pollinator_haven",name:"Starflower & Lavender Pollinator Haven",category:"Soil & Wildlife",climate:"maritime",site:"Sunny Meadow \xB7 Bees, Hoverflies & Birds",story:"Non-stop nectar from April to October: Elderberry and Borage anchor a bee sanctuary ringed with fragrant Lavender, Chives, White Clover, and Scarlet Runner Beans.",plants:[{speciesId:"elderberry",x:5,y:3.5},{speciesId:"borage",x:3.6,y:4.6},{speciesId:"borage",x:6.4,y:4.6},{speciesId:"lavender",x:4.2,y:5.6},{speciesId:"lavender",x:5.8,y:5.6},{speciesId:"chives",x:5,y:5.2},{speciesId:"clover",x:3.2,y:3.6},{speciesId:"runner_bean",x:6.9,y:3.4}]},{id:"edible_hedgerow",name:"Three-Tier Edible Privacy Hedge",category:"Shade & Edge",climate:"central-eu",plotShape:"row",site:"Long Row (14m \xD7 5m) \xB7 Living Windbreak",story:"A 14-meter layered fence-line hedgerow: Hazelnut, Autumn Olive, and Elderberry step down from the North back edge to Black Currant, Comfrey, Lavender, and Strawberries along the sunny South front.",plants:[{speciesId:"hazelnut",x:2.4,y:1.6},{speciesId:"autumn_olive",x:6.4,y:1.5},{speciesId:"elderberry",x:10.6,y:1.6},{speciesId:"black_currant",x:4.4,y:2.9},{speciesId:"gooseberry",x:8.5,y:2.9},{speciesId:"comfrey",x:12.2,y:2.7},{speciesId:"strawberry",x:2.8,y:3.8},{speciesId:"clover",x:6.5,y:3.9},{speciesId:"lavender",x:10.5,y:3.9}]},{id:"pear_yarrow_guild",name:"European Pear & Yarrow Guild",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Classic Pear Understory",story:"Graceful European Pear anchors the center while Yarrow summons beneficial hoverflies, Gooseberry fruits along the dappled edge, Comfrey mines minerals, and Wild Garlic fills the cool North shade.",plants:[{speciesId:"pear",x:5,y:4},{speciesId:"yarrow",x:3.6,y:5.1},{speciesId:"yarrow",x:6.3,y:5.2},{speciesId:"gooseberry",x:7.3,y:3.7},{speciesId:"comfrey",x:3.3,y:4.1},{speciesId:"clover",x:5,y:5.7},{speciesId:"wild_garlic",x:5,y:2.1},{speciesId:"autumn_olive",x:2,y:3.2}]},{id:"mediterranean_vineyard",name:"Rosemary & Grape Sun Pergola",category:"Orchard",climate:"mediterranean",site:"Hot & Dry \xB7 Mediterranean Patio",story:"A sun-drenched Mediterranean oasis: Hardy Fig pairs with climbing Hardy Grapevines on the sunny flank, underscored by drought-hardy Rosemary, Lavender, Yarrow, Borage, and White Clover.",plants:[{speciesId:"fig",x:4.5,y:3.6},{speciesId:"grape",x:7,y:3.6},{speciesId:"grape",x:7.4,y:5},{speciesId:"rosemary",x:3.1,y:4.9},{speciesId:"lavender",x:5.8,y:5.3},{speciesId:"yarrow",x:4.4,y:5.6},{speciesId:"borage",x:5.9,y:4.3},{speciesId:"clover",x:3.9,y:4.7}]},{id:"apothecary_tea_garden",name:"Culinary Tea & Apothecary Border",category:"Small Space",climate:"maritime",site:"No Tall Tree \xB7 Aromatic Herb Sanctuary",story:"Zero tall trees needed\u2014an intensely fragrant culinary & tea border layering evergreen Rosemary, Lavender, Yarrow, Starflower Borage, Chives, Alpine Strawberry, and White Clover.",plants:[{speciesId:"rosemary",x:3.7,y:3.4},{speciesId:"rosemary",x:6.3,y:3.4},{speciesId:"yarrow",x:5,y:3.1},{speciesId:"lavender",x:3.3,y:4.9},{speciesId:"borage",x:5,y:4.6},{speciesId:"lavender",x:6.7,y:4.9},{speciesId:"chives",x:4.2,y:5.6},{speciesId:"strawberry",x:5.8,y:5.6},{speciesId:"clover",x:5,y:6.2}]},{id:"gooseberry_shade_understory",name:"Gooseberry & Currant Shade Glade",category:"Shade & Edge",climate:"central-eu",site:"Dappled Shade \xB7 Cool Orchard Understory",story:"Built for cooler sites and dappled light: European Pear and Hazelnut cast light shade over Gooseberry, Black Currant, Rhubarb, Wild Garlic, and Alpine Strawberries.",plants:[{speciesId:"pear",x:3.6,y:3.6},{speciesId:"hazelnut",x:6.8,y:3.5},{speciesId:"gooseberry",x:5.4,y:4.9},{speciesId:"black_currant",x:2.6,y:5.2},{speciesId:"wild_garlic",x:3.6,y:1.9},{speciesId:"rhubarb",x:6.6,y:5.1},{speciesId:"strawberry",x:4.2,y:5.5},{speciesId:"yarrow",x:5.1,y:6}]},{id:"dual_orchard_bridge",name:"Twin Apple & Pear Bridge Guild",category:"Orchard",climate:"central-eu",plotShape:"multi",site:"Multi-Guild Plot (14m \xD7 8m) \xB7 Shared Support Bridge",story:"Shows how neighboring guilds connect: Heritage Apple and European Pear sit side-by-side while a shared Autumn Olive, Comfrey, and Yarrow pollinator corridor bridges nitrogen and beneficial insects to both trees.",plants:[{speciesId:"apple",x:3.8,y:4},{speciesId:"pear",x:10.2,y:4},{speciesId:"autumn_olive",x:7,y:3.7},{speciesId:"comfrey",x:5.6,y:5},{speciesId:"comfrey",x:8.4,y:5},{speciesId:"yarrow",x:7,y:5.5},{speciesId:"clover",x:3.9,y:5.7},{speciesId:"clover",x:10.1,y:5.7},{speciesId:"wild_garlic",x:3.8,y:2.1},{speciesId:"wild_garlic",x:10.2,y:2.1},{speciesId:"chives",x:2.3,y:5.1},{speciesId:"borage",x:11.7,y:5.1}]},{id:"fenceline_berry_alley",name:"South-Facing Grape & Berry Row",category:"Small Space",climate:"maritime",plotShape:"row",site:"Long Row (14m \xD7 5m) \xB7 Fence / Driveway Strip",story:"Turns a narrow sunny fence line into an edible alley: trellised Hardy Grapevines and Runner Beans line the North fence behind Black Currant, Gooseberry, Rosemary, Lavender, and Alpine Strawberries.",plants:[{speciesId:"grape",x:2.6,y:1.4},{speciesId:"grape",x:6.4,y:1.4},{speciesId:"runner_bean",x:10.6,y:1.4},{speciesId:"black_currant",x:4.5,y:2.4},{speciesId:"gooseberry",x:8.5,y:2.4},{speciesId:"rosemary",x:12.1,y:2.5},{speciesId:"lavender",x:2.8,y:3.6},{speciesId:"borage",x:6.4,y:3.6},{speciesId:"strawberry",x:9.8,y:3.7},{speciesId:"chives",x:4.6,y:3.8}]}],up=Object.fromEntries(Ls.map(n=>[n.id,n.plants]));var F_="guildcraft_layout_v1",dp="guildcraft_saved_guilds_v1",Mr=class n{plotShape=xt("circle");get yardWidth(){return la[this.plotShape()].width}get yardHeight(){return la[this.plotShape()].height}climate=xt("central-eu");groundStyle=xt("woodchips");activeBrushSpeciesId=xt(null);selectedPlantUid=xt(null);showSynergies=xt(!0);showShade=xt(!0);showLabels=xt(!0);activePresetId=xt("apple_guild");activeMonth=xt(null);plants=xt(this.loadInitialPlants());savedGuilds=xt(this.loadSavedGuilds());uidCounter=100;activePreset=on(()=>{let e=this.activePresetId();return e?Ls.find(t=>t.id===e)??null:null});availableSpecies=on(()=>{let e=this.climate();return cp.filter(t=>t.climates.includes(e))});selectedPlant=on(()=>{let e=this.selectedPlantUid();return this.plants().find(t=>t.uid===e)??null});spatialLinks=on(()=>{let e=this.plants(),t=[];for(let i=0;i<e.length;i++){let r=e[i],s=Gt[r.speciesId];if(!s)continue;let o=!1;for(let a=i+1;a<e.length;a++){let l=e[a],c=Gt[l.speciesId];if(!c)continue;let u=Math.hypot(r.x-l.x,r.y-l.y),d=`${u.toFixed(1)} m`;if(s.layer<=2&&c.layer!==7&&u<.6?t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${c.name} is too close to ${s.name} trunk (${d}) \u2014 leave 0.6 m clear`}):c.layer<=2&&s.layer!==7&&u<.6&&t.push({fromUid:l.uid,toUid:r.uid,kind:"warning",label:`${s.name} is too close to ${c.name} trunk (${d}) \u2014 leave 0.6 m clear`}),s.layer<=3&&c.layer===s.layer){let p=(s.radiusMeters+c.radiusMeters)*.82;u<p&&t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${s.name} & ${c.name} are crowded (${d}) \u2014 aim for ~${(s.radiusMeters+c.radiusMeters).toFixed(1)} m`})}s.layer<=2&&c.layer===3&&u<s.radiusMeters*.9?t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${c.name} is under ${s.name} canopy \u2014 move shrub outside drip line`}):c.layer<=2&&s.layer===3&&u<c.radiusMeters*.9&&t.push({fromUid:l.uid,toUid:r.uid,kind:"warning",label:`${s.name} is under ${c.name} canopy \u2014 move shrub outside drip line`});let f=s.radiusMeters+c.radiusMeters+1.25;if(u<=f&&u>=.55){let p=s.layer<=3,_=c.layer<=3;p&&c.functions.includes("nitrogen-fixer")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} feeds nitrogen to ${s.name} (${d})`}):_&&s.functions.includes("nitrogen-fixer")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} feeds nitrogen to ${c.name} (${d})`}),p&&c.functions.includes("accumulator")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} mines minerals for ${s.name} (${d})`}):_&&s.functions.includes("accumulator")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} mines minerals for ${c.name} (${d})`}),p&&c.functions.includes("pest-confuser")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} protects ${s.name} from pests (${d})`}):_&&s.functions.includes("pest-confuser")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} protects ${c.name} from pests (${d})`})}let h=(p,_,m,g)=>{if(!_.castsShade||g.castsShade)return!1;let S=Math.abs(m.x-p.x)<_.radiusMeters*.95,C=m.y<p.y&&m.y>p.y-_.radiusMeters*1.45;return S&&C?(g.sunNeed==="shade"?t.push({fromUid:p.uid,toUid:m.uid,kind:"synergy",label:`${_.name} shelters ${g.name} in cool northern shade`}):g.sunNeed==="full"&&t.push({fromUid:p.uid,toUid:m.uid,kind:"warning",label:`${g.name} gets too much shade under ${_.name} \u2014 move South`}),!0):!1};h(r,s,l,c),h(l,c,r,s)&&(o=!0)}s.sunNeed==="shade"&&(o||e.some(l=>{if(l.uid===r.uid)return!1;let c=Gt[l.speciesId];return c?.castsShade?Math.abs(r.x-l.x)<c.radiusMeters*.95&&r.y<l.y&&r.y>l.y-c.radiusMeters*1.45:!1})||t.push({fromUid:r.uid,toUid:r.uid,kind:"warning",label:`${s.name} gets too much direct sun \u2014 move to the cool North side of a tree`}))}return t});coveredFunctions=on(()=>{let e=new Set;for(let t of this.plants())Gt[t.speciesId]?.functions.forEach(r=>e.add(r));return e});guildScore=on(()=>{let e=this.coveredFunctions().size/6*55,t=this.spatialLinks().filter(s=>s.kind==="synergy").length,i=this.spatialLinks().filter(s=>s.kind==="warning").length,r=e+Math.min(45,t*7)-i*10;return Math.max(0,Math.min(100,Math.round(r)))});monthlyHarvest=on(()=>{let e=new Array(12).fill(0);for(let t of this.plants()){let i=Gt[t.speciesId];if(i)for(let r of i.harvestMonths)e[r-1]+=1}return e});evaluatePlacement(e,t,i,r){let s=Gt[e];if(!s)return{status:"ok",headline:"Click to place",reasons:[],previewLinks:[]};let o=[],a=[],l=[],c=!1;for(let u of this.plants()){if(r&&u.uid===r)continue;let d=Gt[u.speciesId];if(!d)continue;let f=Math.hypot(t-u.x,i-u.y),h=`${f.toFixed(1)} m`;if(d.layer<=2&&s.layer!==7&&f<.6?(a.push(`Too close to ${d.name} trunk (${h}) \u2014 leave 0.6 m clear`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:f})):s.layer<=2&&d.layer!==7&&f<.6&&(a.push(`Trunk too close to ${d.name} (${h}) \u2014 leave 0.6 m clear`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:f})),s.layer<=3&&d.layer===s.layer){let _=(s.radiusMeters+d.radiusMeters)*.82;if(f<_){let m=(s.radiusMeters+d.radiusMeters).toFixed(1);a.push(`Too close to ${d.name} (${h}) \u2014 aim for ~${m} m apart`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:f})}}if(s.layer===3&&d.layer<=2&&f<d.radiusMeters*.9&&(a.push(`Too deep under ${d.name} (${h}) \u2014 place shrub outside drip line`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:f})),d.castsShade&&!s.castsShade){let _=Math.abs(t-u.x)<d.radiusMeters*.95,m=i<u.y&&i>u.y-d.radiusMeters*1.45;_&&m&&(c=!0,s.sunNeed==="shade"?(o.push(`Loves cool northern shade from ${d.name} (${h})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:f})):s.sunNeed==="full"&&(a.push(`Too much shade under ${d.name} \u2014 move to sunny South side`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:f})))}if(s.castsShade&&!d.castsShade){let _=Math.abs(u.x-t)<s.radiusMeters*.95,m=u.y<i&&u.y>i-s.radiusMeters*1.45;_&&m&&d.sunNeed==="full"&&(a.push(`Will cast too much shade on sun-loving ${d.name}`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:f}))}let p=s.radiusMeters+d.radiusMeters+1.25;if(f<=p&&f>=.6){let m=d.layer<=2&&f>=d.radiusMeters*.65&&f<=d.radiusMeters*1.35?`ideal drip line, ${h}`:h;d.layer<=3&&s.functions.includes("nitrogen-fixer")?(o.push(`Feeds nitrogen to ${d.name} (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:f})):s.layer<=3&&d.functions.includes("nitrogen-fixer")?(o.push(`Gets nitrogen from ${d.name} (${h})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:f})):d.layer<=3&&s.functions.includes("accumulator")?(o.push(`Mines deep minerals for ${d.name} (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:f})):d.layer<=3&&s.functions.includes("pest-confuser")&&(o.push(`Protects ${d.name} from pests (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:f}))}}return s.sunNeed==="shade"&&!c&&a.push("Too much direct sun \u2014 tuck on the cool North side of a canopy tree"),a.length>0?{status:"warning",headline:`\u26A0 ${a[0]}`,reasons:[...a,...o],previewLinks:l}:o.length>0?{status:"great",headline:`\u2713 Great spot: ${o[0]}`,reasons:o,previewLinks:l}:{status:"ok",headline:s.layer<=2?"Good open sun for a canopy anchor (~3.5\u20134m from other trees)":"Open sun \u2014 move near a tree drip line (green ring) to form a guild",reasons:[],previewLinks:l}}nextUid(){return`g_${Date.now()}_${this.uidCounter++}`}placePlant(e,t,i,r=!1){let s=Math.max(.5,Math.min(this.yardWidth-.5,Number(t.toFixed(2)))),o=Math.max(.5,Math.min(this.yardHeight-.5,Number(i.toFixed(2)))),a=this.nextUid();this.plants.update(l=>[...l,{uid:a,speciesId:e,x:s,y:o}]),this.selectedPlantUid.set(a),r||this.activeBrushSpeciesId.set(null),this.persist()}movePlant(e,t,i){let r=Math.max(.4,Math.min(this.yardWidth-.4,Number(t.toFixed(2)))),s=Math.max(.4,Math.min(this.yardHeight-.4,Number(i.toFixed(2))));this.plants.update(o=>o.map(a=>a.uid===e?Ot(It({},a),{x:r,y:s}):a)),this.persist()}removePlant(e){this.plants.update(t=>t.filter(i=>i.uid!==e)),this.selectedPlantUid()===e&&this.selectedPlantUid.set(null),this.persist()}setPlotShape(e){let t=this.yardWidth,i=this.yardHeight;this.plotShape.set(e);let r=this.yardWidth,s=this.yardHeight,o=(r-t)*.5,a=(s-i)*.5;this.plants.update(l=>l.map(c=>Ot(It({},c),{x:Number(Math.max(.6,Math.min(r-.6,c.x+o)).toFixed(2)),y:Number(Math.max(.6,Math.min(s-.6,c.y+a)).toFixed(2))}))),this.persist()}loadPreset(e){if(e==="blank"){this.plants.set([]),this.selectedPlantUid.set(null),this.activePresetId.set(null),this.persist();return}let t=Ls.find(r=>r.id===e),i=t?.plants??up[e]??[];t?(this.climate.set(t.climate),this.plotShape.set(t.plotShape??"circle"),this.activePresetId.set(t.id),t.climate==="mediterranean"?this.groundStyle.set("gravel"):t.category==="Shade & Edge"?this.groundStyle.set("humus"):t.id==="pollinator_haven"||t.id==="berry_pollinator_border"?this.groundStyle.set("meadow"):this.groundStyle.set("woodchips")):this.activePresetId.set(null),this.plants.set(i.map(r=>({uid:this.nextUid(),speciesId:r.speciesId,x:r.x,y:r.y}))),this.selectedPlantUid.set(null),this.persist()}saveCurrentGuild(e){let t=e.trim();if(!t)return;let i={id:`sg_${Date.now()}`,name:t,climate:this.climate(),plotShape:this.plotShape(),createdAt:Date.now(),plants:this.plants().map(r=>({speciesId:r.speciesId,x:r.x,y:r.y}))};this.savedGuilds.update(r=>[i,...r].slice(0,20));try{localStorage.setItem(dp,JSON.stringify(this.savedGuilds()))}catch{}}loadSavedGuild(e){let t=this.savedGuilds().find(i=>i.id===e);t&&(this.climate.set(t.climate),this.plotShape.set(t.plotShape??"circle"),this.activePresetId.set(null),this.plants.set(t.plants.map(i=>({uid:this.nextUid(),speciesId:i.speciesId,x:i.x,y:i.y}))),this.selectedPlantUid.set(null),this.persist())}deleteSavedGuild(e){this.savedGuilds.update(t=>t.filter(i=>i.id!==e));try{localStorage.setItem(dp,JSON.stringify(this.savedGuilds()))}catch{}}getShareUrl(){let e={c:this.climate(),s:this.plotShape(),p:this.plants().map(r=>[r.speciesId,r.x,r.y])},t=btoa(unescape(encodeURIComponent(JSON.stringify(e))));return`${window.location.href.split("#")[0]}#guild=${t}`}exportPlanJson(){return JSON.stringify({climate:this.climate(),yardMeters:{width:this.yardWidth,height:this.yardHeight},guildScore:this.guildScore(),plants:this.plants().map(e=>({species:Gt[e.speciesId]?.name??e.speciesId,scientificName:Gt[e.speciesId]?.scientificName,xMeters:e.x,yMeters:e.y}))},null,2)}persist(){try{localStorage.setItem(F_,JSON.stringify(this.plants()))}catch{}}loadSavedGuilds(){try{let e=localStorage.getItem(dp);if(e){let t=JSON.parse(e);if(Array.isArray(t))return t}}catch{}return[]}loadInitialPlants(){try{let e=window.location.hash;if(e.startsWith("#guild=")){let t=e.slice(7),i=decodeURIComponent(escape(atob(t))),r=JSON.parse(i);if(r.c&&this.climate.set(r.c),r.s&&this.plotShape.set(r.s),Array.isArray(r.p)&&r.p.length>0)return this.activePresetId.set(null),r.p.filter(s=>Gt[s[0]]).map((s,o)=>({uid:`g_share_${o}`,speciesId:s[0],x:Number(s[1]),y:Number(s[2])}))}}catch{}try{let e=localStorage.getItem(F_);if(e){let t=JSON.parse(e);if(Array.isArray(t)){let i=new Set;return t.map(r=>{if(!r.uid||i.has(r.uid)){let s=this.nextUid();return i.add(s),Ot(It({},r),{uid:s})}return i.add(r.uid),r})}}}catch{}return up.apple_guild.map((e,t)=>({uid:`g_init_${t}`,speciesId:e.speciesId,x:e.x,y:e.y}))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Pt({token:n,factory:n.\u0275fac,providedIn:"root"})};var hn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ln={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mv=0,jp=1,gv=2;var Wa=1,yv=2,yo=3,Lr=0,Dn=1,Jt=2,cs=0,_o=1,$p=2,qp=3,Xp=4,_v=5;var us=100,vv=101,xv=102,bv=103,Mv=104,Sv=200,Ev=201,wv=202,Tv=203,Yp=204,Zp=205,Cv=206,Dv=207,Iv=208,Av=209,Rv=210,Nv=211,Pv=212,Lv=213,Fv=214,Wc=0,jc=1,$c=2,eo=3,qc=4,Xc=5,Yc=6,Zc=7,Jp=0,Ov=1,kv=2,ki=0,Kp=1,Qp=2,em=3,tm=4,nm=5,im=6,rm=7;var Op=300,ds=301,vo=302,Iu=303,Au=304,Jc=1e3,Li=1001,Kc=1002,ln=1003,Uv=1004;var ja=1005;var Cn=1006,Ru=1007;var lr=1008;var Fn=1009,sm=1010,om=1011,xo=1012,Nu=1013,vi=1014,xi=1015,bi=1016,Pu=1017,Lu=1018,hs=1020,am=35902,lm=35899,cm=1021,um=1022,Mi=1023,ir=1026,cr=1027,dm=1028,Fu=1029,Fr=1030,Ou=1031;var ku=1033,$a=33776,qa=33777,Xa=33778,Ya=33779,Uu=35840,Bu=35841,Vu=35842,Hu=35843,zu=36196,Gu=37492,Wu=37496,ju=37488,$u=37489,Za=37490,qu=37491,Xu=37808,Yu=37809,Zu=37810,Ju=37811,Ku=37812,Qu=37813,ed=37814,td=37815,nd=37816,id=37817,rd=37818,sd=37819,od=37820,ad=37821,ld=36492,cd=36494,ud=36495,dd=36283,hd=36284,Ja=36285,fd=36286;var ba=2300,Qc=2301,Hc=2302,kp=2303,Up=2400,Bp=2401,Vp=2402;var Bv=3200;var pd=0,Vv=1,ur="",Yt="srgb",Ma="srgb-linear",Sa="linear",ft="srgb";var zc=7680;var Hv=519,zv=512,Gv=513,Wv=514,hm=515,jv=516,$v=517,fm=518,pm=519,mm=35044;var gm="300 es",ti=2e3,to=2001;function jT(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $T(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qv(){let n=no("canvas");return n.style.display="block",n}var O_={},io=null;function Ea(...n){let e="THREE."+n.shift();io?io("log",e,...n):console.log(e,...n)}function Xv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=Xv(n);let e="THREE."+n.shift();if(io)io("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ue(...n){n=Xv(n);let e="THREE."+n.shift();if(io)io("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ga(...n){let e=n.join(" ");e in O_||(O_[e]=!0,Le(...n))}function Yv(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Zv={[Wc]:Wc,[$c]:Yc,[qc]:qc,[eo]:Xc,[jc]:jc,[Yc]:$c,[Zc]:Zc,[Xc]:eo},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],k_=1234567,ya=Math.PI/180,ro=180/Math.PI;function Or(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function ym(n,e){return(n%e+e)%e}function qT(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function XT(n,e,t){return n!==e?(t-n)/(e-n):0}function _a(n,e,t){return(1-t)*n+t*e}function YT(n,e,t,i){return _a(n,e,1-Math.exp(-t*i))}function ZT(n,e=1){return e-Math.abs(ym(n,e*2)-e)}function JT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function KT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function QT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function eC(n,e){return n+Math.random()*(e-n)}function tC(n){return n*(.5-Math.random())}function nC(n){n!==void 0&&(k_=n);let e=k_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function iC(n){return n*ya}function rC(n){return n*ro}function sC(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function oC(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function _m(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function aC(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),h=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*h,a*u,a*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function md(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vm(n,e){if(e.constructor===Float32Array)return n;let t=md(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function xm(n,e){if(e.constructor===Float32Array)return n;let t=md(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var bm={DEG2RAD:ya,RAD2DEG:ro,generateUUID:Or,clamp:Ze,euclideanModulo:ym,mapLinear:qT,inverseLerp:XT,lerp:_a,damp:YT,pingpong:ZT,smoothstep:JT,smootherstep:KT,randInt:QT,randFloat:eC,randFloatSpread:tC,seededRandom:nC,degToRad:iC,radToDeg:rC,isPowerOfTwo:sC,ceilPowerOfTwo:oC,floorPowerOfTwo:_m,setQuaternionFromProperEuler:aC,normalize:xm,denormalize:vm},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],p=s[o+2],_=s[o+3];if(d!==_||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*_;m<0&&(f=-f,h=-h,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let S=Math.acos(m),C=Math.sin(S);g=Math.sin(g*S)/C,a=Math.sin(a*S)/C,l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+_*a;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-a*h,e[t+2]=c*p+u*h+a*f-l*d,e[t+3]=u*p-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),h=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(U_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(U_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hp.copy(this).projectOnVector(e),this.sub(hp)}reflect(e){return this.sub(hp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hp=new N,U_=new Hn,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],p=i[8],_=r[0],m=r[3],g=r[6],S=r[1],C=r[4],M=r[7],T=r[2],w=r[5],y=r[8];return s[0]=o*_+a*S+l*T,s[3]=o*m+a*C+l*w,s[6]=o*g+a*M+l*y,s[1]=c*_+u*S+d*T,s[4]=c*m+u*C+d*w,s[7]=c*g+u*M+d*y,s[2]=f*_+h*S+p*T,s[5]=f*m+h*C+p*w,s[8]=f*g+h*M+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,p=t*d+i*f+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=f*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=h*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fp.makeScale(e,t)),this}rotate(e){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fp.makeRotation(-e)),this}translate(e,t){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fp=new Be,B_=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),V_=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lC(){let n={enabled:!0,workingColorSpace:Ma,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ur?Sa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ma]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:B_,fromXYZ:V_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:B_,fromXYZ:V_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}var st=lC();function nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,eu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=no("canvas")),Fs.width=e.width,Fs.height=e.height;let r=Fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nr(t[i]/255)*255):t[i]=nr(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cC=0,so=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cC++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pp(r[o].image)):s.push(pp(r[o]))}else s=pp(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function pp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var uC=0,mp=new N,Si=(()=>{class n extends _i{constructor(t=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,r=Li,s=Li,o=Cn,a=lr,l=Mi,c=Fn,u=n.DEFAULT_ANISOTROPY,d=ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uC++}),this.uuid=Or(),this.name="",this.source=new so(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Le(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){Le(`Texture.setValues(): property '${i}' does not exist.`);continue}s&&r&&s.isVector2&&r.isVector2||s&&r&&s.isVector3&&r.isVector3||s&&r&&s.isMatrix3&&r.isMatrix3?s.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Op)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Jc:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Jc:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}return n.DEFAULT_IMAGE=null,n.DEFAULT_MAPPING=Op,n.DEFAULT_ANISOTROPY=1,n})(),At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,M=(h+1)/2,T=(g+1)/2,w=(u+f)/4,y=(d+_)/4,b=(p+m)/4;return C>M&&C>T?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=w/i,s=y/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=b/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=y/s,r=b/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-p)/S,this.y=(d-_)/S,this.z=(f-u)/S,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tu=class extends _i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Si({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new so(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wa=class extends Si{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nu=class extends Si{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,f,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,h,p,_,m)}set(e,t,i,r,s,o,a,l,c,u,d,f,h,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Os.setFromMatrixColumn(e,0).length(),s=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,_=c*d;t[0]=f+_*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*l,h=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dC,e,hC)}lookAt(e,t,i){let r=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Sr.crossVectors(i,Un),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Sr.crossVectors(i,Un)),Sr.normalize(),_c.crossVectors(Un,Sr),r[0]=Sr.x,r[4]=_c.x,r[8]=Un.x,r[1]=Sr.y,r[5]=_c.y,r[9]=Un.y,r[2]=Sr.z,r[6]=_c.z,r[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],p=i[2],_=i[6],m=i[10],g=i[14],S=i[3],C=i[7],M=i[11],T=i[15],w=r[0],y=r[4],b=r[8],P=r[12],I=r[1],L=r[5],O=r[9],j=r[13],R=r[2],W=r[6],Q=r[10],H=r[14],se=r[3],q=r[7],ne=r[11],ie=r[15];return s[0]=o*w+a*I+l*R+c*se,s[4]=o*y+a*L+l*W+c*q,s[8]=o*b+a*O+l*Q+c*ne,s[12]=o*P+a*j+l*H+c*ie,s[1]=u*w+d*I+f*R+h*se,s[5]=u*y+d*L+f*W+h*q,s[9]=u*b+d*O+f*Q+h*ne,s[13]=u*P+d*j+f*H+h*ie,s[2]=p*w+_*I+m*R+g*se,s[6]=p*y+_*L+m*W+g*q,s[10]=p*b+_*O+m*Q+g*ne,s[14]=p*P+_*j+m*H+g*ie,s[3]=S*w+C*I+M*R+T*se,s[7]=S*y+C*L+M*W+T*q,s[11]=S*b+C*O+M*Q+T*ne,s[15]=S*P+C*j+M*H+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],_=e[7],m=e[11],g=e[15],S=l*h-c*f,C=a*h-c*d,M=a*f-l*d,T=o*h-c*u,w=o*f-l*u,y=o*d-a*u;return t*(_*S-m*C+g*M)-i*(p*S-m*T+g*w)+r*(p*C-_*T+g*y)-s*(p*M-_*w+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],_=e[13],m=e[14],g=e[15],S=t*a-i*o,C=t*l-r*o,M=t*c-s*o,T=i*l-r*a,w=i*c-s*a,y=r*c-s*l,b=u*_-d*p,P=u*m-f*p,I=u*g-h*p,L=d*m-f*_,O=d*g-h*_,j=f*g-h*m,R=S*j-C*O+M*L+T*I-w*P+y*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/R;return e[0]=(a*j-l*O+c*L)*W,e[1]=(r*O-i*j-s*L)*W,e[2]=(_*y-m*w+g*T)*W,e[3]=(f*w-d*y-h*T)*W,e[4]=(l*I-o*j-c*P)*W,e[5]=(t*j-r*I+s*P)*W,e[6]=(m*M-p*y-g*C)*W,e[7]=(u*y-f*M+h*C)*W,e[8]=(o*O-a*I+c*b)*W,e[9]=(i*I-t*O-s*b)*W,e[10]=(p*w-_*M+g*S)*W,e[11]=(d*M-u*w-h*S)*W,e[12]=(a*P-o*L-l*b)*W,e[13]=(t*L-i*P+r*b)*W,e[14]=(_*C-p*T-m*S)*W,e[15]=(u*T-d*C+f*S)*W,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,p=s*d,_=o*u,m=o*d,g=a*d,S=l*c,C=l*u,M=l*d,T=i.x,w=i.y,y=i.z;return r[0]=(1-(_+g))*T,r[1]=(h+M)*T,r[2]=(p-C)*T,r[3]=0,r[4]=(h-M)*w,r[5]=(1-(f+g))*w,r[6]=(m+S)*w,r[7]=0,r[8]=(p+C)*y,r[9]=(m-S)*y,r[10]=(1-(f+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Os.set(r[0],r[1],r[2]).length(),a=Os.set(r[4],r[5],r[6]).length(),l=Os.set(r[8],r[9],r[10]).length();s<0&&(o=-o),pi.copy(this);let c=1/o,u=1/a,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,t.setFromRotationMatrix(pi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ti,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===ti)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===to)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ti,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===ti)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===to)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Os=new N,pi=new Mt,dC=new N(0,0,0),hC=new N(1,1,1),Sr=new N,_c=new N,Un=new N,H_=new Mt,z_=new Hn,oo=(()=>{class n{constructor(t=0,i=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,s=this._order){return this._x=t,this._y=i,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let s=t.elements,o=s[0],a=s[4],l=s[8],c=s[1],u=s[5],d=s[9],f=s[2],h=s[6],p=s[10];switch(i){case"XYZ":this._y=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return H_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(H_,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return z_.setFromEuler(this),this.setFromQuaternion(z_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}return n.DEFAULT_ORDER="XYZ",n})(),ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fC=0,G_=new N,ks=new Hn,Zi=new Mt,vc=new N,ca=new N,pC=new N,mC=new Hn,W_=new N(1,0,0),j_=new N(0,1,0),$_=new N(0,0,1),q_={type:"added"},gC={type:"removed"},Us={type:"childadded",child:null},gp={type:"childremoved",child:null},ii=(()=>{class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fC++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,i=new oo,r=new Hn,s=new N(1,1,1);function o(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Be}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ks.setFromAxisAngle(t,i),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,i){return ks.setFromAxisAngle(t,i),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(W_,t)}rotateY(t){return this.rotateOnAxis(j_,t)}rotateZ(t){return this.rotateOnAxis($_,t)}translateOnAxis(t,i){return G_.copy(t).applyQuaternion(this.quaternion),this.position.add(G_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(W_,t)}translateY(t){return this.translateOnAxis(j_,t)}translateZ(t){return this.translateOnAxis($_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?vc.copy(t):vc.set(t,i,r);let s=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ca,vc,this.up):Zi.lookAt(vc,ca,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Zi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(q_),Us.child=t,this.dispatchEvent(Us),Us.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(gC),gp.child=t,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(q_),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,s=this.children.length;r<s;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,t,pC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,mC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,s=t.z,o=this.matrix.elements;o[12]+=i-o[0]*i-o[4]*r-o[8]*s,o[13]+=r-o[1]*i-o[5]*r-o[9]*s,o[14]+=s-o[2]*i-o[6]*r-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>Ot(It({},l),{boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>It({},l)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let f=c[u];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(o(t.materials,this.material[c]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(o(t.animations,c))}}if(i){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),d=a(t.images),f=a(t.shapes),h=a(t.skeletons),p=a(t.animations),_=a(t.nodes);l.length>0&&(r.geometries=l),c.length>0&&(r.materials=c),u.length>0&&(r.textures=u),d.length>0&&(r.images=d),f.length>0&&(r.shapes=f),h.length>0&&(r.skeletons=h),p.length>0&&(r.animations=p),_.length>0&&(r.nodes=_)}return r.object=s,r;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}return n.DEFAULT_UP=new N(0,1,0),n.DEFAULT_MATRIX_AUTO_UPDATE=!0,n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,n})(),ni=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},yC={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yC)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Er={h:0,s:0,l:0},xc={h:0,s:0,l:0};function yp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=ym(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=yp(o,s,e+1/3),this.g=yp(o,s,e),this.b=yp(o,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let i=Jv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return st.workingToColorSpace(xn.copy(this),e),Math.round(Ze(xn.r*255,0,255))*65536+Math.round(Ze(xn.g*255,0,255))*256+Math.round(Ze(xn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(xn.copy(this),t);let i=xn.r,r=xn.g,s=xn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Yt){st.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,r=xn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Er),this.setHSL(Er.h+e,Er.s+t,Er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Er),e.getHSL(xc);let i=_a(Er.h,xc.h,t),r=_a(Er.s,xc.s,t),s=_a(Er.l,xc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new qe;qe.NAMES=Jv;var Ta=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ca=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oo,this.environmentIntensity=1,this.environmentRotation=new oo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new N,Ji=new N,_p=new N,Ki=new N,Bs=new N,Vs=new N,X_=new N,vp=new N,xp=new N,bp=new N,Mp=new At,Sp=new At,Ep=new At,tr=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),mi.subVectors(e,t),r.cross(mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){mi.subVectors(r,t),Ji.subVectors(i,t),_p.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Ji),l=mi.dot(_p),c=Ji.dot(Ji),u=Ji.dot(_p),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return s.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Mp.setScalar(0),Sp.setScalar(0),Ep.setScalar(0),Mp.fromBufferAttribute(e,t),Sp.fromBufferAttribute(e,i),Ep.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Mp,s.x),o.addScaledVector(Sp,s.y),o.addScaledVector(Ep,s.z),o}static isFrontFacing(e,t,i,r){return mi.subVectors(i,t),Ji.subVectors(e,t),mi.cross(Ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),mi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Bs.subVectors(r,i),Vs.subVectors(s,i),vp.subVectors(e,i);let l=Bs.dot(vp),c=Vs.dot(vp);if(l<=0&&c<=0)return t.copy(i);xp.subVectors(e,r);let u=Bs.dot(xp),d=Vs.dot(xp);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Bs,o);bp.subVectors(e,s);let h=Bs.dot(bp),p=Vs.dot(bp);if(p>=0&&h<=p)return t.copy(s);let _=h*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Vs,a);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return X_.subVectors(s,r),a=(d-u)/(d-u+(h-p)),t.copy(r).addScaledVector(X_,a);let g=1/(m+_+f);return o=_*g,a=f*g,t.copy(i).addScaledVector(Bs,o).addScaledVector(Vs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(s,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bc.copy(i.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),Mc.subVectors(this.max,ua),Hs.subVectors(e.a,ua),zs.subVectors(e.b,ua),Gs.subVectors(e.c,ua),wr.subVectors(zs,Hs),Tr.subVectors(Gs,zs),ns.subVectors(Hs,Gs);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-ns.z,ns.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,ns.z,0,-ns.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-ns.y,ns.x,0];return!wp(t,Hs,zs,Gs,Mc)||(t=[1,0,0,0,1,0,0,0,1],!wp(t,Hs,zs,Gs,Mc))?!1:(Sc.crossVectors(wr,Tr),t=[Sc.x,Sc.y,Sc.z],wp(t,Hs,zs,Gs,Mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,bc=new Dr,Hs=new N,zs=new N,Gs=new N,wr=new N,Tr=new N,ns=new N,ua=new N,Mc=new N,Sc=new N,is=new N;function wp(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){is.fromArray(n,s);let a=r.x*Math.abs(is.x)+r.y*Math.abs(is.y)+r.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),u=i.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Wt=new N,Ec=new ge,_C=0,yi=class extends _i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_C++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mm,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?md(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix3(e),this.setXY(t,Ec.x,Ec.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xm(e,this.array)}};var Da=class extends yi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ia=class extends yi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var St=class extends yi{constructor(e,t,i){super(new Float32Array(e),t,i)}},vC=new Dr,da=new N,Tp=new N,co=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):vC.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(da,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(Tp)),this.expandByPoint(da.copy(e.center).sub(Tp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xC=0,ei=new Mt,Cp=new ii,Ws=new N,Bn=new Dr,ha=new Dr,an=new N,Pn=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xC++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jT(e)?Ia:Da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return Cp.lookAt(e),Cp.updateMatrix(),this.applyMatrix4(Cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new co);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ha.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Bn.min,ha.min),Bn.expandByPoint(an),an.addVectors(Bn.max,ha.max),Bn.expandByPoint(an)):(Bn.expandByPoint(ha.min),Bn.expandByPoint(ha.max))}Bn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),an.add(Ws)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new yi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new N,l[P]=new N;let u=new N,d=new N,f=new N,h=new ge,p=new ge,_=new ge,m=new N,g=new N;function S(P,I,L){c[P]=c[I]=c[L]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,I),f.fromBufferAttribute(i,L),h.fromBufferAttribute(s,P),p.fromBufferAttribute(s,I),_.fromBufferAttribute(s,L),d.sub(u),f.sub(u),p.sub(h),_.sub(h);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(O),a[P].add(m),a[I].add(m),a[L].add(m),l[P].add(g),l[I].add(g),l[L].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let P=0,I=C.length;P<I;++P){let L=C[P],O=L.start,j=L.count;for(let R=O,W=O+j;R<W;R+=3)S(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let M=new N,T=new N,w=new N,y=new N;function b(P){w.fromBufferAttribute(r,P),y.copy(w);let I=a[P];M.copy(I),M.sub(w.multiplyScalar(w.dot(I))).normalize(),T.crossVectors(y,I);let O=T.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,O)}for(let P=0,I=i.count;P<I;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new yi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new yi(f,u,d)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},iu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mm,this.updateRanges=[],this.version=0,this.uuid=Or()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Y_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Y_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Y_(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Or()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var wn=new N,Aa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?md(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new yi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):vm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xm(e,this.data.array)}},Dp=new N,bC=new N,MC=new Be,Vn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Dp.subVectors(i,t).cross(bC.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Dp),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||MC.getNormalMatrix(e),r=this.coplanarPoint(Dp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},SC=0,rr=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SC++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=_o,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yp,this.blendDst=Zp,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},uo=class extends rr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,fa=new N,$s=new N,qs=new N,Xs=new ge,pa=new ge,Kv=new Mt,wc=new N,ma=new N,Tc=new N,Z_=new ge,Ip=new ge,J_=new ge,ho=class extends ii{constructor(e=new uo){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new Pn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new iu(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Aa(i,3,0,!1)),js.setAttribute("uv",new Aa(i,2,3,!1))}this.geometry=js,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Kv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-qs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Cc(wc.set(-.5,-.5,0),qs,o,$s,r,s),Cc(ma.set(.5,-.5,0),qs,o,$s,r,s),Cc(Tc.set(.5,.5,0),qs,o,$s,r,s),Z_.set(0,0),Ip.set(1,0),J_.set(1,1);let a=e.ray.intersectTriangle(wc,ma,Tc,!1,fa);if(a===null&&(Cc(ma.set(-.5,.5,0),qs,o,$s,r,s),Ip.set(0,1),a=e.ray.intersectTriangle(wc,Tc,ma,!1,fa),a===null))return;let l=e.ray.origin.distanceTo(fa);l<e.near||l>e.far||t.push({distance:l,point:fa.clone(),uv:tr.getInterpolation(fa,wc,ma,Tc,Z_,Ip,J_,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Cc(n,e,t,i,r,s){Xs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(pa.x=s*Xs.x-r*Xs.y,pa.y=r*Xs.x+s*Xs.y):pa.copy(Xs),n.copy(e),n.x+=pa.x,n.y+=pa.y,n.applyMatrix4(Kv)}var er=new N,Ap=new N,Dc=new N,Ic=new N,os=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ap.copy(e).add(t).multiplyScalar(.5),Dc.copy(t).sub(e).normalize(),Ic.copy(this.origin).sub(Ap);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Dc),a=Ic.dot(this.direction),l=-Ic.dot(Dc),c=Ic.lengthSq(),u=Math.abs(1-o*o),d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=s*u,d>=0)if(f>=-p)if(f<=p){let _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ap).addScaledVector(Dc,f),h}intersectSphere(e,t){if(e.radius<0)return null;er.subVectors(e.center,this.origin);let i=er.dot(this.direction),r=er.dot(er)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=i.x-o.x,S=i.y-o.y,C=i.z-o.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(u),y,b,P,I,L,O,j,R,W,Q,H,se;if(M>=T&&M>=w?(P=l,O=d,W=p,se=g,l>=0?(y=c,b=u,I=f,L=h,j=_,R=m,Q=S,H=C):(y=u,b=c,I=h,L=f,j=m,R=_,Q=C,H=S)):T>=w?(P=c,O=f,W=_,se=S,c>=0?(y=u,b=l,I=h,L=d,j=m,R=p,Q=C,H=g):(y=l,b=u,I=d,L=h,j=p,R=m,Q=g,H=C)):(P=u,O=h,W=m,se=C,u>=0?(y=l,b=c,I=d,L=f,j=p,R=_,Q=g,H=S):(y=c,b=l,I=f,L=d,j=_,R=p,Q=S,H=g)),P===0)return null;let q=y/P,ne=b/P,ie=1/P,Ce=I-q*O,He=L-ne*O,J=j-q*W,ve=R-ne*W,Se=Q-q*se,Ne=H-ne*se,xe=Se*ve-Ne*J,We=Ce*Ne-He*Se,Vt=J*He-ve*Ce;if(r){if(xe<0||We<0||Vt<0)return null}else if((xe<0||We<0||Vt<0)&&(xe>0||We>0||Vt>0))return null;let Fe=xe+We+Vt;if(Fe===0)return null;let pt=ie*(xe*O+We*W+Vt*se);return(Fe>0?pt<0:pt>0)?null:this.at(pt/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.combine=Jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},K_=new Mt,rs=new os,Ac=new co,Q_=new N,Rc=new N,Nc=new N,Pc=new N,Rp=new N,Lc=new N,ev=new N,Fc=new N,ot=class extends ii{constructor(e=new Pn,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Lc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Rp.fromBufferAttribute(d,e),o?Lc.addScaledVector(Rp,u):Lc.addScaledVector(Rp.sub(t),u))}t.add(Lc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(s),rs.copy(e.ray).recast(e.near),!(Ac.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Ac,Q_)===null||rs.origin.distanceToSquared(Q_)>(e.far-e.near)**2))&&(K_.copy(s).invert(),rs.copy(e.ray).applyMatrix4(K_),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],S=Math.max(m.start,h.start),C=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let M=S,T=C;M<T;M+=3){let w=a.getX(M),y=a.getX(M+1),b=a.getX(M+2);r=Oc(this,g,e,i,c,u,d,w,y,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let S=a.getX(m),C=a.getX(m+1),M=a.getX(m+2);r=Oc(this,o,e,i,c,u,d,S,C,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],S=Math.max(m.start,h.start),C=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let M=S,T=C;M<T;M+=3){let w=M,y=M+1,b=M+2;r=Oc(this,g,e,i,c,u,d,w,y,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let S=m,C=m+1,M=m+2;r=Oc(this,o,e,i,c,u,d,S,C,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function EC(n,e,t,i,r,s,o,a){let l;if(e.side===Dn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Lr,a),l===null)return null;Fc.copy(a),Fc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fc);return c<t.near||c>t.far?null:{distance:c,point:Fc.clone(),object:n}}function Oc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Rc),n.getVertexPosition(l,Nc),n.getVertexPosition(c,Pc);let u=EC(n,e,t,i,Rc,Nc,Pc,ev);if(u){let d=new N;tr.getBarycoord(ev,Rc,Nc,Pc,d),r&&(u.uv=tr.getInterpolatedAttribute(r,a,l,c,d,new ge)),s&&(u.uv1=tr.getInterpolatedAttribute(s,a,l,c,d,new ge)),o&&(u.normal=tr.getInterpolatedAttribute(o,a,l,c,d,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};tr.getNormal(Rc,Nc,Pc,f.normal),u.face=f,u.barycoord=d}return u}var ru=class extends Si{constructor(e=null,t=1,i=1,r,s,o,a,l,c=ln,u=ln,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ss=new co,wC=new ge(.5,.5),kc=new N,Ir=class{constructor(e=new Vn,t=new Vn,i=new Vn,r=new Vn,s=new Vn,o=new Vn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],f=s[6],h=s[7],p=s[8],_=s[9],m=s[10],g=s[11],S=s[12],C=s[13],M=s[14],T=s[15];if(r[0].setComponents(c-o,h-u,g-p,T-S).normalize(),r[1].setComponents(c+o,h+u,g+p,T+S).normalize(),r[2].setComponents(c+a,h+d,g+_,T+C).normalize(),r[3].setComponents(c-a,h-d,g-_,T-C).normalize(),i)r[4].setComponents(l,f,m,M).normalize(),r[5].setComponents(c-l,h-f,g-m,T-M).normalize();else if(r[4].setComponents(c-l,h-f,g-m,T-M).normalize(),t===ti)r[5].setComponents(c+l,h+f,g+m,T+M).normalize();else if(t===to)r[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=wC.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(kc.x=r.normal.x>0?e.max.x:e.min.x,kc.y=r.normal.y>0?e.max.y:e.min.y,kc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tv=new Mt,su=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];tv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ir),i[r].setFromProjectionMatrix(tv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ir),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ra=class extends Si{constructor(e=[],t=ds,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},as=class extends Si{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sr=class extends Si{constructor(e,t,i=vi,r,s,o,a=ln,l=ln,c,u=ir,d=1){if(u!==ir&&u!==cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends sr{constructor(e,t=vi,i=ds,r,s,o=ln,a=ln,l,c=ir){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class n extends Pn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function p(_,m,g,S,C,M,T,w,y,b,P){let I=M/y,L=T/b,O=M/2,j=T/2,R=w/2,W=y+1,Q=b+1,H=0,se=0,q=new N;for(let ne=0;ne<Q;ne++){let ie=ne*L-j;for(let Ce=0;Ce<W;Ce++){let He=Ce*I-O;q[_]=He*S,q[m]=ie*C,q[g]=R,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=w>0?1:-1,u.push(q.x,q.y,q.z),d.push(Ce/y),d.push(1-ne/b),H+=1}}for(let ne=0;ne<b;ne++)for(let ie=0;ie<y;ie++){let Ce=f+ie+W*ne,He=f+ie+W*(ne+1),J=f+(ie+1)+W*(ne+1),ve=f+(ie+1)+W*ne;l.push(Ce,He,ve),l.push(He,J,ve),se+=6}a.addGroup(h,se,P),h+=se,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var or=class n extends Pn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new N,u=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=i+d/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("normal",new St(a,3)),this.setAttribute("uv",new St(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ls=class n extends Pn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],p=0,_=[],m=i/2,g=0;S(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(h,2));function S(){let M=new N,T=new N,w=0,y=(t-e)/i;for(let b=0;b<=s;b++){let P=[],I=b/s,L=I*(t-e)+e;for(let O=0;O<=r;O++){let j=O/r,R=j*l+a,W=Math.sin(R),Q=Math.cos(R);T.x=L*W,T.y=-I*i+m,T.z=L*Q,d.push(T.x,T.y,T.z),M.set(W,y,Q).normalize(),f.push(M.x,M.y,M.z),h.push(j,1-I),P.push(p++)}_.push(P)}for(let b=0;b<r;b++)for(let P=0;P<s;P++){let I=_[P][b],L=_[P+1][b],O=_[P+1][b+1],j=_[P][b+1];(e>0||P!==0)&&(u.push(I,L,j),w+=3),(t>0||P!==s-1)&&(u.push(L,O,j),w+=3)}c.addGroup(g,w,0),g+=w}function C(M){let T=p,w=new ge,y=new N,b=0,P=M===!0?e:t,I=M===!0?1:-1;for(let O=1;O<=r;O++)d.push(0,m*I,0),f.push(0,I,0),h.push(.5,.5),p++;let L=p;for(let O=0;O<=r;O++){let R=O/r*l+a,W=Math.cos(R),Q=Math.sin(R);y.x=P*Q,y.y=m*I,y.z=P*W,d.push(y.x,y.y,y.z),f.push(0,I,0),w.x=W*.5+.5,w.y=Q*.5*I+.5,h.push(w.x,w.y),p++}for(let O=0;O<r;O++){let j=T+O,R=L+O;M===!0?u.push(R,R+1,j):u.push(R+1,R,j),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ge:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,r=[],s=[],o=[],a=new N,l=new Mt;for(let h=0;h<=e;h++){let p=h/e;r[h]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ze(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Ze(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},La=class extends si{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ou=class extends La{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var nv=new N,iv=new N,Np=new Mm,Pp=new Mm,Lp=new Mm,au=class extends si{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(iv.subVectors(r[0],r[1]).add(r[0]),c=iv);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(nv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=nv),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Np.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,p,_,m),Pp.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,p,_,m),Lp.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Np.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Pp.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Lp.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Np.calc(l),Pp.calc(l),Lp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function TC(n,e){let t=1-n;return t*t*e}function CC(n,e){return 2*(1-n)*n*e}function DC(n,e){return n*n*e}function va(n,e,t,i){return TC(n,e)+CC(n,t)+DC(n,i)}function IC(n,e){let t=1-n;return t*t*t*e}function AC(n,e){let t=1-n;return 3*t*t*n*e}function RC(n,e){return 3*(1-n)*n*n*e}function NC(n,e){return n*n*n*e}function xa(n,e,t,i,r){return IC(n,e)+AC(n,t)+RC(n,i)+NC(n,r)}var lu=class extends si{constructor(e=new ge,t=new ge,i=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ge){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xa(e,r.x,s.x,o.x,a.x),xa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cu=class extends si{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xa(e,r.x,s.x,o.x,a.x),xa(e,r.y,s.y,o.y,a.y),xa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uu=class extends si{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},du=class extends si{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hu=class extends si{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(va(e,r.x,s.x,o.x),va(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends si{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(va(e,r.x,s.x,o.x),va(e,r.y,s.y,o.y),va(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fu=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(rv(a,l.x,c.x,u.x,d.x),rv(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ge().fromArray(r))}return this}},PC=Object.freeze({__proto__:null,ArcCurve:ou,CatmullRomCurve3:au,CubicBezierCurve:lu,CubicBezierCurve3:cu,EllipseCurve:La,LineCurve:uu,LineCurve3:du,QuadraticBezierCurve:hu,QuadraticBezierCurve3:Ar,SplineCurve:fu});var Fi=class n extends Pn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,h=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let S=g*f-o;for(let C=0;C<c;C++){let M=C*d-s;p.push(M,-S,0),_.push(0,0,1),m.push(C/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let C=S+c*g,M=S+c*(g+1),T=S+1+c*(g+1),w=S+1+c*g;h.push(C,M,w),h.push(M,T,w)}this.setIndex(h),this.setAttribute("position",new St(p,3)),this.setAttribute("normal",new St(_,3)),this.setAttribute("uv",new St(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ar=class n extends Pn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],d=e,f=(t-e)/r,h=new N,p=new ge;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){let g=s+m/i*o;h.x=d*Math.cos(g),h.y=d*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}d+=f}for(let _=0;_<r;_++){let m=_*(i+1);for(let g=0;g<i;g++){let S=g+m,C=S,M=S+i+1,T=S+i+2,w=S+1;a.push(C,M,w),a.push(M,T,w)}}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fa=class n extends Pn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],f=new N,h=new N,p=new N;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let g=0;g<=r;g++){let S=g/r*s;h.x=(e+t*Math.cos(m))*Math.cos(S),h.y=(e+t*Math.cos(m))*Math.sin(S),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),f.x=e*Math.cos(S),f.y=e*Math.sin(S),p.subVectors(h,f).normalize(),u.push(p.x,p.y,p.z),d.push(g/r),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=r;m++){let g=(r+1)*_+m-1,S=(r+1)*(_-1)+m-1,C=(r+1)*(_-1)+m,M=(r+1)*_+m;l.push(g,S,M),l.push(S,C,M)}this.setIndex(l),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var fo=class n extends Pn{constructor(e=new Ar(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ge,u=new N,d=[],f=[],h=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(f,3)),this.setAttribute("uv",new St(h,2));function _(){for(let C=0;C<t;C++)m(C);m(s===!1?t:0),S(),g()}function m(C){u=e.getPointAt(C/t,u);let M=o.normals[C],T=o.binormals[C];for(let w=0;w<=r;w++){let y=w/r*Math.PI*2,b=Math.sin(y),P=-Math.cos(y);l.x=P*M.x+b*T.x,l.y=P*M.y+b*T.y,l.z=P*M.z+b*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let C=1;C<=t;C++)for(let M=1;M<=r;M++){let T=(r+1)*(C-1)+(M-1),w=(r+1)*C+(M-1),y=(r+1)*C+M,b=(r+1)*(C-1)+M;p.push(T,w,b),p.push(w,y,b)}}function S(){for(let C=0;C<=t;C++)for(let M=0;M<=r;M++)c.x=C/t,c.y=M/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new PC[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(sv(r))r.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(sv(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let r in i)e[r]=i[r]}return e}function sv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function LC(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Qv={clone:fs,merge:bn},FC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FC,this.fragmentShader=OC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=LC(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new qe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new At().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Mt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pu=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gn=class extends rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pd,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var mu=class extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gu=class extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yu=class extends Rr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Up,endingEnd:Up}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bp:s=e,a=2*t-i;break;case Vp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bp:o=e,l=2*i-t;break;case Vp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(i-t)/(r-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,C=(-1-h)*m+(1.5+h)*_+.5*p,M=h*m-h*_;for(let T=0;T!==a;++T)s[T]=g*o[u+T]+S*o[c+T]+C*o[l+T]+M*o[d+T];return s}},_u=class extends Rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},vu=class extends Rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xu=class extends Rr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(r-t),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let f=a*2,h=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=h*f+p*2,S=d[g],C=d[g+1],M=e*f+p*2,T=u[M],w=u[M+1],y=UC(i,t,S,T,r);s[p]=ex(y,_,C,w,m)}return s}};function ex(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function kC(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function UC(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=ex(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=kC(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Wn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Uc(e.settings)&&(i.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ba:t=this.InterpolantFactoryMethodDiscrete;break;case Qc:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break;case kp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return kp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Uc(this.settings)&&(ov(this.settings.inTangents,e),ov(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Uc(this.settings)&&(av(this.settings.inTangents,e),av(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ue("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&$T(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Hc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,h=d+i;for(let p=0;p!==i;++p){let _=t[d+p];if(_!==t[f+p]||_!==t[h+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Uc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ov(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function av(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Qc;var Nr=class extends Wn{constructor(e,t,i){super(e,t,i)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=ba;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};bu.prototype.ValueTypeName="color";var Mu=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};Mu.prototype.ValueTypeName="number";var Su=class extends Rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Hn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Oa=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Pr=class extends Wn{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="string";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=ba;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends Wn{constructor(e,t,i,r){super(e,t,i,r)}};Eu.prototype.ValueTypeName="vector";var Gc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(lv(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!lv(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function lv(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wu=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tx=new wu,Em=(()=>{class n{constructor(t){this.manager=t!==void 0?t:tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){let r=this;return new Promise(function(s,o){r.load(t,s,i,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}return n.DEFAULT_MATERIAL_NAME="__DEFAULT",n})();var Zs=new WeakMap,Tu=class extends Em{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Gc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Zs.get(o);d===void 0&&(d=[],Zs.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=no("img");function l(){u(),t&&t(this);let d=Zs.get(this)||[];for(let f=0;f<d.length;f++){let h=d[f];h.onLoad&&h.onLoad(this)}Zs.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),Gc.remove(`image:${e}`);let f=Zs.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onError&&p.onError(d)}Zs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gc.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ka=class extends Em{constructor(e){super(e)}load(e,t,i,r){let s=new Si,o=new Tu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ua=class extends ii{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends Ua{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Fp=new Mt,cv=new N,uv=new N,Cu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cv.setFromMatrixPosition(e.matrixWorld),t.position.copy(cv),uv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Fp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fp,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===to||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Fp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bc=new N,Vc=new Hn,Pi=new N,Va=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bc,Vc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Vc,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Bc,Vc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Vc,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cr=new N,dv=new ge,hv=new ge,Tn=class extends Va{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ro*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,dv,hv),t.subVectors(hv,dv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ha=class extends Va{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hp=class extends Cu{constructor(){super(new Ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends Ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ii.DEFAULT_UP),this.updateMatrix(),this.target=new ii,this.shadow=new Hp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Js=-90,Ks=1,mo=class extends ii{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(Js,Ks,e,t);r.layers=this.layers,this.add(r);let s=new Tn(Js,Ks,e,t);s.layers=this.layers,this.add(s);let o=new Tn(Js,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Tn(Js,Ks,e,t);a.layers=this.layers,this.add(a);let l=new Tn(Js,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===to)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Du=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var wm="\\[\\]\\.:\\/",BC=new RegExp("["+wm+"]","g"),Tm="[^"+wm+"]",VC="[^"+wm.replace("\\.","")+"]",HC=/((?:WC+[\/:])*)/.source.replace("WC",Tm),zC=/(WCOD+)?/.source.replace("WCOD",VC),GC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tm),WC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tm),jC=new RegExp("^"+HC+zC+GC+WC+"$"),$C=["material","materials","bones","map"],zp=class{constructor(e,t,i){let r=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=(()=>{class n{constructor(t,i,r){this.path=i,this.parsedPath=r||n.parseTrackName(i),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,i,r):new n(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(BC,"")}static parseTrackName(t){let i=jC.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=r.nodeName.substring(s+1);$C.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===i||l.uuid===i)return l;let c=r(l.children);if(c)return c}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)t[i++]=r[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,s=i.propertyName,o=i.propertyIndex;if(t||(t=n.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=i.nodeName;Ue("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}return n.Composite=zp,n})();Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eO=new Float32Array(1);var fv=new Mt,za=class{constructor(e,t,i=0,r=1/0){this.ray=new os(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fv),this}intersectObject(e,t=!0,i=[]){return Gp(e,this,i,t),i.sort(pv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Gp(e[r],this,i,t);return i.sort(pv),i}};function pv(n,e){return n.distance-e.distance}function Gp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Gp(s[o],e,t,!0)}}var go=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var Ga=class extends _i{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Cm(n,e,t,i){let r=qC(i);switch(t){case cm:return n*e;case dm:return n*e/r.components*r.byteLength;case Fu:return n*e/r.components*r.byteLength;case Fr:return n*e*2/r.components*r.byteLength;case Ou:return n*e*2/r.components*r.byteLength;case um:return n*e*3/r.components*r.byteLength;case Mi:return n*e*4/r.components*r.byteLength;case ku:return n*e*4/r.components*r.byteLength;case $a:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bu:case Hu:return Math.max(n,16)*Math.max(e,8)/4;case Uu:case Vu:return Math.max(n,8)*Math.max(e,8)/2;case zu:case Gu:case ju:case $u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wu:case Za:case qu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Zu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ed:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case td:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case od:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ad:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ld:case cd:case ud:return Math.ceil(n/4)*Math.ceil(e/4)*16;case dd:case hd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ja:case fd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qC(n){switch(n){case Fn:case sm:return{byteLength:1,components:1};case xo:case om:case bi:return{byteLength:2,components:1};case Pu:case Lu:return{byteLength:2,components:4};case vi:case Nu:case xi:return{byteLength:4,components:1};case am:case lm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sx(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function YC(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],_=d[h];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let _=d[h];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var ZC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JC=`#ifdef USE_ALPHAHASH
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
#endif`,KC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n1=`#ifdef USE_AOMAP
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
#endif`,i1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r1=`#ifdef USE_BATCHING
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
#endif`,s1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,c1=`#ifdef USE_IRIDESCENCE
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
#endif`,u1=`#ifdef USE_BUMPMAP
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
#endif`,d1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,g1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v1=`#define PI 3.141592653589793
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
} // validated`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,b1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,I1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,N1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,F1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,k1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H1=`#ifdef USE_ENVMAP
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
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$1=`PhysicalMaterial material;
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
#endif`,q1=`uniform sampler2D dfgLUT;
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
}`,X1=`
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sD=`#if defined( USE_POINTS_UV )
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
#endif`,oD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cD=`#if defined( USE_MORPHCOLORS )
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
#endif`,uD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dD=`#ifdef USE_MORPHTARGETS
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
#endif`,hD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_D=`#ifdef USE_NORMALMAP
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
#endif`,vD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bD=`#ifdef USE_CLEARCOATMAP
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
#endif`,SD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ED=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ID=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ND=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LD=`float getShadowMask() {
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
}`,FD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OD=`#ifdef USE_SKINNING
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
#endif`,kD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UD=`#ifdef USE_SKINNING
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
#endif`,BD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,HD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GD=`#ifdef USE_TRANSMISSION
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
#endif`,WD=`#ifdef USE_TRANSMISSION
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
#endif`,jD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$D=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,YD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZD=`uniform sampler2D t2D;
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
}`,JD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KD=`uniform float backgroundBlurriness;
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
}`,QD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tI=`#include <common>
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
}`,nI=`#if DEPTH_PACKING == 3200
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
}`,iI=`#define DISTANCE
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
}`,rI=`#define DISTANCE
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
}`,sI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aI=`uniform float scale;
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
}`,lI=`uniform vec3 diffuse;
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
}`,cI=`#include <common>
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
}`,uI=`uniform vec3 diffuse;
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
}`,dI=`#define LAMBERT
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
}`,hI=`#define LAMBERT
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
}`,fI=`#define MATCAP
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
}`,pI=`#define MATCAP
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
}`,mI=`#define NORMAL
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
}`,gI=`#define NORMAL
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
}`,yI=`#define PHONG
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
}`,_I=`#define PHONG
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
}`,vI=`#define STANDARD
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
}`,xI=`#define STANDARD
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
}`,bI=`#define TOON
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
}`,SI=`uniform float size;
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
}`,EI=`uniform vec3 diffuse;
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
}`,wI=`#include <common>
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
}`,TI=`uniform vec3 color;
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
}`,CI=`uniform float rotation;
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
}`,DI=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:ZC,alphahash_pars_fragment:JC,alphamap_fragment:KC,alphamap_pars_fragment:QC,alphatest_fragment:e1,alphatest_pars_fragment:t1,aomap_fragment:n1,aomap_pars_fragment:i1,batching_pars_vertex:r1,batching_vertex:s1,begin_vertex:o1,beginnormal_vertex:a1,bsdfs:l1,iridescence_fragment:c1,bumpmap_pars_fragment:u1,clipping_planes_fragment:d1,clipping_planes_pars_fragment:h1,clipping_planes_pars_vertex:f1,clipping_planes_vertex:p1,color_fragment:m1,color_pars_fragment:g1,color_pars_vertex:y1,color_vertex:_1,common:v1,defaultnormal_vertex:x1,displacementmap_pars_vertex:b1,displacementmap_vertex:M1,emissivemap_fragment:S1,emissivemap_pars_fragment:E1,colorspace_fragment:w1,colorspace_pars_fragment:T1,envmap_fragment:C1,envmap_common_pars_fragment:D1,envmap_pars_fragment:I1,envmap_pars_vertex:A1,envmap_physical_pars_fragment:H1,envmap_vertex:R1,fog_vertex:N1,fog_pars_vertex:P1,fog_fragment:L1,fog_pars_fragment:F1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:k1,lights_lambert_fragment:U1,lights_lambert_pars_fragment:B1,lights_pars_begin:V1,lights_toon_fragment:z1,lights_toon_pars_fragment:G1,lights_phong_fragment:W1,lights_phong_pars_fragment:j1,lights_physical_fragment:$1,lights_physical_pars_fragment:q1,lights_fragment_begin:X1,lights_fragment_maps:Y1,lights_fragment_end:Z1,lightprobes_pars_fragment:J1,logdepthbuf_fragment:K1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:eD,logdepthbuf_vertex:tD,map_fragment:nD,map_pars_fragment:iD,map_particle_fragment:rD,map_particle_pars_fragment:sD,metalnessmap_fragment:oD,metalnessmap_pars_fragment:aD,morphinstance_vertex:lD,morphcolor_vertex:cD,morphnormal_vertex:uD,morphtarget_pars_vertex:dD,morphtarget_vertex:hD,normal_fragment_begin:fD,normal_fragment_maps:pD,normal_pars_fragment:mD,normal_pars_vertex:gD,normal_vertex:yD,normalmap_pars_fragment:_D,clearcoat_normal_fragment_begin:vD,clearcoat_normal_fragment_maps:xD,clearcoat_pars_fragment:bD,iridescence_pars_fragment:MD,opaque_fragment:SD,packing:ED,premultiplied_alpha_fragment:wD,project_vertex:TD,dithering_fragment:CD,dithering_pars_fragment:DD,roughnessmap_fragment:ID,roughnessmap_pars_fragment:AD,shadowmap_pars_fragment:RD,shadowmap_pars_vertex:ND,shadowmap_vertex:PD,shadowmask_pars_fragment:LD,skinbase_vertex:FD,skinning_pars_vertex:OD,skinning_vertex:kD,skinnormal_vertex:UD,specularmap_fragment:BD,specularmap_pars_fragment:VD,tonemapping_fragment:HD,tonemapping_pars_fragment:zD,transmission_fragment:GD,transmission_pars_fragment:WD,uv_pars_fragment:jD,uv_pars_vertex:$D,uv_vertex:qD,worldpos_vertex:XD,background_vert:YD,background_frag:ZD,backgroundCube_vert:JD,backgroundCube_frag:KD,cube_vert:QD,cube_frag:eI,depth_vert:tI,depth_frag:nI,distance_vert:iI,distance_frag:rI,equirect_vert:sI,equirect_frag:oI,linedashed_vert:aI,linedashed_frag:lI,meshbasic_vert:cI,meshbasic_frag:uI,meshlambert_vert:dI,meshlambert_frag:hI,meshmatcap_vert:fI,meshmatcap_frag:pI,meshnormal_vert:mI,meshnormal_frag:gI,meshphong_vert:yI,meshphong_frag:_I,meshphysical_vert:vI,meshphysical_frag:xI,meshtoon_vert:bI,meshtoon_frag:MI,points_vert:SI,points_frag:EI,shadow_vert:wI,shadow_frag:TI,sprite_vert:CI,sprite_frag:DI},_e={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Bi={basic:{uniforms:bn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:bn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:bn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:bn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:bn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new qe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:bn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:bn([_e.points,_e.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:bn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:bn([_e.common,_e.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:bn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:bn([_e.sprite,_e.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:bn([_e.common,_e.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:bn([_e.lights,_e.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Bi.physical={uniforms:bn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var gd={r:0,b:0,g:0},II=new Mt,Ex=new Be;Ex.set(-1,0,0,0,1,0,0,0,1);function AI(n,e,t,i,r,s){let o=new qe(0),a=r===!0?0:1,l,c,u=null,d=0,f=null;function h(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){let M=S.backgroundBlurriness>0;C=e.get(C,M)}return C}function p(S){let C=!1,M=h(S);M===null?m(o,a):M&&M.isColor&&(m(M,1),C=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,C){let M=h(C);M&&M.isCubeTexture?(c===void 0&&(c=new ot(new ri(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:fs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(II.makeRotationFromEuler(C.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ex),c.material.toneMapped=st.getTransfer(M.colorSpace)!==ft,(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ot(new Fi(2,2),new Oi({name:"BackgroundMaterial",uniforms:fs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,C){S.getRGB(gd,Sm(n)),t.buffers.color.setClear(gd.r,gd.g,gd.b,C,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,C=1){o.set(S),a=C,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:p,addToRenderList:_,dispose:g}}function RI(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(L,O,j,R,W){let Q=!1,H=d(L,R,j,O);s!==H&&(s=H,c(s.object)),Q=h(L,R,j,W),Q&&p(L,R,j,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,M(L,O,j,R),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,O,j,R){let W=R.wireframe===!0,Q=i[O.id];Q===void 0&&(Q={},i[O.id]=Q);let H=L.isInstancedMesh===!0?L.id:0,se=Q[H];se===void 0&&(se={},Q[H]=se);let q=se[j.id];q===void 0&&(q={},se[j.id]=q);let ne=q[W];return ne===void 0&&(ne=f(l()),q[W]=ne),ne}function f(L){let O=[],j=[],R=[];for(let W=0;W<t;W++)O[W]=0,j[W]=0,R[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:j,attributeDivisors:R,object:L,attributes:{},index:null}}function h(L,O,j,R){let W=s.attributes,Q=O.attributes,H=0,se=j.getAttributes();for(let q in se)if(se[q].location>=0){let ie=W[q],Ce=Q[q];if(Ce===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Ce=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Ce=L.instanceColor)),ie===void 0||ie.attribute!==Ce||Ce&&ie.data!==Ce.data)return!0;H++}return s.attributesNum!==H||s.index!==R}function p(L,O,j,R){let W={},Q=O.attributes,H=0,se=j.getAttributes();for(let q in se)if(se[q].location>=0){let ie=Q[q];ie===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor));let Ce={};Ce.attribute=ie,ie&&ie.data&&(Ce.data=ie.data),W[q]=Ce,H++}s.attributes=W,s.attributesNum=H,s.index=R}function _(){let L=s.newAttributes;for(let O=0,j=L.length;O<j;O++)L[O]=0}function m(L){g(L,0)}function g(L,O){let j=s.newAttributes,R=s.enabledAttributes,W=s.attributeDivisors;j[L]=1,R[L]===0&&(n.enableVertexAttribArray(L),R[L]=1),W[L]!==O&&(n.vertexAttribDivisor(L,O),W[L]=O)}function S(){let L=s.newAttributes,O=s.enabledAttributes;for(let j=0,R=O.length;j<R;j++)O[j]!==L[j]&&(n.disableVertexAttribArray(j),O[j]=0)}function C(L,O,j,R,W,Q,H){H===!0?n.vertexAttribIPointer(L,O,j,W,Q):n.vertexAttribPointer(L,O,j,R,W,Q)}function M(L,O,j,R){_();let W=R.attributes,Q=j.getAttributes(),H=O.defaultAttributeValues;for(let se in Q){let q=Q[se];if(q.location>=0){let ne=W[se];if(ne===void 0&&(se==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),se==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),ne!==void 0){let ie=ne.normalized,Ce=ne.itemSize,He=e.get(ne);if(He===void 0)continue;let J=He.buffer,ve=He.type,Se=He.bytesPerElement,Ne=ve===n.INT||ve===n.UNSIGNED_INT||ne.gpuType===Nu;if(ne.isInterleavedBufferAttribute){let xe=ne.data,We=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Vt=ne.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Fe=0;Fe<q.locationSize;Fe++)g(q.location+Fe,xe.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Fe=0;Fe<q.locationSize;Fe++)m(q.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Fe=0;Fe<q.locationSize;Fe++)C(q.location+Fe,Ce/q.locationSize,ve,ie,We*Se,(Vt+Ce/q.locationSize*Fe)*Se,Ne)}else{if(ne.isInstancedBufferAttribute){for(let xe=0;xe<q.locationSize;xe++)g(q.location+xe,ne.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let xe=0;xe<q.locationSize;xe++)m(q.location+xe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let xe=0;xe<q.locationSize;xe++)C(q.location+xe,Ce/q.locationSize,ve,ie,Ce*Se,Ce/q.locationSize*xe*Se,Ne)}}else if(H!==void 0){let ie=H[se];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(q.location,ie);break;case 3:n.vertexAttrib3fv(q.location,ie);break;case 4:n.vertexAttrib4fv(q.location,ie);break;default:n.vertexAttrib1fv(q.location,ie)}}}}S()}function T(){P();for(let L in i){let O=i[L];for(let j in O){let R=O[j];for(let W in R){let Q=R[W];for(let H in Q)u(Q[H].object),delete Q[H];delete R[W]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let O=i[L.id];for(let j in O){let R=O[j];for(let W in R){let Q=R[W];for(let H in Q)u(Q[H].object),delete Q[H];delete R[W]}}delete i[L.id]}function y(L){for(let O in i){let j=i[O];for(let R in j){let W=j[R];if(W[L.id]===void 0)continue;let Q=W[L.id];for(let H in Q)u(Q[H].object),delete Q[H];delete W[L.id]}}}function b(L){for(let O in i){let j=i[O],R=L.isInstancedMesh===!0?L.id:0,W=j[R];if(W!==void 0){for(let Q in W){let H=W[Q];for(let se in H)u(H[se].object),delete H[se];delete W[Q]}delete j[R],Object.keys(j).length===0&&delete i[O]}}}function P(){I(),o=!0,s!==r&&(s=r,c(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function NI(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function PI(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Mi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Fn&&y!==xi&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Le("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:M,maxSamples:T,samples:w}}function LI(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Vn,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let S=s?0:i,C=S*4,M=g.clippingState||null;l.value=M,M=u(p,f,C,h);for(let T=0;T!==C;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=h+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,M=h;C!==_;++C,M+=4)o.copy(d[C]).applyMatrix4(S,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var el=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ra(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ri(5,5,5),s=new Oi({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:cs});s.uniforms.tEquirect.value=t;let o=new ot(r,s),a=t.minFilter;return t.minFilter===lr&&(t.minFilter=Cn),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},nx=256,FI=3,OI=20,wx=256,Tx=16,kI=3,UI=new N,BI=new qe,_d=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new ot(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=UI}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(BI));let m=new mo(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nx,_m(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===vo?this._setSize(e.image.length===0?nx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ix(e,!1,!1),i=Math.log2(e)-FI;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ix(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=sx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=VI(),this._integrationMaterial=HI());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Tx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-kI)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(wx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zI());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function ix(n,e,t){return new el(n,{minFilter:lr,generateMipmaps:e,type:bi,colorSpace:Ma,depthBuffer:t})}function tl(n,e,t){return new Oi({name:n,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Dn,blending:cs,depthTest:!1,depthWrite:!1})}function VI(){return tl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function HI(){return tl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tx}},`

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
	`)}function zI(){return tl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${OI}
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
	`)}function rx(){return tl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sx(){return tl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function GI(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?o(f):s(f)}function s(f){if(f&&f.isTexture){let h=f.mapping;if(h===Iu||h===Au)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new el(p.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===Iu||h===Au,_=h===ds||h===vo;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new _d(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let S=f.image;return p&&S&&S.height>0||_&&S&&l(S)?(i===null&&(i=new _d(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===Iu?f.mapping=ds:h===Au&&(f.mapping=vo),f}function l(f){let h=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function WI(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ga("WebGLRenderer: "+i+" extension not supported."),r}}}function jI(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let S=_!==null?_.array.length:m.array.length/3-1,C=m.count>=65535?Ia:Da,M=new C(Math.ceil(S/3)*6,1),T=M.array;if(_!==null){let y=_.array;g=_.version;for(let b=0,P=0;b<S;b+=3){let I=y[b+0],L=y[b+1],O=y[b+2];T[P++]=I,T[P++]=L,T[P++]=L,T[P++]=O,T[P++]=O,T[P++]=I}}else{g=m.version;for(let y=0,b=0;y<S;y+=3){let P=y+0,I=y+1,L=y+2;T[b++]=P,T[b++]=I,T[b++]=I,T[b++]=L,T[b++]=L,T[b++]=P}}M.version=g;let w=s.get(p);w&&e.remove(w),s.set(p,M)}function f(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function h(){for(let p in r){let _=r[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function $I(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,s,d*o,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,h);let _=0;for(let m=0;m<h;m++)_+=f[m];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function qI(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function XI(n,e,t){let i=new WeakMap,r=new At;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let I=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",I)};var h=I;f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],M=0;p===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let T=a.attributes.position.count*M,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let y=new Float32Array(T*w*4*d),b=new wa(y,T,w,d);b.type=xi,b.needsUpdate=!0;let P=M*4;for(let L=0;L<d;L++){let O=g[L],j=S[L],R=C[L],W=T*w*4*L;for(let Q=0;Q<O.count;Q++){let H=Q*P;p===!0&&(r.fromBufferAttribute(O,Q),y[W+H+0]=r.x,y[W+H+1]=r.y,y[W+H+2]=r.z,y[W+H+3]=0),_===!0&&(r.fromBufferAttribute(j,Q),y[W+H+4]=r.x,y[W+H+5]=r.y,y[W+H+6]=r.z,y[W+H+7]=0),m===!0&&(r.fromBufferAttribute(R,Q),y[W+H+8]=r.x,y[W+H+9]=r.y,y[W+H+10]=r.z,y[W+H+11]=R.itemSize===4?r.w:1)}}f={count:d,texture:b,size:new ge(T,w)},i.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function YI(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var ZI={[Kp]:"LINEAR_TONE_MAPPING",[Qp]:"REINHARD_TONE_MAPPING",[em]:"CINEON_TONE_MAPPING",[tm]:"ACES_FILMIC_TONE_MAPPING",[im]:"AGX_TONE_MAPPING",[rm]:"NEUTRAL_TONE_MAPPING",[nm]:"CUSTOM_TONE_MAPPING"};function JI(n,e,t,i,r,s){let o=new zn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Pn;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));let d=new pu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ot(u,d),h=new Ha(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,S=null,C=[],M=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let y=0;y<C.length;y++){let b=C[y];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){C=T,M=C.length>0&&C[0].isRenderPass===!0;let w=o.width,y=o.height;C.length>0&&a===null&&(a=new zn(w,y,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new zn(w,y,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&C.some(P=>P.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new sr(w,y),s===!0&&(c.format=cr,c.type=hs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let P=0;P<C.length;P++){let I=C[P];I.setSize&&I.setSize(w,y),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===ki&&C.length===0)return!1;if(S=w,w!==null){let y=w.width,b=w.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return M===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=ki,!0},this.hasRenderPass=function(){return M},this.end=function(T,w){T.toneMapping=g,m=!0;let y=o,b=a;for(let P=0;P<C.length;P++){let I=C[P];I.enabled!==!1&&(I.render(T,b,y,w),I.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,d.defines={},st.getTransfer(p)===ft&&(d.defines.SRGB_TRANSFER="");let P=ZI[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(S),T.render(f,h),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cx=new Si,Dx=new sr(1,1),Ix=new Na(1),Ax=new wa,Rx=new nu,Nx=new Ra,ox=[],ax=[],lx=new Float32Array(16),cx=new Float32Array(9),ux=new Float32Array(4);function Mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ox[r];if(s===void 0&&(s=new Float32Array(r),ox[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xd(n,e){let t=ax[e];t===void 0&&(t=new Int32Array(e),ax[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function KI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function QI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function eA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function tA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function nA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;ux.set(i),n.uniformMatrix2fv(this.addr,!1,ux),Qt(t,i)}}function iA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;cx.set(i),n.uniformMatrix3fv(this.addr,!1,cx),Qt(t,i)}}function rA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;lx.set(i),n.uniformMatrix4fv(this.addr,!1,lx),Qt(t,i)}}function sA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function oA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function aA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function lA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function cA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function uA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function dA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function hA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function bd(n){return n.version===0&&(n.compareFunction=pm,n.needsUpdate=!0),n}function fA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=bd(Dx):s=Cx,t.setTexture2D(e||s,r)}function pA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Rx,r)}function mA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=bd(Ix):s=Nx,t.setTextureCube(e||s,r)}function gA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ax,r)}function yA(n){switch(n){case 5126:return KI;case 35664:return QI;case 35665:return eA;case 35666:return tA;case 35674:return nA;case 35675:return iA;case 35676:return rA;case 5124:case 35670:return sA;case 35667:case 35671:return oA;case 35668:case 35672:return aA;case 35669:case 35673:return lA;case 5125:return cA;case 36294:return uA;case 36295:return dA;case 36296:return hA;case 35678:case 36198:case 36298:case 36306:case 35682:return fA;case 35679:case 36299:case 36307:return pA;case 35680:case 36300:case 36308:case 36293:return mA;case 36289:case 36303:case 36311:case 36292:return gA}}function _A(n,e){n.uniform1fv(this.addr,e)}function vA(n,e){let t=Mo(e,this.size,2);n.uniform2fv(this.addr,t)}function xA(n,e){let t=Mo(e,this.size,3);n.uniform3fv(this.addr,t)}function bA(n,e){let t=Mo(e,this.size,4);n.uniform4fv(this.addr,t)}function MA(n,e){let t=Mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function SA(n,e){let t=Mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function EA(n,e){let t=Mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wA(n,e){n.uniform1iv(this.addr,e)}function TA(n,e){n.uniform2iv(this.addr,e)}function CA(n,e){n.uniform3iv(this.addr,e)}function DA(n,e){n.uniform4iv(this.addr,e)}function IA(n,e){n.uniform1uiv(this.addr,e)}function AA(n,e){n.uniform2uiv(this.addr,e)}function RA(n,e){n.uniform3uiv(this.addr,e)}function NA(n,e){n.uniform4uiv(this.addr,e)}function PA(n,e,t){let i=this.cache,r=e.length,s=xd(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=bd(Dx):o=Cx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function LA(n,e,t){let i=this.cache,r=e.length,s=xd(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Rx,s[o])}function FA(n,e,t){let i=this.cache,r=e.length,s=xd(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=bd(Ix):o=Nx;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function OA(n,e,t){let i=this.cache,r=e.length,s=xd(t,r);Kt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ax,s[o])}function kA(n){switch(n){case 5126:return _A;case 35664:return vA;case 35665:return xA;case 35666:return bA;case 35674:return MA;case 35675:return SA;case 35676:return EA;case 5124:case 35670:return wA;case 35667:case 35671:return TA;case 35668:case 35672:return CA;case 35669:case 35673:return DA;case 5125:return IA;case 36294:return AA;case 36295:return RA;case 36296:return NA;case 35678:case 36198:case 36298:case 36306:case 35682:return PA;case 35679:case 36299:case 36307:return LA;case 35680:case 36300:case 36308:case 36293:return FA;case 36289:case 36303:case 36311:case 36292:return OA}}var Am=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yA(t.type)}},Rm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kA(t.type)}},Nm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Dm=/(\w+)(\])?(\[|\.)?/g;function dx(n,e){n.seq.push(e),n.map[e.id]=e}function UA(n,e,t){let i=n.name,r=i.length;for(Dm.lastIndex=0;;){let s=Dm.exec(i),o=Dm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){dx(t,c===void 0?new Am(a,n,e):new Rm(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Nm(a),dx(t,d)),t=d}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);UA(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function hx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var BA=37297,VA=0;function HA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var fx=new Be;function zA(n){st._getMatrix(fx,st.workingColorSpace,n);let e=`mat3( ${fx.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Sa:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function px(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+HA(n.getShaderSource(e),a)}else return s}function GA(n,e){let t=zA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var WA={[Kp]:"Linear",[Qp]:"Reinhard",[em]:"Cineon",[tm]:"ACESFilmic",[im]:"AgX",[rm]:"Neutral",[nm]:"Custom"};function jA(n,e){let t=WA[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yd=new N;function $A(){st.getLuminanceCoefficients(yd);let n=yd.x.toFixed(4),e=yd.y.toFixed(4),t=yd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function XA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Qa(n){return n!==""}function mx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pm(n){return n.replace(ZA,JA)}function JA(n,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pm(t)}var KA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yx(n){return n.replace(KA,QA)}function QA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _x(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var eR={[Wa]:"SHADOWMAP_TYPE_PCF",[yo]:"SHADOWMAP_TYPE_VSM"};function tR(n){return eR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nR={[vo]:"ENVMAP_MODE_REFRACTION"};function iR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rR={[Jp]:"ENVMAP_BLENDING_MULTIPLY",[Ov]:"ENVMAP_BLENDING_MIX",[kv]:"ENVMAP_BLENDING_ADD"};function sR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rR[n.combine]||"ENVMAP_BLENDING_NONE"}function oR(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=tR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iR(t),d=sR(t),f=qA(t),h=XA(s),p=r.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Qa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Qa).join(`
`),m.length>0&&(m+=`
`)):(_=[_x(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),m=[_x(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Je.tonemapping_pars_fragment:"",t.toneMapping!==ki?jA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,GA("linearToOutputTexel",t.outputColorSpace),$A(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),o=Pm(o),o=mx(o,t),o=gx(o,t),a=Pm(a),a=mx(a,t),a=gx(a,t),o=yx(o),a=yx(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===gm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+_+o,C=g+m+a,M=hx(r,r.VERTEX_SHADER,S),T=hx(r,r.FRAGMENT_SHADER,C);r.attachShader(p,M),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(I){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(p)||"",O=r.getShaderInfoLog(M)||"",j=r.getShaderInfoLog(T)||"",R=L.trim(),W=O.trim(),Q=j.trim(),H=!0,se=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,M,T);else{let q=px(r,M,"vertex"),ne=px(r,T,"fragment");Ue("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+q+`
`+ne)}else R!==""?Le("WebGLProgram: Program Info Log:",R):(W===""||Q==="")&&(se=!1);se&&(I.diagnostics={runnable:H,programLog:R,vertexShader:{log:W,prefix:_},fragmentShader:{log:Q,prefix:m}})}r.deleteShader(M),r.deleteShader(T),y=new bo(r,p),b=YA(r,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(p,BA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=VA++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var aR=0,Lm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fm(e),t.set(e,i)),i}},Fm=class{constructor(e){this.id=aR++,this.code=e,this.usedTimes=0}};function lR(n){return n===Fr||n===Za||n===Ja}function cR(n,e,t,i,r,s){let o=new ao,a=new Lm,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,P,I,L,O){let j=I.fog,R=L.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,Q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||W,Q),se=f[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&Le("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let ne=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ie=ne!==void 0?ne.length:0,Ce=0;R.morphAttributes.position!==void 0&&(Ce=1),R.morphAttributes.normal!==void 0&&(Ce=2),R.morphAttributes.color!==void 0&&(Ce=3);let He,J,ve,Se;if(se){let ye=Bi[se];He=ye.vertexShader,J=ye.fragmentShader}else{He=y.vertexShader,J=y.fragmentShader;let ye=a.getVertexShaderStage(y),mt=a.getFragmentShaderStage(y);a.update(y,ye,mt),ve=ye.id,Se=mt.id}let Ne=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,Vt=L.isBatchedMesh===!0,Fe=!!y.map,pt=!!y.matcap,_t=!!H,tt=_t&&H.isPMREMTexture===!0,cn=!!y.aoMap,jt=!!y.lightMap,In=!!y.bumpMap&&y.wireframe===!1,Rt=!!y.normalMap,Ei=!!y.displacementMap,tn=!!y.emissiveMap,jn=!!y.metalnessMap,$n=!!y.roughnessMap,qn=y.anisotropy>0,F=y.clearcoat>0,Xn=y.diffuseRoughness>0,Ct=y.dispersion>0,Dt=y.retroreflectivity>0,me=y.iridescence>0,$t=y.sheen>0,Pe=y.transmission>0,Ve=qn&&!!y.anisotropyMap,E=F&&!!y.clearcoatMap,v=F&&!!y.clearcoatNormalMap,U=F&&!!y.clearcoatRoughnessMap,re=Xn&&!!y.diffuseRoughnessMap,te=me&&!!y.iridescenceMap,le=me&&!!y.iridescenceThicknessMap,fe=$t&&!!y.sheenColorMap,Y=$t&&!!y.sheenRoughnessMap,Z=!!y.specularMap,ue=!!y.specularColorMap,D=!!y.specularIntensityMap,K=Pe&&!!y.transmissionMap,$=Pe&&!!y.thicknessMap,de=!!y.gradientMap,ae=!!y.alphaMap,ce=y.alphaTest>0,Ie=!!y.alphaHash,Xe=!!y.extensions,oe=ki;y.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(oe=n.toneMapping);let Re=tt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,je={shaderID:se,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:J,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:Se,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:Vt,batchingColor:Vt&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:Ne===null?n.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:pt,envMap:_t,envMapMode:_t&&H.mapping,envMapPMREM:tt,envMapMaxLod:tt?Re.length-1:null,envMapSize:tt?Re[0].width:null,aoMap:cn,lightMap:jt,bumpMap:In,normalMap:Rt,displacementMap:Ei,emissiveMap:tn,normalMapObjectSpace:Rt&&y.normalMapType===Vv,normalMapTangentSpace:Rt&&y.normalMapType===pd,packedNormalMap:Rt&&y.normalMapType===pd&&lR(y.normalMap.format),metalnessMap:jn,roughnessMap:$n,anisotropy:qn,anisotropyMap:Ve,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:U,diffuseRoughness:Xn,diffuseRoughnessMap:re,dispersion:Ct,retroreflection:Dt,iridescence:me,iridescenceMap:te,iridescenceThicknessMap:le,sheen:$t,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ue,specularIntensityMap:D,transmission:Pe,transmissionMap:K,thicknessMap:$,gradientMap:de,opaque:y.transparent===!1&&y.blending===_o&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Ie,combine:y.combine,mapUv:Fe&&h(y.map.channel),aoMapUv:cn&&h(y.aoMap.channel),lightMapUv:jt&&h(y.lightMap.channel),bumpMapUv:In&&h(y.bumpMap.channel),normalMapUv:Rt&&h(y.normalMap.channel),displacementMapUv:Ei&&h(y.displacementMap.channel),emissiveMapUv:tn&&h(y.emissiveMap.channel),metalnessMapUv:jn&&h(y.metalnessMap.channel),roughnessMapUv:$n&&h(y.roughnessMap.channel),anisotropyMapUv:Ve&&h(y.anisotropyMap.channel),clearcoatMapUv:E&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:le&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&h(y.sheenRoughnessMap.channel),specularMapUv:Z&&h(y.specularMap.channel),specularColorMapUv:ue&&h(y.specularColorMap.channel),specularIntensityMapUv:D&&h(y.specularIntensityMap.channel),transmissionMapUv:K&&h(y.transmissionMap.channel),thicknessMapUv:$&&h(y.thicknessMap.channel),alphaMapUv:ae&&h(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Rt||qn),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Fe||ae),fog:!!j,useFog:y.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&Rt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(ye=>ye.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===ft,decodeVideoTextureEmissive:tn&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Jt,flipSided:y.side===Dn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&y.extensions.multiDraw===!0||Vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let b=f[y.type],P;if(b){let I=Bi[b];P=Qv.clone(I.uniforms)}else P=y.uniforms;return P}function C(y,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new oR(n,b,y,r),c.push(P),u.set(b,P)),P}function M(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:C,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function uR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function dR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function vx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xx(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,_,m,g){let S=n[e];return S===void 0?(S={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},n[e]=S):(S.id=f.id,S.object=f,S.geometry=h,S.material=p,S.materialVariant=o(f),S.groupOrder=_,S.renderOrder=f.renderOrder,S.z=m,S.group=g),e++,S}function l(f,h,p,_,m,g,S){S.reversedDepth===!0&&(m=-m);let C=a(f,h,p,_,m,g);p.transmission>0?i.push(C):p.transparent===!0?r.push(C):t.push(C)}function c(f,h,p,_,m,g){let S=a(f,h,p,_,m,g);p.transmission>0?i.unshift(S):p.transparent===!0?r.unshift(S):t.unshift(S)}function u(f,h){t.length>1&&t.sort(f||dR),i.length>1&&i.sort(h||vx),r.length>1&&r.sort(h||vx)}function d(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function hR(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new xx,n.set(i,[o])):r>=s.length?(o=new xx,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function fR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new qe};break;case"SpotLight":t={position:new N,direction:new N,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function pR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var mR=0;function gR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function yR(n){let e=new fR,t=pR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let r=new N,s=new Mt,o=new Mt;function a(c){let u=0,d=0,f=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let h=0,p=0,_=0,m=0,g=0,S=0,C=0,M=0,T=0,w=0,y=0,b=0,P=0,I=0;c.sort(gR);for(let O=0,j=c.length;O<j;O++){let R=c[O],W=R.color,Q=R.intensity,H=R.distance,se=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Fr?se=R.shadow.map.texture:se=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=W.r*Q,d+=W.g*Q,f+=W.b*Q;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],Q);I++}else if(R.isSunLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ne=R.shadow,ie=t.get(R);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),i.sunShadow[p]=ie,i.sunShadowMap[p]=se;let Ce=ne.getViewportCount();for(let He=0;He<Ce;He++)i.sunShadowMatrix[_+He]=ne.getMatrix(He),i.sunShadowCascade[_+He]=ne._cascadeData[He];_+=Ce,p++}i.sun[h]=q,h++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ne=R.shadow,ie=t.get(R);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=se,i.directionalShadowMatrix[m]=R.shadow.matrix,T++}i.directional[m]=q,m++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(W).multiplyScalar(Q),q.distance=H,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[S]=q;let ne=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,ne.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[S]=ne.matrix,R.castShadow){let ie=t.get(R);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,i.spotShadow[S]=ie,i.spotShadowMap[S]=se,y++}S++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(W).multiplyScalar(Q),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[C]=q,C++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let ne=R.shadow,ie=t.get(R);ie.shadowIntensity=ne.intensity,ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=se,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=q,g++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(Q),q.groundColor.copy(R.groundColor).multiplyScalar(Q),i.hemi[M]=q,M++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let L=i.hash;(L.sunLength!==h||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==S||L.rectAreaLength!==C||L.hemiLength!==M||L.numSunShadows!==p||L.numDirectionalShadows!==T||L.numPointShadows!==w||L.numSpotShadows!==y||L.numSpotMaps!==b||L.numLightProbes!==I)&&(i.sun.length=h,i.directional.length=m,i.spot.length=S,i.rectArea.length=C,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=I,L.sunLength=h,L.directionalLength=m,L.pointLength=g,L.spotLength=S,L.rectAreaLength=C,L.hemiLength=M,L.numSunShadows=p,L.numDirectionalShadows=T,L.numPointShadows=w,L.numSpotShadows=y,L.numSpotMaps=b,L.numLightProbes=I,i.version=mR++)}function l(c,u){let d=0,f=0,h=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let M=c[S];if(M.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let T=i.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),f++}else if(M.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let T=i.point[h];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function bx(n){let e=new yR(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _R(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new bx(n),e.set(r,[a])):s>=o.length?(a=new bx(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var vR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xR=`uniform sampler2D shadow_pass;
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
}`,bR=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],MR=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Mx=new Mt,Ka=new N,Im=new N;function SR(n,e,t){let i=new Ir,r=new ge,s=new ge,o=new At,a=new mu,l=new gu,c={},u=t.maxTextureSize,d={[Lr]:Dn,[Dn]:Lr,[Jt]:Jt},f=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:vR,fragmentShader:xR}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Pn;p.setAttribute("position",new yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ot(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let g=this.type;this.render=function(w,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===yv&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);let P=n.getRenderTarget(),I=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),O=n.state;O.setBlending(cs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let j=g!==this.type;j&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(W=>W.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,W=w.length;R<W;R++){let Q=w[R],H=Q.shadow;if(H===void 0){Le("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let se=H.getFrameExtents();r.multiply(se),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,H.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||j===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===yo){if(Q.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new zn(r.x,r.y,{format:Fr,type:bi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new sr(r.x,r.y,xi),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=ir,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ln,H.map.depthTexture.magFilter=ln}else Q.isPointLight?(H.map=new el(r.x),H.map.depthTexture=new Na(r.x,vi)):(H.map=new zn(r.x,r.y),H.map.depthTexture=new sr(r.x,r.y,vi)),H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=ir,this.type===Wa?(H.map.depthTexture.compareFunction=q?fm:hm,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ln,H.map.depthTexture.magFilter=ln);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let ne=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Q.isPointLight!==!0&&H.updateMatrices(Q,b);let ie=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ce=0;Ce<ne;Ce++){let He=H.getCamera(Ce);if(Q.isPointLight){let J=H.camera,ve=H.matrix,Se=Q.distance||J.far;Se!==J.far&&(J.far=Se,J.updateProjectionMatrix()),Ka.setFromMatrixPosition(Q.matrixWorld),J.position.copy(Ka),Im.copy(J.position),Im.add(bR[Ce]),J.up.copy(MR[Ce]),J.lookAt(Im),J.updateMatrixWorld(),ve.makeTranslation(-Ka.x,-Ka.y,-Ka.z),Mx.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Mx,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(H.map),n.clear());let J=H.getViewport(Ce);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),O.viewport(o)}i=H.getFrustum(Ce),M(y,b,He,Q,ie,this.type)}H.isPointLightShadow!==!0&&this.type===yo&&S(H,b),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,I,L)};function S(w,y){let b=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new zn(r.x,r.y,{format:Fr,type:bi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,b,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,b,h,_,null)}function C(w,y,b,P){let I=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)I=L;else if(I=b.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=I.uuid,j=y.uuid,R=c[O];R===void 0&&(R={},c[O]=R);let W=R[j];W===void 0&&(W=I.clone(),R[j]=W,y.addEventListener("dispose",T)),I=W}if(I.visible=y.visible,I.wireframe=y.wireframe,P===yo?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:d[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let O=n.properties.get(I);O.light=b}return I}function M(w,y,b,P,I,L){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===yo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let R=e.update(w),W=w.material;if(Array.isArray(W)){let Q=R.groups;for(let H=0,se=Q.length;H<se;H++){let q=Q[H],ne=W[q.materialIndex];if(ne&&ne.visible){let ie=C(w,ne,P,L);w.onBeforeShadow(n,w,y,b,R,ie,q),n.renderBufferDirect(b,null,R,ie,w,q),w.onAfterShadow(n,w,y,b,R,ie,q)}}}else if(W.visible){let Q=C(w,W,P,L);w.onBeforeShadow(n,w,y,b,R,Q,null),n.renderBufferDirect(b,null,R,Q,w,null),w.onAfterShadow(n,w,y,b,R,Q,null)}}let j=w.children;for(let R=0,W=j.length;R<W;R++)M(j[R],y,b,P,I,L)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],I=w.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function ER(n,e){function t(){let D=!1,K=new At,$=null,de=new At(0,0,0,0);return{setMask:function(ae){$!==ae&&!D&&(n.colorMask(ae,ae,ae,ae),$=ae)},setLocked:function(ae){D=ae},setClear:function(ae,ce,Ie,Xe,oe){oe===!0&&(ae*=Xe,ce*=Xe,Ie*=Xe),K.set(ae,ce,Ie,Xe),de.equals(K)===!1&&(n.clearColor(ae,ce,Ie,Xe),de.copy(K))},reset:function(){D=!1,$=null,de.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,$=null,de=null,ae=null;return{setReversed:function(ce){if(K!==ce){let Ie=e.get("EXT_clip_control");ce?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),K=ce;let Xe=ae;ae=null,this.setClear(Xe)}},getReversed:function(){return K},setTest:function(ce){ce?xe(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(ce){$!==ce&&!D&&(n.depthMask(ce),$=ce)},setFunc:function(ce){if(K&&(ce=Zv[ce]),de!==ce){switch(ce){case Wc:n.depthFunc(n.NEVER);break;case jc:n.depthFunc(n.ALWAYS);break;case $c:n.depthFunc(n.LESS);break;case eo:n.depthFunc(n.LEQUAL);break;case qc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=ce}},setLocked:function(ce){D=ce},setClear:function(ce){ae!==ce&&(ae=ce,K&&(ce=1-ce),n.clearDepth(ce))},reset:function(){D=!1,$=null,de=null,ae=null,K=!1}}}function r(){let D=!1,K=null,$=null,de=null,ae=null,ce=null,Ie=null,Xe=null,oe=null;return{setTest:function(Re){D||(Re?xe(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Re){K!==Re&&!D&&(n.stencilMask(Re),K=Re)},setFunc:function(Re,je,ye){($!==Re||de!==je||ae!==ye)&&(n.stencilFunc(Re,je,ye),$=Re,de=je,ae=ye)},setOp:function(Re,je,ye){(ce!==Re||Ie!==je||Xe!==ye)&&(n.stencilOp(Re,je,ye),ce=Re,Ie=je,Xe=ye)},setLocked:function(Re){D=Re},setClear:function(Re){oe!==Re&&(n.clearStencil(Re),oe=Re)},reset:function(){D=!1,K=null,$=null,de=null,ae=null,ce=null,Ie=null,Xe=null,oe=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],_=null,m=!1,g=null,S=null,C=null,M=null,T=null,w=null,y=null,b=new qe(0,0,0),P=0,I=!1,L=null,O=null,j=null,R=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,se=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=se>=1):q.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=se>=2);let ne=null,ie={},Ce=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),J=new At().fromArray(Ce),ve=new At().fromArray(He);function Se(D,K,$,de){let ae=new Uint8Array(4),ce=n.createTexture();n.bindTexture(D,ce),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<$;Ie++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(K+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ce}let Ne={};Ne[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),Ne[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ne[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(n.DEPTH_TEST),o.setFunc(eo),In(!1),Rt(jp),xe(n.CULL_FACE),cn(cs);function xe(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function We(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Vt(D,K){return f[D]!==K?(n.bindFramebuffer(D,K),f[D]=K,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=K),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=K),!0):!1}function Fe(D,K){let $=p,de=!1;if(D){$=h.get(K),$===void 0&&($=[],h.set(K,$));let ae=D.textures;if($.length!==ae.length||$[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,Ie=ae.length;ce<Ie;ce++)$[ce]=n.COLOR_ATTACHMENT0+ce;$.length=ae.length,de=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,de=!0);de&&n.drawBuffers($)}function pt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let _t={[us]:n.FUNC_ADD,[vv]:n.FUNC_SUBTRACT,[xv]:n.FUNC_REVERSE_SUBTRACT};_t[bv]=n.MIN,_t[Mv]=n.MAX;let tt={[Sv]:n.ZERO,[Ev]:n.ONE,[wv]:n.SRC_COLOR,[Yp]:n.SRC_ALPHA,[Rv]:n.SRC_ALPHA_SATURATE,[Iv]:n.DST_COLOR,[Cv]:n.DST_ALPHA,[Tv]:n.ONE_MINUS_SRC_COLOR,[Zp]:n.ONE_MINUS_SRC_ALPHA,[Av]:n.ONE_MINUS_DST_COLOR,[Dv]:n.ONE_MINUS_DST_ALPHA,[Nv]:n.CONSTANT_COLOR,[Pv]:n.ONE_MINUS_CONSTANT_COLOR,[Lv]:n.CONSTANT_ALPHA,[Fv]:n.ONE_MINUS_CONSTANT_ALPHA};function cn(D,K,$,de,ae,ce,Ie,Xe,oe,Re){if(D===cs){m===!0&&(We(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),D!==_v){if(D!==g||Re!==I){if((S!==us||T!==us)&&(n.blendEquation(n.FUNC_ADD),S=us,T=us),Re)switch(D){case _o:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $p:n.blendFunc(n.ONE,n.ONE);break;case qp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",D);break}else switch(D){case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $p:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qp:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xp:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",D);break}C=null,M=null,w=null,y=null,b.set(0,0,0),P=0,g=D,I=Re}return}ae=ae||K,ce=ce||$,Ie=Ie||de,(K!==S||ae!==T)&&(n.blendEquationSeparate(_t[K],_t[ae]),S=K,T=ae),($!==C||de!==M||ce!==w||Ie!==y)&&(n.blendFuncSeparate(tt[$],tt[de],tt[ce],tt[Ie]),C=$,M=de,w=ce,y=Ie),(Xe.equals(b)===!1||oe!==P)&&(n.blendColor(Xe.r,Xe.g,Xe.b,oe),b.copy(Xe),P=oe),g=D,I=!1}function jt(D,K){D.side===Jt?We(n.CULL_FACE):xe(n.CULL_FACE);let $=D.side===Dn;K&&($=!$),In($),D.blending===_o&&D.transparent===!1?cn(cs):cn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let de=D.stencilWrite;a.setTest(de),de&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),tn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function In(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function Rt(D){D!==mv?(xe(n.CULL_FACE),D!==O&&(D===jp?n.cullFace(n.BACK):D===gv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),O=D}function Ei(D){D!==j&&(H&&n.lineWidth(D),j=D)}function tn(D,K,$){D?(xe(n.POLYGON_OFFSET_FILL),(R!==K||W!==$)&&(R=K,W=$,o.getReversed()&&(K=-K,$=-$),n.polygonOffset(K,$))):We(n.POLYGON_OFFSET_FILL)}function jn(D){D?xe(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function $n(D){D===void 0&&(D=n.TEXTURE0+Q-1),ne!==D&&(n.activeTexture(D),ne=D)}function qn(D,K,$){$===void 0&&(ne===null?$=n.TEXTURE0+Q-1:$=ne);let de=ie[$];de===void 0&&(de={type:void 0,texture:void 0},ie[$]=de),(de.type!==D||de.texture!==K)&&(ne!==$&&(n.activeTexture($),ne=$),n.bindTexture(D,K||Ne[D]),de.type=D,de.texture=K)}function F(){let D=ie[ne];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Xn(){try{n.compressedTexImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Dt(){try{n.texSubImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function me(){try{n.texSubImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Ve(){try{n.texStorage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function E(){try{n.texStorage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function v(){try{n.texImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function U(){try{n.texImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function te(D,K){d[D]!==K&&(n.pixelStorei(D,K),d[D]=K)}function le(D){J.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function fe(D){ve.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function Y(D,K){let $=c.get(K);$===void 0&&($=new WeakMap,c.set(K,$));let de=$.get(D);de===void 0&&(de=n.getUniformBlockIndex(K,D.name),n.uniformBlockBinding(K,de,de),$.set(D,de))}function Z(D,K,$){let ae=c.get(K).get(D);l[ae]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ae,$),l[ae]=$)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,ie={},f={},l={},h=new WeakMap,p=[],_=null,m=!1,g=null,S=null,C=null,M=null,T=null,w=null,y=null,b=new qe(0,0,0),P=0,I=!1,L=null,O=null,j=null,R=null,W=null,J.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:xe,disable:We,bindFramebuffer:Vt,drawBuffers:Fe,useProgram:pt,setBlending:cn,setMaterial:jt,setFlipSided:In,setCullFace:Rt,setLineWidth:Ei,setPolygonOffset:tn,setScissorTest:jn,activeTexture:$n,bindTexture:qn,unbindTexture:F,compressedTexImage2D:Xn,compressedTexImage3D:Ct,texImage2D:v,texImage3D:U,pixelStorei:te,getParameter:re,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Ve,texStorage3D:E,texSubImage2D:Dt,texSubImage3D:me,compressedTexSubImage2D:$t,compressedTexSubImage3D:Pe,scissor:le,viewport:fe,reset:ue}}function wR(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):no("canvas")}function S(E,v,U){let re=1,te=Ve(E);if((te.width>U||te.height>U)&&(re=U/Math.max(te.width,te.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(re*te.width),fe=Math.floor(re*te.height);f===void 0&&(f=g(le,fe));let Y=v?g(le,fe):f;return Y.width=le,Y.height=fe,Y.getContext("2d").drawImage(E,0,0,le,fe),Le("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+le+"x"+fe+")."),Y}else return"data"in E&&Le("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function C(E){return E.generateMipmaps}function M(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(E,v,U,re,te,le=!1){if(E!==null){if(n[E]!==void 0)return n[E];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let fe;re&&(fe=e.get("EXT_texture_norm16"),fe||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===n.RED&&(U===n.FLOAT&&(Y=n.R32F),U===n.HALF_FLOAT&&(Y=n.R16F),U===n.UNSIGNED_BYTE&&(Y=n.R8),U===n.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),U===n.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.R8UI),U===n.UNSIGNED_SHORT&&(Y=n.R16UI),U===n.UNSIGNED_INT&&(Y=n.R32UI),U===n.BYTE&&(Y=n.R8I),U===n.SHORT&&(Y=n.R16I),U===n.INT&&(Y=n.R32I)),v===n.RG&&(U===n.FLOAT&&(Y=n.RG32F),U===n.HALF_FLOAT&&(Y=n.RG16F),U===n.UNSIGNED_BYTE&&(Y=n.RG8),U===n.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),U===n.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RG8UI),U===n.UNSIGNED_SHORT&&(Y=n.RG16UI),U===n.UNSIGNED_INT&&(Y=n.RG32UI),U===n.BYTE&&(Y=n.RG8I),U===n.SHORT&&(Y=n.RG16I),U===n.INT&&(Y=n.RG32I)),v===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),U===n.UNSIGNED_INT&&(Y=n.RGB32UI),U===n.BYTE&&(Y=n.RGB8I),U===n.SHORT&&(Y=n.RGB16I),U===n.INT&&(Y=n.RGB32I)),v===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),U===n.UNSIGNED_INT&&(Y=n.RGBA32UI),U===n.BYTE&&(Y=n.RGBA8I),U===n.SHORT&&(Y=n.RGBA16I),U===n.INT&&(Y=n.RGBA32I)),v===n.RGB&&(U===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),U===n.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),v===n.RGBA){let Z=le?Sa:st.getTransfer(te);U===n.FLOAT&&(Y=n.RGBA32F),U===n.HALF_FLOAT&&(Y=n.RGBA16F),U===n.UNSIGNED_BYTE&&(Y=Z===ft?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),U===n.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(E,v){let U;return E?v===null||v===vi||v===hs?U=n.DEPTH24_STENCIL8:v===xi?U=n.DEPTH32F_STENCIL8:v===xo&&(U=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===vi||v===hs?U=n.DEPTH_COMPONENT24:v===xi?U=n.DEPTH_COMPONENT32F:v===xo&&(U=n.DEPTH_COMPONENT16),U}function b(E,v){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==Cn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function P(E){let v=new WeakRef(E);i.get(E).__ref=v,p.add(v),_.register(E,v,v)}function I(E){let v=i.get(E).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function L(E){j(E.target)}function O(E){R(E.target)}function j(E){E.removeEventListener("dispose",L),I(E),Q(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function R(E){E.removeEventListener("dispose",O),I(E),se(E)}function W(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):j(v))}p.clear(),d.clear()}function Q(E){let v=i.get(E);if(v.__webglInit===void 0)return;let U=E.source,re=h.get(U);if(re){let te=re[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&H(E),Object.keys(re).length===0&&h.delete(U)}i.remove(E)}function H(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let U=E.source,re=h.get(U);delete re[v.__cacheKey],o.memory.textures--}function se(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let U=E.depthTexture;if(U&&U.renderTarget===E&&j(U),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let le=0;le<v.__webglFramebuffer[te].length;le++)n.deleteFramebuffer(v.__webglFramebuffer[te][le]);else n.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)n.deleteFramebuffer(v.__webglFramebuffer[te]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let re=E.textures;for(let te=0,le=re.length;te<le;te++){let fe=i.get(re[te]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),o.memory.textures--),i.remove(re[te])}i.remove(E)}let q=0;function ne(){q=0}function ie(){return q}function Ce(E){q=E}function He(){let E=q;return E>=r.maxTextures&&Le("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,E}function J(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ve(E,v){let U=i.get(E);if(E.isVideoTexture&&$t(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&U.__version!==E.version){let re=E.image;if(re===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(U,E,v);return}}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+v)}function Se(E,v){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){jt(U,E,v);return}else E.isExternalTexture&&(U.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+v)}function Ne(E,v){let U=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&U.__version!==E.version){jt(U,E,v);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+v)}function xe(E,v){let U=i.get(E);if(E.version>0&&U.__version!==E.version){In(U,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+v)}let We={[Jc]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},Vt={[ln]:n.NEAREST,[Uv]:n.NEAREST_MIPMAP_NEAREST,[ja]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[Ru]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},Fe={[zv]:n.NEVER,[pm]:n.ALWAYS,[Gv]:n.LESS,[hm]:n.LEQUAL,[Wv]:n.EQUAL,[fm]:n.GEQUAL,[jv]:n.GREATER,[$v]:n.NOTEQUAL};function pt(E,v){if(v.type===xi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Cn||v.magFilter===Ru||v.magFilter===ja||v.magFilter===lr||v.minFilter===Cn||v.minFilter===Ru||v.minFilter===ja||v.minFilter===lr)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,We[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,We[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,We[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Vt[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Vt[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===ln||v.minFilter!==ja&&v.minFilter!==lr||v.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function _t(E,v){let U=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",L),P(v));let re=v.source,te=h.get(re);te===void 0&&(te={},h.set(re,te));let le=J(v);if(le!==E.__cacheKey){te[le]===void 0&&(te[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),te[le].usedTimes++;let fe=te[E.__cacheKey];fe!==void 0&&(te[E.__cacheKey].usedTimes--,fe.usedTimes===0&&H(v)),E.__cacheKey=le,E.__webglTexture=te[le].texture}return U}function tt(E,v,U){return Math.floor(Math.floor(E/U)/v)}function cn(E,v,U,re){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,U,re,v.data);else{le.sort((D,K)=>D.start-K.start);let fe=0;for(let D=1;D<le.length;D++){let K=le[fe],$=le[D],de=K.start+K.count,ae=tt($.start,v.width,4),ce=tt(K.start,v.width,4);$.start<=de+1&&ae===ce&&tt($.start+$.count-1,v.width,4)===ae?K.count=Math.max(K.count,$.start+$.count-K.start):(++fe,le[fe]=$)}le.length=fe+1;let Y=t.getParameter(n.UNPACK_ROW_LENGTH),Z=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let D=0,K=le.length;D<K;D++){let $=le[D],de=Math.floor($.start/4),ae=Math.ceil($.count/4),ce=de%v.width,Ie=Math.floor(de/v.width),Xe=ae,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(n.TEXTURE_2D,0,ce,Ie,Xe,oe,U,re,v.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function jt(E,v,U){let re=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(re=n.TEXTURE_3D);let te=_t(E,v),le=v.source;t.bindTexture(re,E.__webglTexture,n.TEXTURE0+U);let fe=i.get(le);if(le.version!==fe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let oe=st.getPrimaries(st.workingColorSpace),Re=v.colorSpace===ur?null:st.getPrimaries(v.colorSpace),je=v.colorSpace===ur||oe===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=S(v.image,!1,r.maxTextureSize);Z=Pe(v,Z);let ue=s.convert(v.format,v.colorSpace),D=s.convert(v.type),K=w(v.internalFormat,ue,D,v.normalized,v.colorSpace,v.isVideoTexture);pt(re,v);let $,de=v.mipmaps,ae=v.isVideoTexture!==!0,ce=fe.__version===void 0||te===!0,Ie=le.dataReady,Xe=b(v,Z);if(v.isDepthTexture)K=y(v.format===cr,v.type),ce&&(ae?t.texStorage2D(n.TEXTURE_2D,1,K,Z.width,Z.height):t.texImage2D(n.TEXTURE_2D,0,K,Z.width,Z.height,0,ue,D,null));else if(v.isDataTexture)if(de.length>0){ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Xe,K,de[0].width,de[0].height);for(let oe=0,Re=de.length;oe<Re;oe++)$=de[oe],ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,ue,D,$.data):t.texImage2D(n.TEXTURE_2D,oe,K,$.width,$.height,0,ue,D,$.data);v.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(n.TEXTURE_2D,Xe,K,Z.width,Z.height),Ie&&cn(v,Z,ue,D)):t.texImage2D(n.TEXTURE_2D,0,K,Z.width,Z.height,0,ue,D,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,K,de[0].width,de[0].height,Z.depth);for(let oe=0,Re=de.length;oe<Re;oe++)if($=de[oe],v.format!==Mi)if(ue!==null)if(ae){if(Ie)if(v.layerUpdates.size>0){let je=Cm($.width,$.height,v.format,v.type);for(let ye of v.layerUpdates){let mt=$.data.subarray(ye*je/$.data.BYTES_PER_ELEMENT,(ye+1)*je/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ye,$.width,$.height,1,ue,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Z.depth,ue,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,K,$.width,$.height,Z.depth,0,$.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,Z.depth,ue,D,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,K,$.width,$.height,Z.depth,0,ue,D,$.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(n.TEXTURE_2D,Xe,K,de[0].width,de[0].height);for(let oe=0,Re=de.length;oe<Re;oe++)$=de[oe],v.format!==Mi?ue!==null?ae?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,ue,$.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,K,$.width,$.height,0,$.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,ue,D,$.data):t.texImage2D(n.TEXTURE_2D,oe,K,$.width,$.height,0,ue,D,$.data)}else if(v.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,K,Z.width,Z.height,Z.depth),Ie)if(v.layerUpdates.size>0){let oe=Cm(Z.width,Z.height,v.format,v.type);for(let Re of v.layerUpdates){let je=Z.data.subarray(Re*oe/Z.data.BYTES_PER_ELEMENT,(Re+1)*oe/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Re,Z.width,Z.height,1,ue,D,je)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ue,D,Z.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,K,Z.width,Z.height,Z.depth,0,ue,D,Z.data);else if(v.isData3DTexture)ae?(ce&&t.texStorage3D(n.TEXTURE_3D,Xe,K,Z.width,Z.height,Z.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ue,D,Z.data)):t.texImage3D(n.TEXTURE_3D,0,K,Z.width,Z.height,Z.depth,0,ue,D,Z.data);else if(v.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(n.TEXTURE_2D,Xe,K,Z.width,Z.height);else{let oe=Z.width,Re=Z.height;for(let je=0;je<Xe;je++)t.texImage2D(n.TEXTURE_2D,je,K,oe,Re,0,ue,D,null),oe>>=1,Re>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),Z.parentNode!==oe){oe.appendChild(Z),d.add(v),oe.onpaint=Re=>{let je=Re.changedElements;for(let ye of d)je.includes(ye.image)&&(ye.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Z);else{let je=n.RGBA,ye=n.RGBA,mt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,je,ye,mt,Z)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(ae&&ce){let oe=Ve(de[0]);t.texStorage2D(n.TEXTURE_2D,Xe,K,oe.width,oe.height)}for(let oe=0,Re=de.length;oe<Re;oe++)$=de[oe],ae?Ie&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,D,$):t.texImage2D(n.TEXTURE_2D,oe,K,ue,D,$);v.generateMipmaps=!1}else if(ae){if(ce){let oe=Ve(Z);t.texStorage2D(n.TEXTURE_2D,Xe,K,oe.width,oe.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,D,Z)}else t.texImage2D(n.TEXTURE_2D,0,K,ue,D,Z);C(v)&&v.mipmapsAutoUpdate===!0&&M(re),fe.__version=le.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function In(E,v,U){if(v.image.length!==6)return;let re=_t(E,v),te=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+U);let le=i.get(te);if(te.version!==le.__version||re===!0){t.activeTexture(n.TEXTURE0+U);let fe=st.getPrimaries(st.workingColorSpace),Y=v.colorSpace===ur?null:st.getPrimaries(v.colorSpace),Z=v.colorSpace===ur||fe===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ue=v.isCompressedTexture||v.image[0].isCompressedTexture,D=v.image[0]&&v.image[0].isDataTexture,K=[];for(let ye=0;ye<6;ye++)!ue&&!D?K[ye]=S(v.image[ye],!0,r.maxCubemapSize):K[ye]=D?v.image[ye].image:v.image[ye],K[ye]=Pe(v,K[ye]);let $=K[0],de=s.convert(v.format,v.colorSpace),ae=s.convert(v.type),ce=w(v.internalFormat,de,ae,v.normalized,v.colorSpace),Ie=v.isVideoTexture!==!0,Xe=le.__version===void 0||re===!0,oe=te.dataReady,Re=b(v,$);pt(n.TEXTURE_CUBE_MAP,v);let je;if(v.isDepthTexture){if(ce=y(v.format===cr,v.type),Xe)if(Ie)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ce,$.width,$.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,$.width,$.height,0,de,ae,null)}else if(ue){Ie&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,ce,$.width,$.height);for(let ye=0;ye<6;ye++){je=K[ye].mipmaps;for(let mt=0;mt<je.length;mt++){let nn=je[mt];v.format!==Mi?de!==null?Ie?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,mt,0,0,nn.width,nn.height,de,nn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,mt,ce,nn.width,nn.height,0,nn.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,mt,0,0,nn.width,nn.height,de,ae,nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,mt,ce,nn.width,nn.height,0,de,ae,nn.data)}}}else{if(je=v.mipmaps,Ie&&Xe){je.length>0&&Re++;let ye=Ve(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,ce,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(D){Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,K[ye].width,K[ye].height,de,ae,K[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,K[ye].width,K[ye].height,0,de,ae,K[ye].data);for(let mt=0;mt<je.length;mt++){let dr=je[mt].image[ye].image;Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,mt+1,0,0,dr.width,dr.height,de,ae,dr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,mt+1,ce,dr.width,dr.height,0,de,ae,dr.data)}}else{Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,de,ae,K[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ce,de,ae,K[ye]);for(let mt=0;mt<je.length;mt++){let nn=je[mt];Ie?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,mt+1,0,0,de,ae,nn.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,mt+1,ce,de,ae,nn.image[ye])}}}C(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),le.__version=te.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Rt(E,v,U,re,te,le){let fe=s.convert(U.format,U.colorSpace),Y=s.convert(U.type),Z=w(U.internalFormat,fe,Y,U.normalized,U.colorSpace),ue=i.get(v),D=i.get(U);if(D.__renderTarget=v,!ue.__hasExternalTextures){let K=Math.max(1,v.width>>le),$=Math.max(1,v.height>>le);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,le,Z,K,$,v.depth,0,fe,Y,null):t.texImage2D(te,le,Z,K,$,0,fe,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,te,D.__webglTexture,0,Dt(v)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,te,D.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ei(E,v,U){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let re=v.depthTexture,te=re&&re.isDepthTexture?re.type:null,le=y(v.stencilBuffer,te),fe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;me(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(v),le,v.width,v.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(v),le,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,le,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,E)}else{let re=v.textures;for(let te=0;te<re.length;te++){let le=re[te],fe=s.convert(le.format,le.colorSpace),Y=s.convert(le.type),Z=w(le.internalFormat,fe,Y,le.normalized,le.colorSpace);me(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(v),Z,v.width,v.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(v),Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tn(E,v,U){let re=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(v.depthTexture);te.__renderTarget=v;let le=re?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||le.width!==v.width||le.height!==v.height)&&(le.width=v.width,le.height=v.height,v.depthTexture.needsUpdate=!0),re?xe(v.depthTexture,0):ve(v.depthTexture,0);let fe=te.__webglTexture,Y=Dt(v),Z=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,ue=v.depthTexture.format===cr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===ir)me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Z,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Z,fe,0);else if(v.depthTexture.format===cr)me(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,Z,fe,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ue,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jn(E){let v=i.get(E),U=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let re=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),re){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,re.removeEventListener("dispose",te)};re.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=re}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let re=0;re<6;re++)tn(v.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?tn(v.__webglFramebuffer[0],E,0):tn(v.__webglFramebuffer,E,0);else if(U){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]===void 0)v.__webglDepthbuffer[re]=n.createRenderbuffer(),Ei(v.__webglDepthbuffer[re],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ei(v.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $n(E,v,U){let re=i.get(E);v!==void 0&&Rt(re.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&jn(E)}function qn(E){let v=E.texture,U=i.get(E),re=i.get(v);E.addEventListener("dispose",O),P(E);let te=E.textures,le=E.isWebGLCubeRenderTarget===!0,fe=te.length>1;if(fe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=v.version,o.memory.textures++),le){U.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){U.__webglFramebuffer[Y]=[];for(let Z=0;Z<v.mipmaps.length;Z++)U.__webglFramebuffer[Y][Z]=n.createFramebuffer()}else U.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(v.mipmaps.length>0){U.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)U.__webglFramebuffer[Y]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(fe)for(let Y=0,Z=te.length;Y<Z;Y++){let ue=i.get(te[Y]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&me(E)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Y=0;Y<te.length;Y++){let Z=te[Y];U.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[Y]);let ue=s.convert(Z.format,Z.colorSpace),D=s.convert(Z.type),K=w(Z.internalFormat,ue,D,Z.normalized,Z.colorSpace,E.isXRRenderTarget===!0),$=Dt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,U.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Ei(U.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),pt(n.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Rt(U.__webglFramebuffer[Y][Z],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else Rt(U.__webglFramebuffer[Y],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);C(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,Z=te.length;Y<Z;Y++){let ue=te[Y],D=i.get(ue),K=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,D.__webglTexture),pt(K,ue),Rt(U.__webglFramebuffer,E,ue,n.COLOR_ATTACHMENT0+Y,K,0),C(ue)&&M(K)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,re.__webglTexture),pt(Y,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)Rt(U.__webglFramebuffer[Z],E,v,n.COLOR_ATTACHMENT0,Y,Z);else Rt(U.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,Y,0);C(v)?M(Y):v.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&jn(E)}function F(E){let v=E.textures;for(let U=0,re=v.length;U<re;U++){let te=v[U];if(C(te)&&te.mipmapsAutoUpdate===!0){let le=T(E),fe=i.get(te).__webglTexture;t.bindTexture(le,fe),M(le),t.unbindTexture()}}}let Xn=[];function Ct(E){if(E.samples>0){if(me(E)===!1){let v=E.textures,U=E.width,re=E.height,te=n.COLOR_BUFFER_BIT,le=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(E),Y=v.length>1;if(Y)for(let ue=0;ue<v.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<v.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let D=i.get(v[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,U,re,0,0,U,re,te,n.NEAREST),l===!0&&(Xn.length=0,Xn.push(n.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Xn.push(le),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ue=0;ue<v.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let D=i.get(v[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Dt(E){return Math.min(r.maxSamples,E.samples)}function me(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function $t(E){let v=o.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Pe(E,v){let U=E.colorSpace,re=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||U!==Ma&&U!==ur&&(st.getTransfer(U)===ft?(re!==Mi||te!==Fn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",U)),v}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=ne,this.getTextureUnits=ie,this.setTextureUnits=Ce,this.setTexture2D=ve,this.setTexture2DArray=Se,this.setTexture3D=Ne,this.setTextureCube=xe,this.rebindTextures=$n,this.setupRenderTarget=qn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=jn,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=me,this.dispose=W}function TR(n,e){function t(i,r=ur){let s,o=st.getTransfer(r);if(i===Fn)return n.UNSIGNED_BYTE;if(i===Pu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===am)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sm)return n.BYTE;if(i===om)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Nu)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===cm)return n.ALPHA;if(i===um)return n.RGB;if(i===Mi)return n.RGBA;if(i===ir)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===dm)return n.RED;if(i===Fu)return n.RED_INTEGER;if(i===Fr)return n.RG;if(i===Ou)return n.RG_INTEGER;if(i===ku)return n.RGBA_INTEGER;if(i===$a||i===qa||i===Xa||i===Ya)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===$a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===$a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ya)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uu||i===Bu||i===Vu||i===Hu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Uu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zu||i===Gu||i===Wu||i===ju||i===$u||i===Za||i===qu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zu||i===Gu)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ju)return s.COMPRESSED_R11_EAC;if(i===$u)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Za)return s.COMPRESSED_RG11_EAC;if(i===qu)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xu||i===Yu||i===Zu||i===Ju||i===Ku||i===Qu||i===ed||i===td||i===nd||i===id||i===rd||i===sd||i===od||i===ad)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Xu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ju)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ku)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ed)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===td)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nd)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===id)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rd)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sd)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===od)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ad)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ld||i===cd||i===ud)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ld)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ud)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===dd||i===hd||i===Ja||i===fd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===dd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===hd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ja)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var CR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DR=`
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

}`,Om=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oi({vertexShader:CR,fragmentShader:DR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},km=class extends _i{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,_=typeof XRWebGLBinding<"u",m=new Om,g={},S=t.getContextAttributes(),C=null,M=null,T=[],w=[],y=new ge,b=null,P=null,I=new Tn;I.viewport=new At;let L=new Tn;L.viewport=new At;let O=[I,L],j=new Du,R=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=T[J];return ve===void 0&&(ve=new lo,T[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=T[J];return ve===void 0&&(ve=new lo,T[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=T[J];return ve===void 0&&(ve=new lo,T[J]=ve),ve.getHandSpace()};function Q(J){let ve=w.indexOf(J.inputSource);if(ve===-1)return;let Se=T[ve];Se!==void 0&&(Se.update(J.inputSource,J.frame,c||o),Se.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){r.removeEventListener("select",Q),r.removeEventListener("selectstart",Q),r.removeEventListener("selectend",Q),r.removeEventListener("squeeze",Q),r.removeEventListener("squeezestart",Q),r.removeEventListener("squeezeend",Q),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",se);for(let J=0;J<T.length;J++){let ve=w[J];ve!==null&&(w[J]=null,T[J].disconnect(ve))}R=null,W=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(C),h=null,f=null,d=null,r=null,M=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",Q),r.addEventListener("selectstart",Q),r.addEventListener("selectend",Q),r.addEventListener("squeeze",Q),r.addEventListener("squeezestart",Q),r.addEventListener("squeezeend",Q),r.addEventListener("end",H),r.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ne=null,xe=null;S.depth&&(xe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=S.stencil?cr:ir,Ne=S.stencil?hs:vi);let We={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(We),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new zn(f.textureWidth,f.textureHeight,{format:Mi,type:Fn,depthTexture:new sr(f.textureWidth,f.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new zn(h.framebufferWidth,h.framebufferHeight,{format:Mi,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function se(J){for(let ve=0;ve<J.removed.length;ve++){let Se=J.removed[ve],Ne=w.indexOf(Se);Ne>=0&&(w[Ne]=null,T[Ne].disconnect(Se))}for(let ve=0;ve<J.added.length;ve++){let Se=J.added[ve],Ne=w.indexOf(Se);if(Ne===-1){for(let We=0;We<T.length;We++)if(We>=w.length){w.push(Se),Ne=We;break}else if(w[We]===null){w[We]=Se,Ne=We;break}if(Ne===-1)break}let xe=T[Ne];xe&&xe.connect(Se)}}function q(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ve=J.near,Se=J.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Se=m.depthFar)),j.near=L.near=I.near=ve,j.far=L.far=I.far=Se,(R!==j.near||W!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),R=j.near,W=j.far),j.layers.mask=J.layers.mask|6,I.layers.mask=j.layers.mask&-5,L.layers.mask=j.layers.mask&-3;let Ne=J.parent,xe=j.cameras;q(j,Ne);for(let We=0;We<xe.length;We++)q(xe[We],Ne);j.projectionMatrix.copy(I.projectionMatrix),j.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),ne(J,j,Ne)};function ne(J,ve,Se){Se===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(Se.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ro*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(J){return g[J]};let ie=null;function Ce(J,ve){if(u=ve.getViewerPose(c||o),p=ve,u!==null){let Se=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let Ne=!1;Se.length!==j.cameras.length&&(j.cameras.length=0,Ne=!0);for(let Fe=0;Fe<Se.length;Fe++){let pt=Se[Fe],_t=null;if(h!==null)_t=h.getViewport(pt);else{let cn=d.getViewSubImage(f,pt);_t=cn.viewport,Fe===0&&(e.setRenderTargetTextures(M,cn.colorTexture,cn.depthStencilTexture),e.setRenderTarget(M))}let tt=O[Fe];tt===void 0&&(tt=new Tn,tt.layers.enable(Fe),tt.viewport=new At,O[Fe]=tt),tt.matrix.fromArray(pt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(pt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(_t.x,_t.y,_t.width,_t.height),Fe===0&&(j.matrix.copy(tt.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Ne===!0&&j.cameras.push(tt)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Fe=d.getDepthInformation(Se[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,r.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Fe=0;Fe<Se.length;Fe++){let pt=Se[Fe].camera;if(pt){let _t=g[pt];_t||(_t=new Pa,g[pt]=_t);let tt=d.getCameraImage(pt);_t.sourceTexture=tt}}}}for(let Se=0;Se<T.length;Se++){let Ne=w[Se],xe=T[Se];Ne!==null&&xe!==void 0&&xe.update(Ne,ve,c||o)}ie&&ie(J,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),p=null}let He=new Sx;He.setAnimationLoop(Ce),this.setAnimationLoop=function(J){ie=J},this.dispose=function(){}}},IR=new Mt,Px=new Be;Px.set(-1,0,0,0,1,0,0,0,1);function AR(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Sm(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,S,C,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,S,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),C=S.envMap,M=S.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(IR.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Px),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function RR(n,e,t,i){let r={},s={};function o(S,C){let M=C.program;i.uniformBlockBinding(S,M,r[S.id])}function a(S,C){let M=r[S.id];M===void 0&&(p(S),M=l(S),r[S.id]=M,S.addEventListener("dispose",m));let T=C.program;i.updateUBOMapping(S,T);let w=e.render.frame;s[S.id]!==w&&(c(S),s[S.id]=w)}function l(S){let C=n.createBuffer(),M=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(S){let C=r[S.id],M=S.uniforms,T=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let w=0,y=M.length;w<y;w++){let b=M[w];if(Array.isArray(b))for(let P=0,I=b.length;P<I;P++)u(b[P],w,P,T);else u(b,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(S,C,M,T){if(f(S,C,M,T)===!0){let w=S.__offset,y=S.value;if(Array.isArray(y)){let b=0;for(let P=0;P<y.length;P++){let I=y[P],L=_(I,!0);d(I,S.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function d(S,C,M){typeof S=="number"||typeof S=="boolean"?C[M]=S:S.isMatrix3?(C[M]=S.elements[0],C[M+1]=S.elements[1],C[M+2]=S.elements[2],C[M+3]=0,C[M+4]=S.elements[3],C[M+5]=S.elements[4],C[M+6]=S.elements[5],C[M+7]=0,C[M+8]=S.elements[6],C[M+9]=S.elements[7],C[M+10]=S.elements[8],C[M+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-M),M):S.toArray(C,M)}function f(S,C,M,T){let w=S.value,y=C+"_"+M;if(Array.isArray(w)){T[y]===void 0&&(T[y]=[]);let b=T[y],P=!1;for(let I=0;I<w.length;I++)h(w[I],b,I)===!0&&(P=!0);return P}return h(w,T,y)}function h(S,C,M){if(C[M]===void 0)return typeof S=="number"||typeof S=="boolean"?C[M]=S:ArrayBuffer.isView(S)?C[M]=S.slice():C[M]=S.clone(),!0;{let T=C[M];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return C[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function p(S){let C=S.uniforms,M=0,T=16;for(let y=0,b=C.length;y<b;y++){let P=Array.isArray(C[y])?C[y]:[C[y]];for(let I=0,L=P.length;I<L;I++){let O=P[I],j=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(C[y])||Array.isArray(O.value),W=M;for(let H=0,se=j.length;H<se;H++){let q=j[H],ne=_(q,R),ie=M%T,Ce=ie%ne.boundary,He=ie+Ce;M+=Ce,He!==0&&T-He<ne.storage&&(M+=T-He),H===0&&(W=M),M+=ne.storage}let Q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Q((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let w=M%T;return w>0&&(M+=T-w),S.__size=M,S.__cache={},this}function _(S,C){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(S){let C=S.target;C.removeEventListener("dispose",m),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:a,dispose:g}}var NR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function PR(){return Ui===null&&(Ui=new ru(NR,16,16,Fr,bi),Ui.name="DFG_LUT",Ui.minFilter=Cn,Ui.magFilter=Cn,Ui.wrapS=Li,Ui.wrapT=Li,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var vd=class{constructor(e={}){let{canvas:t=qv(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Fn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=h,m=new Set([ku,Ou,Fu]),g=new Set([Fn,vi,xo,hs,Pu,Lu]),S=new Uint32Array(4),C=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,w=null,y=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,O=null,j=null,R=null,W=null;this._outputColorSpace=Yt;let Q=0,H=0,se=null,q=-1,ne=null,ie=new At,Ce=new At,He=null,J=new qe(0),ve=0,Se=t.width,Ne=t.height,xe=1,We=null,Vt=null,Fe=new At(0,0,Se,Ne),pt=new At(0,0,Se,Ne),_t=!1,tt=new Ir,cn=new su,jt=!1,In=!1,Rt=new Mt,Ei=new N,tn=new At,jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function qn(){return se===null?xe:1}let F=i;function Xn(x,A){return t.getContext(x,A)}let Ct,Dt,me,$t,Pe,Ve,E,v,U,re,te,le,fe,Y,Z,ue,D,K,$,de,ae,ce,Ie;try{let x={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ye,!1),F===null){let A="webgl2";if(F=Xn(A,x),F===null)throw Xn(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(x){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ue("WebGLRenderer: "+x.message),x}function Xe(){Ct=new WI(F),Ct.init(),ae=new TR(F,Ct),Dt=new PI(F,Ct,e,ae),me=new ER(F,Ct),Dt.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),j=F.createFramebuffer(),R=F.createFramebuffer(),W=F.createFramebuffer(),$t=new qI(F),Pe=new uR,Ve=new wR(F,Ct,me,Pe,Dt,ae,$t),E=new GI(I),v=new YC(F),ce=new RI(F,v),U=new jI(F,v,$t,ce),re=new YI(F,U,v,ce,$t),K=new XI(F,Dt,Ve),Z=new LI(Pe),te=new cR(I,E,Ct,Dt,ce,Z),le=new AR(I,Pe),fe=new hR,Y=new _R(Ct),D=new AI(I,E,me,re,p,l),ue=new SR(I,re,Dt),Ie=new RR(F,$t,Dt,me),$=new NI(F,Ct,$t),de=new $I(F,Ct,$t),$t.programs=te.programs,I.capabilities=Dt,I.extensions=Ct,I.properties=Pe,I.renderLists=fe,I.shadowMap=ue,I.state=me,I.info=$t}_!==Fn&&(P=new JI(_,t.width,t.height,a,r,s));let oe=new km(I,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let x=Ct.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ct.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(x){x!==void 0&&(xe=x,this.setSize(Se,Ne,!1))},this.getSize=function(x){return x.set(Se,Ne)},this.setSize=function(x,A,G=!0){if(oe.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=x,Ne=A,t.width=Math.floor(x*xe),t.height=Math.floor(A*xe),G===!0&&(t.style.width=x+"px",t.style.height=A+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,x,A)},this.getDrawingBufferSize=function(x){return x.set(Se*xe,Ne*xe).floor()},this.setDrawingBufferSize=function(x,A,G){Se=x,Ne=A,xe=G,t.width=Math.floor(x*G),t.height=Math.floor(A*G),this.setViewport(0,0,x,A)},this.setEffects=function(x){if(_===Fn){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let A=0;A<x.length;A++)if(x[A].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(ie)},this.getViewport=function(x){return x.copy(Fe)},this.setViewport=function(x,A,G,k){x.isVector4?Fe.set(x.x,x.y,x.z,x.w):Fe.set(x,A,G,k),me.viewport(ie.copy(Fe).multiplyScalar(qn()).round())},this.getScissor=function(x){return x.copy(pt)},this.setScissor=function(x,A,G,k){x.isVector4?pt.set(x.x,x.y,x.z,x.w):pt.set(x,A,G,k),me.scissor(Ce.copy(pt).multiplyScalar(qn()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(x){me.setScissorTest(_t=x)},this.setOpaqueSort=function(x){We=x},this.setTransparentSort=function(x){Vt=x},this.getClearColor=function(x){return x.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(x=!0,A=!0,G=!0){let k=0;if(x){let B=!1;if(se!==null){let pe=se.texture.format;B=m.has(pe)}if(B){let pe=se.texture.type,Me=g.has(pe),he=D.getClearColor(),be=D.getClearAlpha(),De=he.r,ze=he.g,nt=he.b;Me?(S[0]=De,S[1]=ze,S[2]=nt,S[3]=be,F.clearBufferuiv(F.COLOR,0,S)):(C[0]=De,C[1]=ze,C[2]=nt,C[3]=be,F.clearBufferiv(F.COLOR,0,C))}else k|=F.COLOR_BUFFER_BIT}A&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),O=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),D.dispose(),fe.dispose(),Y.dispose(),Ve.dispose(),Pe.dispose(),E.dispose(),re.dispose(),U.dispose(),ce.dispose(),Ie.dispose(),te.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Hm),oe.removeEventListener("sessionend",zm),kr.stop()};function Re(x){x.preventDefault(),Ea("WebGLRenderer: Context Lost."),L=!0}function je(){Ea("WebGLRenderer: Context Restored."),L=!1;let x=$t.autoReset,A=ue.enabled,G=ue.autoUpdate,k=ue.needsUpdate,B=ue.type;Xe(),$t.autoReset=x,ue.enabled=A,ue.autoUpdate=G,ue.needsUpdate=k,ue.type=B}function ye(x){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function mt(x){let A=x.target;A.removeEventListener("dispose",mt),nn(A)}function nn(x){dr(x),Pe.remove(x)}function dr(x){let A=Pe.get(x).programs;A!==void 0&&(A.forEach(function(G){te.releaseProgram(G)}),x.isShaderMaterial&&te.releaseShaderCache(x))}this.renderBufferDirect=function(x,A,G,k,B,pe){A===null&&(A=jn);let Me=B.isMesh&&B.matrixWorld.determinantAffine()<0,he=zx(x,A,G,k,B);me.setMaterial(k,Me);let be=G.index,De=1;if(k.wireframe===!0){if(be=U.getWireframeAttribute(G),be===void 0)return;De=2}let ze=G.drawRange,nt=G.attributes.position,Ee=ze.start*De,it=(ze.start+ze.count)*De;pe!==null&&(Ee=Math.max(Ee,pe.start*De),it=Math.min(it,(pe.start+pe.count)*De)),be!==null?(Ee=Math.max(Ee,0),it=Math.min(it,be.count)):nt!=null&&(Ee=Math.max(Ee,0),it=Math.min(it,nt.count));let Ht=it-Ee;if(Ht<0||Ht===1/0)return;ce.setup(B,k,he,G,be);let Et,vt=$;if(be!==null&&(Et=v.get(be),vt=de,vt.setIndex(Et)),B.isMesh)k.wireframe===!0?(me.setLineWidth(k.wireframeLinewidth*qn()),vt.setMode(F.LINES)):vt.setMode(F.TRIANGLES);else if(B.isLine){let fn=k.linewidth;fn===void 0&&(fn=1),me.setLineWidth(fn*qn()),B.isLineSegments?vt.setMode(F.LINES):B.isLineLoop?vt.setMode(F.LINE_LOOP):vt.setMode(F.LINE_STRIP)}else B.isPoints?vt.setMode(F.POINTS):B.isSprite&&vt.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))vt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let fn=B._multiDrawStarts,we=B._multiDrawCounts,Mn=B._multiDrawCount,ct=be?v.get(be).bytesPerElement:1,Ur=Pe.get(k).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)Ur.setValue(F,"_gl_DrawID",pn),vt.render(fn[pn]/ct,we[pn])}else if(B.isInstancedMesh)vt.renderInstances(Ee,Ht,B.count);else if(G.isInstancedBufferGeometry){let fn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,we=Math.min(G.instanceCount,fn);vt.renderInstances(Ee,Ht,we)}else vt.render(Ee,Ht)};function Vm(x,A,G,k){O!==null&&x.isNodeMaterial&&O.setObject(k,x),jt===!0&&Z.setState(x,G,!1),x.transparent===!0&&x.side===Jt&&x.forceSinglePass===!1?(x.side=Dn,x.needsUpdate=!0,So(x,A,k),x.side=Lr,x.needsUpdate=!0,So(x,A,k),x.side=Jt):So(x,A,k)}this.compile=function(x,A,G=null){G===null&&(G=x),O!==null&&O.renderStart(x,A,G),w=Y.get(G),w.init(A),b.push(w),G.traverseVisible(function(B){B.isLight&&B.layers.test(A.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),x!==G&&x.traverseVisible(function(B){B.isLight&&B.layers.test(A.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),In=this.localClippingEnabled,jt=Z.init(this.clippingPlanes,In),jt===!0&&Z.setGlobalState(this.clippingPlanes,A),O!==null&&ue.render(w.state.shadowsArray,G,A);let k=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let pe=B.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){let he=pe[Me];Vm(he,G,A,B),k.add(he)}else Vm(pe,G,A,B),k.add(pe)}),w=b.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(x,A,G=null){let k=this.compile(x,A,G);return new Promise(B=>{function pe(){if(k.forEach(function(Me){let be=Pe.get(Me).currentProgram;(be===void 0||be.isReady())&&k.delete(Me)}),k.size===0){B(x);return}setTimeout(pe,10)}Ct.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Cd=null;function Vx(x){Cd&&Cd(x)}function Hm(){kr.stop()}function zm(){kr.start()}let kr=new Sx;kr.setAnimationLoop(Vx),typeof self<"u"&&kr.setContext(self),this.setAnimationLoop=function(x){Cd=x,oe.setAnimationLoop(x),x===null?kr.stop():kr.start()},oe.addEventListener("sessionstart",Hm),oe.addEventListener("sessionend",zm),this.render=function(x,A){if(A!==void 0&&A.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;O!==null&&O.renderStart(x,A);let G=oe.enabled===!0&&oe.isPresenting===!0,k=P!==null&&(se===null||G)&&P.begin(I,se);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(A),A=oe.getCamera()),x.isScene===!0&&x.onBeforeRender(I,x,A,se),w=Y.get(x,b.length),w.init(A),w.state.textureUnits=Ve.getTextureUnits(),b.push(w),Rt.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?cn.setFromArrayCamera(A):tt.setFromProjectionMatrix(Rt,ti,A.reversedDepth),In=this.localClippingEnabled,jt=Z.init(this.clippingPlanes,In),T=fe.get(x,y.length),T.init(),y.push(T),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Me=I.xr.getDepthSensingMesh();Me!==null&&Dd(Me,A,-1/0,I.sortObjects)}Dd(x,A,0,I.sortObjects),T.finish(),O!==null&&O.updateLights(w.state.lightsArray),I.sortObjects===!0&&T.sort(We,Vt),$n=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,$n&&D.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),jt===!0&&Z.beginShadows();let B=w.state.shadowsArray;if(ue.render(B,x,A),jt===!0&&Z.endShadows(),(k&&P.hasRenderPass())===!1){let Me=T.opaque,he=T.transmissive;if(w.setupLights(),A.isArrayCamera){let be=A.cameras;if(he.length>0)for(let De=0,ze=be.length;De<ze;De++){let nt=be[De];Wm(Me,he,x,nt)}$n&&D.render(x);for(let De=0,ze=be.length;De<ze;De++){let nt=be[De];Gm(T,x,nt,nt.viewport)}}else he.length>0&&Wm(Me,he,x,A),$n&&D.render(x),Gm(T,x,A)}se!==null&&H===0&&(Ve.updateMultisampleRenderTarget(se),Ve.updateRenderTargetMipmap(se)),k&&P.end(I),x.isScene===!0&&x.onAfterRender(I,x,A),ce.resetDefaultState(),q=-1,ne=null,b.pop(),b.length>0?(w=b[b.length-1],Ve.setTextureUnits(w.state.textureUnits),jt===!0&&Z.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,O!==null&&O.renderEnd()};function Dd(x,A,G,k){if(x.visible===!1)return;if(x.layers.test(A.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(A);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){let Me=A.isArrayCamera?cn:tt;if(!x.frustumCulled||x.intersectsFrustum(Me)){k&&tn.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Rt);let he=re.update(x),be=x.material;be.visible&&T.push(x,he,be,G,tn.z,null,A)}}else if(x.isMesh||x.isLine||x.isPoints){let Me=A.isArrayCamera?cn:tt;if(!x.frustumCulled||x.intersectsFrustum(Me)){let he=re.update(x),be=x.material;if(k&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),tn.copy(x.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),tn.copy(he.boundingSphere.center)),tn.applyMatrix4(x.matrixWorld).applyMatrix4(Rt)),Array.isArray(be)){let De=he.groups;for(let ze=0,nt=De.length;ze<nt;ze++){let Ee=De[ze],it=be[Ee.materialIndex];it&&it.visible&&T.push(x,he,it,G,tn.z,Ee,A)}}else be.visible&&T.push(x,he,be,G,tn.z,null,A)}}}let pe=x.children;for(let Me=0,he=pe.length;Me<he;Me++)Dd(pe[Me],A,G,k)}function Gm(x,A,G,k){let{opaque:B,transmissive:pe,transparent:Me}=x;w.setupLightsView(G),jt===!0&&Z.setGlobalState(I.clippingPlanes,G),k&&me.viewport(ie.copy(k)),B.length>0&&il(B,A,G),pe.length>0&&il(pe,A,G),Me.length>0&&il(Me,A,G),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Wm(x,A,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){let Ee=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new zn(1,1,{generateMipmaps:!0,type:Ee?bi:Fn,minFilter:lr,samples:Math.max(4,Dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let pe=w.state.transmissionRenderTarget[k.id],Me=k.viewport||ie;pe.setSize(Me.z*I.transmissionResolutionScale,Me.w*I.transmissionResolutionScale);let he=I.getRenderTarget(),be=I.getActiveCubeFace(),De=I.getActiveMipmapLevel();I.setRenderTarget(pe),I.getClearColor(J),ve=I.getClearAlpha(),ve<1&&I.setClearColor(16777215,.5),I.clear(),$n&&D.render(G);let ze=I.toneMapping;I.toneMapping=ki;let nt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),jt===!0&&Z.setGlobalState(I.clippingPlanes,k),il(x,G,k),Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let it=0,Ht=A.length;it<Ht;it++){let Et=A[it],{object:vt,geometry:fn,material:we,group:Mn}=Et;if(we.side===Jt&&vt.layers.test(k.layers)){let ct=we.side;we.side=Dn,we.needsUpdate=!0,jm(vt,G,k,fn,we,Mn),we.side=ct,we.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ve.updateMultisampleRenderTarget(pe),Ve.updateRenderTargetMipmap(pe))}I.setRenderTarget(he,be,De),I.setClearColor(J,ve),nt!==void 0&&(k.viewport=nt),I.toneMapping=ze}function il(x,A,G){let k=A.isScene===!0?A.overrideMaterial:null;for(let B=0,pe=x.length;B<pe;B++){let Me=x[B],{object:he,geometry:be,group:De}=Me,ze=Me.material;ze.allowOverride===!0&&k!==null&&(ze=k),he.layers.test(G.layers)&&jm(he,A,G,be,ze,De)}}function jm(x,A,G,k,B,pe){O!==null&&B.isNodeMaterial&&O.setObject(x,B),x.onBeforeRender(I,A,G,k,B,pe),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(I,A,G,k,x,pe),B.transparent===!0&&B.side===Jt&&B.forceSinglePass===!1?(B.side=Dn,B.needsUpdate=!0,I.renderBufferDirect(G,A,k,B,x,pe),B.side=Lr,B.needsUpdate=!0,I.renderBufferDirect(G,A,k,B,x,pe),B.side=Jt):I.renderBufferDirect(G,A,k,B,x,pe),x.onAfterRender(I,A,G,k,B,pe)}function $m(x){let A=0;for(let G of x)G.texture!==null&&A++;return A}function So(x,A,G){A.isScene!==!0&&(A=jn);let k=Pe.get(x),B=w.state.lights,pe=w.state.shadowsArray,Me=B.state.version,he=te.getParameters(x,B.state,pe,A,G,w.state.lightProbeGridArray),be=te.getProgramCacheKey(he),De=k.programs;k.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,k.fog=A.fog;let ze=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;k.envMap=E.get(x.envMap||k.environment,ze),k.envMapRotation=k.environment!==null&&x.envMap===null?A.environmentRotation:x.envMapRotation,De===void 0&&(x.addEventListener("dispose",mt),De=new Map,k.programs=De,k.programVariants=new Map);let nt=De.get(be);if(nt!==void 0){if(k.currentProgram===nt&&k.lightsStateVersion===Me)return Xm(x,he),nt}else he.uniforms=te.getUniforms(x),O!==null&&x.isNodeMaterial&&O.build(x,G,he),x.onBeforeCompile(he,I),nt=te.acquireProgram(he,be),De.set(be,nt),k.uniforms=he.uniforms;let Ee=k.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ee.clippingPlanes=Z.uniform),Xm(x,he),k.needsLights=Wx(x),k.lightsStateVersion=Me,k.needsLights&&(Ee.ambientLightColor.value=B.state.ambient,Ee.lightProbe.value=B.state.probe,Ee.sunLights.value=B.state.sun,Ee.sunLightShadows.value=B.state.sunShadow,Ee.directionalLights.value=B.state.directional,Ee.directionalLightShadows.value=B.state.directionalShadow,Ee.spotLights.value=B.state.spot,Ee.spotLightShadows.value=B.state.spotShadow,Ee.rectAreaLights.value=B.state.rectArea,Ee.ltc_1.value=B.state.rectAreaLTC1,Ee.ltc_2.value=B.state.rectAreaLTC2,Ee.pointLights.value=B.state.point,Ee.pointLightShadows.value=B.state.pointShadow,Ee.hemisphereLights.value=B.state.hemi,Ee.sunShadowMatrix.value=B.state.sunShadowMatrix,Ee.sunShadowCascade.value=B.state.sunShadowCascade,Ee.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ee.spotLightMatrix.value=B.state.spotLightMatrix,Ee.spotLightMap.value=B.state.spotLightMap,Ee.pointShadowMatrix.value=B.state.pointShadowMatrix),k.numLightProbeGrids=$m(w.state.lightProbeGridArray),k.currentProgram=nt,k.uniformsList=null,nt}function Hx(x,A,G,k,B){let pe=Pe.get(x),Me=pe.currentProgram.id+","+k+","+B,he=pe.programVariants.get(Me);return he===void 0?(he=So(x,A,G),pe.programVariants.set(Me,he)):(pe.currentProgram=he,pe.uniformsList=null,pe.outputColorSpace=k,pe.toneMapping=B),he}function qm(x){if(x.uniformsList===null){let A=x.currentProgram.getUniforms();x.uniformsList=bo.seqWithValue(A.seq,x.uniforms)}return x.uniformsList}function Xm(x,A){let G=Pe.get(x);G.outputColorSpace=A.outputColorSpace,G.batching=A.batching,G.batchingColor=A.batchingColor,G.instancing=A.instancing,G.instancingColor=A.instancingColor,G.instancingMorph=A.instancingMorph,G.skinning=A.skinning,G.morphTargets=A.morphTargets,G.morphNormals=A.morphNormals,G.morphColors=A.morphColors,G.morphTargetsCount=A.morphTargetsCount,G.numClippingPlanes=A.numClippingPlanes,G.numIntersection=A.numClipIntersection,G.vertexAlphas=A.vertexAlphas,G.vertexTangents=A.vertexTangents,G.toneMapping=A.toneMapping}function zx(x,A,G,k,B){A.isScene!==!0&&(A=jn),Ve.resetTextureUnits();let pe=A.fog,Me=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?A.environment:null,he=se===null?I.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:st.workingColorSpace,be=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,De=E.get(k.envMap||Me,be),ze=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,nt=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ee=!!G.morphAttributes.position,it=!!G.morphAttributes.normal,Ht=!!G.morphAttributes.color,Et=ki;k.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Et=I.toneMapping);let vt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fn=vt!==void 0?vt.length:0,we=Pe.get(k),Mn=w.state.lights;if(jt===!0&&(In===!0||x!==ne)){let Nt=x===ne&&k.id===q;Z.setState(k,x,Nt)}let ct=!1,Ur=!1;k.version===we.__version?we.needsLights&&we.lightsStateVersion!==Mn.state.version||B.isBatchedMesh&&we.batching===!1||!B.isBatchedMesh&&we.batching===!0||B.isBatchedMesh&&we.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&we.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&we.instancing===!1||!B.isInstancedMesh&&we.instancing===!0||B.isSkinnedMesh&&we.skinning===!1||!B.isSkinnedMesh&&we.skinning===!0||B.isInstancedMesh&&we.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&we.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&we.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&we.instancingMorph===!1&&B.morphTexture!==null||we.envMap!==De||k.fog===!0&&we.fog!==pe||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Z.numPlanes||we.numIntersection!==Z.numIntersection)||we.vertexAlphas!==ze||we.vertexTangents!==nt||we.morphTargets!==Ee||we.morphNormals!==it||we.morphColors!==Ht||we.morphTargetsCount!==fn||we.numLightProbeGrids!==$m(w.state.lightProbeGridArray)?ct=!0:(we.outputColorSpace!==he||we.toneMapping!==Et)&&(Ur=!0):(ct=!0,we.__version=k.version);let pn=we.currentProgram;(ct===!0||Ur===!0)&&(pn=Ur===!0?Hx(k,A,B,he,Et):So(k,A,B),O&&k.isNodeMaterial&&O.onUpdateProgram(k,pn,we));let rl=!1,hr=!1,Br=!1,lt=pn.getUniforms(),un=we.uniforms;if(me.useProgram(pn.program)&&(rl=!0,hr=!0,Br=!0),k.id!==q&&(q=k.id,hr=!0),rl||ne!==x){me.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",x.projectionMatrix),lt.setValue(F,"viewMatrix",x.matrixWorldInverse);let rn=lt.map.cameraPosition;rn!==void 0&&rn.setValue(F,Ei.setFromMatrixPosition(x.matrixWorld)),Dt.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&lt.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),ne!==x&&(ne=x,hr=!0,Br=!0)}if(we.needsLights&&(Mn.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",Mn.state.sunShadowMap,Ve),Mn.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",Mn.state.directionalShadowMap,Ve),Mn.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",Mn.state.spotShadowMap,Ve),Mn.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",Mn.state.pointShadowMap,Ve)),B.isSkinnedMesh){lt.setOptional(F,B,"bindMatrix"),lt.setOptional(F,B,"bindMatrixInverse");let Nt=B.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),lt.setValue(F,"boneTexture",Nt.boneTexture,Ve))}B.isBatchedMesh&&(lt.setOptional(F,B,"batchingTexture"),lt.setValue(F,"batchingTexture",B._matricesTexture,Ve),lt.setOptional(F,B,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",B._indirectTexture,Ve),lt.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",B._colorsTexture,Ve));let oi=G.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&K.update(B,G,pn),(hr||we.receiveShadow!==B.receiveShadow)&&(we.receiveShadow=B.receiveShadow,lt.setValue(F,"receiveShadow",B.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&A.environment!==null&&(un.envMapIntensity.value=A.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=PR()),hr){if(lt.setValue(F,"toneMappingExposure",I.toneMappingExposure),we.needsLights&&Gx(un,Br),pe&&k.fog===!0&&le.refreshFogUniforms(un,pe),le.refreshMaterialUniforms(un,k,xe,Ne,w.state.transmissionRenderTarget[x.id]),we.needsLights&&we.numLightProbeGrids>0){let Nt=M,rn=0;for(let Vi of w.state.lightProbeGridArray)Vi.texture!==null&&(Nt.textures[rn]=Vi.texture,Nt.min[rn]=Vi.boundingBox.min,Nt.max[rn]=Vi.boundingBox.max,Nt.resolution[rn]=Vi.resolution,rn++);for(let Vi in Nt)Nt[Vi].length=rn;un.probesSH.value=Nt.textures,un.probesMin.value=Nt.min,un.probesMax.value=Nt.max,un.probesResolution.value=Nt.resolution}bo.upload(F,qm(we),un,Ve)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(bo.upload(F,qm(we),un,Ve),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&lt.setValue(F,"center",B.center),lt.setValue(F,"modelViewMatrix",B.modelViewMatrix),lt.setValue(F,"normalMatrix",B.normalMatrix),lt.setValue(F,"modelMatrix",B.matrixWorld),k.uniformsGroups!==void 0){let Nt=k.uniformsGroups;for(let rn=0,Vi=Nt.length;rn<Vi;rn++){let Zm=Nt[rn];Ie.update(Zm,pn),Ie.bind(Zm,pn)}}return pn}function Gx(x,A){x.ambientLightColor.needsUpdate=A,x.lightProbe.needsUpdate=A,x.sunLights.needsUpdate=A,x.sunLightShadows.needsUpdate=A,x.directionalLights.needsUpdate=A,x.directionalLightShadows.needsUpdate=A,x.pointLights.needsUpdate=A,x.pointLightShadows.needsUpdate=A,x.spotLights.needsUpdate=A,x.spotLightShadows.needsUpdate=A,x.rectAreaLights.needsUpdate=A,x.hemisphereLights.needsUpdate=A}function Wx(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(x,A,G){let k=Pe.get(x);k.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Pe.get(x.texture).__webglTexture=A,Pe.get(x.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:G,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,A){let G=Pe.get(x);G.__webglFramebuffer=A,G.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(x,A=0,G=0){se=x,Q=A,H=G;let k=null,B=!1,pe=!1;if(x){let he=Pe.get(x);if(he.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(F.FRAMEBUFFER,he.__webglFramebuffer),ie.copy(x.viewport),Ce.copy(x.scissor),He=x.scissorTest,me.viewport(ie),me.scissor(Ce),me.setScissorTest(He),q=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(x);else if(he.__hasExternalTextures)Ve.rebindTextures(x,Pe.get(x.texture).__webglTexture,Pe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ze=x.depthTexture;if(he.__boundDepthTexture!==ze){if(ze!==null&&Pe.has(ze)&&(x.width!==ze.image.width||x.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(x)}}let be=x.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(pe=!0);let De=Pe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(De[A])?k=De[A][G]:k=De[A],B=!0):x.samples>0&&Ve.useMultisampledRTT(x)===!1?k=Pe.get(x).__webglMultisampledFramebuffer:Array.isArray(De)?k=De[G]:k=De,ie.copy(x.viewport),Ce.copy(x.scissor),He=x.scissorTest}else ie.copy(Fe).multiplyScalar(xe).floor(),Ce.copy(pt).multiplyScalar(xe).floor(),He=_t;if(G!==0&&(k=j),me.bindFramebuffer(F.FRAMEBUFFER,k)&&me.drawBuffers(x,k),me.viewport(ie),me.scissor(Ce),me.setScissorTest(He),B){let he=Pe.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+A,he.__webglTexture,G)}else if(pe){let he=A;for(let be=0;be<x.textures.length;be++){let De=Pe.get(x.textures[be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+be,De.__webglTexture,G,he)}}else if(x!==null&&G!==0){let he=Pe.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,G)}q=-1};function Ym(x){let A=Pe.get(x);return(A.__readFormat!==x.format||A.__readType!==x.type)&&(A.__readFormat=x.format,A.__readType=x.type,A.__formatReadable=Dt.textureFormatReadable(x.format),A.__typeReadable=Dt.textureTypeReadable(x.type)),A}this.readRenderTargetPixels=function(x,A,G,k,B,pe,Me,he=0){if(!(x&&x.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Pe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be){me.bindFramebuffer(F.FRAMEBUFFER,be);try{let De=x.textures[he],ze=De.format,nt=De.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let Ee=Ym(De);if(Ee.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=x.width-k&&G>=0&&G<=x.height-B&&F.readPixels(A,G,k,B,ae.convert(ze),ae.convert(nt),pe)}finally{let De=se!==null?Pe.get(se).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(x,A,G,k,B,pe,Me,he=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Pe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Me!==void 0&&(be=be[Me],Array.isArray(be)&&(be=be[0])),be)if(A>=0&&A<=x.width-k&&G>=0&&G<=x.height-B){me.bindFramebuffer(F.FRAMEBUFFER,be);let De=x.textures[he],ze=De.format,nt=De.type;x.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let Ee=Ym(De);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),F.readPixels(A,G,k,B,ae.convert(ze),ae.convert(nt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ht=se!==null?Pe.get(se).__webglFramebuffer:null;me.bindFramebuffer(F.FRAMEBUFFER,Ht);let Et=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Yv(F,Et,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(it),F.deleteSync(Et),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,A=null,G=0){let k=Math.pow(2,-G),B=Math.floor(x.image.width*k),pe=Math.floor(x.image.height*k),Me=A!==null?A.x:0,he=A!==null?A.y:0;Ve.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,Me,he,B,pe),me.unbindTexture()},this.copyTextureToTexture=function(x,A,G=null,k=null,B=0,pe=0){let Me,he,be,De,ze,nt,Ee,it,Ht,Et=x.isCompressedTexture?x.mipmaps[pe]:x.image;if(G!==null)Me=G.max.x-G.min.x,he=G.max.y-G.min.y,be=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,ze=G.min.y,nt=G.isBox3?G.min.z:0;else{let lt=Math.pow(2,-B);Me=Math.floor(Et.width*lt),he=Math.floor(Et.height*lt),x.isDataArrayTexture?be=Et.depth:x.isData3DTexture?be=Math.floor(Et.depth*lt):be=1,De=0,ze=0,nt=0}k!==null?(Ee=k.x,it=k.y,Ht=k.z):(Ee=0,it=0,Ht=0);let vt=ae.convert(A.format),fn=ae.convert(A.type),we;A.isData3DTexture?(Ve.setTexture3D(A,0),we=F.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Ve.setTexture2DArray(A,0),we=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(A,0),we=F.TEXTURE_2D),me.activeTexture(F.TEXTURE0),me.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,A.flipY),me.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),me.pixelStorei(F.UNPACK_ALIGNMENT,A.unpackAlignment);let Mn=me.getParameter(F.UNPACK_ROW_LENGTH),ct=me.getParameter(F.UNPACK_IMAGE_HEIGHT),Ur=me.getParameter(F.UNPACK_SKIP_PIXELS),pn=me.getParameter(F.UNPACK_SKIP_ROWS),rl=me.getParameter(F.UNPACK_SKIP_IMAGES);me.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),me.pixelStorei(F.UNPACK_SKIP_PIXELS,De),me.pixelStorei(F.UNPACK_SKIP_ROWS,ze),me.pixelStorei(F.UNPACK_SKIP_IMAGES,nt);let hr=x.isDataArrayTexture||x.isData3DTexture,Br=A.isDataArrayTexture||A.isData3DTexture;if(x.isDepthTexture){let lt=Pe.get(x),un=Pe.get(A),oi=Pe.get(lt.__renderTarget),Nt=Pe.get(un.__renderTarget);me.bindFramebuffer(F.READ_FRAMEBUFFER,oi.__webglFramebuffer),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let rn=0;rn<be;rn++)hr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(x).__webglTexture,B,nt+rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.get(A).__webglTexture,pe,Ht+rn)),F.blitFramebuffer(De,ze,De+Me,ze+he,Ee,it,Ee+Me,it+he,F.DEPTH_BUFFER_BIT,F.NEAREST);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||Pe.has(x)){let lt=Pe.get(x),un=Pe.get(A);me.bindFramebuffer(F.READ_FRAMEBUFFER,R),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let oi=0;oi<be;oi++)hr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,lt.__webglTexture,B,nt+oi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,B),Br?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,un.__webglTexture,pe,Ht+oi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,un.__webglTexture,pe),B!==0?F.blitFramebuffer(De,ze,De+Me,ze+he,Ee,it,Ee+Me,it+he,F.COLOR_BUFFER_BIT,F.NEAREST):Br?F.copyTexSubImage3D(we,pe,Ee,it,Ht+oi,De,ze,Me,he):F.copyTexSubImage2D(we,pe,Ee,it,De,ze,Me,he);me.bindFramebuffer(F.READ_FRAMEBUFFER,null),me.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Br?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(we,pe,Ee,it,Ht,Me,he,be,vt,fn,Et.data):A.isCompressedArrayTexture?F.compressedTexSubImage3D(we,pe,Ee,it,Ht,Me,he,be,vt,Et.data):F.texSubImage3D(we,pe,Ee,it,Ht,Me,he,be,vt,fn,Et):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,Ee,it,Me,he,vt,fn,Et.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,Ee,it,Et.width,Et.height,vt,Et.data):F.texSubImage2D(F.TEXTURE_2D,pe,Ee,it,Me,he,vt,fn,Et);me.pixelStorei(F.UNPACK_ROW_LENGTH,Mn),me.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ct),me.pixelStorei(F.UNPACK_SKIP_PIXELS,Ur),me.pixelStorei(F.UNPACK_SKIP_ROWS,pn),me.pixelStorei(F.UNPACK_SKIP_IMAGES,rl),pe===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&F.generateMipmap(we),me.unbindTexture()},this.initRenderTarget=function(x){Pe.get(x).__webglFramebuffer===void 0&&Ve.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ve.setTextureCube(x,0):x.isData3DTexture?Ve.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ve.setTexture2DArray(x,0):Ve.setTexture2D(x,0),me.unbindTexture()},this.resetState=function(){Q=0,H=0,se=null,me.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var Lx={type:"change"},Bm={type:"start"},Ox={type:"end"},Md=new os,Fx=new Vn,FR=Math.cos(70*bm.DEG2RAD),en=new N,On=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Um=1e-6,Sd=class extends Ga{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:hn.PAN},this.touches={ONE:Ln.ROTATE,TWO:Ln.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Hn,this._lastTargetPosition=new N,this._quat=new Hn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new go,this._sphericalDelta=new go,this._scale=1,this._panOffset=new N,this._rotateStart=new ge,this._rotateEnd=new ge,this._rotateDelta=new ge,this._panStart=new ge,this._panEnd=new ge,this._panDelta=new ge,this._dollyStart=new ge,this._dollyEnd=new ge,this._dollyDelta=new ge,this._dollyDirection=new N,this._mouse=new ge,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kR.bind(this),this._onPointerDown=OR.bind(this),this._onPointerUp=UR.bind(this),this._onContextMenu=jR.bind(this),this._onMouseWheel=HR.bind(this),this._onKeyDown=zR.bind(this),this._onTouchStart=GR.bind(this),this._onTouchMove=WR.bind(this),this._onMouseDown=BR.bind(this),this._onMouseMove=VR.bind(this),this._interceptControlDown=$R.bind(this),this._interceptControlUp=qR.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=dt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lx),this.update(),this.state=dt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;en.copy(t).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=On:i>Math.PI&&(i-=On),r<-Math.PI?r+=On:r>Math.PI&&(r-=On),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),t.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=en.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Md.origin.copy(this.object.position),Md.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Md.direction))<FR?this.object.lookAt(this.target):(Fx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Md.intersectPlane(Fx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Um||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Um||this._lastTargetPosition.distanceToSquared(this.target)>Um?(this.dispatchEvent(Lx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){en.setFromMatrixColumn(t,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,t){this.screenSpacePanning===!0?en.setFromMatrixColumn(t,1):(en.setFromMatrixColumn(t,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;en.copy(r).sub(this.target);let s=en.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ge,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function OR(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function kR(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function UR(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ox),this.state=dt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function BR(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case hn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=dt.DOLLY;break;case hn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}break;case hn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Bm)}function VR(n){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function HR(n){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(n.preventDefault(),this.dispatchEvent(Bm),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ox))}function zR(n){this.enabled!==!1&&this._handleKeyDown(n)}function GR(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ln.ROTATE:if(this.enableRotate===!1){this.state=dt.NONE;break}this._handleTouchStartRotate(n),this.state=dt.TOUCH_ROTATE;break;case Ln.PAN:if(this.enablePan===!1){this.state=dt.NONE;break}this._handleTouchStartPan(n),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case Ln.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=dt.TOUCH_DOLLY_PAN;break;case Ln.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Bm)}function WR(n){switch(this._trackPointer(n),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=dt.NONE}}function jR(n){this.enabled!==!1&&n.preventDefault()}function $R(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function qR(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var XR=["viewport"],YR=(n,e)=>e.label,ZR=(n,e)=>e.id;function JR(n,e){n&1&&(V(0,"span",4),ee(1),z()),n&2&&(X(),at(" ",e.name," "))}function KR(n,e){if(n&1&&ee(0),n&2){let t=Te();at(" Placing: ",t.speciesMap[e].name," ")}}function QR(n,e){n&1&&ee(0," Moving ")}function eN(n,e){n&1&&ee(0," Pan Mode ")}function tN(n,e){n&1&&ee(0," Orbit / Move ")}function nN(n,e){n&1&&ee(0),n&2&&at(" ",e.headline," ")}function iN(n,e){n&1&&ee(0," Tap the soil disc to plant (auto-returns to Orbit after). ")}function rN(n,e){n&1&&ee(0," Drag to pan across the bed (click 3/4 or Top to re-center). ")}function sN(n,e){if(n&1&&ee(0),n&2){let t=Te();Qn(" Highlighting ",t.harvestCountInMonth()," plant(s) ready to harvest in ",t.monthName(t.planner.activeMonth()),". ")}}function oN(n,e){n&1&&ee(0," Drag to orbit \xB7 Right-drag or \u270B Pan to slide across wide beds \xB7 Tap a plant to move it. ")}function aN(n,e){if(n&1){let t=bt();V(0,"button",29),Ae("click",function(){Oe(t);let r=Te();return ke(r.planner.activeBrushSpeciesId.set(null))}),ee(1," Cancel "),z()}}function lN(n,e){if(n&1){let t=bt();V(0,"div",19),dn(1,"span",30),V(2,"div",31)(3,"span",32),ee(4),z(),V(5,"span",33),ee(6," \u2725 Drag plant or green base ring to move "),z()(),V(7,"button",34),Ae("click",function(){let r=Oe(t),s=Te();return ke(s.zoomPlate.emit(r.spec))}),ee(8," Plate "),z(),V(9,"button",35),Ae("click",function(){let r=Oe(t),s=Te();return ke(s.planner.removePlant(r.plant.uid))}),ee(10," Remove "),z(),V(11,"button",36),Ae("click",function(){Oe(t);let r=Te();return ke(r.planner.selectedPlantUid.set(null))}),ee(12," \u2715 "),z()()}if(n&2){let t=e;X(),Kn("background-color",t.spec.color),X(3),at(" ",t.spec.name," ")}}function cN(n,e){n&1&&(V(0,"div",20)(1,"span",37),ee(2," N \u2191 Shade \xB7 S \u2193 Sun "),z()())}function uN(n,e){if(n&1){let t=bt();Nn(0),V(1,"button",38),Ae("click",function(){let r=Oe(t).$implicit,s=Te();return ke(s.planner.setPlotShape(r))}),ee(2),z()}if(n&2){let t=e.$implicit,i=Te(),r=i.planner.plotShape()===t;X(),yt(r?"bg-[#1b6b43] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),sn("title",i.plotShapeMeta[t].note),X(),at(" ",i.plotShapeMeta[t].label," ")}}function dN(n,e){if(n&1){let t=bt();Nn(0),V(1,"button",39),Ae("click",function(){let r=Oe(t).$implicit,s=Te();return ke(s.planner.groundStyle.set(r))}),dn(2,"span",40),V(3,"span"),ee(4),z()()}if(n&2){let t=e.$implicit,i=Te(),r=i.planner.groundStyle()===t;X(),yt(r?"bg-[#14261c] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),sn("title",i.groundMeta[t].note),X(),Kn("background-color",i.groundMeta[t].dotHex),X(2),zt(i.groundMeta[t].label)}}function hN(n,e){if(n&1){let t=bt();Nn(0),V(1,"button",41),Ae("click",function(){let r=Oe(t).$implicit,s=Te();return ke(s.planner.activeMonth.set(r.m))}),ee(2),z()}if(n&2){let t=e.$implicit,i=Te().planner.activeMonth()===t.m;X(),yt(i?"bg-[#c98b1c] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),X(),at(" ",t.label," ")}}function fN(n,e){if(n&1){let t=bt();Nn(0),V(1,"button",44),Ae("click",function(){let r=Oe(t).$implicit,s=xr(0),o=Te(2);return ke(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),dn(2,"img",45),V(3,"span"),ee(4),z()()}if(n&2){let t=e.$implicit,i=Qr(Te(2).planner.activeBrushSpeciesId()===t.id);X(),yt(i?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f8faf8] text-[#14261c] border-[#dce4de]"),X(),sn("src","assets/side/"+t.id+".png",Xi)("alt",t.name),X(2),zt(t.name)}}function pN(n,e){if(n&1&&(V(0,"div",28)(1,"span",42),ee(2," Add: "),z(),Ut(3,fN,5,6,"button",43,ZR),z()),n&2){let t=Te();X(3),Bt(t.planner.availableSpecies())}}var kx=[{m:null,label:"All"},{m:3,label:"Mar"},{m:4,label:"Apr"},{m:5,label:"May"},{m:6,label:"Jun"},{m:7,label:"Jul"},{m:8,label:"Aug"},{m:9,label:"Sep"},{m:10,label:"Oct"}],Ed=class n{planner=et(Mr);speciesMap=Gt;seasonMonths=kx;groundMeta=A_;groundStyles=["woodchips","meadow","humus","gravel"];plotShapeMeta=la;plotShapes=["circle","row","multi"];zoomPlate=ic();autoRotate=xt(!1);panMode=xt(!1);isFullscreen=xt(!1);draggingUid=xt(null);hoveringSelected=xt(!1);hoverYardPos=xt(null);selectedSpec=on(()=>{let e=this.planner.selectedPlant();if(!e)return null;let t=Gt[e.speciesId];return t?{plant:e,spec:t}:null});harvestCountInMonth=on(()=>{let e=this.planner.activeMonth();return e?this.planner.plants().filter(t=>Gt[t.speciesId]?.harvestMonths.includes(e)).length:0});activeFeedback=on(()=>{let e=this.draggingUid();if(e){let r=this.planner.plants().find(s=>s.uid===e);if(r)return this.planner.evaluatePlacement(r.speciesId,r.x,r.y,r.uid)}let t=this.planner.activeBrushSpeciesId(),i=this.hoverYardPos();return t&&i?this.planner.evaluatePlacement(t,i.x,i.y):null});viewportRef;scene;camera;renderer;controls;resizeObserver;animFrameId=0;groundHitMesh;topDiscMat;groundTextureCache=new Map;moveHandleTexture;pedestalGroup=new ni;dynamicGroup=new ni;ghostGroup=new ni;billboards=[];interactiveTargets=[];textureLoader=new ka;textureCache=new Map;raycaster=new za;pointerNdc=new ge;pointerDownPos={x:0,y:0};initialized=!1;get halfW(){return this.planner.yardWidth*.5}get halfH(){return this.planner.yardHeight*.5}constructor(){es(()=>{let e=this.planner.plants(),t=this.planner.showSynergies(),i=this.planner.showShade(),r=this.planner.showLabels(),s=this.planner.selectedPlantUid(),o=this.planner.spatialLinks(),a=this.planner.activeMonth();this.planner.plotShape(),this.initialized&&this.rebuildSceneContents(e,o,t,i,r,s,a)}),es(()=>{let e=this.planner.plotShape(),t=this.planner.groundStyle();this.initialized&&this.buildTurntablePedestal(e,t)}),es(()=>{let e=this.autoRotate();this.controls&&(this.controls.autoRotate=e)}),es(()=>{let e=this.panMode();this.controls&&(this.controls.mouseButtons={LEFT:e?hn.PAN:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:e?hn.ROTATE:hn.PAN},this.controls.touches={ONE:e?Ln.PAN:Ln.ROTATE,TWO:Ln.DOLLY_PAN})}),es(()=>{let e=this.planner.activeBrushSpeciesId(),t=this.hoverYardPos(),i=this.activeFeedback();this.initialized&&this.updateGhostPreview(e,t,i?.status??"ok")})}onEscapeKey(){this.isFullscreen()&&this.exitFullscreen()}toggleFullscreen(){this.isFullscreen()?this.exitFullscreen():(this.isFullscreen.set(!0),document.documentElement.requestFullscreen?.().catch(()=>{}))}exitFullscreen(){this.isFullscreen.set(!1),document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{})}monthName(e){return kx.find(t=>t.m===e)?.label??`Month ${e}`}ngAfterViewInit(){this.initThree(),this.scene.add(this.pedestalGroup),this.scene.add(this.dynamicGroup),this.scene.add(this.ghostGroup),this.buildTurntablePedestal(this.planner.plotShape(),this.planner.groundStyle()),this.initialized=!0,this.rebuildSceneContents(this.planner.plants(),this.planner.spatialLinks(),this.planner.showSynergies(),this.planner.showShade(),this.planner.showLabels(),this.planner.selectedPlantUid(),this.planner.activeMonth()),this.animate()}ngOnDestroy(){cancelAnimationFrame(this.animFrameId),this.resizeObserver?.disconnect(),this.controls?.dispose(),this.clearGroup(this.pedestalGroup),this.clearGroup(this.dynamicGroup),this.clearGroup(this.ghostGroup),this.textureCache.forEach(e=>e.dispose()),this.textureCache.clear(),this.groundTextureCache.forEach(e=>e.dispose()),this.groundTextureCache.clear(),this.moveHandleTexture?.dispose(),this.renderer?.dispose()}snapCamera(e){if(!this.camera||!this.controls)return;this.autoRotate.set(!1);let t=this.planner.plotShape()!=="circle";e==="top"?(this.camera.position.set(0,t?15.8:12.8,.01),this.controls.target.set(0,0,0)):(this.camera.position.set(0,t?7.2:6.2,t?12.6:9.6),this.controls.target.set(0,.65,0)),this.controls.update()}onPointerDown(e){if(this.pointerDownPos={x:e.clientX,y:e.clientY},!this.planner.activeBrushSpeciesId()&&this.planner.selectedPlantUid()){let t=this.raycastPlantTarget(e);t&&t===this.planner.selectedPlantUid()&&(this.draggingUid.set(t),this.controls.enabled=!1,this.autoRotate.set(!1),e.currentTarget?.setPointerCapture?.(e.pointerId))}}onPointerMove(e){if(!this.initialized)return;let t=this.draggingUid();if(t){let r=this.raycastGround(e);r&&this.planner.movePlant(t,r.x,r.y);return}if(!this.planner.activeBrushSpeciesId()){this.hoverYardPos()!==null&&this.hoverYardPos.set(null);let r=this.planner.selectedPlantUid();if(r){let s=this.raycastPlantTarget(e);this.hoveringSelected.set(s===r)}else this.hoveringSelected()&&this.hoveringSelected.set(!1);return}this.hoveringSelected()&&this.hoveringSelected.set(!1);let i=this.raycastGround(e);this.hoverYardPos.set(i)}onPointerLeave(){this.hoverYardPos.set(null),this.hoveringSelected.set(!1)}onPointerUp(e){if(!this.initialized)return;if(this.draggingUid()){this.draggingUid.set(null),this.controls.enabled=!0;return}if(Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>7)return;let i=this.planner.activeBrushSpeciesId();if(i){let s=this.raycastGround(e);s&&(this.planner.placePlant(i,s.x,s.y,e.shiftKey),this.hoverYardPos.set(null));return}let r=this.raycastPlantTarget(e);this.planner.selectedPlantUid.set(r)}initThree(){let e=this.viewportRef.nativeElement,t=e.clientWidth||720,i=e.clientHeight||540;this.scene=new Ca,this.scene.background=new qe(15986660),this.scene.fog=new Ta(15986660,18,36),this.camera=new Tn(40,t/i,.1,80),this.camera.position.set(0,6.2,9.6),this.renderer=new vd({antialias:!0,alpha:!1}),this.renderer.setSize(t,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=Yt,e.appendChild(this.renderer.domElement);let r=new Ba(16776693,8162414,1.05);this.scene.add(r);let s=new po(16774361,.85);s.position.set(5,11,7),this.scene.add(s);let o=new po(14280949,.35);o.position.set(-7,6,-6),this.scene.add(o),this.controls=new Sd(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.enablePan=!0,this.controls.screenSpacePanning=!1,this.controls.panSpeed=.95,this.controls.target.set(0,.65,0),this.controls.minDistance=4,this.controls.maxDistance=24,this.controls.maxPolarAngle=Math.PI/2-.04,this.controls.minPolarAngle=.08,this.controls.autoRotateSpeed=.75,this.controls.mouseButtons={LEFT:hn.ROTATE,MIDDLE:hn.DOLLY,RIGHT:hn.PAN},this.controls.touches={ONE:Ln.ROTATE,TWO:Ln.DOLLY_PAN},this.controls.update(),this.resizeObserver=new ResizeObserver(()=>{let a=e.clientWidth,l=e.clientHeight;a>0&&l>0&&(this.camera.aspect=a/l,this.camera.updateProjectionMatrix(),this.renderer.setSize(a,l))}),this.resizeObserver.observe(e)}buildTurntablePedestal(e,t){this.clearGroup(this.pedestalGroup);let i=this.getGroundTexture(t,e);if(this.topDiscMat=new Gn({map:i,roughness:.94,metalness:0}),e==="circle"){let s=new ot(new or(5.65,72),this.topDiscMat);s.rotation.x=-Math.PI/2,s.position.y=0,this.pedestalGroup.add(s),this.groundHitMesh=s;let o=new ot(new ls(5.65,5.65*.995,.28,72,1,!1),new Gn({color:6046771,roughness:.95}));o.position.y=-.145,this.pedestalGroup.add(o);let a=new ot(new ls(5.65*.995,5.65*.97,.48,72,1,!1),new Gn({color:9398601,roughness:.95}));a.position.y=-.52,this.pedestalGroup.add(a);let l=new ot(new ls(5.65*.97,5.65*.94,.22,72,1,!1),new Gn({color:10791327,roughness:.9}));l.position.y=-.87,this.pedestalGroup.add(l);let c=new ot(new Fa(5.65,.045,12,72),new Gn({color:8032106,roughness:.85}));c.rotation.x=Math.PI/2,c.position.y=.01,this.pedestalGroup.add(c);let u=new ot(new or(5.65*1.06,64),new Zt({color:2897961,transparent:!0,opacity:.12}));u.rotation.x=-Math.PI/2,u.position.y=-1,this.pedestalGroup.add(u)}else{let r=this.planner.yardWidth+.6,s=this.planner.yardHeight+.6,o=new ot(new Fi(r,s),this.topDiscMat);o.rotation.x=-Math.PI/2,o.position.y=0,this.pedestalGroup.add(o),this.groundHitMesh=o;let a=new ot(new ri(r,.28,s),new Gn({color:6046771,roughness:.95}));a.position.y=-.145,this.pedestalGroup.add(a);let l=new ot(new ri(r-.08,.48,s-.08),new Gn({color:9398601,roughness:.95}));l.position.y=-.52,this.pedestalGroup.add(l);let c=new ot(new ri(r-.22,.22,s-.22),new Gn({color:10791327,roughness:.9}));c.position.y=-.87,this.pedestalGroup.add(c);let u=new Gn({color:8021320,roughness:.88}),d=new ot(new ri(r+.08,.09,.08),u);d.position.set(0,.025,s/2);let f=d.clone();f.position.z=-s/2;let h=new ot(new ri(.08,.09,s+.08),u);h.position.set(-r/2,.025,0);let p=h.clone();p.position.x=r/2,this.pedestalGroup.add(d,f,h,p);let _=new ot(new Fi(r+.9,s+.9),new Zt({color:2897961,transparent:!0,opacity:.12}));_.rotation.x=-Math.PI/2,_.position.y=-1,this.pedestalGroup.add(_)}}getGroundTexture(e,t){let i=`${e}_${t}`,r=this.groundTextureCache.get(i);if(r)return r;let s=1024,o=document.createElement("canvas");o.width=s,o.height=s;let a=o.getContext("2d"),l=s/2,c=s/2,u=e==="woodchips"?11:e==="meadow"?29:e==="humus"?47:73,d=()=>(u=(u*1664525+1013904223)%4294967296,u/4294967296),f=a.createRadialGradient(l,c,40,l,c,s*.52);e==="woodchips"?(f.addColorStop(0,"#e3d4bc"),f.addColorStop(.55,"#d5c1a3"),f.addColorStop(1,"#c3ad8c")):e==="meadow"?(f.addColorStop(0,"#e2edd4"),f.addColorStop(.55,"#d3e3c1"),f.addColorStop(1,"#bdd3a7")):e==="humus"?(f.addColorStop(0,"#c8bcab"),f.addColorStop(.55,"#b6a591"),f.addColorStop(1,"#9d8a74")):(f.addColorStop(0,"#efe8d8"),f.addColorStop(.55,"#e3d9c5"),f.addColorStop(1,"#d3c5ad")),a.fillStyle=f,a.fillRect(0,0,s,s);for(let M=0;M<48;M++){let T=d()*Math.PI*2,w=Math.sqrt(d())*(s*.46),y=l+Math.cos(T)*w,b=c+Math.sin(T)*w,P=38+d()*90,I=a.createRadialGradient(y,b,4,y,b,P);e==="woodchips"?I.addColorStop(0,M%2===0?"rgba(148, 108, 66, 0.12)":"rgba(232, 212, 178, 0.14)"):e==="meadow"?I.addColorStop(0,M%2===0?"rgba(116, 158, 96, 0.13)":"rgba(232, 224, 176, 0.13)"):e==="humus"?I.addColorStop(0,M%2===0?"rgba(92, 68, 48, 0.16)":"rgba(110, 128, 92, 0.11)"):I.addColorStop(0,M%2===0?"rgba(186, 156, 118, 0.13)":"rgba(255, 248, 232, 0.16)"),I.addColorStop(1,"rgba(255, 255, 255, 0)"),a.fillStyle=I,a.beginPath(),a.arc(y,b,P,0,Math.PI*2),a.fill()}let h=256,p=document.createElement("canvas");p.width=h,p.height=h;let _=p.getContext("2d"),m=(M,T,w)=>{for(let y of[-h,0,h])for(let b of[-h,0,h]){let P=M+y,I=T+b;P>=-16&&P<=h+16&&I>=-16&&I<=h+16&&w(P,I)}};if(e==="woodchips"){let M=["#b99468","#a67f53","#caa97e","#8e6b47","#d8be96","#7d5f41","#c19f74"];for(let T=0;T<620;T++){let w=d()*h,y=d()*h,b=3.5+d()*5.8,P=1.6+d()*2.4,I=d()*Math.PI,L=M[Math.floor(d()*M.length)],O=.42+d()*.36;m(w,y,(j,R)=>{_.save(),_.translate(j,R),_.rotate(I),_.fillStyle=L,_.globalAlpha=O,_.beginPath(),_.roundRect(-b/2,-P/2,b,P,1),_.fill(),_.strokeStyle="rgba(72, 48, 28, 0.28)",_.lineWidth=.55,_.stroke(),_.restore()})}}else if(e==="meadow"){for(let M=0;M<520;M++){let T=d()*h,w=d()*h,y=4+d()*4.5,b=(d()-.5)*3,P=M%3===0?"rgba(74, 114, 60, 0.40)":M%3===1?"rgba(104, 146, 78, 0.36)":"rgba(132, 168, 94, 0.34)";m(T,w,(I,L)=>{_.strokeStyle=P,_.lineWidth=.9;for(let O=-1;O<=1;O++)_.beginPath(),_.moveTo(I,L),_.quadraticCurveTo(I+O*1.6,L-y*.55,I+O*2.6+b,L-y),_.stroke()})}for(let M=0;M<75;M++){let T=d()*h,w=d()*h,y=.9+d()*1.1,b=M%4===0?"rgba(244, 210, 102, 0.72)":"rgba(255, 253, 244, 0.78)";m(T,w,(P,I)=>{_.fillStyle=b,_.beginPath(),_.arc(P,I,y,0,Math.PI*2),_.fill()})}}else if(e==="humus"){for(let M=0;M<950;M++){let T=d()*h,w=d()*h,y=.7+d()*1.7,b=M%3===0?"rgba(66, 46, 32, 0.38)":M%3===1?"rgba(98, 72, 48, 0.32)":"rgba(154, 134, 108, 0.28)";m(T,w,(P,I)=>{_.fillStyle=b,_.beginPath(),_.arc(P,I,y,0,Math.PI*2),_.fill()})}for(let M=0;M<120;M++){let T=d()*h,w=d()*h,y=2.6+d()*2.6,b=1.2+d()*1.3,P=d()*Math.PI*2,I=M%2===0?"rgba(142, 96, 54, 0.36)":"rgba(108, 128, 76, 0.32)";m(T,w,(L,O)=>{_.save(),_.translate(L,O),_.rotate(P),_.fillStyle=I,_.beginPath(),_.ellipse(0,0,y,b,0,0,Math.PI*2),_.fill(),_.restore()})}}else{let M=["#dfd4be","#cfc1a6","#c5ae8d","#ebe3d3","#b89f7d","#c9997b"];for(let T=0;T<720;T++){let w=d()*h,y=d()*h,b=1.3+d()*2.4,P=1+d()*1.9,I=d()*Math.PI,L=M[Math.floor(d()*M.length)],O=.58+d()*.32;m(w,y,(j,R)=>{_.save(),_.translate(j,R),_.rotate(I),_.fillStyle=L,_.globalAlpha=O,_.beginPath(),_.ellipse(0,0,b,P,0,0,Math.PI*2),_.fill(),_.strokeStyle="rgba(98, 80, 56, 0.28)",_.lineWidth=.5,_.stroke(),_.restore()})}}let g=a.createPattern(p,"repeat");g&&(a.fillStyle=g,a.fillRect(0,0,s,s));let S=e==="humus"?"rgba(255, 250, 240, 0.22)":"rgba(54, 78, 56, 0.20)";if(a.strokeStyle=S,a.lineWidth=1.5,t==="circle"){let M=s/11.3;for(let T=1;T<=5;T++)a.setLineDash(T===2||T===4?[]:[8,8]),a.beginPath(),a.arc(l,c,T*M,0,Math.PI*2),a.stroke();a.setLineDash([]),a.beginPath(),a.moveTo(l,36),a.lineTo(l,s-36),a.moveTo(36,c),a.lineTo(s-36,c),a.stroke()}else{let M=this.planner.yardWidth,T=this.planner.yardHeight,w=s/(M+.6),y=s/(T+.6);for(let b=1;b<M;b++){let P=(b+.3)*w;a.beginPath(),a.moveTo(P,0),a.lineTo(P,s),a.stroke()}for(let b=1;b<T;b++){let P=(b+.3)*y;a.beginPath(),a.moveTo(0,P),a.lineTo(s,P),a.stroke()}}a.fillStyle=e==="humus"?"rgba(255, 250, 240, 0.72)":"rgba(34, 62, 44, 0.62)",a.font="bold 28px monospace",a.textAlign="center",a.textBaseline="middle",a.fillText("N \xB7 COOL SHADE",l,42),a.fillText("S \xB7 FULL SUN",l,s-42),a.fillText("W",44,c),a.fillText("E",s-44,c);let C=new as(o);return C.colorSpace=Yt,C.anisotropy=4,this.groundTextureCache.set(i,C),C}rebuildSceneContents(e,t,i,r,s,o,a){this.clearGroup(this.dynamicGroup),this.billboards=[],this.interactiveTargets=[];let l=new Map;for(let c of e)l.set(c.uid,c);for(let c of e){let u=Gt[c.speciesId];if(!u)continue;let d=c.x-this.halfW,f=c.y-this.halfH;if(u.layer<=2){let h=new ot(new ar(u.radiusMeters*.78,u.radiusMeters*1.18,56),new Zt({color:2789720,transparent:!0,opacity:.16,side:Jt,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.set(d,.012,f),this.dynamicGroup.add(h);let p=new ot(new ar(u.radiusMeters-.02,u.radiusMeters+.02,56),new Zt({color:1800774,transparent:!0,opacity:.45,side:Jt,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(d,.015,f),this.dynamicGroup.add(p);let _=new ot(new ar(.56,.61,40),new Zt({color:12736831,transparent:!0,opacity:.35,side:Jt,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(d,.016,f),this.dynamicGroup.add(_),this.addUndergroundRoots(d,f,u.radiusMeters)}if(r&&u.castsShade){let h=new or(u.radiusMeters*.95,40),p=new Zt({color:3889264,transparent:!0,opacity:.16,depthWrite:!1}),_=new ot(h,p);_.rotation.x=-Math.PI/2,_.scale.set(1,1.25,1),_.position.set(d,.01,f-u.radiusMeters*.72),this.dynamicGroup.add(_)}}for(let c of e){let u=Gt[c.speciesId];if(!u)continue;let d=c.x-this.halfW,f=c.y-this.halfH,h=c.uid===o,p=a!==null&&u.harvestMonths.includes(a),_=a!==null&&!p,m=this.getBillboardHeight(u),g=new ni;g.position.set(d,0,f);let S=new ot(new or(Math.max(.28,m*.24),28),new Zt({color:2504742,transparent:!0,opacity:_?.08:.18,depthWrite:!1}));if(S.rotation.x=-Math.PI/2,S.position.y=.009,g.add(S),p){let b=new ot(new ar(Math.max(.32,m*.25),Math.max(.48,m*.34),36),new Zt({color:14261030,transparent:!0,opacity:.85,side:Jt,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.y=.02,g.add(b)}if(h){let b=Math.max(.56,Math.min(.95,m*.34)),P=new ot(new or(b,40),new Zt({map:this.getMoveHandleTexture(),transparent:!0,opacity:.96,side:Jt,depthWrite:!1}));P.rotation.x=-Math.PI/2,P.position.y=.026,P.userData.uid=c.uid,g.add(P),this.interactiveTargets.push(P)}let C=this.getSpeciesTexture(u.id),M=new Zt({map:C,transparent:!0,opacity:_?.36:1,alphaTest:_?.05:.18,side:Jt}),T=new Fi(m,m),w=new ot(T,M);w.position.y=m*.5,w.userData.uid=c.uid,g.add(w),this.interactiveTargets.push(w);let y=null;if(s||h){let b=p?`\u2726 ${u.name}`:u.name;y=this.createLabelSprite(b,h,p,_),y.position.y=m+.26,y.userData.uid=c.uid,g.add(y),this.interactiveTargets.push(y)}this.dynamicGroup.add(g),this.billboards.push({uid:c.uid,group:g,card:w,label:y,worldX:d,worldZ:f})}if(i){let c=new Set;for(let u of t){let d=l.get(u.fromUid),f=l.get(u.toUid);if(!d||!f||d.uid===f.uid)continue;let h=[d.uid,f.uid,u.kind].sort().join(":");if(c.has(h))continue;c.add(h);let p=d.x-this.halfW,_=d.y-this.halfH,m=f.x-this.halfW,g=f.y-this.halfH,S=Math.hypot(m-p,g-_),C=new N(p,.25,_),M=new N(m,.25,g),T=new N((p+m)*.5,Math.min(2.1,.45+S*.28),(_+g)*.5),w=new Ar(C,T,M),y=new fo(w,24,u.kind==="warning"?.022:.018,6,!1),b=new Zt({color:u.kind==="warning"?14239816:1804882,transparent:!0,opacity:u.kind==="warning"?.85:.65});this.dynamicGroup.add(new ot(y,b))}}}addUndergroundRoots(e,t,i){let r=new Zt({color:13212770,transparent:!0,opacity:.42});for(let s=0;s<4;s++){let o=s*Math.PI/2+.4,a=Math.min(i*.85,1.5),l=new Ar(new N(e,-.05,t),new N(e+Math.cos(o)*a*.5,-.35,t+Math.sin(o)*a*.5),new N(e+Math.cos(o)*a,-.62,t+Math.sin(o)*a)),c=new ot(new fo(l,10,.018,5,!1),r);this.dynamicGroup.add(c)}}updateGhostPreview(e,t,i){if(this.clearGroup(this.ghostGroup),!e||!t)return;let r=Gt[e];if(!r)return;let s=t.x-this.halfW,o=t.y-this.halfH,a=this.getBillboardHeight(r),l=i==="great"?1483594:i==="warning"?14427686:2450411,c=new ot(new ar(Math.max(.28,r.radiusMeters*.55),Math.max(.35,r.radiusMeters*.62),36),new Zt({color:l,transparent:!0,opacity:.78,side:Jt,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(s,.025,o),this.ghostGroup.add(c);let u=this.getSpeciesTexture(r.id),d=new ot(new Fi(a,a),new Zt({map:u,transparent:!0,opacity:.62,alphaTest:.15,side:Jt,depthWrite:!1}));d.position.set(s,a*.5,o),d.userData.isGhostCard=!0,this.ghostGroup.add(d)}getBillboardHeight(e){switch(e.layer){case 1:return 3.4;case 2:return 2.35;case 3:return 1.75;case 7:return 2.25;case 4:return 1.05;default:return .72}}getSpeciesTexture(e){let t=this.textureCache.get(e);if(t)return t;let i=this.textureLoader.load(`assets/side/${e}.png`);return i.colorSpace=Yt,i.anisotropy=4,this.textureCache.set(e,i),i}createLabelSprite(e,t,i=!1,r=!1){let s=document.createElement("canvas"),o=s.getContext("2d"),a="600 28px system-ui, -apple-system, sans-serif";o.font=a;let l=Math.ceil(o.measureText(e).width),u=Math.max(96,l+22*2),d=48;s.width=u,s.height=d,o.font=a,o.fillStyle=t?"#14261c":i?"#fff8e6":"rgba(255, 255, 255, 0.92)",o.strokeStyle=t?"#1b6b43":i?"#d99b26":"#c6d4ca",o.lineWidth=3;let f=22;o.beginPath(),o.moveTo(f,2),o.lineTo(u-f,2),o.quadraticCurveTo(u-2,2,u-2,f),o.lineTo(u-2,d-f),o.quadraticCurveTo(u-2,d-2,u-f,d-2),o.lineTo(f,d-2),o.quadraticCurveTo(2,d-2,2,d-f),o.lineTo(2,f),o.quadraticCurveTo(2,2,f,2),o.closePath(),o.fill(),o.stroke(),o.fillStyle=t?"#ffffff":i?"#8a5808":"#14261c",o.textAlign="center",o.textBaseline="middle",o.fillText(e,u/2,d/2+1);let h=new as(s);h.colorSpace=Yt;let p=new uo({map:h,transparent:!0,opacity:r?.35:1,depthTest:!1}),_=new ho(p);_.renderOrder=999;let m=.28;return _.scale.set(u/d*m,m,1),_}getMoveHandleTexture(){if(this.moveHandleTexture)return this.moveHandleTexture;let e=256,t=document.createElement("canvas");t.width=e,t.height=e;let i=t.getContext("2d"),r=e/2,s=e/2;i.fillStyle="rgba(27, 107, 67, 0.20)",i.beginPath(),i.arc(r,s,104,0,Math.PI*2),i.fill(),i.strokeStyle="#1b6b43",i.lineWidth=7,i.setLineDash([18,12]),i.beginPath(),i.arc(r,s,104,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle="rgba(255, 255, 255, 0.92)",i.lineWidth=3.5,i.beginPath(),i.arc(r,s,88,0,Math.PI*2),i.stroke();let o=l=>{i.save(),i.translate(r,s),i.rotate(l),i.fillStyle="#1b6b43",i.strokeStyle="#ffffff",i.lineWidth=3,i.beginPath(),i.moveTo(0,-124),i.lineTo(-14,-104),i.lineTo(14,-104),i.closePath(),i.fill(),i.stroke(),i.restore()};o(0),o(Math.PI/2),o(Math.PI),o(-Math.PI/2);let a=new as(t);return a.colorSpace=Yt,this.moveHandleTexture=a,a}raycastPlantTarget(e){this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.raycaster.intersectObjects(this.interactiveTargets,!1);return t.length>0?t[0].object.userData.uid??null:null}raycastGround(e){this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.raycaster.intersectObject(this.groundHitMesh,!1);if(t.length===0)return null;let i=t[0].point,r=Math.max(.5,Math.min(this.planner.yardWidth-.5,i.x+this.halfW)),s=Math.max(.5,Math.min(this.planner.yardHeight-.5,i.z+this.halfH));return{x:r,y:s}}updatePointerNdc(e){let t=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-((e.clientY-t.top)/t.height)*2+1}clearGroup(e){for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.traverse(i=>{i.geometry&&i.geometry.dispose();let r=i.material;Array.isArray(r)?r.forEach(s=>s.dispose()):r&&(i instanceof ho&&r.map&&r.map?.dispose(),r.dispose())})}}animate=()=>{this.animFrameId=requestAnimationFrame(this.animate),this.controls.update();let e=this.halfW+.5,t=this.halfH+.5,i=Math.max(-e,Math.min(e,this.controls.target.x)),r=Math.max(-t,Math.min(t,this.controls.target.z));if(i!==this.controls.target.x||r!==this.controls.target.z){let a=i-this.controls.target.x,l=r-this.controls.target.z;this.controls.target.x=i,this.controls.target.z=r,this.camera.position.x+=a,this.camera.position.z+=l}let s=this.camera.position.x,o=this.camera.position.z;for(let a of this.billboards)a.card.rotation.y=Math.atan2(s-a.worldX,o-a.worldZ);for(let a of this.ghostGroup.children)a.userData.isGhostCard&&(a.rotation.y=Math.atan2(s-a.position.x,o-a.position.z));this.renderer.render(this.scene,this.camera)};static \u0275fac=function(t){return new(t||n)};static \u0275cmp=Ps({type:n,selectors:[["app-guild-turntable-3d"]],viewQuery:function(t,i){if(t&1&&u_(XR,7),t&2){let r;d_(r=h_())&&(i.viewportRef=r.first)}},hostBindings:function(t,i){t&1&&Ae("keydown.escape",function(){return i.onEscapeKey()},!1,sc)},outputs:{zoomPlate:"zoomPlate"},decls:63,vars:38,consts:[["viewport",""],[1,"px-3","sm:px-4","py-2","border-b","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-1.5","text-xs","shrink-0"],[1,"flex","items-center","gap-2","min-w-0"],[1,"font-mono","text-[11px]","font-semibold","text-[#1b6b43]","shrink-0"],[1,"hidden","sm:inline-block","truncate","text-[11px]","font-medium","text-[#2c4637]","bg-[#eaf4ee]","px-2","py-0.5","rounded-full","border","border-[#cde2d4]"],[1,"flex","flex-wrap","items-center","gap-1"],["type","button","title","Switch primary drag between Orbit and Pan across wide plots (or right-click drag / two-finger drag anytime)",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","font-medium","border","bg-white","text-[#56695d]","border-[#dce4de]","hover:bg-[#f4f7f5]","transition-colors","text-[11px]",3,"click"],["type","button","title","Show or hide plant name labels (selected plant always shows its label)",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2.5","py-1","rounded-lg","font-semibold","border","transition-colors","text-[11px]",3,"click","title"],[1,"px-3","sm:px-4","py-1.5","border-b","text-xs","font-medium","flex","flex-wrap","items-center","justify-between","gap-2","transition-colors","shrink-0"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded","font-semibold","shrink-0"],[1,"truncate"],["type","button",1,"px-2.5","py-0.5","rounded-md","bg-white/90","border","border-[#c9d7cd]","text-[11px]","font-semibold","text-[#14261c]","hover:bg-white","shrink-0"],[1,"relative","w-full","bg-[#f3efe4]","select-none"],[1,"w-full","h-full","touch-none",3,"pointerdown","pointermove","pointerup","pointercancel","pointerleave"],[1,"pointer-events-none","absolute","top-2.5","right-2.5","flex","items-center","gap-1.5","text-[11px]"],[1,"px-2.5","py-1","rounded-full","bg-white/90","backdrop-blur-sm","border","border-[#dce4de]","text-[#1b6b43]","font-mono","font-bold","shadow-sm"],[1,"absolute","bottom-3","left-1/2","-translate-x-1/2","z-10","max-w-[94%]","flex","items-center","gap-2","px-3","py-1.5","rounded-2xl","bg-white/95","backdrop-blur-md","border","border-[#cddad0]","shadow-md","text-xs"],[1,"pointer-events-none","absolute","bottom-2.5","left-2.5","flex","flex-wrap","items-center","gap-1.5","text-[10px]","sm:text-[11px]"],[1,"px-3","py-2","border-t","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-2","shrink-0"],[1,"flex","items-center","gap-1","overflow-x-auto"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold","shrink-0"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"title","class"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0","flex","items-center","gap-1",3,"title","class"],[1,"flex","items-center","gap-1"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"class"],[1,"px-3","py-2","border-t","border-[#dce4de]","bg-white/95","flex","items-center","gap-2","overflow-x-auto","shrink-0"],["type","button",1,"px-2.5","py-0.5","rounded-md","bg-white/90","border","border-[#c9d7cd]","text-[11px]","font-semibold","text-[#14261c]","hover:bg-white","shrink-0",3,"click"],[1,"w-2.5","h-2.5","rounded-full","shrink-0"],[1,"min-w-0"],[1,"font-display","font-bold","text-[#14261c]","truncate","block","leading-tight"],[1,"text-[10px]","text-[#1b6b43]","font-medium","block","leading-tight"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#f3eee2]","hover:bg-[#eae2d0]","text-[#3a3326]","font-semibold","text-[11px]","shrink-0","transition-colors",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#fceaea]","hover:bg-[#f7d8d8]","text-[#9b2626]","font-semibold","text-[11px]","shrink-0","transition-colors",3,"click"],["type","button","aria-label","Deselect plant",1,"px-1.5","py-1","rounded-lg","text-[#56695d]","hover:bg-[#eef3ef]","text-[11px]","shrink-0",3,"click"],[1,"px-2.5","py-1","rounded-full","bg-white/85","backdrop-blur-sm","border","border-[#dce4de]","text-[#294234]","font-mono"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"click","title"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0","flex","items-center","gap-1",3,"click","title"],[1,"w-2","h-2","rounded-full","border","border-black/15","shrink-0"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"click"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#1b6b43]","font-semibold","shrink-0"],["type","button",1,"shrink-0","flex","items-center","gap-1.5","px-2","py-1","rounded-xl","border","text-[11px]","font-semibold","transition-all",3,"class"],["type","button",1,"shrink-0","flex","items-center","gap-1.5","px-2","py-1","rounded-xl","border","text-[11px]","font-semibold","transition-all",3,"click"],[1,"w-5","h-5","object-contain",3,"src","alt"]],template:function(t,i){if(t&1){let r=bt();V(0,"div")(1,"div",1)(2,"div",2)(3,"span",3),ee(4," 3D Turntable "),z(),kt(5,JR,2,1,"span",4),z(),V(6,"div",5)(7,"button",6),Ae("click",function(){return Oe(r),ke(i.panMode.set(!i.panMode()))}),ee(8),z(),V(9,"button",7),Ae("click",function(){return Oe(r),ke(i.autoRotate.set(!i.autoRotate()))}),ee(10," \u27F3 Spin "),z(),V(11,"button",8),Ae("click",function(){return Oe(r),ke(i.snapCamera("diorama"))}),ee(12," 3/4 "),z(),V(13,"button",8),Ae("click",function(){return Oe(r),ke(i.snapCamera("top"))}),ee(14," Top "),z(),V(15,"button",7),Ae("click",function(){return Oe(r),ke(i.planner.showShade.set(!i.planner.showShade()))}),ee(16," Shade "),z(),V(17,"button",7),Ae("click",function(){return Oe(r),ke(i.planner.showSynergies.set(!i.planner.showSynergies()))}),ee(18," Links "),z(),V(19,"button",9),Ae("click",function(){return Oe(r),ke(i.planner.showLabels.set(!i.planner.showLabels()))}),ee(20," Labels "),z(),V(21,"button",10),Ae("click",function(){return Oe(r),ke(i.toggleFullscreen())}),ee(22),z()()(),V(23,"div",11)(24,"div",2)(25,"span",12),kt(26,KR,1,1)(27,QR,1,0)(28,eN,1,0)(29,tN,1,0),z(),V(30,"span",13),kt(31,nN,1,1)(32,iN,1,0)(33,rN,1,0)(34,sN,1,2)(35,oN,1,0),z()(),kt(36,aN,2,0,"button",14),z(),V(37,"div",15)(38,"div",16,0),Ae("pointerdown",function(o){return Oe(r),ke(i.onPointerDown(o))})("pointermove",function(o){return Oe(r),ke(i.onPointerMove(o))})("pointerup",function(o){return Oe(r),ke(i.onPointerUp(o))})("pointercancel",function(o){return Oe(r),ke(i.onPointerUp(o))})("pointerleave",function(){return Oe(r),ke(i.onPointerLeave())}),z(),V(40,"div",17)(41,"span",18),ee(42),z()(),kt(43,lN,13,3,"div",19)(44,cN,3,0,"div",20),z(),V(45,"div",21)(46,"div",22)(47,"span",23),ee(48," Shape: "),z(),Ut(49,uN,3,4,"button",24,Yi),z(),V(51,"div",22)(52,"span",23),ee(53," Ground: "),z(),Ut(54,dN,5,6,"button",25,Yi),z(),V(56,"div",22)(57,"span",23),ee(58," Harvest: "),z(),V(59,"div",26),Ut(60,hN,3,3,"button",27,YR),z()()(),kt(62,pN,5,0,"div",28),z()}if(t&2){let r,s,o,a,l;yt(i.isFullscreen()?"fixed inset-0 z-[80] h-[100dvh] w-screen bg-[#f3efe4] flex flex-col overflow-hidden":"studio-panel overflow-hidden flex flex-col"),X(5),Lt((r=i.planner.activePreset())?5:-1,r),X(2),yt(i.panMode()?"bg-[#14261c] text-white border-[#14261c]":"bg-white text-[#56695d] border-[#dce4de] hover:bg-[#f4f7f5]"),X(),at(" ",i.panMode()?"\u270B Panning":"\u270B Pan"," "),X(),yt(i.autoRotate()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),X(6),yt(i.planner.showShade()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),X(2),yt(i.planner.showSynergies()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),X(2),yt(i.planner.showLabels()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),X(2),yt(i.isFullscreen()?"bg-[#14261c] text-white border-[#14261c]":"bg-[#eaf4ee] text-[#145334] border-[#b7d9c4] hover:bg-[#dcf0e4]"),sn("title",i.isFullscreen()?"Exit fullscreen":"Expand fullscreen (great on mobile)"),X(),at(" ",i.isFullscreen()?"\u2715 Exit":"\u26F6 Full"," "),X(),yt(((s=i.activeFeedback())==null?null:s.status)==="great"?"bg-[#e6f6ec] border-[#b7e2c7] text-[#14532d]":((s=i.activeFeedback())==null?null:s.status)==="warning"?"bg-[#fdecec] border-[#f3c2c2] text-[#8a2323]":i.planner.activeBrushSpeciesId()?"bg-[#eef5ff] border-[#c4daf7] text-[#1d4273]":"bg-[#f4f7f4] border-[#e5ebe6] text-[#45594d]"),X(2),yt(i.planner.activeBrushSpeciesId()?"bg-[#1b6b43] text-white":i.draggingUid()?"bg-[#1d4273] text-white":i.panMode()?"bg-[#14261c] text-white":"bg-[#dfe7e1] text-[#263d30]"),X(),Lt((o=i.planner.activeBrushSpeciesId())?26:i.draggingUid()?27:i.panMode()?28:29,o),X(5),Lt((a=i.activeFeedback())?31:i.planner.activeBrushSpeciesId()?32:i.panMode()?33:i.planner.activeMonth()?34:35,a),X(5),Lt(i.planner.activeBrushSpeciesId()?36:-1),X(),yt(i.isFullscreen()?"flex-1 min-h-0":"h-[52vh] min-h-[360px] max-h-[680px] lg:h-[600px] 2xl:h-[680px]"),X(),Yf("cursor-crosshair",!!i.planner.activeBrushSpeciesId())("cursor-grabbing",!!i.draggingUid())("cursor-move",!i.planner.activeBrushSpeciesId()&&!i.draggingUid()&&i.hoveringSelected())("cursor-grab",!i.planner.activeBrushSpeciesId()&&!i.draggingUid()&&!i.hoveringSelected()),X(4),at(" Score ",i.planner.guildScore(),"/100 "),X(),Lt((l=i.selectedSpec())?43:44,l),X(6),Bt(i.plotShapes),X(5),Bt(i.groundStyles),X(6),Bt(i.seasonMonths),X(2),Lt(i.isFullscreen()?62:-1)}},dependencies:[br],encapsulation:2})};var mN=(n,e)=>e.label;function gN(n,e){if(n&1){let t=bt();V(0,"div",25)(1,"button",26),Ae("click",function(){Oe(t),Te();let r=xr(0),s=Te();return ke(s.zoomPlate.emit(r))}),dn(2,"img",27),V(3,"span",28),ee(4," Zoom "),z()(),V(5,"div",29)(6,"div")(7,"div",30),ee(8),z(),V(9,"h3",31),ee(10),z(),V(11,"p",32),ee(12),z(),V(13,"div",33)(14,"span",34),ee(15),z(),V(16,"span",35),ee(17),z()()(),V(18,"button",36),Ae("click",function(){Oe(t);let r=Te(),s=Te();return ke(s.planner.removePlant(r.uid))}),ee(19," Remove "),z()()()}if(n&2){Te();let t=xr(0);Kn("border-left-color",t.color),X(),sn("title","Click to enlarge botanical plate of "+t.name),X(),sn("src","assets/botanicals/"+t.id+".jpg",Xi)("alt","Botanical illustration of "+t.name),X(6),Qn(" Selected \xB7 L",t.layer," ",t.layerLabel," "),X(2),zt(t.name),X(2),zt(t.shortNote),X(3),at(" Mature width: ",(t.radiusMeters*2).toFixed(1),"m (circle on map) "),X(2),at(" Prefers: ",t.sunNeed," sun ")}}function yN(n,e){if(n&1&&(Nn(0),kt(1,gN,20,11,"div",24)),n&2){let t=Qr(Te().speciesMap[e.speciesId]);X(),Lt(t?1:-1)}}function _N(n,e){if(n&1&&(Nn(0),V(1,"div",37),dn(2,"span",38),V(3,"span",39),ee(4),z()()),n&2){let t=e.$implicit,i=Te(),r=i.planner.coveredFunctions().has(t);X(),yt(r?"bg-[#eaf5ee] border-[#b7dec5] text-[#14472c] font-medium":"bg-[#f8faf8] border-[#e4ebe6] text-[#7a8c81]"),X(),Kn("background-color",r?i.fnMeta[t].color:"#cbd6ce"),X(2),zt(i.fnMeta[t].label)}}function vN(n,e){if(n&1&&(V(0,"div",18),dn(1,"div",40),V(2,"span",16),ee(3),z()()),n&2){let t=e.$implicit,i=e.$index,r=Te();X(),yt(t>0?"bg-[#1b6b43]":"bg-[#e6ede7]"),Kn("height",r.barHeight(t),"%"),sn("title",t+" harvestable species"),X(2),zt(r.monthLabels[i])}}function xN(n,e){if(n&1&&(V(0,"div",41),ee(1),z()),n&2){let t=e.$implicit;X(),at(" \u26A0 ",t.label," ")}}function bN(n,e){if(n&1&&(V(0,"div",21),Ut(1,xN,2,1,"div",41,mN),z()),n&2){let t=Te();X(),Bt(t.warnings())}}function MN(n,e){n&1&&(V(0,"p",22),ee(1," Place nitrogen fixers, comfrey, or aromatic herbs near canopy trees to activate guild synergies. "),z())}function SN(n,e){if(n&1&&(V(0,"li",42),ee(1),z()),n&2){let t=e.$implicit;X(),at(" \u2713 ",t.label," ")}}function EN(n,e){if(n&1&&(V(0,"ul",23),Ut(1,SN,2,1,"li",42,Zf),z()),n&2){let t=Te();X(),Bt(t.synergies())}}var wd=class n{planner=et(Mr);zoomPlate=ic();speciesMap=Gt;fnMeta=N_;monthLabels=L_;allFunctions=["canopy","nitrogen-fixer","accumulator","pollinator","mulch","pest-confuser"];synergies=on(()=>this.planner.spatialLinks().filter(e=>e.kind==="synergy"));warnings=on(()=>this.planner.spatialLinks().filter(e=>e.kind==="warning"));barHeight(e){if(e===0)return 8;let t=Math.max(4,...this.planner.monthlyHarvest());return Math.max(18,Math.round(e/t*100))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=Ps({type:n,selectors:[["app-guild-analytics"]],outputs:{zoomPlate:"zoomPlate"},decls:39,vars:8,consts:[[1,"space-y-4"],[1,"studio-panel","p-5","space-y-4"],[1,"flex","items-center","justify-between"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold"],[1,"font-display","text-lg","font-bold","text-[#14261c]"],[1,"text-right"],[1,"font-mono","text-2xl","font-bold","text-[#1b6b43]"],[1,"font-mono","text-xs","text-[#56695d]"],[1,"w-full","h-2","rounded-full","bg-[#e6ede7]","overflow-hidden"],[1,"h-full","bg-[#1b6b43]","transition-all","duration-300"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","mb-2"],[1,"grid","grid-cols-2","gap-1.5"],[1,"flex","items-center","gap-2","px-2.5","py-1.5","rounded-lg","text-xs","border",3,"class"],[1,"studio-panel","p-5"],[1,"flex","items-center","justify-between","mb-3"],[1,"font-display","text-sm","font-bold","text-[#14261c]"],[1,"font-mono","text-[10px]","text-[#56695d]"],[1,"grid","grid-cols-12","gap-1.5","items-end","h-24","pt-2"],[1,"flex","flex-col","items-center","gap-1","h-full","justify-end"],[1,"studio-panel","p-5","space-y-3"],[1,"font-mono","text-xs","font-normal","text-[#56695d]","ml-1"],[1,"space-y-1.5"],[1,"text-xs","text-[#6a7d71]","italic"],[1,"space-y-1.5","max-h-48","overflow-y-auto","pr-1"],[1,"studio-panel","overflow-hidden","border-l-4",3,"borderLeftColor"],[1,"studio-panel","overflow-hidden","border-l-4"],["type","button",1,"group","relative","w-full","bg-[#f5efe2]","border-b","border-[#e4dac5]","p-3","flex","items-center","justify-center","cursor-zoom-in",3,"click","title"],[1,"max-h-40","w-auto","object-contain","mix-blend-multiply","group-hover:scale-[1.03]","transition-transform","duration-200",3,"src","alt"],[1,"absolute","bottom-2","right-2.5","font-mono","text-[10px]","px-2","py-0.5","rounded","bg-white/90","text-[#3c4f42]","border","border-[#dce4de]"],[1,"p-4","flex","items-start","justify-between","gap-3"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]"],[1,"font-display","font-bold","text-base","text-[#14261c]"],[1,"text-xs","text-[#4b5f53]","mt-0.5"],[1,"mt-2","flex","flex-wrap","gap-1.5","font-mono","text-[10px]"],[1,"px-2","py-0.5","rounded","bg-[#f0f5f1]","text-[#284533]","border","border-[#dce6de]"],[1,"px-2","py-0.5","rounded","bg-[#fdf6e7]","text-[#7c5312]","border","border-[#ecd9b0]","capitalize"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-lg","bg-[#fceaea]","text-[#9b2626]","hover:bg-[#f7d8d8]","text-xs","font-semibold","transition-colors",3,"click"],[1,"flex","items-center","gap-2","px-2.5","py-1.5","rounded-lg","text-xs","border"],[1,"w-2","h-2","rounded-full","shrink-0"],[1,"truncate"],[1,"w-full","rounded-t-md","transition-all","duration-200",3,"title"],[1,"rounded-lg","bg-[#fceaea]","border","border-[#efc4c4]","px-3","py-2","text-xs","text-[#8a2323]"],[1,"rounded-lg","bg-[#eef6f0]","border","border-[#d2e8d8]","px-3","py-1.5","text-xs","text-[#1a4d30]"]],template:function(t,i){if(t&1&&(V(0,"div",0),kt(1,yN,2,2),V(2,"div",1)(3,"div",2)(4,"div")(5,"p",3),ee(6," Guild Resilience "),z(),V(7,"h2",4),ee(8,"Ecological Balance"),z()(),V(9,"div",5)(10,"span",6),ee(11),z(),V(12,"span",7),ee(13,"/100"),z()()(),V(14,"div",8),dn(15,"div",9),z(),V(16,"div")(17,"p",10),ee(18),z(),V(19,"div",11),Ut(20,_N,5,5,"div",12,Yi),z()()(),V(22,"div",13)(23,"div",14)(24,"h2",15),ee(25,"12-Month Harvest Calendar"),z(),V(26,"span",16),ee(27,"Active crops / mo"),z()(),V(28,"div",17),Ut(29,vN,4,6,"div",18,Zf),z()(),V(31,"div",19)(32,"h2",15),ee(33," Spatial Feedback "),V(34,"span",20),ee(35),z()(),kt(36,bN,3,0,"div",21)(37,MN,2,0,"p",22)(38,EN,3,0,"ul",23),z()()),t&2){let r;X(),Lt((r=i.planner.selectedPlant())?1:-1,r),X(10),zt(i.planner.guildScore()),X(4),Kn("width",i.planner.guildScore(),"%"),X(3),at(" Guild Functions Covered (",i.planner.coveredFunctions().size,"/6) "),X(2),Bt(i.allFunctions),X(9),Bt(i.planner.monthlyHarvest()),X(6),at(" (",i.planner.spatialLinks().length,") "),X(),Lt(i.warnings().length>0?36:-1),X(),Lt(i.synergies().length===0?37:38)}},dependencies:[br],encapsulation:2})};var nl=(n,e)=>e.id,Bx=(n,e)=>e.layer;function wN(n,e){if(n&1&&(V(0,"option",10),ee(1),z()),n&2){let t=e.$implicit,i=Te();sn("value",t),X(),Qn("",i.climateMeta[t].label," (",i.climateMeta[t].zone,")")}}function TN(n,e){if(n&1){let t=bt();Nn(0),V(1,"button",46),Ae("click",function(){let r=Oe(t).$implicit,s=Te();return ke(s.planner.loadPreset(r.id))}),ee(2),z()}if(n&2){let t=e.$implicit,i=Te().planner.activePresetId()===t.id;X(),yt(i?"bg-[#14261c] text-white border-[#14261c] shadow-sm":"bg-white text-[#233d2e] border-[#dce4de] hover:border-[#9ebca8]"),X(),at(" ",t.name," ")}}function CN(n,e){if(n&1){let t=bt();V(0,"div",20)(1,"div",47)(2,"div",48)(3,"span",49),ee(4),z(),V(5,"span",50),ee(6),z()(),V(7,"p",51),ee(8),z()(),V(9,"button",52),Ae("click",function(){Oe(t);let r=Te();return ke(r.showLibrary.set(!0))}),ee(10," Browse All \u2192 "),z()()}if(n&2){let t=e;X(4),zt(t.name),X(2),at(" ",t.site," "),X(2),zt(t.story)}}function DN(n,e){if(n&1){let t=bt();V(0,"button",53),Ae("click",function(){Oe(t);let r=Te();return ke(r.planner.activeBrushSpeciesId.set(null))}),ee(1," Done "),z()}}function IN(n,e){if(n&1){let t=bt();V(0,"button",54),Ae("click",function(){Oe(t);let r=Te();return ke(r.selectedLayerFilter.set(null))}),ee(1," Show All "),z()}}function AN(n,e){n&1&&(V(0,"span",28),ee(1,"Swipe \u2192"),z())}function RN(n,e){if(n&1){let t=bt();V(0,"button",60),Ae("click",function(){Oe(t);let r=Te(2);return ke(r.selectedLayerFilter.set(null))}),ee(1," Reset "),z()}}function NN(n,e){if(n&1){let t=bt();V(0,"button",61),Ae("click",function(){let r=Oe(t).$implicit,s=Te(2);return ke(s.toggleLayerFilter(r.layer))}),dn(1,"span",62),V(2,"div",63)(3,"span",64),ee(4),z(),V(5,"span",65),ee(6),z(),V(7,"p",66),ee(8),z()()()}if(n&2){let t=e.$implicit,i=Te(2);yt(i.selectedLayerFilter()===t.layer?"bg-[#e6f5ec] border-[#1b6b43]":"bg-white border-[#e5ece7] hover:border-[#b9ccb9]"),X(),Kn("background-color",t.color),X(3),Qn("L",t.layer," ",t.label,""),X(2),at("(",t.height,")"),X(2),zt(t.role)}}function PN(n,e){if(n&1&&(V(0,"div",29)(1,"div",55)(2,"span",56),ee(3,"Food Forest Layers (tap to filter)"),z(),kt(4,RN,2,0,"button",57),z(),V(5,"div",58),Ut(6,NN,9,8,"button",59,Bx),z()()),n&2){let t=Te();X(4),Lt(t.selectedLayerFilter()!==null?4:-1),X(2),Bt(t.layerMeta)}}function LN(n,e){if(n&1){let t=bt();Nn(0),V(1,"button",67),Ae("click",function(){let r=Oe(t).$implicit,s=xr(0),o=Te();return ke(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),V(2,"div",68),dn(3,"img",69),z(),V(4,"span",70),ee(5),z(),V(6,"span",71),ee(7),z()()}if(n&2){let t=e.$implicit,i=Qr(Te().planner.activeBrushSpeciesId()===t.id);X(),yt(i?"bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#e4ebe6]"),X(2),sn("src","assets/side/"+t.id+".png",Xi)("alt",t.name),X(2),at(" ",t.name," "),X(2),Qn(" L",t.layer," \xB7 ",t.layerLabel," ")}}function FN(n,e){if(n&1){let t=bt();V(0,"button",77),Ae("click",function(){Oe(t);let r=Te(2);return ke(r.selectedLayerFilter.set(null))}),ee(1," Show All "),z()}}function ON(n,e){n&1&&(V(0,"span",74),ee(1,"Click to filter"),z())}function kN(n,e){if(n&1){let t=bt();V(0,"button",78),Ae("click",function(){let r=Oe(t).$implicit,s=Te(2);return ke(s.toggleLayerFilter(r.layer))}),dn(1,"span",62),V(2,"div",63)(3,"div",79)(4,"span",64),ee(5),z(),V(6,"span",74),ee(7),z()(),V(8,"p",66),ee(9),z()()()}if(n&2){let t=e.$implicit,i=Te(2);yt(i.selectedLayerFilter()===t.layer?"bg-[#e6f5ec] border-[#1b6b43]":"bg-white border-[#e5ece7] hover:border-[#b9ccb9]"),X(),Kn("background-color",t.color),X(4),Qn("L",t.layer," ",t.label,""),X(2),zt(t.height),X(2),zt(t.role)}}function UN(n,e){if(n&1&&(V(0,"div",36)(1,"div",72)(2,"span",56),ee(3,"7 Food Forest Layers"),z(),kt(4,FN,2,0,"button",73)(5,ON,2,0,"span",74),z(),V(6,"div",75),Ut(7,kN,10,8,"button",76,Bx),z()()),n&2){let t=Te();X(4),Lt(t.selectedLayerFilter()!==null?4:5),X(3),Bt(t.layerMeta)}}function BN(n,e){if(n&1){let t=bt();V(0,"button",80),Ae("click",function(){Oe(t);let r=Te();return ke(r.planner.activeBrushSpeciesId.set(null))}),V(1,"span"),ee(2,"\u2715 Cancel Placing"),z(),V(3,"span",81),ee(4,"Esc"),z()()}}function VN(n,e){if(n&1){let t=bt();Nn(0),V(1,"button",82),Ae("click",function(){let r=Oe(t).$implicit,s=xr(0),o=Te();return ke(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),V(2,"div",83),dn(3,"img",84),z(),V(4,"div",85)(5,"div",86)(6,"span",87),ee(7),z(),V(8,"span",88),ee(9),z()(),V(10,"p",89),ee(11),z()()()}if(n&2){let t=e.$implicit,i=Qr(Te().planner.activeBrushSpeciesId()===t.id);X(),yt(i?"bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#e4ebe6] hover:border-[#b9ccb9]"),X(2),sn("src","assets/botanicals/"+t.id+".jpg",Xi)("alt",t.name),X(4),at(" ",t.name," "),X(),sn("title","Layer "+t.layer+": "+t.layerLabel),X(),Qn(" L",t.layer," \xB7 ",t.layerLabel," "),X(2),at(" ",t.shortNote," ")}}function HN(n,e){if(n&1){let t=bt();V(0,"button",104),Ae("click",function(){let r=Oe(t).$implicit,s=Te(2);return ke(s.selectedCategory.set(r))}),ee(1),z()}if(n&2){let t=e.$implicit,i=Te(2);yt(i.selectedCategory()===t?"bg-[#1b6b43] text-white":"bg-[#f1f5f2] text-[#284533] hover:bg-[#e4ede7]"),X(),at(" ",t," ")}}function zN(n,e){if(n&1){let t=bt();V(0,"div",107)(1,"div",63)(2,"p",108),ee(3),z(),V(4,"p",109),ee(5),z()(),V(6,"div",110)(7,"button",111),Ae("click",function(){let r=Oe(t).$implicit,s=Te(3);return ke(s.loadSaved(r.id))}),ee(8," Load "),z(),V(9,"button",112),Ae("click",function(){let r=Oe(t).$implicit,s=Te(3);return ke(s.planner.deleteSavedGuild(r.id))}),ee(10," \u2715 "),z()()()}if(n&2){let t=e.$implicit,i=Te(3);X(3),zt(t.name),X(2),Qn(" ",t.plants.length," plants \xB7 ",i.climateMeta[t.climate].label," ")}}function GN(n,e){if(n&1&&(V(0,"div",101)(1,"h3",105),ee(2),z(),V(3,"div",106),Ut(4,zN,11,3,"div",107,nl),z()()),n&2){let t=Te(2);X(2),at(" My Saved Guilds (",t.planner.savedGuilds().length,") "),X(2),Bt(t.planner.savedGuilds())}}function WN(n,e){if(n&1&&(V(0,"div",119),dn(1,"img",69),z()),n&2){let t=e.$implicit;X(),sn("src","assets/side/"+t+".png",Xi)("alt",t)}}function jN(n,e){if(n&1){let t=bt();Nn(0),V(1,"button",113),Ae("click",function(){let r=Oe(t).$implicit,s=Te(2);return ke(s.selectPreset(r))}),V(2,"div",114)(3,"div",22)(4,"span",115),ee(5),z(),V(6,"span",109),ee(7),z()(),V(8,"h3",116),ee(9),z(),V(10,"p",117),ee(11),z(),V(12,"p",51),ee(13),z()(),V(14,"div",118),Ut(15,WN,2,2,"div",119,Yi),z()()}if(n&2){let t=e.$implicit,i=Te(2),r=i.planner.activePresetId()===t.id;X(),yt(r?"bg-[#ecf7f0] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#dce4de] hover:border-[#9ebca8]"),X(4),at(" ",t.category," "),X(2),at(" ",t.plants.length," plants "),X(2),at(" ",t.name," "),X(2),zt(t.site),X(2),at(" ",t.story," "),X(2),Bt(i.uniquePresetSpecies(t))}}function $N(n,e){if(n&1){let t=bt();V(0,"div",90),Ae("click",function(){Oe(t);let r=Te();return ke(r.showLibrary.set(!1))}),V(1,"div",91),Ae("click",function(r){return Oe(t),ke(r.stopPropagation())}),V(2,"div",92)(3,"div")(4,"p",24),ee(5," Curated Permaculture Guilds "),z(),V(6,"h2",93),ee(7," Guild Library & Saved Designs "),z()(),V(8,"button",94),Ae("click",function(){Oe(t);let r=Te();return ke(r.showLibrary.set(!1))}),ee(9," Close "),z()(),V(10,"div",95)(11,"div",96),Ut(12,HN,2,3,"button",97,Yi),z(),V(14,"div",79)(15,"input",98,0),Ae("keydown.enter",function(){Oe(t);let r=Jf(16),s=Te();return ke(s.saveGuildFromInput(r))}),z(),V(17,"button",99),Ae("click",function(){Oe(t);let r=Jf(16),s=Te();return ke(s.saveGuildFromInput(r))}),ee(18," Save Current "),z()()(),V(19,"div",100),kt(20,GN,6,1,"div",101),V(21,"div",102),Ut(22,jN,17,7,"button",103,nl),z()()()()}if(n&2){let t=Te();X(12),Bt(t.presetCategories),X(8),Lt(t.planner.savedGuilds().length>0?20:-1),X(2),Bt(t.filteredPresets())}}function qN(n,e){if(n&1){let t=bt();V(0,"div",120),Ae("click",function(){Oe(t);let r=Te();return ke(r.lightboxSpecies.set(null))}),V(1,"div",121),Ae("click",function(r){return Oe(t),ke(r.stopPropagation())}),V(2,"div",122)(3,"div")(4,"h3",123),ee(5),z(),V(6,"p",124),ee(7),z()(),V(8,"button",125),Ae("click",function(){Oe(t);let r=Te();return ke(r.lightboxSpecies.set(null))}),ee(9," Close "),z()(),V(10,"div",126),dn(11,"img",127),z()()()}if(n&2){let t=e;X(5),zt(t.name),X(2),zt(t.scientificName),X(4),sn("src","assets/botanicals/"+t.id+".jpg",Xi)("alt","Botanical plate of "+t.name)}}var Td=class n{planner=et(Mr);climateMeta=R_;climateZones=["central-eu","maritime","mediterranean"];layerMeta=P_;presets=Ls;presetCategories=["All","Orchard","Small Space","Shade & Edge","Soil & Wildlife"];showLayerLegend=xt(!1);showLibrary=xt(!1);selectedCategory=xt("All");selectedLayerFilter=xt(null);shared=xt(!1);lightboxSpecies=xt(null);filteredSpecies=on(()=>{let e=this.planner.availableSpecies(),t=this.selectedLayerFilter();return t===null?e:e.filter(i=>i.layer===t)});filteredPresets=on(()=>{let e=this.selectedCategory();return e==="All"?this.presets:this.presets.filter(t=>t.category===e)});toggleLayerFilter(e){this.selectedLayerFilter.set(this.selectedLayerFilter()===e?null:e)}selectPreset(e){this.planner.loadPreset(e.id),this.showLibrary.set(!1)}loadSaved(e){this.planner.loadSavedGuild(e),this.showLibrary.set(!1)}saveGuildFromInput(e){let t=e.value.trim();t&&(this.planner.saveCurrentGuild(t),e.value="")}uniquePresetSpecies(e){return Array.from(new Set(e.plants.map(t=>t.speciesId)))}onEscape(){this.lightboxSpecies.set(null),this.showLibrary.set(!1),this.planner.activeBrushSpeciesId.set(null)}onClimateChange(e){let t=e.target.value;this.planner.climate.set(t)}copyShareLink(){let e=this.planner.getShareUrl();navigator.clipboard?.writeText(e).catch(()=>{}),this.shared.set(!0),setTimeout(()=>this.shared.set(!1),2200)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=Ps({type:n,selectors:[["app-root"]],hostBindings:function(t,i){t&1&&Ae("keydown.escape",function(){return i.onEscape()},!1,sc)},decls:69,vars:15,consts:[["saveNameInput",""],[1,"min-h-screen","flex","flex-col"],[1,"bg-white/92","backdrop-blur-md","border-b","border-[#dce4de]","sticky","top-0","z-30"],[1,"max-w-[2200px]","mx-auto","px-3.5","sm:px-6","lg:px-8","py-2.5","flex","flex-wrap","items-center","justify-between","gap-2.5"],[1,"hidden","sm:block","font-mono","text-[9px]","uppercase","tracking-[0.2em]","text-[#1b6b43]","font-semibold","leading-none"],[1,"font-display","text-lg","sm:text-xl","font-extrabold","tracking-tight","text-[#14261c]","leading-tight"],[1,"flex","flex-wrap","items-center","gap-1.5","sm:gap-2"],["type","button",1,"px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#1b6b43]","text-white","hover:bg-[#155736]","shadow-sm","transition-colors","flex","items-center","gap-1.5",3,"click"],[1,"font-mono","text-[10px]","px-1.5","py-0.2","rounded-full","bg-white/20"],["aria-label","Climate zone",1,"px-2.5","py-1.5","rounded-xl","text-xs","font-medium","bg-[#f4f7f5]","border","border-[#d6e0d9]","text-[#14261c]","focus:outline-none","focus:border-[#1b6b43]",3,"change","value"],[3,"value"],["type","button","title","Copy a shareable link to this guild layout",1,"px-2.5","sm:px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#f4f7f5]","text-[#14261c]","border","border-[#d6e0d9]","hover:bg-white","transition-colors",3,"click"],["type","button",1,"hidden","sm:inline-flex","px-2.5","py-1.5","rounded-xl","text-xs","font-medium","bg-[#fdf3f3]","text-[#7f2b2b]","border","border-[#f0d0d0]","hover:bg-[#fbe7e7]","transition-colors",3,"click"],[1,"flex-1","max-w-[2200px]","w-full","mx-auto","px-3","sm:px-6","lg:px-8","py-3.5","sm:py-5"],[1,"mb-3.5","flex","items-center","gap-2","overflow-x-auto","pb-1"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold","shrink-0"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-full","text-xs","font-medium","border","transition-all",3,"class"],[1,"grid","grid-cols-1","lg:grid-cols-[290px_minmax(0,1fr)_310px]","xl:grid-cols-[310px_minmax(0,1fr)_330px]","gap-4","lg:gap-6","items-start"],[1,"order-1","lg:order-2","min-w-0","space-y-3"],[3,"zoomPlate"],[1,"studio-panel","px-4","py-3","bg-[#f9fbf8]","border-l-4","border-l-[#1b6b43]","flex","flex-col","sm:flex-row","sm:items-center","justify-between","gap-2"],[1,"lg:hidden","studio-panel","p-3","space-y-2"],[1,"flex","items-center","justify-between","gap-2"],[1,"flex","items-center","gap-2"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#1b6b43]","font-semibold"],["type","button",1,"px-2","py-0.5","rounded-full","text-[10px]","font-semibold","border","transition-colors",3,"click"],["type","button",1,"px-2","py-0.5","rounded-md","bg-[#14261c]","text-white","text-[11px]","font-semibold"],["type","button",1,"text-[11px]","font-semibold","text-[#1b6b43]"],[1,"text-[11px]","text-[#56695d]"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-2.5","space-y-1.5","text-[11px]"],[1,"flex","gap-2","overflow-x-auto","pb-1","snap-x"],["type","button",1,"snap-start","shrink-0","w-24","p-1.5","rounded-xl","border","transition-all","flex","flex-col","items-center","text-center","gap-1",3,"class"],[1,"hidden","lg:block","lg:order-1","min-w-0","studio-panel","p-4","space-y-3"],[1,"flex","items-start","justify-between","gap-2"],[1,"text-xs","text-[#56695d]","mt-0.5"],["type","button","title","Explain the 7 Food Forest Layers (L1\u2013L7)",1,"shrink-0","px-2","py-1","rounded-lg","text-[10px]","font-semibold","border","transition-colors",3,"click"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-2.5","space-y-1.5"],["type","button",1,"w-full","py-2","px-3","rounded-xl","border","text-xs","font-semibold","transition-all","flex","items-center","justify-between","bg-[#14261c]","text-white","border-[#14261c]","hover:bg-[#1f3b2b]"],[1,"space-y-2","max-h-[650px]","overflow-y-auto","pr-1"],["type","button",1,"w-full","text-left","p-2","rounded-xl","border","transition-all","flex","items-center","gap-3",3,"class"],[1,"order-2","lg:order-3","min-w-0"],[1,"border-t","border-[#dce4de]","bg-white/70","py-4","mt-4"],[1,"max-w-[2200px]","mx-auto","px-4","sm:px-8","flex","flex-wrap","items-center","justify-between","gap-2","text-xs","text-[#56695d]"],["href","https://spekachu.github.io/",1,"font-mono","text-[#1b6b43]","hover:underline"],[1,"fixed","inset-0","z-[95]","bg-[#14261c]/75","backdrop-blur-sm","flex","items-center","justify-center","p-3","sm:p-6"],[1,"fixed","inset-0","z-[100]","bg-[#14261c]/80","backdrop-blur-sm","flex","items-center","justify-center","p-4","sm:p-8"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-full","text-xs","font-medium","border","transition-all",3,"click"],[1,"space-y-0.5"],[1,"flex","flex-wrap","items-center","gap-2"],[1,"font-display","font-bold","text-sm","text-[#14261c]"],[1,"font-mono","text-[10px]","px-2","py-0.5","rounded-full","bg-[#e8f4ec]","text-[#145334]"],[1,"text-xs","text-[#4b5f53]","leading-relaxed"],["type","button",1,"shrink-0","self-start","sm:self-center","px-2.5","py-1","rounded-lg","bg-white","border","border-[#d6e0d9]","text-[11px]","font-semibold","text-[#1b6b43]","hover:bg-[#eef5f0]",3,"click"],["type","button",1,"px-2","py-0.5","rounded-md","bg-[#14261c]","text-white","text-[11px]","font-semibold",3,"click"],["type","button",1,"text-[11px]","font-semibold","text-[#1b6b43]",3,"click"],[1,"flex","items-center","justify-between"],[1,"font-semibold","text-[#14261c]"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-1"],["type","button",1,"text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"class"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]",3,"click"],["type","button",1,"text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"click"],[1,"w-2","h-2","rounded-full","mt-1","shrink-0"],[1,"min-w-0"],[1,"font-mono","font-bold","text-[10px]","text-[#14261c]"],[1,"text-[10px]","text-[#56695d]","ml-1"],[1,"text-[10px]","text-[#56695d]","leading-snug"],["type","button",1,"snap-start","shrink-0","w-24","p-1.5","rounded-xl","border","transition-all","flex","flex-col","items-center","text-center","gap-1",3,"click"],[1,"w-12","h-12","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","flex","items-center","justify-center","overflow-hidden"],["loading","lazy",1,"w-full","h-full","object-contain",3,"src","alt"],[1,"font-display","font-bold","text-[11px]","text-[#14261c]","leading-tight","line-clamp-1","w-full"],[1,"font-mono","text-[9px]","text-[#56695d]","truncate","w-full"],[1,"flex","items-center","justify-between","text-[11px]"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]","hover:underline"],[1,"text-[10px]","text-[#56695d]"],[1,"space-y-1"],["type","button",1,"w-full","text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"class"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]","hover:underline",3,"click"],["type","button",1,"w-full","text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"click"],[1,"flex","items-center","gap-1.5"],["type","button",1,"w-full","py-2","px-3","rounded-xl","border","text-xs","font-semibold","transition-all","flex","items-center","justify-between","bg-[#14261c]","text-white","border-[#14261c]","hover:bg-[#1f3b2b]",3,"click"],[1,"font-mono","text-[10px]","opacity-80"],["type","button",1,"w-full","text-left","p-2","rounded-xl","border","transition-all","flex","items-center","gap-3",3,"click"],[1,"w-11","h-14","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","flex","items-center","justify-center","shrink-0","overflow-hidden"],["loading","lazy",1,"w-full","h-full","object-contain","mix-blend-multiply",3,"src","alt"],[1,"min-w-0","flex-1"],[1,"flex","items-center","justify-between","gap-1"],[1,"font-display","font-bold","text-xs","text-[#14261c]","truncate"],[1,"font-mono","text-[10px]","px-1.5","py-0.5","rounded","bg-[#f1f5f2]","text-[#2d4a39]","shrink-0",3,"title"],[1,"text-[11px]","text-[#56695d]","leading-snug","mt-0.5","line-clamp-2"],[1,"fixed","inset-0","z-[95]","bg-[#14261c]/75","backdrop-blur-sm","flex","items-center","justify-center","p-3","sm:p-6",3,"click"],[1,"studio-panel","max-w-4xl","w-full","max-h-[90vh]","flex","flex-col","overflow-hidden",3,"click"],[1,"px-5","py-4","border-b","border-[#dce4de]","bg-[#f8faf8]","flex","items-center","justify-between","gap-3"],[1,"font-display","text-lg","sm:text-xl","font-extrabold","text-[#14261c]"],["type","button",1,"px-3","py-1.5","rounded-xl","bg-[#eaf0ec]","hover:bg-[#dce6df]","text-xs","font-semibold","text-[#14261c]",3,"click"],[1,"px-5","py-3","border-b","border-[#e6ede8]","bg-white","flex","flex-wrap","items-center","justify-between","gap-2"],[1,"flex","flex-wrap","items-center","gap-1.5"],["type","button",1,"px-2.5","py-1","rounded-full","text-xs","font-semibold","transition-colors",3,"class"],["type","text","placeholder","Name current guild...",1,"px-2.5","py-1","rounded-lg","border","border-[#cfdcd3]","text-xs","bg-[#f9fbf9]","focus:outline-none","focus:border-[#1b6b43]","w-40","sm:w-48",3,"keydown.enter"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#14261c]","text-white","text-xs","font-semibold","hover:bg-[#1f3b2b]",3,"click"],[1,"p-5","overflow-y-auto","space-y-5"],[1,"space-y-2"],[1,"grid","grid-cols-1","md:grid-cols-2","gap-3"],["type","button",1,"text-left","rounded-2xl","border","p-4","transition-all","flex","flex-col","justify-between","gap-3","hover:shadow-md",3,"class"],["type","button",1,"px-2.5","py-1","rounded-full","text-xs","font-semibold","transition-colors",3,"click"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-2.5"],[1,"rounded-xl","border","border-[#d6e2d9]","bg-[#f8fbf9]","p-3","flex","items-center","justify-between","gap-2"],[1,"font-display","font-bold","text-sm","text-[#14261c]","truncate"],[1,"font-mono","text-[10px]","text-[#56695d]"],[1,"flex","items-center","gap-1.5","shrink-0"],["type","button",1,"px-2.5","py-1","rounded-lg","bg-[#1b6b43]","text-white","text-xs","font-semibold",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#fceaea]","text-[#9b2626]","text-xs","font-semibold",3,"click"],["type","button",1,"text-left","rounded-2xl","border","p-4","transition-all","flex","flex-col","justify-between","gap-3","hover:shadow-md",3,"click"],[1,"space-y-1.5"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded-full","bg-[#eef4f0]","text-[#1b6b43]","font-semibold"],[1,"font-display","font-bold","text-base","text-[#14261c]"],[1,"font-mono","text-[10px]","text-[#4c6155]"],[1,"flex","items-center","gap-1","pt-2","border-t","border-[#e8efe9]","overflow-hidden"],[1,"w-8","h-8","rounded-lg","bg-[#f5efe2]","border","border-[#e5dbc7]","p-0.5","shrink-0"],[1,"fixed","inset-0","z-[100]","bg-[#14261c]/80","backdrop-blur-sm","flex","items-center","justify-center","p-4","sm:p-8",3,"click"],[1,"studio-panel","max-w-2xl","w-full","p-5","sm:p-6","flex","flex-col","items-center","gap-4","max-h-[92vh]",3,"click"],[1,"w-full","flex","items-center","justify-between","gap-4"],[1,"font-display","text-xl","font-bold","text-[#14261c]"],[1,"italic","text-xs","text-[#56695d]"],["type","button",1,"px-3","py-1.5","rounded-xl","bg-[#eef3ef]","hover:bg-[#dfe8e1]","text-xs","font-semibold","text-[#14261c]",3,"click"],[1,"overflow-y-auto","w-full","flex","justify-center","bg-[#f5efe2]","rounded-xl","p-4","border","border-[#e4dac5]"],[1,"max-h-[72vh]","w-auto","object-contain","mix-blend-multiply",3,"src","alt"]],template:function(t,i){if(t&1&&(V(0,"div",1)(1,"header",2)(2,"div",3)(3,"div")(4,"p",4),ee(5," Permaculture Guild Studio "),z(),V(6,"h1",5),ee(7," GuildCraft "),z()(),V(8,"div",6)(9,"button",7),Ae("click",function(){return i.showLibrary.set(!0)}),V(10,"span"),ee(11,"Guild Library"),z(),V(12,"span",8),ee(13),z()(),V(14,"select",9),Ae("change",function(s){return i.onClimateChange(s)}),Ut(15,wN,2,3,"option",10,Yi),z(),V(17,"button",11),Ae("click",function(){return i.copyShareLink()}),ee(18),z(),V(19,"button",12),Ae("click",function(){return i.planner.loadPreset("blank")}),ee(20," Clear "),z()()()(),V(21,"main",13)(22,"div",14)(23,"span",15),ee(24," Quick Spin: "),z(),Ut(25,TN,3,3,"button",16,nl),z(),V(27,"div",17)(28,"section",18)(29,"app-guild-turntable-3d",19),Ae("zoomPlate",function(s){return i.lightboxSpecies.set(s)}),z(),kt(30,CN,11,3,"div",20),V(31,"div",21)(32,"div",22)(33,"div",23)(34,"span",24),ee(35," Tap a Plant to Place "),z(),V(36,"button",25),Ae("click",function(){return i.showLayerLegend.set(!i.showLayerLegend())}),ee(37," ? 7 Layers "),z()(),kt(38,DN,2,0,"button",26)(39,IN,2,0,"button",27)(40,AN,2,0,"span",28),z(),kt(41,PN,8,1,"div",29),V(42,"div",30),Ut(43,LN,8,8,"button",31,nl),z()()(),V(45,"aside",32)(46,"div",33)(47,"div")(48,"p",24),ee(49),z(),V(50,"p",34),ee(51," Click any plant to place it on the bed (hold Shift for multiples). "),z()(),V(52,"button",35),Ae("click",function(){return i.showLayerLegend.set(!i.showLayerLegend())}),ee(53," ? 7 Layers "),z()(),kt(54,UN,9,1,"div",36)(55,BN,5,0,"button",37),V(56,"div",38),Ut(57,VN,12,10,"button",39,nl),z()(),V(59,"aside",40)(60,"app-guild-analytics",19),Ae("zoomPlate",function(s){return i.lightboxSpecies.set(s)}),z()()()(),V(61,"footer",41)(62,"div",42)(63,"span"),ee(64," GuildCraft \xB7 Auto-saved locally. Vintage botanical plates: Public Domain via Wikimedia Commons & original watercolors. "),z(),V(65,"a",43),ee(66," Built by Spencer Johnson \u2192 "),z()()(),kt(67,$N,24,1,"div",44)(68,qN,12,4,"div",45),z()),t&2){let r,s;X(13),at(" ",i.presets.length," "),X(),sn("value",i.planner.climate()),X(),Bt(i.climateZones),X(3),at(" ",i.shared()?"\u2713 Link Copied":"Share Link"," "),X(7),Bt(i.presets),X(5),Lt((r=i.planner.activePreset())?30:-1,r),X(6),yt(i.showLayerLegend()?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f4f7f5] text-[#284533] border-[#d3e0d7]"),X(2),Lt(i.planner.activeBrushSpeciesId()?38:i.selectedLayerFilter()!==null?39:40),X(3),Lt(i.showLayerLegend()?41:-1),X(2),Bt(i.filteredSpecies()),X(6),at(" Plant Palette (",i.filteredSpecies().length,") "),X(3),yt(i.showLayerLegend()?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f4f7f5] text-[#284533] border-[#d3e0d7] hover:bg-white"),X(2),Lt(i.showLayerLegend()?54:-1),X(),Lt(i.planner.activeBrushSpeciesId()?55:-1),X(2),Bt(i.filteredSpecies()),X(10),Lt(i.showLibrary()?67:-1),X(),Lt((s=i.lightboxSpecies())?68:-1,s)}},dependencies:[br,Ed,wd],encapsulation:2})};lp(Td,{providers:[g_()]}).catch(n=>console.error(n));
