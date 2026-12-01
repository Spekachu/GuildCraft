var Kx=Object.defineProperty,Qx=Object.defineProperties;var eb=Object.getOwnPropertyDescriptors;var ag=Object.getOwnPropertySymbols;var tb=Object.prototype.hasOwnProperty,nb=Object.prototype.propertyIsEnumerable;var lg=(n,e,t)=>e in n?Kx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Ct=(n,e)=>{for(var t in e||={})tb.call(e,t)&&lg(n,t,e[t]);if(ag)for(var t of ag(e))nb.call(e,t)&&lg(n,t,e[t]);return n},Ot=(n,e)=>Qx(n,eb(e));function Gd(n,e){return Object.is(n,e)}var Qt=null,dl=!1,Wd=1,Di=Symbol("SIGNAL");function Ze(n){let e=Qt;return Qt=n,e}function jd(){return Qt}var _s={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function hl(n){if(dl)throw new Error("");if(Qt===null)return;Qt.consumerOnSignalRead(n);let e=Qt.nextProducerIndex++;if(yl(Qt),e<Qt.producerNode.length&&Qt.producerNode[e]!==n&&Io(Qt)){let t=Qt.producerNode[e];gl(t,Qt.producerIndexOfThis[e])}Qt.producerNode[e]!==n&&(Qt.producerNode[e]=n,Qt.producerIndexOfThis[e]=Io(Qt)?ug(n,Qt,e):0),Qt.producerLastReadVersion[e]=n.version}function cg(){Wd++}function $d(n){if(!(Io(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===Wd)){if(!n.producerMustRecompute(n)&&!ml(n)){zd(n);return}n.producerRecomputeValue(n),zd(n)}}function qd(n){if(n.liveConsumerNode===void 0)return;let e=dl;dl=!0;try{for(let t of n.liveConsumerNode)t.dirty||ib(t)}finally{dl=e}}function Xd(){return Qt?.consumerAllowSignalWrites!==!1}function ib(n){n.dirty=!0,qd(n),n.consumerMarkedDirty?.(n)}function zd(n){n.dirty=!1,n.lastCleanEpoch=Wd}function Ao(n){return n&&(n.nextProducerIndex=0),Ze(n)}function pl(n,e){if(Ze(e),!(!n||n.producerNode===void 0||n.producerIndexOfThis===void 0||n.producerLastReadVersion===void 0)){if(Io(n))for(let t=n.nextProducerIndex;t<n.producerNode.length;t++)gl(n.producerNode[t],n.producerIndexOfThis[t]);for(;n.producerNode.length>n.nextProducerIndex;)n.producerNode.pop(),n.producerLastReadVersion.pop(),n.producerIndexOfThis.pop()}}function ml(n){yl(n);for(let e=0;e<n.producerNode.length;e++){let t=n.producerNode[e],i=n.producerLastReadVersion[e];if(i!==t.version||($d(t),i!==t.version))return!0}return!1}function Ro(n){if(yl(n),Io(n))for(let e=0;e<n.producerNode.length;e++)gl(n.producerNode[e],n.producerIndexOfThis[e]);n.producerNode.length=n.producerLastReadVersion.length=n.producerIndexOfThis.length=0,n.liveConsumerNode&&(n.liveConsumerNode.length=n.liveConsumerIndexOfThis.length=0)}function ug(n,e,t){if(dg(n),n.liveConsumerNode.length===0&&fg(n))for(let i=0;i<n.producerNode.length;i++)n.producerIndexOfThis[i]=ug(n.producerNode[i],n,i);return n.liveConsumerIndexOfThis.push(t),n.liveConsumerNode.push(e)-1}function gl(n,e){if(dg(n),n.liveConsumerNode.length===1&&fg(n))for(let i=0;i<n.producerNode.length;i++)gl(n.producerNode[i],n.producerIndexOfThis[i]);let t=n.liveConsumerNode.length-1;if(n.liveConsumerNode[e]=n.liveConsumerNode[t],n.liveConsumerIndexOfThis[e]=n.liveConsumerIndexOfThis[t],n.liveConsumerNode.length--,n.liveConsumerIndexOfThis.length--,e<n.liveConsumerNode.length){let i=n.liveConsumerIndexOfThis[e],r=n.liveConsumerNode[e];yl(r),r.producerIndexOfThis[i]=e}}function Io(n){return n.consumerIsAlwaysLive||(n?.liveConsumerNode?.length??0)>0}function yl(n){n.producerNode??=[],n.producerIndexOfThis??=[],n.producerLastReadVersion??=[]}function dg(n){n.liveConsumerNode??=[],n.liveConsumerIndexOfThis??=[]}function fg(n){return n.producerNode!==void 0}function Yd(n,e){let t=Object.create(rb);t.computation=n,e!==void 0&&(t.equal=e);let i=()=>{if($d(t),hl(t),t.value===fl)throw t.error;return t.value};return i[Di]=t,i}var Vd=Symbol("UNSET"),Hd=Symbol("COMPUTING"),fl=Symbol("ERRORED"),rb=Ot(Ct({},_s),{value:Vd,dirty:!0,error:null,equal:Gd,kind:"computed",producerMustRecompute(n){return n.value===Vd||n.value===Hd},producerRecomputeValue(n){if(n.value===Hd)throw new Error("Detected cycle in computations.");let e=n.value;n.value=Hd;let t=Ao(n),i,r=!1;try{i=n.computation(),Ze(null),r=e!==Vd&&e!==fl&&i!==fl&&n.equal(e,i)}catch(s){i=fl,n.error=s}finally{pl(n,t)}if(r){n.value=e;return}n.value=i,n.version++}});function sb(){throw new Error}var hg=sb;function pg(n){hg(n)}function Zd(n){hg=n}var ob=null;function Jd(n,e){let t=Object.create(Qd);t.value=n,e!==void 0&&(t.equal=e);let i=()=>(hl(t),t.value);return i[Di]=t,i}function _l(n,e){Xd()||pg(n),n.equal(n.value,e)||(n.value=e,ab(n))}function Kd(n,e){Xd()||pg(n),_l(n,e(n.value))}var Qd=Ot(Ct({},_s),{equal:Gd,value:void 0,kind:"signal"});function ab(n){n.version++,cg(),qd(n),ob?.()}var ef;function No(){return ef}function qi(n){let e=ef;return ef=n,e}var vl=Symbol("NotFound");function Fn(n){return typeof n=="function"}function xl(n){let t=n(i=>{Error.call(i),i.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var bl=xl(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function Po(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var Cn=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let s of t)s.remove(this);else t.remove(this);let{initialTeardown:i}=this;if(Fn(i))try{i()}catch(s){e=s instanceof bl?s.errors:[s]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let s of r)try{mg(s)}catch(o){e=e??[],o instanceof bl?e=[...e,...o.errors]:e.push(o)}}if(e)throw new bl(e)}}add(e){var t;if(e&&e!==this)if(this.closed)mg(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&Po(t,e)}remove(e){let{_finalizers:t}=this;t&&Po(t,e),e instanceof n&&e._removeParent(this)}};Cn.EMPTY=(()=>{let n=new Cn;return n.closed=!0,n})();var tf=Cn.EMPTY;function Sl(n){return n instanceof Cn||n&&"closed"in n&&Fn(n.remove)&&Fn(n.add)&&Fn(n.unsubscribe)}function mg(n){Fn(n)?n():n.unsubscribe()}var ci={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var vs={setTimeout(n,e,...t){let{delegate:i}=vs;return i?.setTimeout?i.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=vs;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function gg(n){vs.setTimeout(()=>{let{onUnhandledError:e}=ci;if(e)e(n);else throw n})}function nf(){}var yg=rf("C",void 0,void 0);function _g(n){return rf("E",void 0,n)}function vg(n){return rf("N",n,void 0)}function rf(n,e,t){return{kind:n,value:e,error:t}}var jr=null;function xs(n){if(ci.useDeprecatedSynchronousErrorHandling){let e=!jr;if(e&&(jr={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:i}=jr;if(jr=null,t)throw i}}else n()}function xg(n){ci.useDeprecatedSynchronousErrorHandling&&jr&&(jr.errorThrown=!0,jr.error=n)}var $r=class extends Cn{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,Sl(e)&&e.add(this)):this.destination=pb}static create(e,t,i){return new bs(e,t,i)}next(e){this.isStopped?of(vg(e),this):this._next(e)}error(e){this.isStopped?of(_g(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?of(yg,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},fb=Function.prototype.bind;function sf(n,e){return fb.call(n,e)}var af=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(i){Ml(i)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(i){Ml(i)}else Ml(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){Ml(t)}}},bs=class extends $r{constructor(e,t,i){super();let r;if(Fn(e)||!e)r={next:e??void 0,error:t??void 0,complete:i??void 0};else{let s;this&&ci.useDeprecatedNextContext?(s=Object.create(e),s.unsubscribe=()=>this.unsubscribe(),r={next:e.next&&sf(e.next,s),error:e.error&&sf(e.error,s),complete:e.complete&&sf(e.complete,s)}):r=e}this.destination=new af(r)}};function Ml(n){ci.useDeprecatedSynchronousErrorHandling?xg(n):gg(n)}function hb(n){throw n}function of(n,e){let{onStoppedNotification:t}=ci;t&&vs.setTimeout(()=>t(n,e))}var pb={closed:!0,next:nf,error:hb,complete:nf};var bg=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Sg(n){return n}function Mg(n){return n.length===0?Sg:n.length===1?n[0]:function(t){return n.reduce((i,r)=>r(i),t)}}var lf=(()=>{class n{constructor(t){t&&(this._subscribe=t)}lift(t){let i=new n;return i.source=this,i.operator=t,i}subscribe(t,i,r){let s=gb(t)?t:new bs(t,i,r);return xs(()=>{let{operator:o,source:a}=this;s.add(o?o.call(s,a):a?this._subscribe(s):this._trySubscribe(s))}),s}_trySubscribe(t){try{return this._subscribe(t)}catch(i){t.error(i)}}forEach(t,i){return i=Eg(i),new i((r,s)=>{let o=new bs({next:a=>{try{t(a)}catch(l){s(l),o.unsubscribe()}},error:s,complete:r});this.subscribe(o)})}_subscribe(t){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(t)}[bg](){return this}pipe(...t){return Mg(t)(this)}toPromise(t){return t=Eg(t),new t((i,r)=>{let s;this.subscribe(o=>s=o,o=>r(o),()=>i(s))})}}return n.create=e=>new n(e),n})();function Eg(n){var e;return(e=n??ci.Promise)!==null&&e!==void 0?e:Promise}function mb(n){return n&&Fn(n.next)&&Fn(n.error)&&Fn(n.complete)}function gb(n){return n&&n instanceof $r||mb(n)&&Sl(n)}function yb(n){return Fn(n?.lift)}function wg(n){return e=>{if(yb(e))return e.lift(function(t){try{return n(t,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function Tg(n,e,t,i,r){return new cf(n,e,t,i,r)}var cf=class extends $r{constructor(e,t,i,r,s,o){super(e),this.onFinalize=s,this.shouldUnsubscribe=o,this._next=t?function(a){try{t(a)}catch(l){e.error(l)}}:super._next,this._error=r?function(a){try{r(a)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(a){e.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var Cg=xl(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var vr=(()=>{class n extends lf{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let i=new El(this,this);return i.operator=t,i}_throwIfClosed(){if(this.closed)throw new Cg}next(t){xs(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(t)}})}error(t){xs(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:i}=this;for(;i.length;)i.shift().error(t)}})}complete(){xs(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:i,isStopped:r,observers:s}=this;return i||r?tf:(this.currentObservers=null,s.push(t),new Cn(()=>{this.currentObservers=null,Po(s,t)}))}_checkFinalizedStatuses(t){let{hasError:i,thrownError:r,isStopped:s}=this;i?t.error(r):s&&t.complete()}asObservable(){let t=new lf;return t.source=this,t}}return n.create=(e,t)=>new El(e,t),n})(),El=class extends vr{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.next)===null||i===void 0||i.call(t,e)}error(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.error)===null||i===void 0||i.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,i;return(i=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&i!==void 0?i:tf}};var Lo=class extends vr{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:i}=this;if(e)throw t;return this._throwIfClosed(),i}next(e){super.next(this._value=e)}};function uf(n,e){return wg((t,i)=>{let r=0;t.subscribe(Tg(i,s=>{i.next(n.call(e,s,r++))}))})}var u0="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",it=class extends Error{code;constructor(e,t){super(d0(e,t)),this.code=e}};function _b(n){return`NG0${Math.abs(n)}`}function d0(n,e){return`${_b(n)}${e?": "+e:""}`}function f0(n){return{toString:n}.toString()}function kt(n){for(let e in n)if(n[e]===kt)return e;throw Error("Could not find renamed property on target object.")}function Qn(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(Qn).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let i=t.indexOf(`
`);return i>=0?t.slice(0,i):t}function Mf(n,e){return n?e?`${n} ${e}`:n:e||""}var vb=kt({__forward_ref__:kt});function h0(n){return n.__forward_ref__=h0,n.toString=function(){return Qn(this())},n}function fi(n){return xb(n)?n():n}function xb(n){return typeof n=="function"&&n.hasOwnProperty(vb)&&n.__forward_ref__===h0}function Gt(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function mh(n){return{providers:n.providers||[],imports:n.imports||[]}}function gh(n){return Dg(n,p0)||Dg(n,m0)}function Dg(n,e){return n.hasOwnProperty(e)?n[e]:null}function bb(n){let e=n&&(n[p0]||n[m0]);return e||null}function Ig(n){return n&&(n.hasOwnProperty(Ag)||n.hasOwnProperty(Sb))?n[Ag]:null}var p0=kt({\u0275prov:kt}),Ag=kt({\u0275inj:kt}),m0=kt({ngInjectableDef:kt}),Sb=kt({ngInjectorDef:kt}),mt=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=Gt({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function g0(n){return n&&!!n.\u0275providers}var Mb=kt({\u0275cmp:kt}),Eb=kt({\u0275dir:kt}),wb=kt({\u0275pipe:kt});var Rg=kt({\u0275fac:kt}),Uo=kt({__NG_ELEMENT_ID__:kt}),Ng=kt({__NG_ENV_ID__:kt});function Ts(n){return typeof n=="string"?n:n==null?"":String(n)}function Tb(n){return typeof n=="function"?n.name||n.toString():typeof n=="object"&&n!=null&&typeof n.type=="function"?n.type.name||n.type.toString():Ts(n)}function y0(n,e){throw new it(-200,n)}function yh(n,e){throw new it(-201,!1)}var nt=(function(n){return n[n.Default=0]="Default",n[n.Host=1]="Host",n[n.Self=2]="Self",n[n.SkipSelf=4]="SkipSelf",n[n.Optional=8]="Optional",n})(nt||{}),Ef;function _0(){return Ef}function Kn(n){let e=Ef;return Ef=n,e}function v0(n,e,t){let i=gh(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(t&nt.Optional)return null;if(e!==void 0)return e;yh(n,"Injector")}var Cb={},qr=Cb,Db="__NG_DI_FLAG__",Nl=class{injector;constructor(e){this.injector=e}retrieve(e,t){let i=t;return this.injector.get(e,i.optional?vl:qr,i)}},Pl="ngTempTokenPath",Ib="ngTokenPath",Ab=/\n/gm,Rb="\u0275",Pg="__source";function Nb(n,e=nt.Default){if(No()===void 0)throw new it(-203,!1);if(No()===null)return v0(n,void 0,e);{let t=No(),i;return t instanceof Nl?i=t.injector:i=t,i.get(n,e&nt.Optional?null:void 0,e)}}function Dt(n,e=nt.Default){return(_0()||Nb)(fi(n),e)}function tt(n,e=nt.Default){return Dt(n,nc(e))}function nc(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function wf(n){let e=[];for(let t=0;t<n.length;t++){let i=fi(n[t]);if(Array.isArray(i)){if(i.length===0)throw new it(900,!1);let r,s=nt.Default;for(let o=0;o<i.length;o++){let a=i[o],l=Pb(a);typeof l=="number"?l===-1?r=a.token:s|=l:r=a}e.push(Dt(r,s))}else e.push(Dt(i))}return e}function Pb(n){return n[Db]}function Lb(n,e,t,i){let r=n[Pl];throw e[Pg]&&r.unshift(e[Pg]),n.message=Fb(`
`+n.message,r,t,i),n[Ib]=r,n[Pl]=null,n}function Fb(n,e,t,i=null){n=n&&n.charAt(0)===`
`&&n.charAt(1)==Rb?n.slice(2):n;let r=Qn(e);if(Array.isArray(e))r=e.map(Qn).join(" -> ");else if(typeof e=="object"){let s=[];for(let o in e)if(e.hasOwnProperty(o)){let a=e[o];s.push(o+":"+(typeof a=="string"?JSON.stringify(a):Qn(a)))}r=`{${s.join(", ")}}`}return`${t}${i?"("+i+")":""}[${r}]: ${n.replace(Ab,`
  `)}`}function Bo(n,e){let t=n.hasOwnProperty(Rg);return t?n[Rg]:null}function Ob(n,e,t){if(n.length!==e.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],s=e[i];if(t&&(r=t(r),s=t(s)),s!==r)return!1}return!0}function kb(n){return n.flat(Number.POSITIVE_INFINITY)}function _h(n,e){n.forEach(t=>Array.isArray(t)?_h(t,e):e(t))}function x0(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function Ll(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function Ub(n,e,t,i){let r=n.length;if(r==e)n.push(t,i);else if(r===1)n.push(i,n[0]),n[0]=t;else{for(r--,n.push(n[r-1],n[r]);r>e;){let s=r-2;n[r]=n[s],r--}n[e]=t,n[e+1]=i}}function vh(n,e,t){let i=Ko(n,e);return i>=0?n[i|1]=t:(i=~i,Ub(n,i,e,t)),i}function df(n,e){let t=Ko(n,e);if(t>=0)return n[t|1]}function Ko(n,e){return Bb(n,e,1)}function Bb(n,e,t){let i=0,r=n.length>>t;for(;r!==i;){let s=i+(r-i>>1),o=n[s<<t];if(e===o)return s<<t;o>e?r=s:i=s+1}return~(r<<t)}var Cs={},Vn=[],Fl=new mt(""),b0=new mt("",-1),S0=new mt(""),Ol=class{get(e,t=qr){if(t===qr){let i=new Error(`NullInjectorError: No provider for ${Qn(e)}!`);throw i.name="NullInjectorError",i}return t}};function Vo(n){return n[Mb]||null}function Vb(n){return n[Eb]||null}function Hb(n){return n[wb]||null}function zb(n){return{\u0275providers:n}}function Gb(...n){return{\u0275providers:M0(!0,n),\u0275fromNgModule:!0}}function M0(n,...e){let t=[],i=new Set,r,s=o=>{t.push(o)};return _h(e,o=>{let a=o;Tf(a,s,[],i)&&(r||=[],r.push(a))}),r!==void 0&&E0(r,s),t}function E0(n,e){for(let t=0;t<n.length;t++){let{ngModule:i,providers:r}=n[t];xh(r,s=>{e(s,i)})}}function Tf(n,e,t,i){if(n=fi(n),!n)return!1;let r=null,s=Ig(n),o=!s&&Vo(n);if(!s&&!o){let l=n.ngModule;if(s=Ig(l),s)r=l;else return!1}else{if(o&&!o.standalone)return!1;r=n}let a=i.has(r);if(o){if(a)return!1;if(i.add(r),o.dependencies){let l=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let c of l)Tf(c,e,t,i)}}else if(s){if(s.imports!=null&&!a){i.add(r);let c;_h(s.imports,u=>{Tf(u,e,t,i)&&(c||=[],c.push(u))}),c!==void 0&&E0(c,e)}if(!a){let c=Bo(r)||(()=>new r);e({provide:r,useFactory:c,deps:Vn},r),e({provide:S0,useValue:r,multi:!0},r),e({provide:Fl,useValue:()=>Dt(r),multi:!0},r)}let l=s.providers;if(l!=null&&!a){let c=n;xh(l,u=>{e(u,c)})}}else return!1;return r!==n&&n.providers!==void 0}function xh(n,e){for(let t of n)g0(t)&&(t=t.\u0275providers),Array.isArray(t)?xh(t,e):e(t)}var Wb=kt({provide:String,useValue:kt});function w0(n){return n!==null&&typeof n=="object"&&Wb in n}function jb(n){return!!(n&&n.useExisting)}function $b(n){return!!(n&&n.useFactory)}function Cf(n){return typeof n=="function"}var ic=new mt(""),Tl={},Lg={},ff;function bh(){return ff===void 0&&(ff=new Ol),ff}var Sr=class{},Ho=class extends Sr{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,i,r){super(),this.parent=t,this.source=i,this.scopes=r,If(e,o=>this.processProvider(o)),this.records.set(b0,Ss(void 0,this)),r.has("environment")&&this.records.set(Sr,Ss(void 0,this));let s=this.records.get(ic);s!=null&&typeof s.value=="string"&&this.scopes.add(s.value),this.injectorDefTypes=new Set(this.get(S0,Vn,nt.Self))}retrieve(e,t){let i=t;return this.get(e,i.optional?vl:qr,i)}destroy(){Oo(this),this._destroyed=!0;let e=Ze(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of t)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),Ze(e)}}onDestroy(e){return Oo(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){Oo(this);let t=qi(this),i=Kn(void 0),r;try{return e()}finally{qi(t),Kn(i)}}get(e,t=qr,i=nt.Default){if(Oo(this),e.hasOwnProperty(Ng))return e[Ng](this);i=nc(i);let r,s=qi(this),o=Kn(void 0);try{if(!(i&nt.SkipSelf)){let l=this.records.get(e);if(l===void 0){let c=Kb(e)&&gh(e);c&&this.injectableDefInScope(c)?l=Ss(Df(e),Tl):l=null,this.records.set(e,l)}if(l!=null)return this.hydrate(e,l,i)}let a=i&nt.Self?bh():this.parent;return t=i&nt.Optional&&t===qr?null:t,a.get(e,t)}catch(a){if(a.name==="NullInjectorError"){if((a[Pl]=a[Pl]||[]).unshift(Qn(e)),s)throw a;return Lb(a,e,"R3InjectorError",this.source)}else throw a}finally{Kn(o),qi(s)}}resolveInjectorInitializers(){let e=Ze(null),t=qi(this),i=Kn(void 0),r;try{let s=this.get(Fl,Vn,nt.Self);for(let o of s)o()}finally{qi(t),Kn(i),Ze(e)}}toString(){let e=[],t=this.records;for(let i of t.keys())e.push(Qn(i));return`R3Injector[${e.join(", ")}]`}processProvider(e){e=fi(e);let t=Cf(e)?e:fi(e&&e.provide),i=Xb(e);if(!Cf(e)&&e.multi===!0){let r=this.records.get(t);r||(r=Ss(void 0,Tl,!0),r.factory=()=>wf(r.multi),this.records.set(t,r)),t=e,r.multi.push(e)}this.records.set(t,i)}hydrate(e,t,i){let r=Ze(null);try{return t.value===Lg?y0(Qn(e)):t.value===Tl&&(t.value=Lg,t.value=t.factory(void 0,i)),typeof t.value=="object"&&t.value&&Jb(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{Ze(r)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=fi(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function Df(n){let e=gh(n),t=e!==null?e.factory:Bo(n);if(t!==null)return t;if(n instanceof mt)throw new it(204,!1);if(n instanceof Function)return qb(n);throw new it(204,!1)}function qb(n){if(n.length>0)throw new it(204,!1);let t=bb(n);return t!==null?()=>t.factory(n):()=>new n}function Xb(n){if(w0(n))return Ss(void 0,n.useValue);{let e=Yb(n);return Ss(e,Tl)}}function Yb(n,e,t){let i;if(Cf(n)){let r=fi(n);return Bo(r)||Df(r)}else if(w0(n))i=()=>fi(n.useValue);else if($b(n))i=()=>n.useFactory(...wf(n.deps||[]));else if(jb(n))i=(r,s)=>Dt(fi(n.useExisting),s!==void 0&&s&nt.Optional?nt.Optional:void 0);else{let r=fi(n&&(n.useClass||n.provide));if(Zb(n))i=()=>new r(...wf(n.deps));else return Bo(r)||Df(r)}return i}function Oo(n){if(n.destroyed)throw new it(205,!1)}function Ss(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function Zb(n){return!!n.deps}function Jb(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function Kb(n){return typeof n=="function"||typeof n=="object"&&n instanceof mt}function If(n,e){for(let t of n)Array.isArray(t)?If(t,e):t&&g0(t)?If(t.\u0275providers,e):e(t)}function T0(n,e){let t;n instanceof Ho?(Oo(n),t=n):t=new Nl(n);let i,r=qi(t),s=Kn(void 0);try{return e()}finally{qi(r),Kn(s)}}function C0(){return _0()!==void 0||No()!=null}function Qb(n){if(!C0())throw new it(-203,!1)}function eS(n){return typeof n=="function"}var Ji=0,je=1,Ge=2,bn=3,hi=4,pi=5,zo=6,kl=7,en=8,Ds=9,Xi=10,gn=11,Go=12,Fg=13,Ls=14,Ai=15,Zr=16,Ms=17,Yi=18,rc=19,D0=20,br=21,hf=22,Jr=23,ei=24,pf=25,Dn=26,I0=1;var Kr=7,Ul=8,Is=9,vn=10;function Xr(n){return Array.isArray(n)&&typeof n[I0]=="object"}function Ki(n){return Array.isArray(n)&&n[I0]===!0}function A0(n){return(n.flags&4)!==0}function Qo(n){return n.componentOffset>-1}function Sh(n){return(n.flags&1)===1}function is(n){return!!n.template}function Bl(n){return(n[Ge]&512)!==0}function Fs(n){return(n[Ge]&256)===256}var Af=class{previousValue;currentValue;firstChange;constructor(e,t,i){this.previousValue=e,this.currentValue=t,this.firstChange=i}isFirstChange(){return this.firstChange}};function R0(n,e,t,i){e!==null?e.applyValueToInputSignal(e,i):n[t]=i}function tS(n){return n.type.prototype.ngOnChanges&&(n.setInput=iS),nS}function nS(){let n=P0(this),e=n?.current;if(e){let t=n.previous;if(t===Cs)n.previous=e;else for(let i in e)t[i]=e[i];n.current=null,this.ngOnChanges(e)}}function iS(n,e,t,i,r){let s=this.declaredInputs[i],o=P0(n)||rS(n,{previous:Cs,current:null}),a=o.current||(o.current={}),l=o.previous,c=l[s];a[s]=new Af(c&&c.currentValue,t,l===Cs),R0(n,e,r,t)}var N0="__ngSimpleChanges__";function P0(n){return n[N0]||null}function rS(n,e){return n[N0]=e}var Og=null;var Lt=function(n,e=null,t){Og?.(n,e,t)},L0="svg",sS="math";function Ri(n){for(;Array.isArray(n);)n=n[Ji];return n}function F0(n,e){return Ri(e[n])}function Li(n,e){return Ri(e[n.index])}function Mh(n,e){return n.data[e]}function O0(n,e){return n[e]}function k0(n,e,t,i){t>=n.data.length&&(n.data[t]=null,n.blueprint[t]=null),e[t]=i}function Mr(n,e){let t=e[n];return Xr(t)?t:t[Ji]}function oS(n){return(n[Ge]&4)===4}function Eh(n){return(n[Ge]&128)===128}function aS(n){return Ki(n[bn])}function As(n,e){return e==null?null:n[e]}function U0(n){n[Ms]=0}function B0(n){n[Ge]&1024||(n[Ge]|=1024,Eh(n)&&ea(n))}function lS(n,e){for(;n>0;)e=e[Ls],n--;return e}function sc(n){return!!(n[Ge]&9216||n[ei]?.dirty)}function Rf(n){n[Xi].changeDetectionScheduler?.notify(8),n[Ge]&64&&(n[Ge]|=1024),sc(n)&&ea(n)}function ea(n){n[Xi].changeDetectionScheduler?.notify(0);let e=Qr(n);for(;e!==null&&!(e[Ge]&8192||(e[Ge]|=8192,!Eh(e)));)e=Qr(e)}function V0(n,e){if(Fs(n))throw new it(911,!1);n[br]===null&&(n[br]=[]),n[br].push(e)}function cS(n,e){if(n[br]===null)return;let t=n[br].indexOf(e);t!==-1&&n[br].splice(t,1)}function Qr(n){let e=n[bn];return Ki(e)?e[bn]:e}function wh(n){return n[kl]??=[]}function Th(n){return n.cleanup??=[]}function uS(n,e,t,i){let r=wh(e);r.push(t),n.firstCreatePass&&Th(n).push(i,r.length-1)}var Je={lFrame:Y0(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Nf=!1;function dS(){return Je.lFrame.elementDepthCount}function fS(){Je.lFrame.elementDepthCount++}function hS(){Je.lFrame.elementDepthCount--}function H0(){return Je.bindingsEnabled}function pS(){return Je.skipHydrationRootTNode!==null}function mS(n){return Je.skipHydrationRootTNode===n}function gS(){Je.skipHydrationRootTNode=null}function gt(){return Je.lFrame.lView}function In(){return Je.lFrame.tView}function Me(n){return Je.lFrame.contextLView=n,n[en]}function Ee(n){return Je.lFrame.contextLView=null,n}function Qi(){let n=z0();for(;n!==null&&n.type===64;)n=n.parent;return n}function z0(){return Je.lFrame.currentTNode}function yS(){let n=Je.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function Os(n,e){let t=Je.lFrame;t.currentTNode=n,t.isParent=e}function G0(){return Je.lFrame.isParent}function _S(){Je.lFrame.isParent=!1}function W0(){return Je.lFrame.contextLView}function j0(){return Nf}function Vl(n){let e=Nf;return Nf=n,e}function vS(){return Je.lFrame.bindingIndex}function xS(n){return Je.lFrame.bindingIndex=n}function ta(){return Je.lFrame.bindingIndex++}function Ch(n){let e=Je.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function bS(){return Je.lFrame.inI18n}function SS(n,e){let t=Je.lFrame;t.bindingIndex=t.bindingRootIndex=n,Pf(e)}function MS(){return Je.lFrame.currentDirectiveIndex}function Pf(n){Je.lFrame.currentDirectiveIndex=n}function ES(n){let e=Je.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function $0(){return Je.lFrame.currentQueryIndex}function Dh(n){Je.lFrame.currentQueryIndex=n}function wS(n){let e=n[je];return e.type===2?e.declTNode:e.type===1?n[pi]:null}function q0(n,e,t){if(t&nt.SkipSelf){let r=e,s=n;for(;r=r.parent,r===null&&!(t&nt.Host);)if(r=wS(s),r===null||(s=s[Ls],r.type&10))break;if(r===null)return!1;e=r,n=s}let i=Je.lFrame=X0();return i.currentTNode=e,i.lView=n,!0}function Ih(n){let e=X0(),t=n[je];Je.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function X0(){let n=Je.lFrame,e=n===null?null:n.child;return e===null?Y0(n):e}function Y0(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function Z0(){let n=Je.lFrame;return Je.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var J0=Z0;function Ah(){let n=Z0();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function TS(n){return(Je.lFrame.contextLView=lS(n,Je.lFrame.contextLView))[en]}function Fi(){return Je.lFrame.selectedIndex}function es(n){Je.lFrame.selectedIndex=n}function K0(){let n=Je.lFrame;return Mh(n.tView,n.selectedIndex)}function Sn(){Je.lFrame.currentNamespace=L0}function Q0(){return Je.lFrame.currentNamespace}var ey=!0;function Rh(){return ey}function Nh(n){ey=n}function CS(n,e,t){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:s}=e.type.prototype;if(i){let o=tS(e);(t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o)}r&&(t.preOrderHooks??=[]).push(0-n,r),s&&((t.preOrderHooks??=[]).push(n,s),(t.preOrderCheckHooks??=[]).push(n,s))}function ty(n,e){for(let t=e.directiveStart,i=e.directiveEnd;t<i;t++){let s=n.data[t].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:u}=s;o&&(n.contentHooks??=[]).push(-t,o),a&&((n.contentHooks??=[]).push(t,a),(n.contentCheckHooks??=[]).push(t,a)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),u!=null&&(n.destroyHooks??=[]).push(t,u)}}function Cl(n,e,t){ny(n,e,3,t)}function Dl(n,e,t,i){(n[Ge]&3)===t&&ny(n,e,t,i)}function mf(n,e){let t=n[Ge];(t&3)===e&&(t&=16383,t+=1,n[Ge]=t)}function ny(n,e,t,i){let r=i!==void 0?n[Ms]&65535:0,s=i??-1,o=e.length-1,a=0;for(let l=r;l<o;l++)if(typeof e[l+1]=="number"){if(a=e[l],i!=null&&a>=i)break}else e[l]<0&&(n[Ms]+=65536),(a<s||s==-1)&&(DS(n,t,e,l),n[Ms]=(n[Ms]&4294901760)+l+2),l++}function kg(n,e){Lt(4,n,e);let t=Ze(null);try{e.call(n)}finally{Ze(t),Lt(5,n,e)}}function DS(n,e,t,i){let r=t[i]<0,s=t[i+1],o=r?-t[i]:t[i],a=n[o];r?n[Ge]>>14<n[Ms]>>16&&(n[Ge]&3)===e&&(n[Ge]+=16384,kg(a,s)):kg(a,s)}var ws=-1,Wo=class{factory;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,i){this.factory=e,this.canSeeViewProviders=t,this.injectImpl=i}};function IS(n){return(n.flags&8)!==0}function AS(n){return(n.flags&16)!==0}function RS(n,e,t){let i=0;for(;i<t.length;){let r=t[i];if(typeof r=="number"){if(r!==0)break;i++;let s=t[i++],o=t[i++],a=t[i++];n.setAttribute(e,o,a,s)}else{let s=r,o=t[++i];PS(s)?n.setProperty(e,s,o):n.setAttribute(e,s,o),i++}}return i}function NS(n){return n===3||n===4||n===6}function PS(n){return n.charCodeAt(0)===64}function Ph(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let i=0;i<e.length;i++){let r=e[i];typeof r=="number"?t=r:t===0||(t===-1||t===2?Ug(n,t,r,null,e[++i]):Ug(n,t,r,null,null))}}return n}function Ug(n,e,t,i,r){let s=0,o=n.length;if(e===-1)o=-1;else for(;s<n.length;){let a=n[s++];if(typeof a=="number"){if(a===e){o=-1;break}else if(a>e){o=s-1;break}}}for(;s<n.length;){let a=n[s];if(typeof a=="number")break;if(a===t){r!==null&&(n[s+1]=r);return}s++,r!==null&&s++}o!==-1&&(n.splice(o,0,e),s=o+1),n.splice(s++,0,t),r!==null&&n.splice(s++,0,r)}function iy(n){return n!==ws}function Hl(n){return n&32767}function LS(n){return n>>16}function zl(n,e){let t=LS(n),i=e;for(;t>0;)i=i[Ls],t--;return i}var Lf=!0;function Bg(n){let e=Lf;return Lf=n,e}var FS=256,ry=FS-1,sy=5,OS=0,Ii={};function kS(n,e,t){let i;typeof t=="string"?i=t.charCodeAt(0)||0:t.hasOwnProperty(Uo)&&(i=t[Uo]),i==null&&(i=t[Uo]=OS++);let r=i&ry,s=1<<r;e.data[n+(r>>sy)]|=s}function oy(n,e){let t=ay(n,e);if(t!==-1)return t;let i=e[je];i.firstCreatePass&&(n.injectorIndex=e.length,gf(i.data,n),gf(e,null),gf(i.blueprint,null));let r=Lh(n,e),s=n.injectorIndex;if(iy(r)){let o=Hl(r),a=zl(r,e),l=a[je].data;for(let c=0;c<8;c++)e[s+c]=a[o+c]|l[o+c]}return e[s+8]=r,s}function gf(n,e){n.push(0,0,0,0,0,0,0,0,e)}function ay(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function Lh(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,i=null,r=e;for(;r!==null;){if(i=fy(r),i===null)return ws;if(t++,r=r[Ls],i.injectorIndex!==-1)return i.injectorIndex|t<<16}return ws}function US(n,e,t){kS(n,e,t)}function ly(n,e,t){if(t&nt.Optional||n!==void 0)return n;yh(e,"NodeInjector")}function cy(n,e,t,i){if(t&nt.Optional&&i===void 0&&(i=null),(t&(nt.Self|nt.Host))===0){let r=n[Ds],s=Kn(void 0);try{return r?r.get(e,i,t&nt.Optional):v0(e,i,t&nt.Optional)}finally{Kn(s)}}return ly(i,e,t)}function uy(n,e,t,i=nt.Default,r){if(n!==null){if(e[Ge]&2048&&!(i&nt.Self)){let o=zS(n,e,t,i,Ii);if(o!==Ii)return o}let s=dy(n,e,t,i,Ii);if(s!==Ii)return s}return cy(e,t,i,r)}function dy(n,e,t,i,r){let s=VS(t);if(typeof s=="function"){if(!q0(e,n,i))return i&nt.Host?ly(r,t,i):cy(e,t,i,r);try{let o;if(o=s(i),o==null&&!(i&nt.Optional))yh(t);else return o}finally{J0()}}else if(typeof s=="number"){let o=null,a=ay(n,e),l=ws,c=i&nt.Host?e[Ai][pi]:null;for((a===-1||i&nt.SkipSelf)&&(l=a===-1?Lh(n,e):e[a+8],l===ws||!Hg(i,!1)?a=-1:(o=e[je],a=Hl(l),e=zl(l,e)));a!==-1;){let u=e[je];if(Vg(s,a,u.data)){let d=BS(a,e,t,o,i,c);if(d!==Ii)return d}l=e[a+8],l!==ws&&Hg(i,e[je].data[a+8]===c)&&Vg(s,a,e)?(o=u,a=Hl(l),e=zl(l,e)):a=-1}}return r}function BS(n,e,t,i,r,s){let o=e[je],a=o.data[n+8],l=i==null?Qo(a)&&Lf:i!=o&&(a.type&3)!==0,c=r&nt.Host&&s===a,u=Il(a,o,t,l,c);return u!==null?Gl(e,o,u,a,r):Ii}function Il(n,e,t,i,r){let s=n.providerIndexes,o=e.data,a=s&1048575,l=n.directiveStart,c=n.directiveEnd,u=s>>20,d=i?a:a+u,h=r?a+u:c;for(let f=d;f<h;f++){let p=o[f];if(f<l&&t===p||f>=l&&p.type===t)return f}if(r){let f=o[l];if(f&&is(f)&&f.type===t)return l}return null}function Gl(n,e,t,i,r){let s=n[t],o=e.data;if(s instanceof Wo){let a=s;a.resolving&&y0(Tb(o[t]));let l=Bg(a.canSeeViewProviders);a.resolving=!0;let c,u=a.injectImpl?Kn(a.injectImpl):null,d=q0(n,i,nt.Default);try{s=n[t]=a.factory(void 0,r,o,n,i),e.firstCreatePass&&t>=i.directiveStart&&CS(t,o[t],e)}finally{u!==null&&Kn(u),Bg(l),a.resolving=!1,J0()}}return s}function VS(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=n.hasOwnProperty(Uo)?n[Uo]:void 0;return typeof e=="number"?e>=0?e&ry:HS:e}function Vg(n,e,t){let i=1<<n;return!!(t[e+(n>>sy)]&i)}function Hg(n,e){return!(n&nt.Self)&&!(n&nt.Host&&e)}var Yr=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,i){return uy(this._tNode,this._lView,e,nc(i),t)}};function HS(){return new Yr(Qi(),gt())}function zS(n,e,t,i,r){let s=n,o=e;for(;s!==null&&o!==null&&o[Ge]&2048&&!Bl(o);){let a=dy(s,o,t,i|nt.Self,Ii);if(a!==Ii)return a;let l=s.parent;if(!l){let c=o[D0];if(c){let u=c.get(t,Ii,i);if(u!==Ii)return u}l=fy(o),o=o[Ls]}s=l}return r}function fy(n){let e=n[je],t=e.type;return t===2?e.declTNode:t===1?n[pi]:null}function zg(n,e=null,t=null,i){let r=GS(n,e,t,i);return r.resolveInjectorInitializers(),r}function GS(n,e=null,t=null,i,r=new Set){let s=[t||Vn,Gb(n)];return i=i||(typeof n=="object"?void 0:Qn(n)),new Ho(s,e||bh(),i||null,r)}var Rs=class n{static THROW_IF_NOT_FOUND=qr;static NULL=new Ol;static create(e,t){if(Array.isArray(e))return zg({name:""},t,e,"");{let i=e.name??"";return zg({name:i},e.parent,e.providers,i)}}static \u0275prov=Gt({token:n,providedIn:"any",factory:()=>Dt(b0)});static __NG_ELEMENT_ID__=-1};var WS=new mt("");WS.__NG_ELEMENT_ID__=n=>{let e=Qi();if(e===null)throw new it(204,!1);if(e.type&2)return e.value;if(n&nt.Optional)return null;throw new it(204,!1)};var hy=!1,oc=(()=>{class n{static __NG_ELEMENT_ID__=jS;static __NG_ENV_ID__=t=>t}return n})(),Wl=class extends oc{_lView;constructor(e){super(),this._lView=e}onDestroy(e){let t=this._lView;return Fs(t)?(e(),()=>{}):(V0(t,e),()=>cS(t,e))}};function jS(){return new Wl(gt())}var ts=class{},Fh=new mt("",{providedIn:"root",factory:()=>!1});var py=new mt(""),Oh=new mt(""),ac=(()=>{class n{taskId=0;pendingTasks=new Set;get _hasPendingTasks(){return this.hasPendingTasks.value}hasPendingTasks=new Lo(!1);add(){this._hasPendingTasks||this.hasPendingTasks.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.pendingTasks.size===0&&this._hasPendingTasks&&this.hasPendingTasks.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this._hasPendingTasks&&this.hasPendingTasks.next(!1)}static \u0275prov=Gt({token:n,providedIn:"root",factory:()=>new n})}return n})();var Ff=class extends vr{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,C0()&&(this.destroyRef=tt(oc,{optional:!0})??void 0,this.pendingTasks=tt(ac,{optional:!0})??void 0)}emit(e){let t=Ze(null);try{super.next(e)}finally{Ze(t)}}subscribe(e,t,i){let r=e,s=t||(()=>null),o=i;if(e&&typeof e=="object"){let l=e;r=l.next?.bind(l),s=l.error?.bind(l),o=l.complete?.bind(l)}this.__isAsync&&(s=this.wrapInTimeout(s),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let a=super.subscribe({next:r,error:s,complete:o});return e instanceof Cn&&e.add(a),a}wrapInTimeout(e){return t=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},xr=Ff;function jo(...n){}function my(n){let e,t;function i(){n=jo;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),i()})),()=>i()}function Gg(n){return queueMicrotask(()=>n()),()=>{n=jo}}var kh="isAngularZone",jl=kh+"_ID",$S=0,xn=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new xr(!1);onMicrotaskEmpty=new xr(!1);onStable=new xr(!1);onError=new xr(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:s=hy}=e;if(typeof Zone>"u")throw new it(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=s,YS(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(kh)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new it(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new it(909,!1)}run(e,t,i){return this._inner.run(e,t,i)}runTask(e,t,i,r){let s=this._inner,o=s.scheduleEventTask("NgZoneEvent: "+r,e,qS,jo,jo);try{return s.runTask(o,t,i)}finally{s.cancelTask(o)}}runGuarded(e,t,i){return this._inner.runGuarded(e,t,i)}runOutsideAngular(e){return this._outer.run(e)}},qS={};function Uh(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function XS(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){my(()=>{n.callbackScheduled=!1,Of(n),n.isCheckStableRunning=!0,Uh(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),Of(n)}function YS(n){let e=()=>{XS(n)},t=$S++;n._inner=n._inner.fork({name:"angular",properties:{[kh]:!0,[jl]:t,[jl+t]:!0},onInvokeTask:(i,r,s,o,a,l)=>{if(ZS(l))return i.invokeTask(s,o,a,l);try{return Wg(n),i.invokeTask(s,o,a,l)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),jg(n)}},onInvoke:(i,r,s,o,a,l,c)=>{try{return Wg(n),i.invoke(s,o,a,l,c)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!JS(l)&&e(),jg(n)}},onHasTask:(i,r,s,o)=>{i.hasTask(s,o),r===s&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,Of(n),Uh(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(i,r,s,o)=>(i.handleError(s,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function Of(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function Wg(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function jg(n){n._nesting--,Uh(n)}var $l=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new xr;onMicrotaskEmpty=new xr;onStable=new xr;onError=new xr;run(e,t,i){return e.apply(t,i)}runGuarded(e,t,i){return e.apply(t,i)}runOutsideAngular(e){return e()}runTask(e,t,i,r){return e.apply(t,i)}};function ZS(n){return gy(n,"__ignore_ng_zone__")}function JS(n){return gy(n,"__scheduler_tick__")}function gy(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Ni=class{_console=console;handleError(e){this._console.error("ERROR",e)}},KS=new mt("",{providedIn:"root",factory:()=>{let n=tt(xn),e=tt(Ni);return t=>n.runOutsideAngular(()=>e.handleError(t))}}),kf=class{destroyed=!1;listeners=null;errorHandler=tt(Ni,{optional:!0});destroyRef=tt(oc);constructor(){this.destroyRef.onDestroy(()=>{this.destroyed=!0,this.listeners=null})}subscribe(e){if(this.destroyed)throw new it(953,!1);return(this.listeners??=[]).push(e),{unsubscribe:()=>{let t=this.listeners?.indexOf(e);t!==void 0&&t!==-1&&this.listeners?.splice(t,1)}}}emit(e){if(this.destroyed){console.warn(d0(953,!1));return}if(this.listeners===null)return;let t=Ze(null);try{for(let i of this.listeners)try{i(e)}catch(r){this.errorHandler?.handleError(r)}}finally{Ze(t)}}};function lc(n){return new kf}function QS(){return ks(Qi(),gt())}function ks(n,e){return new na(Li(n,e))}var na=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=QS}return n})();function eM(n){return n instanceof na?n.nativeElement:n}function yt(n,e){let t=Jd(n,e?.equal),i=t[Di];return t.set=r=>_l(i,r),t.update=r=>Kd(i,r),t.asReadonly=tM.bind(t),t}function tM(){let n=this[Di];if(n.readonlyFn===void 0){let e=()=>this();e[Di]=n,n.readonlyFn=e}return n.readonlyFn}function nM(){return this._results[Symbol.iterator]()}var Uf=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new vr}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let i=kb(e);(this._changesDetected=!Ob(this._results,i,t))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=nM};function yy(n){return(n.flags&128)===128}var _y=(function(n){return n[n.OnPush=0]="OnPush",n[n.Default=1]="Default",n})(_y||{}),vy=new Map,iM=0;function rM(){return iM++}function sM(n){vy.set(n[rc],n)}function Bf(n){vy.delete(n[rc])}var $g="__ngContext__";function ia(n,e){Xr(e)?(n[$g]=e[rc],sM(e)):n[$g]=e}function xy(n){return Sy(n[Go])}function by(n){return Sy(n[hi])}function Sy(n){for(;n!==null&&!Ki(n);)n=n[hi];return n}var Vf;function My(n){Vf=n}function oM(){if(Vf!==void 0)return Vf;if(typeof document<"u")return document;throw new it(210,!1)}var Bh=new mt("",{providedIn:"root",factory:()=>aM}),aM="ng",Vh=new mt(""),ra=new mt("",{providedIn:"platform",factory:()=>"unknown"});var Hh=new mt("",{providedIn:"root",factory:()=>oM().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var lM="h",cM="b";var Ey=!1,uM=new mt("",{providedIn:"root",factory:()=>Ey});var wy=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(wy||{}),cc=new mt(""),qg=new Set;function sa(n){qg.has(n)||(qg.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var Ty=(()=>{class n{view;node;constructor(t,i){this.view=t,this.node=i}static __NG_ELEMENT_ID__=dM}return n})();function dM(){return new Ty(gt(),Qi())}var fM=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=Gt({token:n,providedIn:"root",factory:()=>new n})}return n})();var hM=(n,e,t,i)=>{};function pM(n,e,t,i){hM(n,e,t,i)}var mM=()=>null;function Cy(n,e,t=!1){return mM(n,e,t)}function Dy(n,e){let t=n.contentQueries;if(t!==null){let i=Ze(null);try{for(let r=0;r<t.length;r+=2){let s=t[r],o=t[r+1];if(o!==-1){let a=n.data[o];Dh(s),a.contentQueries(2,e[o],o)}}}finally{Ze(i)}}}function Hf(n,e,t){Dh(0);let i=Ze(null);try{e(n,t)}finally{Ze(i)}}function Iy(n,e,t){if(A0(e)){let i=Ze(null);try{let r=e.directiveStart,s=e.directiveEnd;for(let o=r;o<s;o++){let a=n.data[o];if(a.contentQueries){let l=t[o];a.contentQueries(1,l,o)}}}finally{Ze(i)}}}var Pi=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n})(Pi||{});var ql=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${u0})`}};function zh(n){return n instanceof ql?n.changingThisBreaksApplicationSecurity:n}function gM(n,e){let t=yM(n);if(t!=null&&t!==e){if(t==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${t} (see ${u0})`)}return t===e}function yM(n){return n instanceof ql&&n.getTypeName()||null}var _M=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function vM(n){return n=String(n),n.match(_M)?n:"unsafe:"+n}function xM(n,e){return n.createText(e)}function bM(n,e,t){n.setValue(e,t)}function Ay(n,e,t){return n.createElement(e,t)}function Xl(n,e,t,i,r){n.insertBefore(e,t,i,r)}function Ry(n,e,t){n.appendChild(e,t)}function Xg(n,e,t,i,r){i!==null?Xl(n,e,t,i,r):Ry(n,e,t)}function SM(n,e,t){n.removeChild(null,e,t)}function MM(n,e,t){n.setAttribute(e,"style",t)}function EM(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function Ny(n,e,t){let{mergedAttrs:i,classes:r,styles:s}=t;i!==null&&RS(n,e,i),r!==null&&EM(n,e,r),s!==null&&MM(n,e,s)}var Py=(function(n){return n[n.NONE=0]="NONE",n[n.HTML=1]="HTML",n[n.STYLE=2]="STYLE",n[n.SCRIPT=3]="SCRIPT",n[n.URL=4]="URL",n[n.RESOURCE_URL=5]="RESOURCE_URL",n[n.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",n})(Py||{});function er(n){let e=TM();return e?e.sanitize(Py.URL,n)||"":gM(n,"URL")?zh(n):vM(Ts(n))}function wM(n){if(n.toLowerCase().startsWith("on"))throw new it(306,!1)}function TM(){let n=gt();return n&&n[Xi].sanitizer}function uc(n){return n.ownerDocument.defaultView}function CM(n,e,t){let i=n.length;for(;;){let r=n.indexOf(e,t);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let s=e.length;if(r+s===i||n.charCodeAt(r+s)<=32)return r}t=r+1}}var Ly="ng-template";function DM(n,e,t,i){let r=0;if(i){for(;r<e.length&&typeof e[r]=="string";r+=2)if(e[r]==="class"&&CM(e[r+1].toLowerCase(),t,0)!==-1)return!0}else if(Gh(n))return!1;if(r=e.indexOf(1,r),r>-1){let s;for(;++r<e.length&&typeof(s=e[r])=="string";)if(s.toLowerCase()===t)return!0}return!1}function Gh(n){return n.type===4&&n.value!==Ly}function IM(n,e,t){let i=n.type===4&&!t?Ly:n.value;return e===i}function AM(n,e,t){let i=4,r=n.attrs,s=r!==null?PM(r):0,o=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!o&&!ui(i)&&!ui(l))return!1;if(o&&ui(l))continue;o=!1,i=l|i&1;continue}if(!o)if(i&4){if(i=2|i&1,l!==""&&!IM(n,l,t)||l===""&&e.length===1){if(ui(i))return!1;o=!0}}else if(i&8){if(r===null||!DM(n,r,l,t)){if(ui(i))return!1;o=!0}}else{let c=e[++a],u=RM(l,r,Gh(n),t);if(u===-1){if(ui(i))return!1;o=!0;continue}if(c!==""){let d;if(u>s?d="":d=r[u+1].toLowerCase(),i&2&&c!==d){if(ui(i))return!1;o=!0}}}}return ui(i)||o}function ui(n){return(n&1)===0}function RM(n,e,t,i){if(e===null)return-1;let r=0;if(i||!t){let s=!1;for(;r<e.length;){let o=e[r];if(o===n)return r;if(o===3||o===6)s=!0;else if(o===1||o===2){let a=e[++r];for(;typeof a=="string";)a=e[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=s?1:2}return-1}else return LM(e,n)}function NM(n,e,t=!1){for(let i=0;i<e.length;i++)if(AM(n,e[i],t))return!0;return!1}function PM(n){for(let e=0;e<n.length;e++){let t=n[e];if(NS(t))return e}return n.length}function LM(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let i=n[t];if(typeof i=="number")return-1;if(i===e)return t;t++}return-1}function Yg(n,e){return n?":not("+e.trim()+")":e}function FM(n){let e=n[0],t=1,i=2,r="",s=!1;for(;t<n.length;){let o=n[t];if(typeof o=="string")if(i&2){let a=n[++t];r+="["+o+(a.length>0?'="'+a+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!ui(o)&&(e+=Yg(s,r),r=""),i=o,s=s||!ui(i);t++}return r!==""&&(e+=Yg(s,r)),e}function OM(n){return n.map(FM).join(",")}function kM(n){let e=[],t=[],i=1,r=2;for(;i<n.length;){let s=n[i];if(typeof s=="string")r===2?s!==""&&e.push(s,n[++i]):r===8&&t.push(s);else{if(!ui(r))break;r=s}i++}return t.length&&e.push(1,...t),e}var mi={};function Wh(n,e,t,i,r,s,o,a,l,c,u){let d=Dn+i,h=d+r,f=UM(d,h),p=typeof c=="function"?c():c;return f[je]={type:n,blueprint:f,template:t,queries:null,viewQuery:a,declTNode:e,data:f.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:h,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof s=="function"?s():s,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:l,consts:p,incompleteFirstPass:!1,ssrId:u}}function UM(n,e){let t=[];for(let i=0;i<e;i++)t.push(i<n?null:mi);return t}function BM(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=Wh(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function jh(n,e,t,i,r,s,o,a,l,c,u){let d=e.blueprint.slice();return d[Ji]=r,d[Ge]=i|4|128|8|64|1024,(c!==null||n&&n[Ge]&2048)&&(d[Ge]|=2048),U0(d),d[bn]=d[Ls]=n,d[en]=t,d[Xi]=o||n&&n[Xi],d[gn]=a||n&&n[gn],d[Ds]=l||n&&n[Ds]||null,d[pi]=s,d[rc]=rM(),d[zo]=u,d[D0]=c,d[Ai]=e.type==2?n[Ai]:d,d}function VM(n,e,t){let i=Li(e,n),r=BM(t),s=n[Xi].rendererFactory,o=$h(n,jh(n,r,null,Fy(t),i,e,null,s.createRenderer(i,t),null,null,null));return n[e.index]=o}function Fy(n){let e=16;return n.signals?e=4096:n.onPush&&(e=64),e}function Oy(n,e,t,i){if(t===0)return-1;let r=e.length;for(let s=0;s<t;s++)e.push(i),n.blueprint.push(i),n.data.push(null);return r}function $h(n,e){return n[Go]?n[Fg][hi]=e:n[Go]=e,n[Fg]=e,e}function F(n=1){ky(In(),gt(),Fi()+n,!1)}function ky(n,e,t,i){if(!i)if((e[Ge]&3)===3){let s=n.preOrderCheckHooks;s!==null&&Cl(e,s,t)}else{let s=n.preOrderHooks;s!==null&&Dl(e,s,0,t)}es(t)}var dc=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(dc||{});function zf(n,e,t,i){let r=Ze(null);try{let[s,o,a]=n.inputs[t],l=null;(o&dc.SignalBased)!==0&&(l=e[s][Di]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):a!==null&&(i=a.call(e,i)),n.setInput!==null?n.setInput(e,l,i,t,s):R0(e,l,s,i)}finally{Ze(r)}}function Uy(n,e,t,i,r){let s=Fi(),o=i&2;try{es(-1),o&&e.length>Dn&&ky(n,e,Dn,!1),Lt(o?2:0,r),t(i,r)}finally{es(s),Lt(o?3:1,r)}}function qh(n,e,t){qM(n,e,t),(t.flags&64)===64&&XM(n,e,t)}function By(n,e,t=Li){let i=e.localNames;if(i!==null){let r=e.index+1;for(let s=0;s<i.length;s+=2){let o=i[s+1],a=o===-1?t(e,n):n[o];n[r++]=a}}}function HM(n,e,t,i){let s=i.get(uM,Ey)||t===Pi.ShadowDom,o=n.selectRootElement(e,s);if(o?.tagName?.toLowerCase()==="script")throw new it(905,!1);return zM(o),o}function zM(n){GM(n)}var GM=()=>null;function WM(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function jM(n,e,t,i,r,s,o,a){if(!a&&Xh(e,n,t,i,r)){Qo(e)&&$M(t,e.index);return}if(e.type&3){let l=Li(e,t);i=WM(i),r=o!=null?o(r,e.value||"",i):r,s.setProperty(l,i,r)}else e.type&12}function $M(n,e){let t=Mr(e,n);t[Ge]&16||(t[Ge]|=64)}function qM(n,e,t){let i=t.directiveStart,r=t.directiveEnd;Qo(t)&&VM(e,t,n.data[i+t.componentOffset]),n.firstCreatePass||oy(t,e);let s=t.initialInputs;for(let o=i;o<r;o++){let a=n.data[o],l=Gl(e,n,o,t);if(ia(l,e),s!==null&&KM(e,o-i,l,a,t,s),is(a)){let c=Mr(t.index,e);c[en]=Gl(e,n,o,t)}}}function XM(n,e,t){let i=t.directiveStart,r=t.directiveEnd,s=t.index,o=MS();try{es(s);for(let a=i;a<r;a++){let l=n.data[a],c=e[a];Pf(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&YM(l,c)}}finally{es(-1),Pf(o)}}function YM(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function Vy(n,e){let t=n.directiveRegistry,i=null;if(t)for(let r=0;r<t.length;r++){let s=t[r];NM(e,s.selectors,!1)&&(i??=[],is(s)?i.unshift(s):i.push(s))}return i}function ZM(n,e,t,i,r,s){e[je].firstUpdatePass&&wM(t);let o=Li(n,e);JM(e[gn],o,s,n.value,t,i,r)}function JM(n,e,t,i,r,s,o){if(s==null)n.removeAttribute(e,r,t);else{let a=o==null?Ts(s):o(s,i||"",r);n.setAttribute(e,r,a,t)}}function KM(n,e,t,i,r,s){let o=s[e];if(o!==null)for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];zf(i,t,l,c)}}function QM(n,e){let t=n[Ds],i=t?t.get(Ni,null):null;i&&i.handleError(e)}function Xh(n,e,t,i,r){let s=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],a=!1;if(o)for(let l=0;l<o.length;l+=2){let c=o[l],u=o[l+1],d=e.data[c];zf(d,t[c],u,r),a=!0}if(s)for(let l of s){let c=t[l],u=e.data[l];zf(u,c,i,r),a=!0}return a}function eE(n,e){let t=Mr(e,n),i=t[je];tE(i,t);let r=t[Ji];r!==null&&t[zo]===null&&(t[zo]=Cy(r,t[Ds])),Lt(18),Yh(i,t,t[en]),Lt(19,t[en])}function tE(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function Yh(n,e,t){Ih(e);try{let i=n.viewQuery;i!==null&&Hf(1,i,t);let r=n.template;r!==null&&Uy(n,e,r,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[Yi]?.finishViewCreation(n),n.staticContentQueries&&Dy(n,e),n.staticViewQueries&&Hf(2,n.viewQuery,t);let s=n.components;s!==null&&nE(e,s)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{e[Ge]&=-5,Ah()}}function nE(n,e){for(let t=0;t<e.length;t++)eE(n,e[t])}function fc(n,e,t,i){let r=Ze(null);try{let s=e.tView,a=n[Ge]&4096?4096:16,l=jh(n,s,t,a,null,e,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=n[e.index];l[Zr]=c;let u=n[Yi];return u!==null&&(l[Yi]=u.createEmbeddedView(s)),Yh(s,l,t),l}finally{Ze(r)}}function $o(n,e){return!e||e.firstChild===null||yy(n)}var iE;function Zh(n,e){return iE(n,e)}var Er=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(Er||{});function Hy(n){return(n.flags&32)===32}function Es(n,e,t,i,r){if(i!=null){let s,o=!1;Ki(i)?s=i:Xr(i)&&(o=!0,i=i[Ji]);let a=Ri(i);n===0&&t!==null?r==null?Ry(e,t,a):Xl(e,t,a,r||null,!0):n===1&&t!==null?Xl(e,t,a,r||null,!0):n===2?SM(e,a,o):n===3&&e.destroyNode(a),s!=null&&mE(e,n,s,t,r)}}function rE(n,e){zy(n,e),e[Ji]=null,e[pi]=null}function sE(n,e,t,i,r,s){i[Ji]=r,i[pi]=e,pc(n,i,t,1,r,s)}function zy(n,e){e[Xi].changeDetectionScheduler?.notify(9),pc(n,e,e[gn],2,null,null)}function oE(n){let e=n[Go];if(!e)return yf(n[je],n);for(;e;){let t=null;if(Xr(e))t=e[Go];else{let i=e[vn];i&&(t=i)}if(!t){for(;e&&!e[hi]&&e!==n;)Xr(e)&&yf(e[je],e),e=e[bn];e===null&&(e=n),Xr(e)&&yf(e[je],e),t=e&&e[hi]}e=t}}function Jh(n,e){let t=n[Is],i=t.indexOf(e);t.splice(i,1)}function hc(n,e){if(Fs(e))return;let t=e[gn];t.destroyNode&&pc(n,e,t,3,null,null),oE(e)}function yf(n,e){if(Fs(e))return;let t=Ze(null);try{e[Ge]&=-129,e[Ge]|=256,e[ei]&&Ro(e[ei]),lE(n,e),aE(n,e),e[je].type===1&&e[gn].destroy();let i=e[Zr];if(i!==null&&Ki(e[bn])){i!==e[bn]&&Jh(i,e);let r=e[Yi];r!==null&&r.detachView(n)}Bf(e)}finally{Ze(t)}}function aE(n,e){let t=n.cleanup,i=e[kl];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]=="string"){let a=t[o+3];a>=0?i[a]():i[-a].unsubscribe(),o+=2}else{let a=i[t[o+1]];t[o].call(a)}i!==null&&(e[kl]=null);let r=e[br];if(r!==null){e[br]=null;for(let o=0;o<r.length;o++){let a=r[o];a()}}let s=e[Jr];if(s!==null){e[Jr]=null;for(let o of s)o.destroy()}}function lE(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let i=0;i<t.length;i+=2){let r=e[t[i]];if(!(r instanceof Wo)){let s=t[i+1];if(Array.isArray(s))for(let o=0;o<s.length;o+=2){let a=r[s[o]],l=s[o+1];Lt(4,a,l);try{l.call(a)}finally{Lt(5,a,l)}}else{Lt(4,r,s);try{s.call(r)}finally{Lt(5,r,s)}}}}}function cE(n,e,t){return uE(n,e.parent,t)}function uE(n,e,t){let i=e;for(;i!==null&&i.type&168;)e=i,i=e.parent;if(i===null)return t[Ji];if(Qo(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===Pi.None||r===Pi.Emulated)return null}return Li(i,t)}function dE(n,e,t){return hE(n,e,t)}function fE(n,e,t){return n.type&40?Li(n,t):null}var hE=fE,Zg;function Kh(n,e,t,i){let r=cE(n,i,e),s=e[gn],o=i.parent||e[pi],a=dE(o,i,e);if(r!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)Xg(s,r,t[l],a,!1);else Xg(s,r,t,a,!1);Zg!==void 0&&Zg(s,i,e,t,r)}function ko(n,e){if(e!==null){let t=e.type;if(t&3)return Li(e,n);if(t&4)return Gf(-1,n[e.index]);if(t&8){let i=e.child;if(i!==null)return ko(n,i);{let r=n[e.index];return Ki(r)?Gf(-1,r):Ri(r)}}else{if(t&128)return ko(n,e.next);if(t&32)return Zh(e,n)()||Ri(n[e.index]);{let i=Gy(n,e);if(i!==null){if(Array.isArray(i))return i[0];let r=Qr(n[Ai]);return ko(r,i)}else return ko(n,e.next)}}}return null}function Gy(n,e){if(e!==null){let i=n[Ai][pi],r=e.projection;return i.projection[r]}return null}function Gf(n,e){let t=vn+n+1;if(t<e.length){let i=e[t],r=i[je].firstChild;if(r!==null)return ko(i,r)}return e[Kr]}function Qh(n,e,t,i,r,s,o){for(;t!=null;){if(t.type===128){t=t.next;continue}let a=i[t.index],l=t.type;if(o&&e===0&&(a&&ia(Ri(a),i),t.flags|=2),!Hy(t))if(l&8)Qh(n,e,t.child,i,r,s,!1),Es(e,n,r,a,s);else if(l&32){let c=Zh(t,i),u;for(;u=c();)Es(e,n,r,u,s);Es(e,n,r,a,s)}else l&16?pE(n,e,i,t,r,s):Es(e,n,r,a,s);t=o?t.projectionNext:t.next}}function pc(n,e,t,i,r,s){Qh(t,i,n.firstChild,e,r,s,!1)}function pE(n,e,t,i,r,s){let o=t[Ai],l=o[pi].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let u=l[c];Es(e,n,r,u,s)}else{let c=l,u=o[bn];yy(i)&&(c.flags|=128),Qh(n,e,c,u,r,s,!0)}}function mE(n,e,t,i,r){let s=t[Kr],o=Ri(t);s!==o&&Es(e,n,i,s,r);for(let a=vn;a<t.length;a++){let l=t[a];pc(l[je],l,n,e,i,s)}}function gE(n,e,t,i,r){if(e)r?n.addClass(t,i):n.removeClass(t,i);else{let s=i.indexOf("-")===-1?void 0:Er.DashCase;r==null?n.removeStyle(t,i,s):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),s|=Er.Important),n.setStyle(t,i,r,s))}}function Yl(n,e,t,i,r=!1){for(;t!==null;){if(t.type===128){t=r?t.projectionNext:t.next;continue}let s=e[t.index];s!==null&&i.push(Ri(s)),Ki(s)&&yE(s,i);let o=t.type;if(o&8)Yl(n,e,t.child,i);else if(o&32){let a=Zh(t,e),l;for(;l=a();)i.push(l)}else if(o&16){let a=Gy(e,t);if(Array.isArray(a))i.push(...a);else{let l=Qr(e[Ai]);Yl(l[je],l,a,i,!0)}}t=r?t.projectionNext:t.next}return i}function yE(n,e){for(let t=vn;t<n.length;t++){let i=n[t],r=i[je].firstChild;r!==null&&Yl(i[je],i,r,e)}n[Kr]!==n[Ji]&&e.push(n[Kr])}function Wy(n){if(n[pf]!==null){for(let e of n[pf])e.impl.addSequence(e);n[pf].length=0}}var jy=[];function _E(n){return n[ei]??vE(n)}function vE(n){let e=jy.pop()??Object.create(bE);return e.lView=n,e}function xE(n){n.lView[ei]!==n&&(n.lView=null,jy.push(n))}var bE=Ot(Ct({},_s),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{ea(n.lView)},consumerOnSignalRead(){this.lView[ei]=this}});function SE(n){let e=n[ei]??Object.create(ME);return e.lView=n,e}var ME=Ot(Ct({},_s),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=Qr(n.lView);for(;e&&!$y(e[je]);)e=Qr(e);e&&B0(e)},consumerOnSignalRead(){this.lView[ei]=this}});function $y(n){return n.type!==2}function qy(n){if(n[Jr]===null)return;let e=!0;for(;e;){let t=!1;for(let i of n[Jr])i.dirty&&(t=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));e=t&&!!(n[Ge]&8192)}}var EE=100;function Xy(n,e=!0,t=0){let r=n[Xi].rendererFactory,s=!1;s||r.begin?.();try{wE(n,t)}catch(o){throw e&&QM(n,o),o}finally{s||r.end?.()}}function wE(n,e){let t=j0();try{Vl(!0),Wf(n,e);let i=0;for(;sc(n);){if(i===EE)throw new it(103,!1);i++,Wf(n,1)}}finally{Vl(t)}}function TE(n,e,t,i){if(Fs(e))return;let r=e[Ge],s=!1,o=!1;Ih(e);let a=!0,l=null,c=null;s||($y(n)?(c=_E(e),l=Ao(c)):jd()===null?(a=!1,c=SE(e),l=Ao(c)):e[ei]&&(Ro(e[ei]),e[ei]=null));try{U0(e),xS(n.bindingStartIndex),t!==null&&Uy(n,e,t,2,i);let u=(r&3)===3;if(!s)if(u){let f=n.preOrderCheckHooks;f!==null&&Cl(e,f,null)}else{let f=n.preOrderHooks;f!==null&&Dl(e,f,0,null),mf(e,0)}if(o||CE(e),qy(e),Yy(e,0),n.contentQueries!==null&&Dy(n,e),!s)if(u){let f=n.contentCheckHooks;f!==null&&Cl(e,f)}else{let f=n.contentHooks;f!==null&&Dl(e,f,1),mf(e,1)}IE(n,e);let d=n.components;d!==null&&Jy(e,d,0);let h=n.viewQuery;if(h!==null&&Hf(2,h,i),!s)if(u){let f=n.viewCheckHooks;f!==null&&Cl(e,f)}else{let f=n.viewHooks;f!==null&&Dl(e,f,2),mf(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[hf]){for(let f of e[hf])f();e[hf]=null}s||(Wy(e),e[Ge]&=-73)}catch(u){throw s||ea(e),u}finally{c!==null&&(pl(c,l),a&&xE(c)),Ah()}}function Yy(n,e){for(let t=xy(n);t!==null;t=by(t))for(let i=vn;i<t.length;i++){let r=t[i];Zy(r,e)}}function CE(n){for(let e=xy(n);e!==null;e=by(e)){if(!(e[Ge]&2))continue;let t=e[Is];for(let i=0;i<t.length;i++){let r=t[i];B0(r)}}}function DE(n,e,t){Lt(18);let i=Mr(e,n);Zy(i,t),Lt(19,i[en])}function Zy(n,e){Eh(n)&&Wf(n,e)}function Wf(n,e){let i=n[je],r=n[Ge],s=n[ei],o=!!(e===0&&r&16);if(o||=!!(r&64&&e===0),o||=!!(r&1024),o||=!!(s?.dirty&&ml(s)),o||=!1,s&&(s.dirty=!1),n[Ge]&=-9217,o)TE(i,n,i.template,n[en]);else if(r&8192){qy(n),Yy(n,1);let a=i.components;a!==null&&Jy(n,a,1),Wy(n)}}function Jy(n,e,t){for(let i=0;i<e.length;i++)DE(n,e[i],t)}function IE(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let i=0;i<t.length;i++){let r=t[i];if(r<0)es(~r);else{let s=r,o=t[++i],a=t[++i];SS(o,s);let l=e[s];Lt(24,l),a(2,l),Lt(25,l)}}}finally{es(-1)}}function ep(n,e){let t=j0()?64:1088;for(n[Xi].changeDetectionScheduler?.notify(e);n;){n[Ge]|=t;let i=Qr(n);if(Bl(n)&&!i)return n;n=i}return null}function Ky(n,e,t,i){return[n,!0,0,e,null,i,null,t,null,null]}function Qy(n,e){let t=vn+e;if(t<n.length)return n[t]}function mc(n,e,t,i=!0){let r=e[je];if(AE(r,e,n,t),i){let o=Gf(t,n),a=e[gn],l=a.parentNode(n[Kr]);l!==null&&sE(r,n[pi],a,e,l,o)}let s=e[zo];s!==null&&s.firstChild!==null&&(s.firstChild=null)}function e_(n,e){let t=qo(n,e);return t!==void 0&&hc(t[je],t),t}function qo(n,e){if(n.length<=vn)return;let t=vn+e,i=n[t];if(i){let r=i[Zr];r!==null&&r!==n&&Jh(r,i),e>0&&(n[t-1][hi]=i[hi]);let s=Ll(n,vn+e);rE(i[je],i);let o=s[Yi];o!==null&&o.detachView(s[je]),i[bn]=null,i[hi]=null,i[Ge]&=-129}return i}function AE(n,e,t,i){let r=vn+i,s=t.length;i>0&&(t[r-1][hi]=e),i<s-vn?(e[hi]=t[r],x0(t,vn+i,e)):(t.push(e),e[hi]=null),e[bn]=t;let o=e[Zr];o!==null&&t!==o&&t_(o,e);let a=e[Yi];a!==null&&a.insertView(n),Rf(e),e[Ge]|=128}function t_(n,e){let t=n[Is],i=e[bn];if(Xr(i))n[Ge]|=2;else{let r=i[bn][Ai];e[Ai]!==r&&(n[Ge]|=2)}t===null?n[Is]=[e]:t.push(e)}var tp=class{_lView;_cdRefInjectingView;notifyErrorHandler;_appRef=null;_attachedToViewContainer=!1;get rootNodes(){let e=this._lView,t=e[je];return Yl(t,e,t.firstChild,[])}constructor(e,t,i=!0){this._lView=e,this._cdRefInjectingView=t,this.notifyErrorHandler=i}get context(){return this._lView[en]}set context(e){this._lView[en]=e}get destroyed(){return Fs(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[bn];if(Ki(e)){let t=e[Ul],i=t?t.indexOf(this):-1;i>-1&&(qo(e,i),Ll(t,i))}this._attachedToViewContainer=!1}hc(this._lView[je],this._lView)}onDestroy(e){V0(this._lView,e)}markForCheck(){ep(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Ge]&=-129}reattach(){Rf(this._lView),this._lView[Ge]|=128}detectChanges(){this._lView[Ge]|=1024,Xy(this._lView,this.notifyErrorHandler)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new it(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=Bl(this._lView),t=this._lView[Zr];t!==null&&!e&&Jh(t,this._lView),zy(this._lView[je],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new it(902,!1);this._appRef=e;let t=Bl(this._lView),i=this._lView[Zr];i!==null&&!t&&t_(i,this._lView),Rf(this._lView)}};var Xo=(()=>{class n{static __NG_ELEMENT_ID__=PE}return n})(),RE=Xo,NE=class extends RE{_declarationLView;_declarationTContainer;elementRef;constructor(e,t,i){super(),this._declarationLView=e,this._declarationTContainer=t,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,t){return this.createEmbeddedViewImpl(e,t)}createEmbeddedViewImpl(e,t,i){let r=fc(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:t,dehydratedView:i});return new tp(r)}};function PE(){return np(Qi(),gt())}function np(n,e){return n.type&4?new NE(e,n,ks(n,e)):null}function gc(n,e,t,i,r){let s=n.data[e];if(s===null)s=LE(n,e,t,i,r),bS()&&(s.flags|=32);else if(s.type&64){s.type=t,s.value=i,s.attrs=r;let o=yS();s.injectorIndex=o===null?-1:o.injectorIndex}return Os(s,!0),s}function LE(n,e,t,i,r){let s=z0(),o=G0(),a=o?s:s&&s.parent,l=n.data[e]=OE(n,a,t,e,i,r);return FE(n,l,s,o),l}function FE(n,e,t,i){n.firstChild===null&&(n.firstChild=e),t!==null&&(i?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function OE(n,e,t,i,r,s){let o=e?e.injectorIndex:-1,a=0;return pS()&&(a|=128),{type:t,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,namespace:Q0(),attrs:s,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var rL=new RegExp(`^(\\d+)*(${cM}|${lM})*(.*)`);var kE=()=>null;function Yo(n,e){return kE(n,e)}var UE=class{},n_=class{},jf=class{resolveComponentFactory(e){throw Error(`No component factory found for ${Qn(e)}.`)}},ip=class{static NULL=new jf},Ns=class{};var BE=(()=>{class n{static \u0275prov=Gt({token:n,providedIn:"root",factory:()=>null})}return n})();var _f={},$f=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,i){i=nc(i);let r=this.injector.get(e,_f,i);return r!==_f||t===_f?r:this.parentInjector.get(e,t,i)}};function Jg(n,e,t){let i=t?n.styles:null,r=t?n.classes:null,s=0;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];if(typeof a=="number")s=a;else if(s==1)r=Mf(r,a);else if(s==2){let l=a,c=e[++o];i=Mf(i,l+": "+c+";")}}t?n.styles=i:n.stylesWithoutHost=i,t?n.classes=r:n.classesWithoutHost=r}function i_(n,e=nt.Default){let t=gt();if(t===null)return Dt(n,e);let i=Qi();return uy(i,t,fi(n),e)}function r_(n,e,t,i,r){let s=i===null?null:{"":-1},o=r(n,t);if(o!==null){let a,l=null,c=null,u=HE(o);u===null?a=o:[a,l,c]=u,WE(n,e,t,a,s,l,c)}s!==null&&i!==null&&VE(t,i,s)}function VE(n,e,t){let i=n.localNames=[];for(let r=0;r<e.length;r+=2){let s=t[e[r+1]];if(s==null)throw new it(-301,!1);i.push(e[r],s)}}function HE(n){let e=null,t=!1;for(let o=0;o<n.length;o++){let a=n[o];if(o===0&&is(a)&&(e=a),a.findHostDirectiveDefs!==null){t=!0;break}}if(!t)return null;let i=null,r=null,s=null;for(let o of n)o.findHostDirectiveDefs!==null&&(i??=[],r??=new Map,s??=new Map,zE(o,i,s,r)),o===e&&(i??=[],i.push(o));return i!==null?(i.push(...e===null?n:n.slice(1)),[i,r,s]):null}function zE(n,e,t,i){let r=e.length;n.findHostDirectiveDefs(n,e,i),t.set(n,[r,e.length-1])}function GE(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function WE(n,e,t,i,r,s,o){let a=i.length,l=!1;for(let h=0;h<a;h++){let f=i[h];!l&&is(f)&&(l=!0,GE(n,t,h)),US(oy(t,e),n,f.type)}ZE(t,n.data.length,a);for(let h=0;h<a;h++){let f=i[h];f.providersResolver&&f.providersResolver(f)}let c=!1,u=!1,d=Oy(n,e,a,null);a>0&&(t.directiveToIndex=new Map);for(let h=0;h<a;h++){let f=i[h];if(t.mergedAttrs=Ph(t.mergedAttrs,f.hostAttrs),$E(n,t,e,d,f),YE(d,f,r),o!==null&&o.has(f)){let[_,m]=o.get(f);t.directiveToIndex.set(f.type,[d,_+t.directiveStart,m+t.directiveStart])}else(s===null||!s.has(f))&&t.directiveToIndex.set(f.type,d);f.contentQueries!==null&&(t.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(t.flags|=64);let p=f.type.prototype;!c&&(p.ngOnChanges||p.ngOnInit||p.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!u&&(p.ngOnChanges||p.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),u=!0),d++}jE(n,t,s)}function jE(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++){let r=n.data[i];if(t===null||!t.has(r))Kg(0,e,r,i),Kg(1,e,r,i),e0(e,i,!1);else{let s=t.get(r);Qg(0,e,s,i),Qg(1,e,s,i),e0(e,i,!0)}}}function Kg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o;n===0?o=e.inputs??={}:o=e.outputs??={},o[s]??=[],o[s].push(i),s_(e,s)}}function Qg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o=r[s],a;n===0?a=e.hostDirectiveInputs??={}:a=e.hostDirectiveOutputs??={},a[o]??=[],a[o].push(i,s),s_(e,o)}}function s_(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function e0(n,e,t){let{attrs:i,inputs:r,hostDirectiveInputs:s}=n;if(i===null||!t&&r===null||t&&s===null||Gh(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,a=0;for(;a<i.length;){let l=i[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!t&&r.hasOwnProperty(l)){let c=r[l];for(let u of c)if(u===e){o??=[],o.push(l,i[a+1]);break}}else if(t&&s.hasOwnProperty(l)){let c=s[l];for(let u=0;u<c.length;u+=2)if(c[u]===e){o??=[],o.push(c[u+1],i[a+1]);break}}a+=2}n.initialInputs??=[],n.initialInputs.push(o)}function $E(n,e,t,i,r){n.data[i]=r;let s=r.factory||(r.factory=Bo(r.type,!0)),o=new Wo(s,is(r),i_);n.blueprint[i]=o,t[i]=o,qE(n,e,i,Oy(n,t,r.hostVars,mi),r)}function qE(n,e,t,i,r){let s=r.hostBindings;if(s){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let a=~e.index;XE(o)!=a&&o.push(a),o.push(t,i,s)}}function XE(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function YE(n,e,t){if(t){if(e.exportAs)for(let i=0;i<e.exportAs.length;i++)t[e.exportAs[i]]=n;is(e)&&(t[""]=n)}}function ZE(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function o_(n,e,t,i,r,s,o,a){let l=e.consts,c=As(l,o),u=gc(e,n,2,i,c);return s&&r_(e,t,u,As(l,a),r),u.mergedAttrs=Ph(u.mergedAttrs,u.attrs),u.attrs!==null&&Jg(u,u.attrs,!1),u.mergedAttrs!==null&&Jg(u,u.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,u),u}function a_(n,e){ty(n,e),A0(e)&&n.queries.elementEnd(e)}var qf=class extends ip{ngModule;constructor(e){super(),this.ngModule=e}resolveComponentFactory(e){let t=Vo(e);return new Zl(t,this.ngModule)}};function JE(n){return Object.keys(n).map(e=>{let[t,i,r]=n[e],s={propName:t,templateName:e,isSignal:(i&dc.SignalBased)!==0};return r&&(s.transform=r),s})}function KE(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function QE(n,e,t){let i=e instanceof Sr?e:e?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new $f(t,i):t}function ew(n){let e=n.get(Ns,null);if(e===null)throw new it(407,!1);let t=n.get(BE,null),i=n.get(ts,null);return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:i}}function tw(n,e){let t=(n.selectors[0][0]||"div").toLowerCase();return Ay(e,t,t==="svg"?L0:t==="math"?sS:null)}var Zl=class extends n_{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=JE(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=KE(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){super(),this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=OM(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,i,r){Lt(22);let s=Ze(null);try{let o=this.componentDef,a=i?["ng-version","19.2.25"]:kM(this.componentDef.selectors[0]),l=Wh(0,null,null,1,0,null,null,null,null,[a],null),c=QE(o,r||this.ngModule,e),u=ew(c),d=u.rendererFactory.createRenderer(null,o),h=i?HM(d,i,o.encapsulation,c):tw(o,d),f=jh(null,l,null,512|Fy(o),null,null,u,d,c,null,Cy(h,c,!0));f[Dn]=h,Ih(f);let p=null;try{let _=o_(Dn,l,f,"#host",()=>[this.componentDef],!0,0);h&&(Ny(d,h,_),ia(h,f)),qh(l,f,_),Iy(l,_,f),a_(l,_),t!==void 0&&nw(_,this.ngContentSelectors,t),p=Mr(_.index,f),f[en]=p[en],Yh(l,f,null)}catch(_){throw p!==null&&Bf(p),Bf(f),_}finally{Lt(23),Ah()}return new Xf(this.componentType,f)}finally{Ze(s)}}},Xf=class extends UE{_rootLView;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t){super(),this._rootLView=t,this._tNode=Mh(t[je],Dn),this.location=ks(this._tNode,t),this.instance=Mr(this._tNode.index,t)[en],this.hostView=this.changeDetectorRef=new tp(t,void 0,!1),this.componentType=e}setInput(e,t){let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let r=this._rootLView,s=Xh(i,r[je],r,e,t);this.previousInputValues.set(e,t);let o=Mr(i.index,r);ep(o,1)}get injector(){return new Yr(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function nw(n,e,t){let i=n.projection=[];for(let r=0;r<e.length;r++){let s=t[r];i.push(s!=null&&s.length?Array.from(s):null)}}var yc=(()=>{class n{static __NG_ELEMENT_ID__=iw}return n})();function iw(){let n=Qi();return c_(n,gt())}var rw=yc,l_=class extends rw{_lContainer;_hostTNode;_hostLView;constructor(e,t,i){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=i}get element(){return ks(this._hostTNode,this._hostLView)}get injector(){return new Yr(this._hostTNode,this._hostLView)}get parentInjector(){let e=Lh(this._hostTNode,this._hostLView);if(iy(e)){let t=zl(e,this._hostLView),i=Hl(e),r=t[je].data[i+8];return new Yr(r,t)}else return new Yr(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=t0(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-vn}createEmbeddedView(e,t,i){let r,s;typeof i=="number"?r=i:i!=null&&(r=i.index,s=i.injector);let o=Yo(this._lContainer,e.ssrId),a=e.createEmbeddedViewImpl(t||{},s,o);return this.insertImpl(a,r,$o(this._hostTNode,o)),a}createComponent(e,t,i,r,s){let o=e&&!eS(e),a;if(o)a=t;else{let p=t||{};a=p.index,i=p.injector,r=p.projectableNodes,s=p.environmentInjector||p.ngModuleRef}let l=o?e:new Zl(Vo(e)),c=i||this.parentInjector;if(!s&&l.ngModule==null){let _=(o?c:this.parentInjector).get(Sr,null);_&&(s=_)}let u=Vo(l.componentType??{}),d=Yo(this._lContainer,u?.id??null),h=d?.firstChild??null,f=l.create(c,r,h,s);return this.insertImpl(f.hostView,a,$o(this._hostTNode,d)),f}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,i){let r=e._lView;if(aS(r)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=r[bn],c=new l_(l,l[pi],l[bn]);c.detach(c.indexOf(e))}}let s=this._adjustIndex(t),o=this._lContainer;return mc(o,r,s,i),e.attachToViewContainerRef(),x0(vf(o),s,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=t0(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),i=qo(this._lContainer,t);i&&(Ll(vf(this._lContainer),t),hc(i[je],i))}detach(e){let t=this._adjustIndex(e,-1),i=qo(this._lContainer,t);return i&&Ll(vf(this._lContainer),t)!=null?new tp(i):null}_adjustIndex(e,t=0){return e??this.length+t}};function t0(n){return n[Ul]}function vf(n){return n[Ul]||(n[Ul]=[])}function c_(n,e){let t,i=e[n.index];return Ki(i)?t=i:(t=Ky(i,e,null,n),e[n.index]=t,$h(e,t)),ow(t,e,n,i),new l_(t,n,e)}function sw(n,e){let t=n[gn],i=t.createComment(""),r=Li(e,n),s=t.parentNode(r);return Xl(t,s,i,t.nextSibling(r),!1),i}var ow=cw,aw=()=>!1;function lw(n,e,t){return aw(n,e,t)}function cw(n,e,t,i){if(n[Kr])return;let r;t.type&8?r=Ri(i):r=sw(e,t),n[Kr]=r}var Yf=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},Zf=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let i=e.contentQueries!==null?e.contentQueries[0]:t.length,r=[];for(let s=0;s<i;s++){let o=t.getByIndex(s),a=this.queries[o.indexInDeclarationView];r.push(a.clone())}return new n(r)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)rp(e,t).matches!==null&&this.queries[t].setDirty()}},Jf=class{flags;read;predicate;constructor(e,t,i=null){this.flags=t,this.read=i,typeof e=="string"?this.predicate=yw(e):this.predicate=e}},Kf=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let i=0;i<this.length;i++){let r=t!==null?t.length:0,s=this.getByIndex(i).embeddedTView(e,r);s&&(s.indexInDeclarationView=i,t!==null?t.push(s):t=[s])}return t!==null?new n(t):null}template(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Qf=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,i=e.parent;for(;i!==null&&i.type&8&&i.index!==t;)i=i.parent;return t===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let s=i[r];this.matchTNodeWithReadOption(e,t,uw(t,s)),this.matchTNodeWithReadOption(e,t,Il(t,e,s,!1,!1))}else i===Xo?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,Il(t,e,i,!1,!1))}matchTNodeWithReadOption(e,t,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===na||r===yc||r===Xo&&t.type&4)this.addMatch(t.index,-2);else{let s=Il(t,e,r,!1,!1);s!==null&&this.addMatch(t.index,s)}else this.addMatch(t.index,i)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function uw(n,e){let t=n.localNames;if(t!==null){for(let i=0;i<t.length;i+=2)if(t[i]===e)return t[i+1]}return null}function dw(n,e){return n.type&11?ks(n,e):n.type&4?np(n,e):null}function fw(n,e,t,i){return t===-1?dw(e,n):t===-2?hw(n,e,i):Gl(n,n[je],t,e)}function hw(n,e,t){if(t===na)return ks(e,n);if(t===Xo)return np(e,n);if(t===yc)return c_(e,n)}function u_(n,e,t,i){let r=e[Yi].queries[i];if(r.matches===null){let s=n.data,o=t.matches,a=[];for(let l=0;o!==null&&l<o.length;l+=2){let c=o[l];if(c<0)a.push(null);else{let u=s[c];a.push(fw(e,u,o[l+1],t.metadata.read))}}r.matches=a}return r.matches}function eh(n,e,t,i){let r=n.queries.getByIndex(t),s=r.matches;if(s!==null){let o=u_(n,e,r,t);for(let a=0;a<s.length;a+=2){let l=s[a];if(l>0)i.push(o[a/2]);else{let c=s[a+1],u=e[-l];for(let d=vn;d<u.length;d++){let h=u[d];h[Zr]===h[bn]&&eh(h[je],h,c,i)}if(u[Is]!==null){let d=u[Is];for(let h=0;h<d.length;h++){let f=d[h];eh(f[je],f,c,i)}}}}}return i}function pw(n,e){return n[Yi].queries[e].queryList}function mw(n,e,t){let i=new Uf((t&4)===4);return uS(n,e,i,i.destroy),(e[Yi]??=new Zf).queries.push(new Yf(i))-1}function gw(n,e,t){let i=In();return i.firstCreatePass&&(_w(i,new Jf(n,e,t),-1),(e&2)===2&&(i.staticViewQueries=!0)),mw(i,gt(),e)}function yw(n){return n.split(",").map(e=>e.trim())}function _w(n,e,t){n.queries===null&&(n.queries=new Kf),n.queries.track(new Qf(e,t))}function rp(n,e){return n.queries.getByIndex(e)}function vw(n,e){let t=n[je],i=rp(t,e);return i.crossesNgTemplate?eh(t,n,e,[]):u_(t,n,i,e)}var th=class{};var Jl=class extends th{injector;componentFactoryResolver=new qf(this);instance=null;constructor(e){super();let t=new Ho([...e.providers,{provide:th,useValue:this},{provide:ip,useValue:this.componentFactoryResolver}],e.parent||bh(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function xw(n,e,t=null){return new Jl({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var bw=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let i=M0(!1,t.type),r=i.length>0?xw([i],this._injector,`Standalone[${t.type.name}]`):null;this.cachedInjectors.set(t,r)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=Gt({token:n,providedIn:"environment",factory:()=>new n(Dt(Sr))})}return n})();function wr(n){return f0(()=>{let e=Tw(n),t=Ot(Ct({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection===_y.OnPush,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?r=>r.get(bw).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,signals:n.signals??!1,data:n.data||{},encapsulation:n.encapsulation||Pi.Emulated,styles:n.styles||Vn,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&sa("NgStandalone"),Cw(t);let i=n.dependencies;return t.directiveDefs=n0(i,!1),t.pipeDefs=n0(i,!0),t.id=Dw(t),t})}function Sw(n){return Vo(n)||Vb(n)}function Mw(n){return n!==null}function sp(n){return f0(()=>({type:n.type,bootstrap:n.bootstrap||Vn,declarations:n.declarations||Vn,imports:n.imports||Vn,exports:n.exports||Vn,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function Ew(n,e){if(n==null)return Cs;let t={};for(let i in n)if(n.hasOwnProperty(i)){let r=n[i],s,o,a,l;Array.isArray(r)?(a=r[0],s=r[1],o=r[2]??s,l=r[3]||null):(s=r,o=r,a=dc.None,l=null),t[s]=[i,a,l],e[s]=o}return t}function ww(n){if(n==null)return Cs;let e={};for(let t in n)n.hasOwnProperty(t)&&(e[n[t]]=t);return e}function Tw(n){let e={};return{type:n.type,providersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||Cs,exportAs:n.exportAs||null,standalone:n.standalone??!0,signals:n.signals===!0,selectors:n.selectors||Vn,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,findHostDirectiveDefs:null,hostDirectives:null,inputs:Ew(n.inputs,e),outputs:ww(n.outputs),debugInfo:null}}function Cw(n){n.features?.forEach(e=>e(n))}function n0(n,e){if(!n)return null;let t=e?Hb:Sw;return()=>(typeof n=="function"?n():n).map(i=>t(i)).filter(Mw)}function Dw(n){let e=0,t=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.signals,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let s of i.join("|"))e=Math.imul(31,e)+s.charCodeAt(0)<<0;return e+=2147483648,"c"+e}function Zi(n,e,t){let i=n[e];return Object.is(i,t)?!1:(n[e]=t,!0)}function Iw(n,e,t,i){let r=Zi(n,e,t);return Zi(n,e+1,i)||r}function Aw(n,e,t,i,r,s,o,a,l){let c=e.consts,u=gc(e,n,4,o||null,a||null);H0()&&r_(e,t,u,As(c,l),Vy),u.mergedAttrs=Ph(u.mergedAttrs,u.attrs),ty(e,u);let d=u.tView=Wh(2,u,i,r,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,c,null);return e.queries!==null&&(e.queries.template(e,u),d.queries=e.queries.embeddedTView(u)),u}function nh(n,e,t,i,r,s,o,a,l,c){let u=t+Dn,d=e.firstCreatePass?Aw(u,e,n,i,r,s,o,a,l):e.data[u];Os(d,!1);let h=Rw(e,n,d,t);Rh()&&Kh(e,n,h,d),ia(h,n);let f=Ky(h,n,h,d);return n[u]=f,$h(n,f),lw(f,d,n),Sh(d)&&qh(e,n,d),l!=null&&By(n,d,c),d}function ft(n,e,t,i,r,s,o,a){let l=gt(),c=In(),u=As(c.consts,s);return nh(l,c,n,e,t,i,r,u,o,a),ft}var Rw=Nw;function Nw(n,e,t,i){return Nh(!0),e[gn].createComment("")}var d_=new mt("");var f_=(()=>{class n{static \u0275prov=Gt({token:n,providedIn:"root",factory:()=>new ih})}return n})(),ih=class{queuedEffectCount=0;queues=new Map;schedule(e){this.enqueue(e)}remove(e){let t=e.zone,i=this.queues.get(t);i.has(e)&&(i.delete(e),this.queuedEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let i=this.queues.get(t);i.has(e)||(this.queuedEffectCount++,i.add(e))}flush(){for(;this.queuedEffectCount>0;)for(let[e,t]of this.queues)e===null?this.flushQueue(t):e.run(()=>this.flushQueue(t))}flushQueue(e){for(let t of e)e.delete(t),this.queuedEffectCount--,t.run()}};function h_(n){return!!n&&typeof n.then=="function"}function Pw(n){return!!n&&typeof n.subscribe=="function"}var Lw=new mt("");var p_=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,i)=>{this.resolve=t,this.reject=i});appInits=tt(Lw,{optional:!0})??[];injector=tt(Rs);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let r of this.appInits){let s=T0(this.injector,r);if(h_(s))t.push(s);else if(Pw(s)){let o=new Promise((a,l)=>{s.subscribe({complete:a,error:l})});t.push(o)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{i()}).catch(r=>{this.reject(r)}),t.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Gt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Fw=new mt("");function Ow(){Zd(()=>{throw new it(600,!1)})}function kw(n){return n.isBoundToModule}var Uw=10;var Zo=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=tt(KS);afterRenderManager=tt(fM);zonelessEnabled=tt(Fh);rootEffectScheduler=tt(f_);dirtyFlags=0;tracingSnapshot=null;externalTestViews=new Set;afterTick=new vr;get allViews(){return[...this.externalTestViews.keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];isStable=tt(ac).hasPendingTasks.pipe(uf(t=>!t));constructor(){tt(cc,{optional:!0})}whenStable(){let t;return new Promise(i=>{t=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{t.unsubscribe()})}_injector=tt(Sr);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,i){return this.bootstrapImpl(t,i)}bootstrapImpl(t,i,r=Rs.NULL){Lt(10);let s=t instanceof n_;if(!this._injector.get(p_).done){let f="";throw new it(405,f)}let a;s?a=t:a=this._injector.get(ip).resolveComponentFactory(t),this.componentTypes.push(a.componentType);let l=kw(a)?void 0:this._injector.get(th),c=i||a.selector,u=a.create(r,[],c,l),d=u.location.nativeElement,h=u.injector.get(d_,null);return h?.registerApplication(d),u.onDestroy(()=>{this.detachView(u.hostView),Al(this.components,u),h?.unregisterApplication(d)}),this._loadComponent(u),Lt(11,u),u}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){Lt(12),this.tracingSnapshot!==null?this.tracingSnapshot.run(wy.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw new it(101,!1);let t=Ze(null);try{this._runningTick=!0,this.synchronize()}catch(i){this.internalErrorHandler(i)}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,Ze(t),this.afterTick.next(),Lt(13)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Ns,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<Uw;)Lt(14),this.synchronizeOnce(),Lt(15)}synchronizeOnce(){if(this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush()),this.dirtyFlags&7){let t=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i,notifyErrorHandler:r}of this.allViews)Bw(i,r,t,this.zonelessEnabled);if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}else this._rendererFactory?.begin?.(),this._rendererFactory?.end?.();this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>sc(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let i=t;this._views.push(i),i.attachToAppRef(this)}detachView(t){let i=t;Al(this._views,i),i.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView),this.tick(),this.components.push(t),this._injector.get(Fw,[]).forEach(r=>r(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>Al(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new it(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Gt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Al(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function Bw(n,e,t,i){if(!t&&!sc(n))return;Xy(n,e,t&&!i?0:1)}function _t(n,e,t,i){let r=gt(),s=ta();if(Zi(r,s,e)){let o=In(),a=K0();ZM(a,r,n,e,t,i)}return _t}function Vw(n,e,t,i){return Zi(n,ta(),t)?e+Ts(t)+i:mi}function Hw(n,e,t,i,r,s){let o=vS(),a=Iw(n,o,t,r);return Ch(2),a?e+Ts(t)+i+Ts(r)+s:mi}function wl(n,e){return n<<17|e<<2}function ns(n){return n>>17&32767}function zw(n){return(n&2)==2}function Gw(n,e){return n&131071|e<<17}function rh(n){return n|2}function Ps(n){return(n&131068)>>2}function xf(n,e){return n&-131069|e<<2}function Ww(n){return(n&1)===1}function sh(n){return n|1}function jw(n,e,t,i,r,s){let o=s?e.classBindings:e.styleBindings,a=ns(o),l=Ps(o);n[i]=t;let c=!1,u;if(Array.isArray(t)){let d=t;u=d[1],(u===null||Ko(d,u)>0)&&(c=!0)}else u=t;if(r)if(l!==0){let h=ns(n[a+1]);n[i+1]=wl(h,a),h!==0&&(n[h+1]=xf(n[h+1],i)),n[a+1]=Gw(n[a+1],i)}else n[i+1]=wl(a,0),a!==0&&(n[a+1]=xf(n[a+1],i)),a=i;else n[i+1]=wl(l,0),a===0?a=i:n[l+1]=xf(n[l+1],i),l=i;c&&(n[i+1]=rh(n[i+1])),i0(n,u,i,!0),i0(n,u,i,!1),$w(e,u,n,i,s),o=wl(a,l),s?e.classBindings=o:e.styleBindings=o}function $w(n,e,t,i,r){let s=r?n.residualClasses:n.residualStyles;s!=null&&typeof e=="string"&&Ko(s,e)>=0&&(t[i+1]=sh(t[i+1]))}function i0(n,e,t,i){let r=n[t+1],s=e===null,o=i?ns(r):Ps(r),a=!1;for(;o!==0&&(a===!1||s);){let l=n[o],c=n[o+1];qw(l,e)&&(a=!0,n[o+1]=i?sh(c):rh(c)),o=i?ns(c):Ps(c)}a&&(n[t+1]=i?rh(r):sh(r))}function qw(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?Ko(n,e)>=0:!1}var di={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function Xw(n){return n.substring(di.key,di.keyEnd)}function Yw(n){return Zw(n),m_(n,g_(n,0,di.textEnd))}function m_(n,e){let t=di.textEnd;return t===e?-1:(e=di.keyEnd=Jw(n,di.key=e,t),g_(n,e,t))}function Zw(n){di.key=0,di.keyEnd=0,di.value=0,di.valueEnd=0,di.textEnd=n.length}function g_(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function Jw(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function dn(n,e,t){let i=gt(),r=ta();if(Zi(i,r,e)){let s=In(),o=K0();jM(s,o,i,n,e,i[gn],t,!1)}return dn}function oh(n,e,t,i,r){Xh(e,n,t,r?"class":"style",i)}function ti(n,e,t){return y_(n,e,t,!1),ti}function rs(n,e){return y_(n,e,null,!0),rs}function ut(n){Qw(sT,Kw,n,!0)}function Kw(n,e){for(let t=Yw(e);t>=0;t=m_(e,t))vh(n,Xw(e),!0)}function y_(n,e,t,i){let r=gt(),s=In(),o=Ch(2);if(s.firstUpdatePass&&v_(s,n,o,i),e!==mi&&Zi(r,o,e)){let a=s.data[Fi()];x_(s,a,r,r[gn],n,r[o+1]=aT(e,t),i,o)}}function Qw(n,e,t,i){let r=In(),s=Ch(2);r.firstUpdatePass&&v_(r,null,s,i);let o=gt();if(t!==mi&&Zi(o,s,t)){let a=r.data[Fi()];if(b_(a,i)&&!__(r,s)){let l=i?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(t=Mf(l,t||"")),oh(r,a,o,t,i)}else oT(r,a,o,o[gn],o[s+1],o[s+1]=rT(n,e,t),i,s)}}function __(n,e){return e>=n.expandoStartIndex}function v_(n,e,t,i){let r=n.data;if(r[t+1]===null){let s=r[Fi()],o=__(n,t);b_(s,i)&&e===null&&!o&&(e=!1),e=eT(r,s,e,i),jw(r,s,e,t,o,i)}}function eT(n,e,t,i){let r=ES(n),s=i?e.residualClasses:e.residualStyles;if(r===null)(i?e.classBindings:e.styleBindings)===0&&(t=bf(null,n,e,t,i),t=Jo(t,e.attrs,i),s=null);else{let o=e.directiveStylingLast;if(o===-1||n[o]!==r)if(t=bf(r,n,e,t,i),s===null){let l=tT(n,e,i);l!==void 0&&Array.isArray(l)&&(l=bf(null,n,e,l[1],i),l=Jo(l,e.attrs,i),nT(n,e,i,l))}else s=iT(n,e,i)}return s!==void 0&&(i?e.residualClasses=s:e.residualStyles=s),t}function tT(n,e,t){let i=t?e.classBindings:e.styleBindings;if(Ps(i)!==0)return n[ns(i)]}function nT(n,e,t,i){let r=t?e.classBindings:e.styleBindings;n[ns(r)]=i}function iT(n,e,t){let i,r=e.directiveEnd;for(let s=1+e.directiveStylingLast;s<r;s++){let o=n[s].hostAttrs;i=Jo(i,o,t)}return Jo(i,e.attrs,t)}function bf(n,e,t,i,r){let s=null,o=t.directiveEnd,a=t.directiveStylingLast;for(a===-1?a=t.directiveStart:a++;a<o&&(s=e[a],i=Jo(i,s.hostAttrs,r),s!==n);)a++;return n!==null&&(t.directiveStylingLast=a),i}function Jo(n,e,t){let i=t?1:2,r=-1;if(e!==null)for(let s=0;s<e.length;s++){let o=e[s];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),vh(n,o,t?!0:e[++s]))}return n===void 0?null:n}function rT(n,e,t){if(t==null||t==="")return Vn;let i=[],r=zh(t);if(Array.isArray(r))for(let s=0;s<r.length;s++)n(i,r[s],!0);else if(typeof r=="object")for(let s in r)r.hasOwnProperty(s)&&n(i,s,r[s]);else typeof r=="string"&&e(i,r);return i}function sT(n,e,t){let i=String(e);i!==""&&!i.includes(" ")&&vh(n,i,t)}function oT(n,e,t,i,r,s,o,a){r===mi&&(r=Vn);let l=0,c=0,u=0<r.length?r[0]:null,d=0<s.length?s[0]:null;for(;u!==null||d!==null;){let h=l<r.length?r[l+1]:void 0,f=c<s.length?s[c+1]:void 0,p=null,_;u===d?(l+=2,c+=2,h!==f&&(p=d,_=f)):d===null||u!==null&&u<d?(l+=2,p=u):(c+=2,p=d,_=f),p!==null&&x_(n,e,t,i,p,_,o,a),u=l<r.length?r[l]:null,d=c<s.length?s[c]:null}}function x_(n,e,t,i,r,s,o,a){if(!(e.type&3))return;let l=n.data,c=l[a+1],u=Ww(c)?r0(l,e,t,r,Ps(c),o):void 0;if(!Kl(u)){Kl(s)||zw(c)&&(s=r0(l,null,t,r,a,o));let d=F0(Fi(),t);gE(i,o,d,r,s)}}function r0(n,e,t,i,r,s){let o=e===null,a;for(;r>0;){let l=n[r],c=Array.isArray(l),u=c?l[1]:l,d=u===null,h=t[r+1];h===mi&&(h=d?Vn:void 0);let f=d?df(h,i):u===i?h:void 0;if(c&&!Kl(f)&&(f=df(l,i)),Kl(f)&&(a=f,o))return a;let p=n[r+1];r=o?ns(p):Ps(p)}if(e!==null){let l=s?e.residualClasses:e.residualStyles;l!=null&&(a=df(l,i))}return a}function Kl(n){return n!==void 0}function aT(n,e){return n==null||n===""||(typeof e=="string"?n=n+e:typeof n=="object"&&(n=Qn(zh(n)))),n}function b_(n,e){return(n.flags&(e?8:16))!==0}var ah=class{destroy(e){}updateValue(e,t){}swap(e,t){let i=Math.min(e,t),r=Math.max(e,t),s=this.detach(r);if(r-i>1){let o=this.detach(i);this.attach(i,s),this.attach(r,o)}else this.attach(i,s)}move(e,t){this.attach(t,this.detach(e))}};function Sf(n,e,t,i,r){return n===t&&Object.is(e,i)?1:Object.is(r(n,e),r(t,i))?-1:0}function lT(n,e,t){let i,r,s=0,o=n.length-1,a=void 0;if(Array.isArray(e)){let l=e.length-1;for(;s<=o&&s<=l;){let c=n.at(s),u=e[s],d=Sf(s,c,s,u,t);if(d!==0){d<0&&n.updateValue(s,u),s++;continue}let h=n.at(o),f=e[l],p=Sf(o,h,l,f,t);if(p!==0){p<0&&n.updateValue(o,f),o--,l--;continue}let _=t(s,c),m=t(o,h),g=t(s,u);if(Object.is(g,m)){let M=t(l,f);Object.is(M,_)?(n.swap(s,o),n.updateValue(o,f),l--,o--):n.move(o,s),n.updateValue(s,u),s++;continue}if(i??=new Ql,r??=o0(n,s,o,t),lh(n,i,s,g))n.updateValue(s,u),s++,o++;else if(r.has(g))i.set(_,n.detach(s)),o--;else{let M=n.create(s,e[s]);n.attach(s,M),s++,o++}}for(;s<=l;)s0(n,i,t,s,e[s]),s++}else if(e!=null){let l=e[Symbol.iterator](),c=l.next();for(;!c.done&&s<=o;){let u=n.at(s),d=c.value,h=Sf(s,u,s,d,t);if(h!==0)h<0&&n.updateValue(s,d),s++,c=l.next();else{i??=new Ql,r??=o0(n,s,o,t);let f=t(s,d);if(lh(n,i,s,f))n.updateValue(s,d),s++,o++,c=l.next();else if(!r.has(f))n.attach(s,n.create(s,d)),s++,o++,c=l.next();else{let p=t(s,u);i.set(p,n.detach(s)),o--}}}for(;!c.done;)s0(n,i,t,n.length,c.value),c=l.next()}for(;s<=o;)n.destroy(n.detach(o--));i?.forEach(l=>{n.destroy(l)})}function lh(n,e,t,i){return e!==void 0&&e.has(i)?(n.attach(t,e.get(i)),e.delete(i),!0):!1}function s0(n,e,t,i,r){if(lh(n,e,i,t(i,r)))n.updateValue(i,r);else{let s=n.create(i,r);n.attach(i,s)}}function o0(n,e,t,i){let r=new Set;for(let s=e;s<=t;s++)r.add(i(s,n.at(s)));return r}var Ql=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let i=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,i]of this.kvMap)if(e(i,t),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),e(i,t)}}};function qe(n,e){sa("NgControlFlow");let t=gt(),i=ta(),r=t[i]!==mi?t[i]:-1,s=r!==-1?ec(t,Dn+r):void 0,o=0;if(Zi(t,i,n)){let a=Ze(null);try{if(s!==void 0&&e_(s,o),n!==-1){let l=Dn+n,c=ec(t,l),u=fh(t[je],l),d=Yo(c,u.tView.ssrId),h=fc(t,u,e,{dehydratedView:d});mc(c,h,o,$o(u,d))}}finally{Ze(a)}}else if(s!==void 0){let a=Qy(s,o);a!==void 0&&(a[en]=e)}}var ch=class{lContainer;$implicit;$index;constructor(e,t,i){this.lContainer=e,this.$implicit=t,this.$index=i}get $count(){return this.lContainer.length-vn}};function ss(n){return n}function tr(n,e){return e}var uh=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,i){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=i}};function Mt(n,e,t,i,r,s,o,a,l,c,u,d,h){sa("NgControlFlow");let f=gt(),p=In(),_=l!==void 0,m=gt(),g=a?o.bind(m[Ai][en]):o,M=new uh(_,g);m[Dn+n]=M,nh(f,p,n+1,e,t,i,r,As(p.consts,s)),_&&nh(f,p,n+2,l,c,u,d,As(p.consts,h))}var dh=class extends ah{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,i){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=i}get length(){return this.lContainer.length-vn}at(e){return this.getLView(e)[en].$implicit}attach(e,t){let i=t[zo];this.needsIndexUpdate||=e!==this.length,mc(this.lContainer,t,e,$o(this.templateTNode,i))}detach(e){return this.needsIndexUpdate||=e!==this.length-1,cT(this.lContainer,e)}create(e,t){let i=Yo(this.lContainer,this.templateTNode.tView.ssrId),r=fc(this.hostLView,this.templateTNode,new ch(this.lContainer,t,e),{dehydratedView:i});return this.operationsCounter?.recordCreate(),r}destroy(e){hc(e[je],e),this.operationsCounter?.recordDestroy()}updateValue(e,t){this.getLView(e)[en].$implicit=t}reset(){this.needsIndexUpdate=!1,this.operationsCounter?.reset()}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[en].$index=e}getLView(e){return uT(this.lContainer,e)}};function Et(n){let e=Ze(null),t=Fi();try{let i=gt(),r=i[je],s=i[t],o=t+1,a=ec(i,o);if(s.liveCollection===void 0){let c=fh(r,o);s.liveCollection=new dh(a,i,c)}else s.liveCollection.reset();let l=s.liveCollection;if(lT(l,n,s.trackByFn),l.updateIndexes(),s.hasEmptyBlock){let c=ta(),u=l.length===0;if(Zi(i,c,u)){let d=t+2,h=ec(i,d);if(u){let f=fh(r,d),p=Yo(h,f.tView.ssrId),_=fc(i,f,void 0,{dehydratedView:p});mc(h,_,0,$o(f,p))}else e_(h,0)}}}finally{Ze(e)}}function ec(n,e){return n[e]}function cT(n,e){return qo(n,e)}function uT(n,e){return Qy(n,e)}function fh(n,e){return Mh(n,e)}function O(n,e,t,i){let r=gt(),s=In(),o=Dn+n,a=r[gn],l=s.firstCreatePass?o_(o,s,r,e,Vy,H0(),t,i):s.data[o],c=dT(s,r,l,a,e,n);r[o]=c;let u=Sh(l);return Os(l,!0),Ny(a,c,l),!Hy(l)&&Rh()&&Kh(s,r,c,l),(dS()===0||u)&&ia(c,r),fS(),u&&(qh(s,r,l),Iy(s,l,r)),i!==null&&By(r,l),O}function U(){let n=Qi();G0()?_S():(n=n.parent,Os(n,!1));let e=n;mS(e)&&gS(),hS();let t=In();return t.firstCreatePass&&a_(t,e),e.classesWithoutHost!=null&&IS(e)&&oh(t,e,gt(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&AS(e)&&oh(t,e,gt(),e.stylesWithoutHost,!1),U}function rt(n,e,t,i){return O(n,e,t,i),U(),rt}var dT=(n,e,t,i,r,s)=>(Nh(!0),Ay(i,r,Q0()));function ht(){return gt()}var tc="en-US";var fT=tc;function hT(n){typeof n=="string"&&(fT=n.toLowerCase().replace(/_/g,"-"))}function a0(n,e,t){return function i(r){if(r===Function)return t;let s=Qo(n)?Mr(n.index,e):e;ep(s,5);let o=e[en],a=l0(e,o,t,r),l=i.__ngNextListenerFn__;for(;l;)a=l0(e,o,l,r)&&a,l=l.__ngNextListenerFn__;return a}}function l0(n,e,t,i){let r=Ze(null);try{return Lt(6,e,t),t(i)!==!1}catch(s){return pT(n,s),!1}finally{Lt(7,e,t),Ze(r)}}function pT(n,e){let t=n[Ds],i=t?t.get(Ni,null):null;i&&i.handleError(e)}function c0(n,e,t,i,r,s){let o=e[t],a=e[je],c=a.data[t].outputs[i],u=o[c],d=a.firstCreatePass?Th(a):null,h=wh(e),f=u.subscribe(s),p=h.length;h.push(s,f),d&&d.push(r,n.index,p,-(p+1))}function we(n,e,t,i){let r=gt(),s=In(),o=Qi();return gT(s,r,r[gn],o,n,e,i),we}function mT(n,e,t,i){let r=n.cleanup;if(r!=null)for(let s=0;s<r.length-1;s+=2){let o=r[s];if(o===t&&r[s+1]===i){let a=e[kl],l=r[s+2];return a.length>l?a[l]:null}typeof o=="string"&&(s+=2)}return null}function gT(n,e,t,i,r,s,o){let a=Sh(i),c=n.firstCreatePass?Th(n):null,u=wh(e),d=!0;if(i.type&3||o){let h=Li(i,e),f=o?o(h):h,p=u.length,_=o?g=>o(Ri(g[i.index])):i.index,m=null;if(!o&&a&&(m=mT(n,e,r,i.index)),m!==null){let g=m.__ngLastListenerFn__||m;g.__ngNextListenerFn__=s,m.__ngLastListenerFn__=s,d=!1}else{s=a0(i,e,s),pM(e,f,r,s);let g=t.listen(f,r,s);u.push(s,g),c&&c.push(r,_,p,p+1)}}else s=a0(i,e,s);if(d){let h=i.outputs?.[r],f=i.hostDirectiveOutputs?.[r];if(f&&f.length)for(let p=0;p<f.length;p+=2){let _=f[p],m=f[p+1];c0(i,e,_,m,r,s)}if(h&&h.length)for(let p of h)c0(i,e,p,r,r,s)}}function ne(n=1){return TS(n)}function _c(n,e,t){gw(n,e,t)}function vc(n){let e=gt(),t=In(),i=$0();Dh(i+1);let r=rp(t,i);if(n.dirty&&oS(e)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let s=vw(e,i);n.reset(s,eM),n.notifyOnChanges()}return!0}return!1}function xc(){return pw(gt(),$0())}function op(n){let e=W0();return O0(e,Dn+n)}function q(n,e=""){let t=gt(),i=In(),r=n+Dn,s=i.firstCreatePass?gc(i,r,1,e,null):i.data[r],o=yT(i,t,s,e,n);t[r]=o,Rh()&&Kh(i,t,o,s),Os(s,!1)}var yT=(n,e,t,i,r)=>(Nh(!0),xM(e[gn],i));function Yt(n){return Ke("",n,""),Yt}function Ke(n,e,t){let i=gt(),r=Vw(i,n,e,t);return r!==mi&&S_(i,Fi(),r),Ke}function On(n,e,t,i,r){let s=gt(),o=Hw(s,n,e,t,i,r);return o!==mi&&S_(s,Fi(),o),On}function S_(n,e,t){let i=F0(e,n);bM(n[gn],i,t)}var M_={};function Wt(n){let e=In(),t=gt(),i=n+Dn,r=gc(e,i,128,null,null);return Os(r,!1),k0(e,t,i,M_),Wt}function $t(n){sa("NgLet");let e=In(),t=gt(),i=Fi();return k0(e,t,i,n),n}function wt(n){let e=W0(),t=O0(e,Dn+n);if(t===M_)throw new it(314,!1);return t}var _T=(()=>{class n{zone=tt(xn);changeDetectionScheduler=tt(ts);applicationRef=tt(Zo);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.zone.run(()=>{this.applicationRef.tick()})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Gt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function vT({ngZoneFactory:n,ignoreChangesOutsideZone:e,scheduleInRootZone:t}){return n??=()=>new xn(Ot(Ct({},xT()),{scheduleInRootZone:t})),[{provide:xn,useFactory:n},{provide:Fl,multi:!0,useFactory:()=>{let i=tt(_T,{optional:!0});return()=>i.initialize()}},{provide:Fl,multi:!0,useFactory:()=>{let i=tt(bT);return()=>{i.initialize()}}},e===!0?{provide:py,useValue:!0}:[],{provide:Oh,useValue:t??hy}]}function xT(n){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:n?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:n?.runCoalescing??!1}}var bT=(()=>{class n{subscription=new Cn;initialized=!1;zone=tt(xn);pendingTasks=tt(ac);initialize(){if(this.initialized)return;this.initialized=!0;let t=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(t=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{xn.assertNotInAngularZone(),queueMicrotask(()=>{t!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(t),t=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{xn.assertInAngularZone(),t??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Gt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var E_=(()=>{class n{appRef=tt(Zo);taskService=tt(ac);ngZone=tt(xn);zonelessEnabled=tt(Fh);tracing=tt(cc,{optional:!0});disableScheduling=tt(py,{optional:!0})??!1;zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new Cn;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(jl):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(tt(Oh,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{this.runningTick||this.cleanup()})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()})),this.disableScheduling||=!this.zonelessEnabled&&(this.ngZone instanceof $l||!this.zoneIsDefined)}notify(t){if(!this.zonelessEnabled&&t===5)return;let i=!1;switch(t){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2,i=!0;break}case 12:{this.appRef.dirtyFlags|=16,i=!0;break}case 13:{this.appRef.dirtyFlags|=2,i=!0;break}case 11:{i=!0;break}default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick(i))return;let r=this.useMicrotaskScheduler?Gg:my;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(t){return!(this.disableScheduling&&!t||this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(jl+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){throw this.taskService.remove(t),i}finally{this.cleanup()}this.useMicrotaskScheduler=!0,Gg(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Gt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function w_(){return sa("NgZoneless"),zb([{provide:ts,useExisting:E_},{provide:xn,useClass:$l},{provide:Fh,useValue:!0},{provide:Oh,useValue:!1},[]])}function ST(){return typeof $localize<"u"&&$localize.locale||tc}var T_=new mt("",{providedIn:"root",factory:()=>tt(T_,nt.Optional|nt.SkipSelf)||ST()});var hh=new mt(""),MT=new mt("");function Fo(n){return!n.moduleRef}function ET(n){let e=Fo(n)?n.r3Injector:n.moduleRef.injector,t=e.get(xn);return t.run(()=>{Fo(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=e.get(Ni,null),r;if(t.runOutsideAngular(()=>{r=t.onError.subscribe({next:s=>{i.handleError(s)}})}),Fo(n)){let s=()=>e.destroy(),o=n.platformInjector.get(hh);o.add(s),e.onDestroy(()=>{r.unsubscribe(),o.delete(s)})}else{let s=()=>n.moduleRef.destroy(),o=n.platformInjector.get(hh);o.add(s),n.moduleRef.onDestroy(()=>{Al(n.allPlatformModules,n.moduleRef),r.unsubscribe(),o.delete(s)})}return TT(i,t,()=>{let s=e.get(p_);return s.runInitializers(),s.donePromise.then(()=>{let o=e.get(T_,tc);if(hT(o||tc),!e.get(MT,!0))return Fo(n)?e.get(Zo):(n.allPlatformModules.push(n.moduleRef),n.moduleRef);if(Fo(n)){let l=e.get(Zo);return n.rootComponent!==void 0&&l.bootstrap(n.rootComponent),l}else return wT(n.moduleRef,n.allPlatformModules),n.moduleRef})})})}function wT(n,e){let t=n.injector.get(Zo);if(n._bootstrapComponents.length>0)n._bootstrapComponents.forEach(i=>t.bootstrap(i));else if(n.instance.ngDoBootstrap)n.instance.ngDoBootstrap(t);else throw new it(-403,!1);e.push(n)}function TT(n,e,t){try{let i=t();return h_(i)?i.catch(r=>{throw e.runOutsideAngular(()=>n.handleError(r)),r}):i}catch(i){throw e.runOutsideAngular(()=>n.handleError(i)),i}}var Rl=null;function CT(n=[],e){return Rs.create({name:e,providers:[{provide:ic,useValue:"platform"},{provide:hh,useValue:new Set([()=>Rl=null])},...n]})}function DT(n=[]){if(Rl)return Rl;let e=CT(n);return Rl=e,Ow(),IT(e),e}function IT(n){let e=n.get(Vh,null);T0(n,()=>{e?.forEach(t=>t())})}function C_(n){let{rootComponent:e,appProviders:t,platformProviders:i,platformRef:r}=n;Lt(8);try{let s=r?.injector??DT(i),o=[vT({}),{provide:ts,useExisting:E_},...t||[]],a=new Jl({providers:o,parent:s,debugName:"",runEnvironmentInitializers:!1});return ET({r3Injector:a.injector,platformInjector:s,rootComponent:e})}catch(s){return Promise.reject(s)}finally{Lt(9)}}function Ft(n,e){return Yd(n,e?.equal)}var ph=class{[Di];constructor(e){this[Di]=e}destroy(){this[Di].destroy()}};function Us(n,e){!e?.injector&&Qb(Us);let t=e?.injector??tt(Rs),i=e?.manualCleanup!==!0?t.get(oc):null,r,s=t.get(Ty,null,{optional:!0}),o=t.get(ts);return s!==null&&!e?.forceRoot?(r=NT(s.view,o,n),i instanceof Wl&&i._lView===s.view&&(i=null)):r=PT(n,t.get(f_),o),r.injector=t,i!==null&&(r.onDestroyFn=i.onDestroy(()=>r.destroy())),new ph(r)}var D_=Ot(Ct({},_s),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,hasRun:!1,cleanupFns:void 0,zone:null,kind:"effect",onDestroyFn:jo,run(){if(this.dirty=!1,this.hasRun&&!ml(this))return;this.hasRun=!0;let n=i=>(this.cleanupFns??=[]).push(i),e=Ao(this),t=Vl(!1);try{this.maybeCleanup(),this.fn(n)}finally{Vl(t),pl(this,e)}},maybeCleanup(){if(this.cleanupFns?.length)try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[]}}}),AT=Ot(Ct({},D_),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){Ro(this),this.onDestroyFn(),this.maybeCleanup(),this.scheduler.remove(this)}}),RT=Ot(Ct({},D_),{consumerMarkedDirty(){this.view[Ge]|=8192,ea(this.view),this.notifier.notify(13)},destroy(){Ro(this),this.onDestroyFn(),this.maybeCleanup(),this.view[Jr]?.delete(this)}});function NT(n,e,t){let i=Object.create(RT);return i.view=n,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=e,i.fn=t,n[Jr]??=new Set,n[Jr].add(i),i.consumerMarkedDirty(i),i}function PT(n,e,t){let i=Object.create(AT);return i.fn=n,i.scheduler=e,i.notifier=t,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.schedule(i),i.notifier.notify(12),i}var Oi=new mt("");var I_=null;function aa(){return I_}function ap(n){I_??=n}var oa=class{};var ki=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=sp({type:n});static \u0275inj=mh({})}return n})();function lp(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let i=t.indexOf("="),[r,s]=i==-1?[t,""]:[t.slice(0,i),t.slice(i+1)];if(r.trim()===e)return decodeURIComponent(s)}return null}var cp="browser",A_="server";function bc(n){return n===A_}var la=class{};var Ec=new mt(""),hp=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,i){this._zone=i,t.forEach(r=>{r.manager=this}),this._plugins=t.slice().reverse()}addEventListener(t,i,r,s){return this._findPluginFor(i).addEventListener(t,i,r,s)}getZone(){return this._zone}_findPluginFor(t){let i=this._eventNameToPlugin.get(t);if(i)return i;if(i=this._plugins.find(s=>s.supports(t)),!i)throw new it(5101,!1);return this._eventNameToPlugin.set(t,i),i}static \u0275fac=function(i){return new(i||n)(Dt(Ec),Dt(xn))};static \u0275prov=Gt({token:n,factory:n.\u0275fac})}return n})(),ca=class{_doc;constructor(e){this._doc=e}manager},Sc="ng-app-id";function R_(n){for(let e of n)e.remove()}function N_(n,e){let t=e.createElement("style");return t.textContent=n,t}function FT(n,e,t,i){let r=n.head?.querySelectorAll(`style[${Sc}="${e}"],link[${Sc}="${e}"]`);if(r)for(let s of r)s.removeAttribute(Sc),s instanceof HTMLLinkElement?i.set(s.href.slice(s.href.lastIndexOf("/")+1),{usage:0,elements:[s]}):s.textContent&&t.set(s.textContent,{usage:0,elements:[s]})}function dp(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var pp=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;isServer;constructor(t,i,r,s={}){this.doc=t,this.appId=i,this.nonce=r,this.isServer=bc(s),FT(t,i,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,i){for(let r of t)this.addUsage(r,this.inline,N_);i?.forEach(r=>this.addUsage(r,this.external,dp))}removeStyles(t,i){for(let r of t)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(t,i,r){let s=i.get(t);s?s.usage++:i.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(t,this.doc)))})}removeUsage(t,i){let r=i.get(t);r&&(r.usage--,r.usage<=0&&(R_(r.elements),i.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])R_(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(t,N_(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(t,dp(i,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,i){return this.nonce&&i.setAttribute("nonce",this.nonce),this.isServer&&i.setAttribute(Sc,this.appId),t.appendChild(i)}static \u0275fac=function(i){return new(i||n)(Dt(Oi),Dt(Bh),Dt(Hh,8),Dt(ra))};static \u0275prov=Gt({token:n,factory:n.\u0275fac})}return n})(),up={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},mp=/%COMP%/g;var L_="%COMP%",OT=`_nghost-${L_}`,kT=`_ngcontent-${L_}`,UT=!0,BT=new mt("",{providedIn:"root",factory:()=>UT});function VT(n){return kT.replace(mp,n)}function HT(n){return OT.replace(mp,n)}function F_(n,e){return e.map(t=>t.replace(mp,n))}var gp=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;platformId;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;platformIsServer;constructor(t,i,r,s,o,a,l,c=null,u=null){this.eventManager=t,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=s,this.doc=o,this.platformId=a,this.ngZone=l,this.nonce=c,this.tracingService=u,this.platformIsServer=bc(a),this.defaultRenderer=new ua(t,o,l,this.platformIsServer,this.tracingService)}createRenderer(t,i){if(!t||!i)return this.defaultRenderer;this.platformIsServer&&i.encapsulation===Pi.ShadowDom&&(i=Ot(Ct({},i),{encapsulation:Pi.Emulated}));let r=this.getOrCreateRenderer(t,i);return r instanceof Mc?r.applyToHost(t):r instanceof da&&r.applyStyles(),r}getOrCreateRenderer(t,i){let r=this.rendererByCompId,s=r.get(i.id);if(!s){let o=this.doc,a=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.platformIsServer,h=this.tracingService;switch(i.encapsulation){case Pi.Emulated:s=new Mc(l,c,i,this.appId,u,o,a,d,h);break;case Pi.ShadowDom:return new fp(l,c,t,i,o,a,this.nonce,d,h);default:s=new da(l,c,i,u,o,a,d,h);break}r.set(i.id,s)}return s}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(i){return new(i||n)(Dt(hp),Dt(pp),Dt(Bh),Dt(BT),Dt(Oi),Dt(ra),Dt(xn),Dt(Hh),Dt(cc,8))};static \u0275prov=Gt({token:n,factory:n.\u0275fac})}return n})(),ua=class{eventManager;doc;ngZone;platformIsServer;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,i,r,s){this.eventManager=e,this.doc=t,this.ngZone=i,this.platformIsServer=r,this.tracingService=s}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(up[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(P_(e)?e.content:e).appendChild(t)}insertBefore(e,t,i){e&&(P_(e)?e.content:e).insertBefore(t,i)}removeChild(e,t){t.remove()}selectRootElement(e,t){let i=typeof e=="string"?this.doc.querySelector(e):e;if(!i)throw new it(-5104,!1);return t||(i.textContent=""),i}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,i,r){if(r){t=r+":"+t;let s=up[r];s?e.setAttributeNS(s,t,i):e.setAttribute(t,i)}else e.setAttribute(t,i)}removeAttribute(e,t,i){if(i){let r=up[i];r?e.removeAttributeNS(r,t):e.removeAttribute(`${i}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,i,r){r&(Er.DashCase|Er.Important)?e.style.setProperty(t,i,r&Er.Important?"important":""):e.style[t]=i}removeStyle(e,t,i){i&Er.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,i){e!=null&&(e[t]=i)}setValue(e,t){e.nodeValue=t}listen(e,t,i,r){if(typeof e=="string"&&(e=aa().getGlobalEventTarget(this.doc,e),!e))throw new it(5102,!1);let s=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(s=this.tracingService.wrapEventListener(e,t,s)),this.eventManager.addEventListener(e,t,s,r)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;(this.platformIsServer?this.ngZone.runGuarded(()=>e(t)):e(t))===!1&&t.preventDefault()}}};function P_(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var fp=class extends ua{sharedStylesHost;hostEl;shadowRoot;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,l,c),this.sharedStylesHost=t,this.hostEl=i,this.shadowRoot=i.attachShadow({mode:"open"}),this.sharedStylesHost.addHost(this.shadowRoot);let u=r.styles;u=F_(r.id,u);for(let h of u){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=h,this.shadowRoot.appendChild(f)}let d=r.getExternalStyles?.();if(d)for(let h of d){let f=dp(h,s);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,i){return super.insertBefore(this.nodeOrShadowRoot(e),t,i)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost.removeHost(this.shadowRoot)}},da=class extends ua{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,a,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=r;let u=i.styles;this.styles=c?F_(c,u):u,this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Mc=class extends da{contentAttr;hostAttr;constructor(e,t,i,r,s,o,a,l,c){let u=r+"-"+i.id;super(e,t,i,s,o,a,l,c,u),this.contentAttr=VT(u),this.hostAttr=HT(u)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let i=super.createElement(e,t);return super.setAttribute(i,this.contentAttr,""),i}};var wc=class n extends oa{supportsDOMEvents=!0;static makeCurrent(){ap(new n)}onAndCancel(e,t,i,r){return e.addEventListener(t,i,r),()=>{e.removeEventListener(t,i,r)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=zT();return t==null?null:GT(t)}resetBaseElement(){fa=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return lp(document.cookie,e)}},fa=null;function zT(){return fa=fa||document.head.querySelector("base"),fa?fa.getAttribute("href"):null}function GT(n){return new URL(n,document.baseURI).pathname}var WT=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Gt({token:n,factory:n.\u0275fac})}return n})(),k_=(()=>{class n extends ca{constructor(t){super(t)}supports(t){return!0}addEventListener(t,i,r,s){return t.addEventListener(i,r,s),()=>this.removeEventListener(t,i,r,s)}removeEventListener(t,i,r,s){return t.removeEventListener(i,r,s)}static \u0275fac=function(i){return new(i||n)(Dt(Oi))};static \u0275prov=Gt({token:n,factory:n.\u0275fac})}return n})(),O_=["alt","control","meta","shift"],jT={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},$T={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},U_=(()=>{class n extends ca{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,i,r,s){let o=n.parseEventName(i),a=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>aa().onAndCancel(t,o.domEventName,a,s))}static parseEventName(t){let i=t.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let s=n._normalizeKey(i.pop()),o="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),o="code."),O_.forEach(c=>{let u=i.indexOf(c);u>-1&&(i.splice(u,1),o+=c+".")}),o+=s,i.length!=0||s.length===0)return null;let l={};return l.domEventName=r,l.fullKey=o,l}static matchEventFullKeyCode(t,i){let r=jT[t.key]||t.key,s="";return i.indexOf("code.")>-1&&(r=t.code,s="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),O_.forEach(o=>{if(o!==r){let a=$T[o];a(t)&&(s+=o+".")}}),s+=r,s===i)}static eventCallback(t,i,r){return s=>{n.matchEventFullKeyCode(s,t)&&r.runGuarded(()=>i(s))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(i){return new(i||n)(Dt(Oi))};static \u0275prov=Gt({token:n,factory:n.\u0275fac})}return n})();function yp(n,e,t){return C_(Ct({rootComponent:n,platformRef:t?.platformRef},qT(e)))}function qT(n){return{appProviders:[...KT,...n?.providers??[]],platformProviders:JT}}function XT(){wc.makeCurrent()}function YT(){return new Ni}function ZT(){return My(document),document}var JT=[{provide:ra,useValue:cp},{provide:Vh,useValue:XT,multi:!0},{provide:Oi,useFactory:ZT}];var KT=[{provide:ic,useValue:"root"},{provide:Ni,useFactory:YT},{provide:Ec,useClass:k_,multi:!0,deps:[Oi]},{provide:Ec,useClass:U_,multi:!0,deps:[Oi]},gp,pp,hp,{provide:Ns,useExisting:gp},{provide:la,useClass:WT},[]];var ha={circle:{label:"Circle",width:10,height:8,note:"Classic single-guild circular turntable (10m \xD7 8m)"},row:{label:"Long Row",width:14,height:5,note:"Fence-line hedgerow or alley-cropping strip (14m \xD7 5m)"},multi:{label:"Multi-Guild",width:14,height:8,note:"Wide plot for 2\u20133 overlapping guilds & shared bridges (14m \xD7 8m)"}},Tc={woodchips:{label:"Woodchips",note:"Fungal-rich arborist mulch that locks in moisture & suppresses weeds",bgHex:"#dfd3be",dotHex:"#a98960"},meadow:{label:"Meadow",note:"Soft orchard grass & wildflowers for pollinator alleys",bgHex:"#d7e5c6",dotHex:"#7fa364"},humus:{label:"Leaf Mold",note:"Dark woodland humus & compost for shade-loving roots",bgHex:"#cfc7b8",dotHex:"#6b5542"},gravel:{label:"Warm Gravel",note:"Free-draining limestone gravel for dry Mediterranean sun-traps",bgHex:"#e8e0cf",dotHex:"#b8a88a"}},B_={"central-eu":{label:"Central Europe / Austria",zone:"USDA 6b\u20137a"},maritime:{label:"Temperate Maritime / PNW",zone:"USDA 8a\u20138b"},mediterranean:{label:"Mediterranean / Warm Dry",zone:"USDA 9b\u201310a"}},V_={canopy:{label:"Canopy Anchor",color:"#2b6e44"},"nitrogen-fixer":{label:"Nitrogen Fixer",color:"#1fa35b"},accumulator:{label:"Dynamic Accumulator",color:"#7c52b8"},pollinator:{label:"Pollinator Magnet",color:"#d4941e"},mulch:{label:"Living Mulch",color:"#4c9450"},"pest-confuser":{label:"Pest Confuser",color:"#c44d63"}},H_=[{layer:1,label:"Canopy",height:"3.5m+",role:"Tall focal fruit/nut trees casting dappled shade",color:"#1f6a40"},{layer:2,label:"Sub-Canopy",height:"~2.5m",role:"Smaller trees & woody nitrogen-fixers",color:"#3b804e"},{layer:3,label:"Shrub",height:"~1.8m",role:"Berry bushes placed around the sunny drip line",color:"#5b8a42"},{layer:4,label:"Herbaceous",height:"~1.0m",role:"Mineral-mining, aromatic & pollinator herbs",color:"#7c52b8"},{layer:5,label:"Groundcover",height:"<0.4m",role:"Spreading living mulch that holds soil moisture",color:"#4c9450"},{layer:6,label:"Root / Bulb",height:"Underground",role:"Shade-tolerant bulbs & edible roots below trees",color:"#a06938"},{layer:7,label:"Vine / Climber",height:"Vertical",role:"Climbs poles or tree edges for vertical harvest",color:"#c85a32"}],z_=["J","F","M","A","M","J","J","A","S","O","N","D"],_p=[{id:"apple",name:"Heritage Apple",scientificName:"Malus domestica",layer:1,layerLabel:"Canopy",radiusMeters:1.8,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#c94545",shortNote:"Classic temperate guild anchor; casts dappled shade northward."},{id:"fig",name:"Hardy Fig",scientificName:"Ficus carica",layer:1,layerLabel:"Canopy",radiusMeters:1.7,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["maritime","mediterranean","central-eu"],harvestMonths:[7,8,9],color:"#7f4c7a",shortNote:"Loves warm sunny spots; generous late-summer fruit."},{id:"hazelnut",name:"Hazelnut",scientificName:"Corylus avellana",layer:2,layerLabel:"Sub-Canopy",radiusMeters:1.35,castsShade:!0,sunNeed:"partial",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#9c6b39",shortNote:"Protein-rich autumn nuts; thrives on sunny or partly shaded edges."},{id:"autumn_olive",name:"Sea Buckthorn / Goumi",scientificName:"Elaeagnus multiflora",layer:3,layerLabel:"Shrub",radiusMeters:1.05,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8],color:"#d97a2b",shortNote:"Woody nitrogen-fixing berry shrub that supercharges neighboring fruit trees."},{id:"elderberry",name:"Elderberry",scientificName:"Sambucus nigra",layer:3,layerLabel:"Shrub",radiusMeters:1.1,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[5,6,8,9],color:"#5c2d73",shortNote:"Spring blossoms and late-summer berries; wildlife magnet."},{id:"comfrey",name:"Bocking 14 Comfrey",scientificName:"Symphytum \xD7 uplandicum",layer:4,layerLabel:"Herbaceous",radiusMeters:.65,castsShade:!1,sunNeed:"partial",functions:["accumulator","mulch","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[4,5,6,7,8,9],color:"#7d5eb8",shortNote:"Deep taproot mines potassium & minerals; chop-and-drop mulch powerhouse."},{id:"lavender",name:"Lavender",scientificName:"Lavandula angustifolia",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["pollinator","pest-confuser"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8],color:"#8e6ce0",shortNote:"Aromatic bee magnet that confuses orchard pests on sunny southern edges."},{id:"chives",name:"Chives & Alliums",scientificName:"Allium schoenoprasum",layer:4,layerLabel:"Herbaceous",radiusMeters:.45,castsShade:!1,sunNeed:"full",functions:["pest-confuser","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[4,5,6,7,8,9],color:"#c75b82",shortNote:"Classic apple-tree companion that deters aphids and apple scab."},{id:"clover",name:"White Clover",scientificName:"Trifolium repens",layer:5,layerLabel:"Groundcover",radiusMeters:.8,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","mulch","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8],color:"#4ea352",shortNote:"Living carpet that fixes atmospheric nitrogen and holds soil moisture."},{id:"strawberry",name:"Alpine Strawberry",scientificName:"Fragaria vesca",layer:5,layerLabel:"Groundcover",radiusMeters:.55,castsShade:!1,sunNeed:"partial",functions:["mulch"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8,9],color:"#cf3c4e",shortNote:"Edible groundcover that fruits happily in dappled orchard light."},{id:"wild_garlic",name:"Wild Garlic (B\xE4rlauch)",scientificName:"Allium ursinum",layer:6,layerLabel:"Root / Shade",radiusMeters:.6,castsShade:!1,sunNeed:"shade",functions:["pest-confuser","mulch"],climates:["central-eu","maritime"],harvestMonths:[3,4,5],color:"#2e8247",shortNote:"Thrives on the cool northern shade side of canopy trees in early spring."},{id:"runner_bean",name:"Scarlet Runner Bean",scientificName:"Phaseolus coccineus",layer:7,layerLabel:"Vine",radiusMeters:.5,castsShade:!1,sunNeed:"full",functions:["nitrogen-fixer","pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[7,8,9,10],color:"#d94848",shortNote:"Climbs upward for light while fixing nitrogen and feeding hummingbirds/bees."},{id:"black_currant",name:"Black Currant",scientificName:"Ribes nigrum",layer:3,layerLabel:"Shrub",radiusMeters:.95,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[6,7],color:"#432954",shortNote:"Shade-tolerant vitamin-C berry shrub that fruits happily along northern tree edges."},{id:"rhubarb",name:"Garden Rhubarb",scientificName:"Rheum rhabarbarum",layer:4,layerLabel:"Herbaceous",radiusMeters:.75,castsShade:!1,sunNeed:"partial",functions:["mulch","accumulator"],climates:["central-eu","maritime"],harvestMonths:[4,5,6],color:"#b8374a",shortNote:"Giant umbrella leaves smother weeds naturally while yielding tart ruby spring stalks."},{id:"borage",name:"Starflower Borage",scientificName:"Borago officinalis",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["pollinator","accumulator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[5,6,7,8,9],color:"#2e64c4",shortNote:"Refills nectar every 2 minutes for bees; deep taproot mines potassium and calcium."},{id:"pear",name:"European Pear",scientificName:"Pyrus communis",layer:1,layerLabel:"Canopy",radiusMeters:1.75,castsShade:!0,sunNeed:"full",functions:["canopy"],climates:["central-eu","maritime"],harvestMonths:[8,9,10],color:"#9e9c34",shortNote:"Graceful upright orchard tree with lighter, narrower shade than heritage apple."},{id:"gooseberry",name:"European Gooseberry",scientificName:"Ribes uva-crispa",layer:3,layerLabel:"Shrub",radiusMeters:.85,castsShade:!1,sunNeed:"partial",functions:["pollinator"],climates:["central-eu","maritime"],harvestMonths:[6,7],color:"#889941",shortNote:"Classic cool-climate understory berry that fruits reliably in dappled tree shade."},{id:"rosemary",name:"Woody Rosemary",scientificName:"Salvia rosmarinus",layer:4,layerLabel:"Herbaceous",radiusMeters:.65,castsShade:!1,sunNeed:"full",functions:["pollinator","pest-confuser"],climates:["mediterranean","maritime","central-eu"],harvestMonths:[3,4,5,6,7,8,9,10,11],color:"#3f6e5c",shortNote:"Evergreen aromatic shrub-herb that deters orchard moths and feeds early bees."},{id:"yarrow",name:"Common Yarrow",scientificName:"Achillea millefolium",layer:4,layerLabel:"Herbaceous",radiusMeters:.55,castsShade:!1,sunNeed:"full",functions:["accumulator","pollinator","pest-confuser"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[6,7,8,9],color:"#c9a64b",shortNote:"Dynamic accumulator whose flat flower heads summon ladybugs and hoverflies."},{id:"grape",name:"Hardy Grapevine",scientificName:"Vitis vinifera",layer:7,layerLabel:"Vine",radiusMeters:.85,castsShade:!1,sunNeed:"full",functions:["pollinator"],climates:["central-eu","maritime","mediterranean"],harvestMonths:[8,9,10],color:"#5f377a",shortNote:"Vertical climbing vine that turns sunlit trellises and warm edges into heavy autumn yield."}],Tt=Object.fromEntries(_p.map(n=>[n.id,n])),Bs=[{id:"apple_guild",name:"Heritage Apple Guild",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Classic Tree Guild",story:"Text-book temperate fruit tree guild: comfrey mines minerals, clover & autumn olive fix nitrogen, chives confuse aphids, and wild garlic tucks into the cool northern shade.",plants:[{speciesId:"apple",x:5,y:4},{speciesId:"comfrey",x:3.4,y:4.8},{speciesId:"clover",x:5.4,y:5.7},{speciesId:"lavender",x:6.7,y:5.2},{speciesId:"chives",x:4.2,y:5.6},{speciesId:"wild_garlic",x:4.8,y:2.1},{speciesId:"strawberry",x:6.4,y:3.4},{speciesId:"autumn_olive",x:2,y:3.4}]},{id:"fig_sun_trap",name:"Mediterranean Fig Sun-Trap",category:"Orchard",climate:"mediterranean",site:"Warm South-Facing \xB7 Drought-Tolerant",story:"Built for hot, dry yards: Hardy Fig anchors the center while drought-loving Lavender, Borage, and Chives draw pollinators and White Clover shades the soil from baking sun.",plants:[{speciesId:"fig",x:5,y:3.6},{speciesId:"lavender",x:3.6,y:5.2},{speciesId:"lavender",x:6.4,y:5.2},{speciesId:"borage",x:5,y:5.6},{speciesId:"clover",x:4.2,y:4.8},{speciesId:"chives",x:6.2,y:4.4},{speciesId:"strawberry",x:3.6,y:3.8},{speciesId:"runner_bean",x:7,y:3.6}]},{id:"hazelnut_coppice",name:"Hazelnut & Currant Coppice",category:"Orchard",climate:"central-eu",site:"Sun to Part-Shade \xB7 Nut & Berry",story:"A productive mid-height nut guild that fits medium yards: Hazelnut pairs with shade-tolerant Black Currant, Rhubarb living mulch, and nitrogen-fixing Autumn Olive.",plants:[{speciesId:"hazelnut",x:4.8,y:3.8},{speciesId:"autumn_olive",x:2.3,y:4.3},{speciesId:"black_currant",x:7,y:3.2},{speciesId:"rhubarb",x:3.5,y:5.1},{speciesId:"comfrey",x:6,y:4.9},{speciesId:"wild_garlic",x:4.8,y:2.3},{speciesId:"clover",x:4.8,y:5.4}]},{id:"berry_pollinator_border",name:"Sunny Berry & Pollinator Border",category:"Small Space",climate:"central-eu",site:"No Tall Tree \xB7 Courtyard / Small Yard",story:"Proof you do not need a canopy tree! Elderberry and Black Currant anchor a compact berry border ringed with Borage, Lavender, Alpine Strawberries, and Chives.",plants:[{speciesId:"elderberry",x:3.8,y:3.4},{speciesId:"black_currant",x:6.5,y:3.6},{speciesId:"borage",x:5.1,y:4.8},{speciesId:"lavender",x:3.3,y:5.1},{speciesId:"strawberry",x:6.4,y:5.2},{speciesId:"chives",x:4.4,y:5.7},{speciesId:"clover",x:5.6,y:5.8}]},{id:"kitchen_herb_patch",name:"Kitchen Pantry & Bean Trellis",category:"Small Space",climate:"maritime",site:"Compact Full Sun \xB7 Daily Cooking Yield",story:"High-yield edible border with zero tall trees: vertical Scarlet Runner Beans climb behind Rhubarb, Chives, Lavender, Borage, and ever-bearing Alpine Strawberries.",plants:[{speciesId:"runner_bean",x:4.1,y:2.8},{speciesId:"runner_bean",x:5.9,y:2.8},{speciesId:"rhubarb",x:3.4,y:4.4},{speciesId:"borage",x:5,y:4.3},{speciesId:"lavender",x:6.6,y:4.4},{speciesId:"chives",x:4.3,y:5.5},{speciesId:"strawberry",x:5.7,y:5.5},{speciesId:"clover",x:5,y:6.1}]},{id:"woodland_edge",name:"Shady Woodland Edge Glade",category:"Shade & Edge",climate:"central-eu",site:"Dappled / Partial Shade \xB7 Cool North Side",story:"Designed for cooler or north-facing slopes: Wild Garlic carpets the northern tree shadow while Black Currant, Rhubarb, Comfrey, and Alpine Strawberry thrive in dappled light.",plants:[{speciesId:"hazelnut",x:3.6,y:3.4},{speciesId:"elderberry",x:6.9,y:3.5},{speciesId:"wild_garlic",x:3.6,y:1.9},{speciesId:"black_currant",x:5.4,y:2.8},{speciesId:"rhubarb",x:4.6,y:4.6},{speciesId:"comfrey",x:6.2,y:4.7},{speciesId:"strawberry",x:5.2,y:5.6}]},{id:"soil_pioneer",name:"Soil-Repair Pioneer Guild",category:"Soil & Wildlife",climate:"central-eu",site:"Compacted Clay / Tired Lawn Restoration",story:"Supercharges dead soil in 2\u20133 seasons: Autumn Olive, White Clover, and Runner Beans pump in nitrogen while deep Comfrey and Borage taproots break clay and cycle minerals.",plants:[{speciesId:"autumn_olive",x:5,y:3.8},{speciesId:"comfrey",x:3.5,y:4.4},{speciesId:"comfrey",x:6.5,y:4.4},{speciesId:"borage",x:4.3,y:5.4},{speciesId:"borage",x:5.7,y:5.4},{speciesId:"clover",x:5,y:5},{speciesId:"rhubarb",x:3.9,y:2.6},{speciesId:"runner_bean",x:6.3,y:2.8}]},{id:"all_season_pantry",name:"All-Season Harvest Pantry",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Continuous Mar\u2013Oct Harvest",story:"Tuned for the 12-month calendar: Wild Garlic & Rhubarb open spring, Black Currant & Strawberries carry summer, and Heritage Apple, Runner Beans & Autumn Olive close autumn.",plants:[{speciesId:"apple",x:5,y:4},{speciesId:"wild_garlic",x:5,y:2.1},{speciesId:"rhubarb",x:3.3,y:4.5},{speciesId:"black_currant",x:7.4,y:3.4},{speciesId:"strawberry",x:6.3,y:5.2},{speciesId:"chives",x:4.4,y:5.6},{speciesId:"runner_bean",x:5.8,y:5.8},{speciesId:"autumn_olive",x:2.1,y:3.3},{speciesId:"borage",x:3.8,y:5.5}]},{id:"pollinator_haven",name:"Starflower & Lavender Pollinator Haven",category:"Soil & Wildlife",climate:"maritime",site:"Sunny Meadow \xB7 Bees, Hoverflies & Birds",story:"Non-stop nectar from April to October: Elderberry and Borage anchor a bee sanctuary ringed with fragrant Lavender, Chives, White Clover, and Scarlet Runner Beans.",plants:[{speciesId:"elderberry",x:5,y:3.5},{speciesId:"borage",x:3.6,y:4.6},{speciesId:"borage",x:6.4,y:4.6},{speciesId:"lavender",x:4.2,y:5.6},{speciesId:"lavender",x:5.8,y:5.6},{speciesId:"chives",x:5,y:5.2},{speciesId:"clover",x:3.2,y:3.6},{speciesId:"runner_bean",x:6.9,y:3.4}]},{id:"edible_hedgerow",name:"Three-Tier Edible Privacy Hedge",category:"Shade & Edge",climate:"central-eu",plotShape:"row",site:"Long Row (14m \xD7 5m) \xB7 Living Windbreak",story:"A 14-meter layered fence-line hedgerow: Hazelnut, Autumn Olive, and Elderberry step down from the North back edge to Black Currant, Comfrey, Lavender, and Strawberries along the sunny South front.",plants:[{speciesId:"hazelnut",x:2.4,y:1.6},{speciesId:"autumn_olive",x:6.4,y:1.5},{speciesId:"elderberry",x:10.6,y:1.6},{speciesId:"black_currant",x:4.4,y:2.9},{speciesId:"gooseberry",x:8.5,y:2.9},{speciesId:"comfrey",x:12.2,y:2.7},{speciesId:"strawberry",x:2.8,y:3.8},{speciesId:"clover",x:6.5,y:3.9},{speciesId:"lavender",x:10.5,y:3.9}]},{id:"pear_yarrow_guild",name:"European Pear & Yarrow Guild",category:"Orchard",climate:"central-eu",site:"Full Sun \xB7 Classic Pear Understory",story:"Graceful European Pear anchors the center while Yarrow summons beneficial hoverflies, Gooseberry fruits along the dappled edge, Comfrey mines minerals, and Wild Garlic fills the cool North shade.",plants:[{speciesId:"pear",x:5,y:4},{speciesId:"yarrow",x:3.6,y:5.1},{speciesId:"yarrow",x:6.3,y:5.2},{speciesId:"gooseberry",x:7.3,y:3.7},{speciesId:"comfrey",x:3.3,y:4.1},{speciesId:"clover",x:5,y:5.7},{speciesId:"wild_garlic",x:5,y:2.1},{speciesId:"autumn_olive",x:2,y:3.2}]},{id:"mediterranean_vineyard",name:"Rosemary & Grape Sun Pergola",category:"Orchard",climate:"mediterranean",site:"Hot & Dry \xB7 Mediterranean Patio",story:"A sun-drenched Mediterranean oasis: Hardy Fig pairs with climbing Hardy Grapevines on the sunny flank, underscored by drought-hardy Rosemary, Lavender, Yarrow, Borage, and White Clover.",plants:[{speciesId:"fig",x:4.5,y:3.6},{speciesId:"grape",x:7,y:3.6},{speciesId:"grape",x:7.4,y:5},{speciesId:"rosemary",x:3.1,y:4.9},{speciesId:"lavender",x:5.8,y:5.3},{speciesId:"yarrow",x:4.4,y:5.6},{speciesId:"borage",x:5.9,y:4.3},{speciesId:"clover",x:3.9,y:4.7}]},{id:"apothecary_tea_garden",name:"Culinary Tea & Apothecary Border",category:"Small Space",climate:"maritime",site:"No Tall Tree \xB7 Aromatic Herb Sanctuary",story:"Zero tall trees needed\u2014an intensely fragrant culinary & tea border layering evergreen Rosemary, Lavender, Yarrow, Starflower Borage, Chives, Alpine Strawberry, and White Clover.",plants:[{speciesId:"rosemary",x:3.7,y:3.4},{speciesId:"rosemary",x:6.3,y:3.4},{speciesId:"yarrow",x:5,y:3.1},{speciesId:"lavender",x:3.3,y:4.9},{speciesId:"borage",x:5,y:4.6},{speciesId:"lavender",x:6.7,y:4.9},{speciesId:"chives",x:4.2,y:5.6},{speciesId:"strawberry",x:5.8,y:5.6},{speciesId:"clover",x:5,y:6.2}]},{id:"gooseberry_shade_understory",name:"Gooseberry & Currant Shade Glade",category:"Shade & Edge",climate:"central-eu",site:"Dappled Shade \xB7 Cool Orchard Understory",story:"Built for cooler sites and dappled light: European Pear and Hazelnut cast light shade over Gooseberry, Black Currant, Rhubarb, Wild Garlic, and Alpine Strawberries.",plants:[{speciesId:"pear",x:3.6,y:3.6},{speciesId:"hazelnut",x:6.8,y:3.5},{speciesId:"gooseberry",x:5.4,y:4.9},{speciesId:"black_currant",x:2.6,y:5.2},{speciesId:"wild_garlic",x:3.6,y:1.9},{speciesId:"rhubarb",x:6.6,y:5.1},{speciesId:"strawberry",x:4.2,y:5.5},{speciesId:"yarrow",x:5.1,y:6}]},{id:"dual_orchard_bridge",name:"Twin Apple & Pear Bridge Guild",category:"Orchard",climate:"central-eu",plotShape:"multi",site:"Multi-Guild Plot (14m \xD7 8m) \xB7 Shared Support Bridge",story:"Shows how neighboring guilds connect: Heritage Apple and European Pear sit side-by-side while a shared Autumn Olive, Comfrey, and Yarrow pollinator corridor bridges nitrogen and beneficial insects to both trees.",plants:[{speciesId:"apple",x:3.8,y:4},{speciesId:"pear",x:10.2,y:4},{speciesId:"autumn_olive",x:7,y:3.7},{speciesId:"comfrey",x:5.6,y:5},{speciesId:"comfrey",x:8.4,y:5},{speciesId:"yarrow",x:7,y:5.5},{speciesId:"clover",x:3.9,y:5.7},{speciesId:"clover",x:10.1,y:5.7},{speciesId:"wild_garlic",x:3.8,y:2.1},{speciesId:"wild_garlic",x:10.2,y:2.1},{speciesId:"chives",x:2.3,y:5.1},{speciesId:"borage",x:11.7,y:5.1}]},{id:"fenceline_berry_alley",name:"South-Facing Grape & Berry Row",category:"Small Space",climate:"maritime",plotShape:"row",site:"Long Row (14m \xD7 5m) \xB7 Fence / Driveway Strip",story:"Turns a narrow sunny fence line into an edible alley: trellised Hardy Grapevines and Runner Beans line the North fence behind Black Currant, Gooseberry, Rosemary, Lavender, and Alpine Strawberries.",plants:[{speciesId:"grape",x:2.6,y:1.4},{speciesId:"grape",x:6.4,y:1.4},{speciesId:"runner_bean",x:10.6,y:1.4},{speciesId:"black_currant",x:4.5,y:2.4},{speciesId:"gooseberry",x:8.5,y:2.4},{speciesId:"rosemary",x:12.1,y:2.5},{speciesId:"lavender",x:2.8,y:3.6},{speciesId:"borage",x:6.4,y:3.6},{speciesId:"strawberry",x:9.8,y:3.7},{speciesId:"chives",x:4.6,y:3.8}]}],vp=Object.fromEntries(Bs.map(n=>[n.id,n.plants]));var G_="guildcraft_layout_v1",xp="guildcraft_saved_guilds_v1",Ui=class n{plotShape=yt("circle");get yardWidth(){return ha[this.plotShape()].width}get yardHeight(){return ha[this.plotShape()].height}climate=yt("central-eu");groundStyle=yt("woodchips");activeBrushSpeciesId=yt(null);selectedPlantUid=yt(null);showSynergies=yt(!0);showShade=yt(!0);showLabels=yt(!0);activePresetId=yt("apple_guild");activeMonth=yt(null);plants=yt(this.loadInitialPlants());savedGuilds=yt(this.loadSavedGuilds());uidCounter=100;activePreset=Ft(()=>{let e=this.activePresetId();return e?Bs.find(t=>t.id===e)??null:null});availableSpecies=Ft(()=>{let e=this.climate();return _p.filter(t=>t.climates.includes(e))});selectedPlant=Ft(()=>{let e=this.selectedPlantUid();return this.plants().find(t=>t.uid===e)??null});spatialLinks=Ft(()=>{let e=this.plants(),t=[];for(let i=0;i<e.length;i++){let r=e[i],s=Tt[r.speciesId];if(!s)continue;let o=!1;for(let a=i+1;a<e.length;a++){let l=e[a],c=Tt[l.speciesId];if(!c)continue;let u=Math.hypot(r.x-l.x,r.y-l.y),d=`${u.toFixed(1)} m`;if(s.layer<=2&&c.layer!==7&&u<.6?t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${c.name} is too close to ${s.name} trunk (${d}) \u2014 leave 0.6 m clear`}):c.layer<=2&&s.layer!==7&&u<.6&&t.push({fromUid:l.uid,toUid:r.uid,kind:"warning",label:`${s.name} is too close to ${c.name} trunk (${d}) \u2014 leave 0.6 m clear`}),s.layer<=3&&c.layer===s.layer){let p=(s.radiusMeters+c.radiusMeters)*.82;u<p&&t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${s.name} & ${c.name} are crowded (${d}) \u2014 aim for ~${(s.radiusMeters+c.radiusMeters).toFixed(1)} m`})}s.layer<=2&&c.layer===3&&u<s.radiusMeters*.9?t.push({fromUid:r.uid,toUid:l.uid,kind:"warning",label:`${c.name} is under ${s.name} canopy \u2014 move shrub outside drip line`}):c.layer<=2&&s.layer===3&&u<c.radiusMeters*.9&&t.push({fromUid:l.uid,toUid:r.uid,kind:"warning",label:`${s.name} is under ${c.name} canopy \u2014 move shrub outside drip line`});let h=s.radiusMeters+c.radiusMeters+1.25;if(u<=h&&u>=.55){let p=s.layer<=3,_=c.layer<=3;p&&c.functions.includes("nitrogen-fixer")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} feeds nitrogen to ${s.name} (${d})`}):_&&s.functions.includes("nitrogen-fixer")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} feeds nitrogen to ${c.name} (${d})`}),p&&c.functions.includes("accumulator")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} mines minerals for ${s.name} (${d})`}):_&&s.functions.includes("accumulator")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} mines minerals for ${c.name} (${d})`}),p&&c.functions.includes("pest-confuser")?t.push({fromUid:l.uid,toUid:r.uid,kind:"synergy",label:`${c.name} protects ${s.name} from pests (${d})`}):_&&s.functions.includes("pest-confuser")&&t.push({fromUid:r.uid,toUid:l.uid,kind:"synergy",label:`${s.name} protects ${c.name} from pests (${d})`})}let f=(p,_,m,g)=>{if(!_.castsShade||g.castsShade)return!1;let M=Math.abs(m.x-p.x)<_.radiusMeters*.95,C=m.y<p.y&&m.y>p.y-_.radiusMeters*1.45;return M&&C?(g.sunNeed==="shade"?t.push({fromUid:p.uid,toUid:m.uid,kind:"synergy",label:`${_.name} shelters ${g.name} in cool northern shade`}):g.sunNeed==="full"&&t.push({fromUid:p.uid,toUid:m.uid,kind:"warning",label:`${g.name} gets too much shade under ${_.name} \u2014 move South`}),!0):!1};f(r,s,l,c),f(l,c,r,s)&&(o=!0)}s.sunNeed==="shade"&&(o||e.some(l=>{if(l.uid===r.uid)return!1;let c=Tt[l.speciesId];return c?.castsShade?Math.abs(r.x-l.x)<c.radiusMeters*.95&&r.y<l.y&&r.y>l.y-c.radiusMeters*1.45:!1})||t.push({fromUid:r.uid,toUid:r.uid,kind:"warning",label:`${s.name} gets too much direct sun \u2014 move to the cool North side of a tree`}))}return t});coveredFunctions=Ft(()=>{let e=new Set;for(let t of this.plants())Tt[t.speciesId]?.functions.forEach(r=>e.add(r));return e});guildScore=Ft(()=>{let e=this.coveredFunctions().size/6*55,t=this.spatialLinks().filter(s=>s.kind==="synergy").length,i=this.spatialLinks().filter(s=>s.kind==="warning").length,r=e+Math.min(45,t*7)-i*10;return Math.max(0,Math.min(100,Math.round(r)))});monthlyHarvest=Ft(()=>{let e=new Array(12).fill(0);for(let t of this.plants()){let i=Tt[t.speciesId];if(i)for(let r of i.harvestMonths)e[r-1]+=1}return e});evaluatePlacement(e,t,i,r){let s=Tt[e];if(!s)return{status:"ok",headline:"Click to place",reasons:[],previewLinks:[]};let o=[],a=[],l=[],c=!1;for(let u of this.plants()){if(r&&u.uid===r)continue;let d=Tt[u.speciesId];if(!d)continue;let h=Math.hypot(t-u.x,i-u.y),f=`${h.toFixed(1)} m`;if(d.layer<=2&&s.layer!==7&&h<.6?(a.push(`Too close to ${d.name} trunk (${f}) \u2014 leave 0.6 m clear`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})):s.layer<=2&&d.layer!==7&&h<.6&&(a.push(`Trunk too close to ${d.name} (${f}) \u2014 leave 0.6 m clear`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})),s.layer<=3&&d.layer===s.layer){let _=(s.radiusMeters+d.radiusMeters)*.82;if(h<_){let m=(s.radiusMeters+d.radiusMeters).toFixed(1);a.push(`Too close to ${d.name} (${f}) \u2014 aim for ~${m} m apart`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})}}if(s.layer===3&&d.layer<=2&&h<d.radiusMeters*.9&&(a.push(`Too deep under ${d.name} (${f}) \u2014 place shrub outside drip line`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})),d.castsShade&&!s.castsShade){let _=Math.abs(t-u.x)<d.radiusMeters*.95,m=i<u.y&&i>u.y-d.radiusMeters*1.45;_&&m&&(c=!0,s.sunNeed==="shade"?(o.push(`Loves cool northern shade from ${d.name} (${f})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):s.sunNeed==="full"&&(a.push(`Too much shade under ${d.name} \u2014 move to sunny South side`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h})))}if(s.castsShade&&!d.castsShade){let _=Math.abs(u.x-t)<s.radiusMeters*.95,m=u.y<i&&u.y>i-s.radiusMeters*1.45;_&&m&&d.sunNeed==="full"&&(a.push(`Will cast too much shade on sun-loving ${d.name}`),l.push({x:u.x,y:u.y,kind:"warning",distanceMeters:h}))}let p=s.radiusMeters+d.radiusMeters+1.25;if(h<=p&&h>=.6){let m=d.layer<=2&&h>=d.radiusMeters*.65&&h<=d.radiusMeters*1.35?`ideal drip line, ${f}`:f;d.layer<=3&&s.functions.includes("nitrogen-fixer")?(o.push(`Feeds nitrogen to ${d.name} (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):s.layer<=3&&d.functions.includes("nitrogen-fixer")?(o.push(`Gets nitrogen from ${d.name} (${f})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):d.layer<=3&&s.functions.includes("accumulator")?(o.push(`Mines deep minerals for ${d.name} (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h})):d.layer<=3&&s.functions.includes("pest-confuser")&&(o.push(`Protects ${d.name} from pests (${m})`),l.push({x:u.x,y:u.y,kind:"synergy",distanceMeters:h}))}}return s.sunNeed==="shade"&&!c&&a.push("Too much direct sun \u2014 tuck on the cool North side of a canopy tree"),a.length>0?{status:"warning",headline:`\u26A0 ${a[0]}`,reasons:[...a,...o],previewLinks:l}:o.length>0?{status:"great",headline:`\u2713 Great spot: ${o[0]}`,reasons:o,previewLinks:l}:{status:"ok",headline:s.layer<=2?"Good open sun for a canopy anchor (~3.5\u20134m from other trees)":"Open sun \u2014 move near a tree drip line (green ring) to form a guild",reasons:[],previewLinks:l}}nextUid(){return`g_${Date.now()}_${this.uidCounter++}`}placePlant(e,t,i,r=!1){let s=Math.max(.5,Math.min(this.yardWidth-.5,Number(t.toFixed(2)))),o=Math.max(.5,Math.min(this.yardHeight-.5,Number(i.toFixed(2)))),a=this.nextUid();this.plants.update(l=>[...l,{uid:a,speciesId:e,x:s,y:o}]),this.selectedPlantUid.set(a),r||this.activeBrushSpeciesId.set(null),this.persist()}movePlant(e,t,i){let r=Math.max(.4,Math.min(this.yardWidth-.4,Number(t.toFixed(2)))),s=Math.max(.4,Math.min(this.yardHeight-.4,Number(i.toFixed(2))));this.plants.update(o=>o.map(a=>a.uid===e?Ot(Ct({},a),{x:r,y:s}):a)),this.persist()}removePlant(e){this.plants.update(t=>t.filter(i=>i.uid!==e)),this.selectedPlantUid()===e&&this.selectedPlantUid.set(null),this.persist()}setPlotShape(e){let t=this.yardWidth,i=this.yardHeight;this.plotShape.set(e);let r=this.yardWidth,s=this.yardHeight,o=(r-t)*.5,a=(s-i)*.5;this.plants.update(l=>l.map(c=>Ot(Ct({},c),{x:Number(Math.max(.6,Math.min(r-.6,c.x+o)).toFixed(2)),y:Number(Math.max(.6,Math.min(s-.6,c.y+a)).toFixed(2))}))),this.persist()}loadPreset(e){if(e==="blank"){this.plants.set([]),this.selectedPlantUid.set(null),this.activePresetId.set(null),this.persist();return}let t=Bs.find(r=>r.id===e),i=t?.plants??vp[e]??[];t?(this.climate.set(t.climate),this.plotShape.set(t.plotShape??"circle"),this.activePresetId.set(t.id),t.climate==="mediterranean"?this.groundStyle.set("gravel"):t.category==="Shade & Edge"?this.groundStyle.set("humus"):t.id==="pollinator_haven"||t.id==="berry_pollinator_border"?this.groundStyle.set("meadow"):this.groundStyle.set("woodchips")):this.activePresetId.set(null),this.plants.set(i.map(r=>({uid:this.nextUid(),speciesId:r.speciesId,x:r.x,y:r.y}))),this.selectedPlantUid.set(null),this.persist()}saveCurrentGuild(e){let t=e.trim();if(!t)return;let i={id:`sg_${Date.now()}`,name:t,climate:this.climate(),plotShape:this.plotShape(),createdAt:Date.now(),plants:this.plants().map(r=>({speciesId:r.speciesId,x:r.x,y:r.y}))};this.savedGuilds.update(r=>[i,...r].slice(0,20));try{localStorage.setItem(xp,JSON.stringify(this.savedGuilds()))}catch{}}loadSavedGuild(e){let t=this.savedGuilds().find(i=>i.id===e);t&&(this.climate.set(t.climate),this.plotShape.set(t.plotShape??"circle"),this.activePresetId.set(null),this.plants.set(t.plants.map(i=>({uid:this.nextUid(),speciesId:i.speciesId,x:i.x,y:i.y}))),this.selectedPlantUid.set(null),this.persist())}deleteSavedGuild(e){this.savedGuilds.update(t=>t.filter(i=>i.id!==e));try{localStorage.setItem(xp,JSON.stringify(this.savedGuilds()))}catch{}}getShareUrl(){let e={c:this.climate(),s:this.plotShape(),p:this.plants().map(r=>[r.speciesId,r.x,r.y])},t=btoa(unescape(encodeURIComponent(JSON.stringify(e))));return`${window.location.href.split("#")[0]}#guild=${t}`}exportPlanJson(){return JSON.stringify({climate:this.climate(),yardMeters:{width:this.yardWidth,height:this.yardHeight},guildScore:this.guildScore(),plants:this.plants().map(e=>({species:Tt[e.speciesId]?.name??e.speciesId,scientificName:Tt[e.speciesId]?.scientificName,xMeters:e.x,yMeters:e.y}))},null,2)}persist(){try{localStorage.setItem(G_,JSON.stringify(this.plants()))}catch{}}loadSavedGuilds(){try{let e=localStorage.getItem(xp);if(e){let t=JSON.parse(e);if(Array.isArray(t))return t}}catch{}return[]}loadInitialPlants(){try{let e=window.location.hash;if(e.startsWith("#guild=")){let t=e.slice(7),i=decodeURIComponent(escape(atob(t))),r=JSON.parse(i);if(r.c&&this.climate.set(r.c),r.s&&this.plotShape.set(r.s),Array.isArray(r.p)&&r.p.length>0)return this.activePresetId.set(null),r.p.filter(s=>Tt[s[0]]).map((s,o)=>({uid:`g_share_${o}`,speciesId:s[0],x:Number(s[1]),y:Number(s[2])}))}}catch{}try{let e=localStorage.getItem(G_);if(e){let t=JSON.parse(e);if(Array.isArray(t)){let i=new Set;return t.map(r=>{if(!r.uid||i.has(r.uid)){let s=this.nextUid();return i.add(s),Ot(Ct({},r),{uid:s})}return i.add(r.uid),r})}}}catch{}return vp.apple_guild.map((e,t)=>({uid:`g_init_${t}`,speciesId:e.speciesId,x:e.x,y:e.y}))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Gt({token:n,factory:n.\u0275fac,providedIn:"root"})};var QT=["svgEl"],Cc=(n,e)=>e.uid;function eC(n,e){n&1&&q(0),n&2&&Ke(" ",e.headline," ")}function tC(n,e){n&1&&q(0," Move over the yard to preview placement, then click to plant. ")}function nC(n,e){n&1&&q(0," Click any plant to inspect, drag to move, or pick a species on the left to plant. ")}function iC(n,e){if(n&1){let t=ht();O(0,"button",49),we("click",function(){Me(t);let r=ne();return Ee(r.planner.activeBrushSpeciesId.set(null))}),q(1," Done Placing (Esc) "),U()}}function rC(n,e){if(n&1&&(Sn(),rt(0,"ellipse",50)),n&2){let t=ne().$implicit,i=wt(0),r=ne(2);_t("cx",t.x*r.scale)("cy",(t.y-i.radiusMeters*.65)*r.scale)("rx",i.radiusMeters*r.scale*.96)("ry",i.radiusMeters*r.scale*.85)}}function sC(n,e){if(n&1&&(Wt(0),ft(1,rC,1,4,":svg:ellipse",50)),n&2){let t=e.$implicit,i=$t(ne(2).speciesMap[t.speciesId]);F(),qe(i!=null&&i.castsShade?1:-1)}}function oC(n,e){if(n&1&&Mt(0,sC,2,2,null,null,Cc),n&2){let t=ne();Et(t.sortedPlants())}}function aC(n,e){if(n&1&&(Sn(),rt(0,"line",51)),n&2){let t=e.$implicit;_t("x1",t.x1)("y1",t.y1)("x2",t.x2)("y2",t.y2)("stroke",t.kind==="synergy"?"#1b8a54":"#d64545")("stroke-width",t.kind==="warning"?2.6:1.8)}}function lC(n,e){if(n&1&&Mt(0,aC,1,6,":svg:line",51,ss),n&2){let t=ne();Et(t.renderedLinks())}}function cC(n,e){if(n&1&&(Sn(),rt(0,"circle",54)),n&2){let t=ne(2).$implicit,i=wt(0),r=wt(1),s=wt(3),o=wt(4),a=ne();_t("cx",t.x*a.scale)("cy",t.y*a.scale)("r",o)("fill",s?"#dc2626":i.color)("fill-opacity",s?.14:.08)("stroke",s?"#dc2626":r?"#14261c":i.color)("stroke-width",r||s?2.4:1.5)}}function uC(n,e){if(n&1){let t=ht();Sn(),O(0,"g",53),we("pointerenter",function(){Me(t);let r=ne().$implicit,s=ne();return Ee(s.onPlantPointerEnter(r.uid))})("pointerleave",function(){Me(t);let r=ne().$implicit,s=ne();return Ee(s.onPlantPointerLeave(r.uid))})("pointerdown",function(r){Me(t);let s=ne().$implicit,o=ne();return Ee(o.onPlantPointerDown(r,s))})("click",function(r){Me(t);let s=ne().$implicit,o=ne();return Ee(o.onPlantClick(r,s.uid))}),ft(1,cC,1,7,":svg:circle",54),rt(2,"image",55),U()}if(n&2){let t=ne().$implicit,i=wt(0),r=wt(1),s=wt(2),o=wt(3),a=wt(4),l=ne();rs("cursor-grab",!l.planner.activeBrushSpeciesId())("active:cursor-grabbing",!l.planner.activeBrushSpeciesId()),_t("pointer-events",l.planner.activeBrushSpeciesId()?"none":"auto"),F(),qe(r||s||o?1:-1),F(),_t("href","assets/topdown/"+i.id+".png")("x",t.x*l.scale-a*1.06)("y",t.y*l.scale-a*1.06)("width",a*2.12)("height",a*2.12)("opacity",i.layer<=2?.84:.96)}}function dC(n,e){if(n&1&&(Wt(0)(1)(2)(3)(4),ft(5,uC,3,12,":svg:g",52)),n&2){let t=e.$implicit,i=ne(),r=$t(i.speciesMap[t.speciesId]);F(),$t(i.planner.selectedPlantUid()===t.uid),F(),$t(i.hoveredPlantUid()===t.uid),F(),$t(i.warningUids().has(t.uid)),F(),$t((r?r.radiusMeters:.7)*i.scale),F(),qe(r?5:-1)}}function fC(n,e){if(n&1&&(Sn(),rt(0,"circle",56),O(1,"text",57),q(2," ! "),U()),n&2){let t=ne(2).$implicit,i=wt(4),r=ne();_t("cx",t.x*r.scale+r.Math.min(i*.52,46))("cy",t.y*r.scale-r.Math.min(i*.52,46)),F(),_t("x",t.x*r.scale+r.Math.min(i*.52,46))("y",t.y*r.scale-r.Math.min(i*.52,46)+4)}}function hC(n,e){if(n&1&&(Sn(),O(0,"g"),rt(1,"rect",58),O(2,"text",59),q(3),U()()),n&2){let t=ne(2).$implicit,i=wt(0),r=wt(1),s=wt(2),o=wt(3),a=wt(4),l=ne();_t("opacity",r||s?1:.92),F(),_t("x",t.x*l.scale-50)("y",t.y*l.scale+l.Math.min(a*.65,58))("fill",r?"#14261c":"#ffffff")("fill-opacity",r?.95:.92)("stroke",o?"#dc2626":r?"#14261c":"#c8d6cc"),F(),_t("x",t.x*l.scale)("y",t.y*l.scale+l.Math.min(a*.65,58)+12.5)("fill",r?"#ffffff":"#14261c"),F(),Ke(" ",i.name," ")}}function pC(n,e){if(n&1){let t=ht();Sn(),O(0,"g",53),we("pointerenter",function(){Me(t);let r=ne().$implicit,s=ne();return Ee(s.onPlantPointerEnter(r.uid))})("pointerleave",function(){Me(t);let r=ne().$implicit,s=ne();return Ee(s.onPlantPointerLeave(r.uid))})("pointerdown",function(r){Me(t);let s=ne().$implicit,o=ne();return Ee(o.onPlantPointerDown(r,s))})("click",function(r){Me(t);let s=ne().$implicit,o=ne();return Ee(o.onPlantClick(r,s.uid))}),ft(1,fC,3,4)(2,hC,4,10,":svg:g"),U()}if(n&2){ne();let t=wt(1),i=wt(3),r=ne();rs("cursor-grab",!r.planner.activeBrushSpeciesId())("active:cursor-grabbing",!r.planner.activeBrushSpeciesId()),_t("pointer-events",r.planner.activeBrushSpeciesId()?"none":"auto"),F(),qe(i?1:-1),F(),qe(r.planner.showLabels()||t?2:-1)}}function mC(n,e){if(n&1&&(Wt(0)(1)(2)(3)(4),ft(5,pC,3,7,":svg:g",52)),n&2){let t=e.$implicit,i=ne(),r=$t(i.speciesMap[t.speciesId]);F(),$t(i.planner.selectedPlantUid()===t.uid),F(),$t(i.hoveredPlantUid()===t.uid),F(),$t(i.warningUids().has(t.uid)),F(),$t((r?r.radiusMeters:.7)*i.scale),F(),qe(r?5:-1)}}function gC(n,e){if(n&1&&(Sn(),rt(0,"circle",60)),n&2){let t=ne(2).$implicit,i=ne(2);_t("cx",t.x*i.scale)("cy",t.y*i.scale)("r",.6*i.scale)}}function yC(n,e){if(n&1&&(Sn(),rt(0,"circle",61)(1,"circle",62)),n&2){ne();let t=wt(0),i=ne().$implicit,r=ne(2);_t("cx",i.x*r.scale)("cy",i.y*r.scale)("r",t)("stroke-width",t*.55),F(),_t("cx",i.x*r.scale)("cy",i.y*r.scale)("r",t)}}function _C(n,e){if(n&1&&(Wt(0),ft(1,gC,1,3,":svg:circle",60)(2,yC,2,7)),n&2){ne();let t=wt(0),i=ne(),r=ne();$t(t.radiusMeters*r.scale),F(),qe(i.layer!==7?1:-1),F(),qe(i.layer>=4&&i.layer<=6&&i.sunNeed!=="shade"?2:-1)}}function vC(n,e){if(n&1&&(Wt(0),ft(1,_C,3,3)),n&2){let t=e.$implicit,i=ne(2),r=$t(i.speciesMap[t.speciesId]);F(),qe(r&&r.layer<=2&&t.uid!==i.draggingUid()?1:-1)}}function xC(n,e){if(n&1&&(Sn(),O(0,"g",48),Mt(1,vC,2,2,null,null,Cc),U()),n&2){let t=ne();F(),Et(t.sortedPlants())}}function bC(n,e){if(n&1&&(Wt(0)(1),Sn(),rt(2,"line",65)(3,"rect",66),O(4,"text",67),q(5),U()),n&2){let t=e.$implicit,i=ne(),r=ne(),s=(i.x+t.x)/2*r.scale,o=(i.y+t.y)/2*r.scale;F(2),_t("x1",i.x*r.scale)("y1",i.y*r.scale)("x2",t.x*r.scale)("y2",t.y*r.scale)("stroke",t.kind==="synergy"?"#16a34a":"#dc2626"),F(),_t("x",s-20)("y",o-9)("fill",t.kind==="synergy"?"#16a34a":"#dc2626"),F(),_t("x",s)("y",o+2.5),F(),Ke(" ",t.distanceMeters.toFixed(1),"m ")}}function SC(n,e){if(n&1&&(Wt(0),Sn(),O(1,"g",48),Mt(2,bC,6,11,null,null,ss),rt(4,"circle",63)(5,"image",64),U()),n&2){let t=e,i=ne(),r=t.spec.radiusMeters*i.scale;F(2),Et(t.eval.previewLinks),F(2),_t("cx",t.x*i.scale)("cy",t.y*i.scale)("r",r)("fill",t.eval.status==="great"?"#22c55e":t.eval.status==="warning"?"#ef4444":"#64748b")("stroke",t.eval.status==="great"?"#16a34a":t.eval.status==="warning"?"#dc2626":"#475569"),F(),_t("href","assets/topdown/"+t.spec.id+".png")("x",t.x*i.scale-r*1.06)("y",t.y*i.scale-r*1.06)("width",r*2.12)("height",r*2.12)}}function MC(n,e){if(n&1&&(Wt(0)(1),Sn(),rt(2,"line",65)(3,"rect",66),O(4,"text",67),q(5),U()),n&2){let t=e.$implicit,i=ne(),r=ne(),s=(i.x+t.x)/2*r.scale,o=(i.y+t.y)/2*r.scale;F(2),_t("x1",i.x*r.scale)("y1",i.y*r.scale)("x2",t.x*r.scale)("y2",t.y*r.scale)("stroke",t.kind==="synergy"?"#16a34a":"#dc2626"),F(),_t("x",s-20)("y",o-9)("fill",t.kind==="synergy"?"#16a34a":"#dc2626"),F(),_t("x",s)("y",o+2.5),F(),Ke(" ",t.distanceMeters.toFixed(1),"m ")}}function EC(n,e){n&1&&(Sn(),O(0,"g",48),Mt(1,MC,6,11,null,null,ss),U()),n&2&&(F(),Et(e.links))}var pa=80,Dc=class n{svgEl;Math=Math;planner=tt(Ui);speciesMap=Tt;groundMeta=Tc;scale=pa;draggingUid=yt(null);dragOffset={x:0,y:0};hoveredPlantUid=yt(null);hoverPos=yt(null);didDrag=!1;layerHeightRank={6:1,5:2,4:3,3:4,2:5,1:6,7:7};sortedPlants=Ft(()=>[...this.planner.plants()].sort((e,t)=>{let i=Tt[e.speciesId]?.layer??5,r=Tt[t.speciesId]?.layer??5,s=(this.layerHeightRank[i]??2)-(this.layerHeightRank[r]??2);return s!==0?s:e.y-t.y}));warningUids=Ft(()=>{let e=new Set;for(let t of this.planner.spatialLinks())t.kind==="warning"&&e.add(t.toUid);return e});renderedLinks=Ft(()=>{let e=new Map(this.planner.plants().map(t=>[t.uid,t]));return this.planner.spatialLinks().filter(t=>t.fromUid!==t.toUid).map(t=>{let i=e.get(t.fromUid),r=e.get(t.toUid);return!i||!r?null:Ot(Ct({},t),{x1:i.x*pa,y1:i.y*pa,x2:r.x*pa,y2:r.y*pa})}).filter(t=>t!==null)});activeMovingSpec=Ft(()=>{let e=this.planner.activeBrushSpeciesId();if(e)return Tt[e]??null;let t=this.draggingUid();if(t){let i=this.planner.plants().find(r=>r.uid===t);if(i)return Tt[i.speciesId]??null}return null});dragPreviewLinks=Ft(()=>{let e=this.draggingUid();if(!e)return null;let t=this.planner.plants().find(r=>r.uid===e);if(!t)return null;let i=this.planner.evaluatePlacement(t.speciesId,t.x,t.y,t.uid);return{x:t.x,y:t.y,links:i.previewLinks}});hoverPreview=Ft(()=>{let e=this.planner.activeBrushSpeciesId();if(!e||this.draggingUid())return null;let t=this.hoverPos();if(!t)return null;let i=Tt[e];return i?{x:t.x,y:t.y,spec:i,eval:this.planner.evaluatePlacement(e,t.x,t.y)}:null});activeFeedback=Ft(()=>{if(this.planner.activeBrushSpeciesId())return this.hoverPreview()?.eval??null;let e=this.draggingUid();if(e){let i=this.planner.plants().find(r=>r.uid===e);if(i){let r=this.planner.evaluatePlacement(i.speciesId,i.x,i.y,i.uid),s=Tt[i.speciesId]?.name??i.speciesId;return Ot(Ct({},r),{headline:`${s}: ${r.headline}`})}}let t=this.hoveredPlantUid();if(t){let i=this.planner.plants().find(r=>r.uid===t);if(i){let r=this.planner.evaluatePlacement(i.speciesId,i.x,i.y,i.uid),s=Tt[i.speciesId]?.name??i.speciesId;return Ot(Ct({},r),{headline:`${s}: ${r.headline}`})}}return null});onPlantPointerEnter(e){this.planner.activeBrushSpeciesId()||this.draggingUid()||this.hoveredPlantUid.set(e)}onPlantPointerLeave(e){this.hoveredPlantUid()===e&&this.hoveredPlantUid.set(null)}onPlantPointerDown(e,t){if(this.planner.activeBrushSpeciesId()||this.draggingUid())return;e.stopPropagation();let i=this.clientToMeters(e);this.dragOffset={x:t.x-i.x,y:t.y-i.y},this.draggingUid.set(t.uid),this.hoveredPlantUid.set(null),this.didDrag=!1,this.planner.selectedPlantUid.set(t.uid)}onPlantClick(e,t){this.planner.activeBrushSpeciesId()||(e.stopPropagation(),this.planner.selectedPlantUid.set(t))}onPointerMove(e){let{x:t,y:i}=this.clientToMeters(e),r=this.draggingUid();if(r){this.didDrag=!0,this.planner.movePlant(r,t+this.dragOffset.x,i+this.dragOffset.y);return}this.hoverPos.set({x:t,y:i})}onPointerUp(){this.draggingUid.set(null)}onPointerLeave(){this.draggingUid.set(null),this.hoverPos.set(null),this.hoveredPlantUid.set(null)}onCanvasClick(e){if(this.didDrag){this.didDrag=!1;return}let t=this.planner.activeBrushSpeciesId();if(!t)return;let{x:i,y:r}=this.clientToMeters(e);this.planner.placePlant(t,i,r,e.shiftKey),e.shiftKey||this.hoverPos.set(null)}clientToMeters(e){let t=this.svgEl.nativeElement.getBoundingClientRect(),i=(e.clientX-t.left)/t.width*this.planner.yardWidth,r=(e.clientY-t.top)/t.height*this.planner.yardHeight;return{x:i,y:r}}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=wr({type:n,selectors:[["app-guild-canvas"]],viewQuery:function(t,i){if(t&1&&_c(QT,7),t&2){let r;vc(r=xc())&&(i.svgEl=r.first)}},decls:76,vars:38,consts:[["svgEl",""],[1,"studio-panel","overflow-hidden","flex","flex-col"],[1,"px-4","py-3","border-b","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-2","text-xs"],[1,"flex","items-center","gap-3"],[1,"font-mono","text-[11px]","font-semibold","text-[#1b6b43]"],[1,"text-[#56695d]","hidden","sm:inline"],[1,"flex","items-center","gap-2"],["type","button",1,"px-2.5","py-1","rounded-lg","font-medium","border","transition-colors",3,"click"],[1,"px-4","py-2","border-b","text-xs","font-medium","flex","flex-wrap","items-center","justify-between","gap-2","transition-colors"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded","font-semibold"],[1,"flex","items-center","gap-2","shrink-0"],["type","button",1,"px-2","py-0.5","rounded-md","bg-white/90","border","border-[#c4d3c9]","text-[#14261c]","hover:bg-white","font-semibold","text-[11px]"],[1,"font-mono","text-[10px]","opacity-75"],[1,"relative","bg-[#eff4ee]","select-none","touch-none"],[1,"w-full","h-auto","block",3,"pointermove","pointerup","pointerleave","click"],["id","yardGrid","width","80","height","80","patternUnits","userSpaceOnUse"],["d","M 80 0 L 0 0 0 80","fill","none","stroke","rgba(40,68,50,0.12)","stroke-width","1"],["id","pat_woodchips","width","28","height","28","patternUnits","userSpaceOnUse"],["x","2","y","3","width","6.5","height","2.4","rx","1","fill","#9c774c","opacity","0.26","transform","rotate(18 5 4)"],["x","14","y","6","width","6","height","2.2","rx","1","fill","#7d5c3b","opacity","0.22","transform","rotate(-24 17 7)"],["x","7","y","15","width","7","height","2.4","rx","1","fill","#b89364","opacity","0.26","transform","rotate(32 10 16)"],["x","19","y","19","width","5.5","height","2.2","rx","1","fill","#8b6944","opacity","0.24","transform","rotate(-12 22 20)"],["x","2","y","22","width","5.5","height","2","rx","1","fill","#a88459","opacity","0.22","transform","rotate(42 5 23)"],["id","pat_meadow","width","26","height","26","patternUnits","userSpaceOnUse"],["d","M 4 10 Q 5.5 6 7 10 M 5.5 10 Q 6 5 8 8","stroke","#5d8c4d","stroke-width","0.9","fill","none","opacity","0.28"],["d","M 16 20 Q 17.5 16 19 20 M 17.5 20 Q 18 15 20 18","stroke","#6c9a57","stroke-width","0.9","fill","none","opacity","0.26"],["d","M 18 8 Q 19 5 20 8","stroke","#527d42","stroke-width","0.8","fill","none","opacity","0.24"],["cx","13","cy","8","r","1.1","fill","#ffffff","opacity","0.6"],["id","pat_humus","width","24","height","24","patternUnits","userSpaceOnUse"],["cx","4","cy","5","r","1.1","fill","#5c4330","opacity","0.28"],["cx","14","cy","4","r","1.2","fill","#4f3929","opacity","0.24"],["cx","20","cy","14","r","1.0","fill","#6b513a","opacity","0.26"],["cx","9","cy","18","r","1.2","fill","#5c4330","opacity","0.22"],["cx","16","cy","19","rx","3","ry","1.3","fill","#8c6239","opacity","0.22","transform","rotate(-20 16 19)"],["id","pat_gravel","width","24","height","24","patternUnits","userSpaceOnUse"],["cx","5","cy","5","rx","2.1","ry","1.5","fill","#b39b78","opacity","0.30"],["cx","15","cy","8","rx","1.8","ry","1.3","fill","#9c8666","opacity","0.26"],["cx","8","cy","16","rx","2.0","ry","1.4","fill","#c7b08e","opacity","0.32"],["cx","19","cy","19","rx","1.7","ry","1.2","fill","#a88f6e","opacity","0.28"],["cx","3","cy","21","rx","1.5","ry","1.1","fill","#b89f7d","opacity","0.24"],["id","sunEdge","x1","0","y1","0","x2","0","y2","1"],["offset","0%","stop-color","#f7c852","stop-opacity","0"],["offset","100%","stop-color","#f7c852","stop-opacity","0.22"],["x","0","y","0"],["x","0","y","0","fill","url(#yardGrid)"],["x","0","height","70","fill","url(#sunEdge)","pointer-events","none"],["y","22","text-anchor","middle","fill","#637a6c","font-size","11","font-family","JetBrains Mono, monospace"],["text-anchor","middle","fill","#9c6c12","font-size","11","font-weight","600","font-family","JetBrains Mono, monospace"],["pointer-events","none"],["type","button",1,"px-2","py-0.5","rounded-md","bg-white/90","border","border-[#c4d3c9]","text-[#14261c]","hover:bg-white","font-semibold","text-[11px]",3,"click"],["fill","#29485e","opacity","0.14","pointer-events","none"],["stroke-dasharray","6 5","opacity","0.72","pointer-events","none"],[3,"cursor-grab","active:cursor-grabbing"],[3,"pointerenter","pointerleave","pointerdown","click"],["stroke-dasharray","5 4"],["preserveAspectRatio","xMidYMid meet",2,"filter","drop-shadow(0 3px 4px rgba(20, 38, 28, 0.14))"],["r","10","fill","#dc2626","stroke","#ffffff","stroke-width","2"],["text-anchor","middle","fill","#ffffff","font-size","11","font-weight","700","pointer-events","none"],["width","100","height","18","rx","9","stroke-width","1.2"],["text-anchor","middle","font-size","9.5","font-weight","600","font-family","Plus Jakarta Sans, sans-serif","pointer-events","none"],["fill","#dc2626","fill-opacity","0.1","stroke","#dc2626","stroke-width","1.2","stroke-dasharray","3 3"],["fill","none","stroke","#16a34a","stroke-opacity","0.14"],["fill","none","stroke","#16a34a","stroke-width","1.2","stroke-dasharray","4 4","stroke-opacity","0.55"],["fill-opacity","0.16","stroke-width","2.5","stroke-dasharray","6 4"],["preserveAspectRatio","xMidYMid meet","opacity","0.62"],["stroke-width","2.4","stroke-dasharray","5 4"],["width","40","height","16","rx","8"],["text-anchor","middle","fill","#ffffff","font-size","9.5","font-weight","600","font-family","JetBrains Mono, monospace"]],template:function(t,i){if(t&1){let r=ht();O(0,"div",1)(1,"div",2)(2,"div",3)(3,"span",4),q(4),U(),O(5,"span",5),q(6," Hover to check placement \xB7 Click to plant \xB7 Drag to move "),U()(),O(7,"div",6)(8,"button",7),we("click",function(){return Me(r),Ee(i.planner.showShade.set(!i.planner.showShade()))}),q(9," North Shade "),U(),O(10,"button",7),we("click",function(){return Me(r),Ee(i.planner.showSynergies.set(!i.planner.showSynergies()))}),q(11," Synergy Lines "),U(),O(12,"button",7),we("click",function(){return Me(r),Ee(i.planner.showLabels.set(!i.planner.showLabels()))}),q(13," Labels "),U()()(),O(14,"div",8)(15,"div",6)(16,"span",9),q(17),U(),O(18,"span"),ft(19,eC,1,1)(20,tC,1,0)(21,nC,1,0),U()(),O(22,"div",10),ft(23,iC,2,0,"button",11),O(24,"span",12),q(25," 1 sq = 1m \xD7 1m "),U()()(),O(26,"div",13),Sn(),O(27,"svg",14,0),we("pointermove",function(o){return Me(r),Ee(i.onPointerMove(o))})("pointerup",function(){return Me(r),Ee(i.onPointerUp())})("pointerleave",function(){return Me(r),Ee(i.onPointerLeave())})("click",function(o){return Me(r),Ee(i.onCanvasClick(o))}),O(29,"defs")(30,"pattern",15),rt(31,"path",16),U(),O(32,"pattern",17),rt(33,"rect",18)(34,"rect",19)(35,"rect",20)(36,"rect",21)(37,"rect",22),U(),O(38,"pattern",23),rt(39,"path",24)(40,"path",25)(41,"path",26)(42,"circle",27),U(),O(43,"pattern",28),rt(44,"circle",29)(45,"circle",30)(46,"circle",31)(47,"circle",32)(48,"ellipse",33),U(),O(49,"pattern",34),rt(50,"ellipse",35)(51,"ellipse",36)(52,"ellipse",37)(53,"ellipse",38)(54,"ellipse",39),U(),O(55,"linearGradient",40),rt(56,"stop",41)(57,"stop",42),U()(),rt(58,"rect",43)(59,"rect",43)(60,"rect",44)(61,"rect",45),O(62,"text",46),q(63," NORTH \xB7 COOL SHADE SIDE "),U(),O(64,"text",47),q(65," \u2600 SOUTH \xB7 PRIMARY SUNLIGHT DIRECTION "),U(),ft(66,oC,2,0)(67,lC,2,0),Mt(68,dC,6,6,null,null,Cc),O(70,"g"),Mt(71,mC,6,6,null,null,Cc),U(),ft(73,xC,3,0,":svg:g",48)(74,SC,6,10,":svg:g",48)(75,EC,3,0,":svg:g",48),U()()()}if(t&2){let r,s,o,a,l;F(4),On(" ",i.planner.yardWidth,"m \xD7 ",i.planner.yardHeight,"m Yard Plan "),F(4),ut(i.planner.showShade()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),F(2),ut(i.planner.showSynergies()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),F(2),ut(i.planner.showLabels()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),F(2),ut(((r=i.activeFeedback())==null?null:r.status)==="great"?"bg-[#e6f6ec] border-[#b7e2c7] text-[#14532d]":((r=i.activeFeedback())==null?null:r.status)==="warning"?"bg-[#fdecec] border-[#f3c2c2] text-[#8a2323]":i.planner.activeBrushSpeciesId()?"bg-[#eef5ff] border-[#c4daf7] text-[#1d4273]":"bg-[#f4f7f4] border-[#e5ebe6] text-[#45594d]"),F(2),ut(i.planner.activeBrushSpeciesId()?"bg-[#1b6b43] text-white":"bg-[#dfe7e1] text-[#263d30]"),F(),Ke(" ",i.planner.activeBrushSpeciesId()?"Placing: "+i.speciesMap[i.planner.activeBrushSpeciesId()].name:"Select / Move"," "),F(2),qe((s=i.activeFeedback())?19:i.planner.activeBrushSpeciesId()?20:21,s),F(4),qe(i.planner.activeBrushSpeciesId()?23:-1),F(4),rs("cursor-crosshair",!!i.planner.activeBrushSpeciesId())("cursor-default",!i.planner.activeBrushSpeciesId()),_t("viewBox","0 0 "+i.planner.yardWidth*i.scale+" "+i.planner.yardHeight*i.scale),F(31),_t("width",i.planner.yardWidth*i.scale)("height",i.planner.yardHeight*i.scale)("fill",i.groundMeta[i.planner.groundStyle()].bgHex),F(),_t("width",i.planner.yardWidth*i.scale)("height",i.planner.yardHeight*i.scale)("fill","url(#pat_"+i.planner.groundStyle()+")"),F(),_t("width",i.planner.yardWidth*i.scale)("height",i.planner.yardHeight*i.scale),F(),_t("y",i.planner.yardHeight*i.scale-70)("width",i.planner.yardWidth*i.scale),F(),_t("x",i.planner.yardWidth*i.scale/2),F(2),_t("x",i.planner.yardWidth*i.scale/2)("y",i.planner.yardHeight*i.scale-14),F(2),qe(i.planner.showShade()?66:-1),F(),qe(i.planner.showSynergies()?67:-1),F(),Et(i.sortedPlants()),F(3),Et(i.sortedPlants()),F(2),qe((o=i.activeMovingSpec())?73:-1,o),F(),qe((a=i.hoverPreview())?74:-1,a),F(),qe((l=i.dragPreviewLinks())?75:-1,l)}},dependencies:[ki],encapsulation:2})};var Ur={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mv=0,tm=1,Ev=2;var Za=1,wv=2,So=3,Br=0,Pn=1,rn=2,hs=0,Mo=1,nm=2,im=3,rm=4,Tv=5;var ps=100,Cv=101,Dv=102,Iv=103,Av=104,Rv=200,Nv=201,Pv=202,Lv=203,sm=204,om=205,Fv=206,Ov=207,kv=208,Uv=209,Bv=210,Vv=211,Hv=212,zv=213,Gv=214,tu=0,nu=1,iu=2,so=3,ru=4,su=5,ou=6,au=7,am=0,Wv=1,jv=2,Gi=0,lm=1,cm=2,um=3,dm=4,fm=5,hm=6,pm=7;var $p=300,ms=301,Eo=302,Vu=303,Hu=304,lu=1e3,Vi=1001,cu=1002,hn=1003,$v=1004;var Ja=1005;var Nn=1006,zu=1007;var pr=1008;var Un=1009,mm=1010,gm=1011,wo=1012,Gu=1013,Si=1014,Mi=1015,Ei=1016,Wu=1017,ju=1018,gs=1020,ym=35902,_m=35899,vm=1021,xm=1022,wi=1023,cr=1026,mr=1027,bm=1028,$u=1029,Vr=1030,qu=1031;var Xu=1033,Ka=33776,Qa=33777,el=33778,tl=33779,Yu=35840,Zu=35841,Ju=35842,Ku=35843,Qu=36196,ed=37492,td=37496,nd=37488,id=37489,nl=37490,rd=37491,sd=37808,od=37809,ad=37810,ld=37811,cd=37812,ud=37813,dd=37814,fd=37815,hd=37816,pd=37817,md=37818,gd=37819,yd=37820,_d=37821,vd=36492,xd=36494,bd=36495,Sd=36283,Md=36284,il=36285,Ed=36286;var Ca=2300,uu=2301,Kc=2302,qp=2303,Xp=2400,Yp=2401,Zp=2402;var qv=3200;var wd=0,Xv=1,gr="",tn="srgb",Da="srgb-linear",Ia="linear",xt="srgb";var Qc=7680;var Yv=519,Zv=512,Jv=513,Kv=514,Sm=515,Qv=516,ex=517,Mm=518,Em=519,wm=35044;var Tm="300 es",ii=2e3,oo=2001;function wC(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function TC(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tx(){let n=ao("canvas");return n.style.display="block",n}var W_={},lo=null;function Aa(...n){let e="THREE."+n.shift();lo?lo("log",e,...n):console.log(e,...n)}function nx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=nx(n);let e="THREE."+n.shift();if(lo)lo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ue(...n){n=nx(n);let e="THREE."+n.shift();if(lo)lo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Sa(...n){let e=n.join(" ");e in W_||(W_[e]=!0,Oe(...n))}function ix(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var rx={[tu]:tu,[iu]:ou,[ru]:ru,[so]:su,[nu]:nu,[ou]:iu,[au]:au,[su]:so},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],j_=1234567,Ma=Math.PI/180,co=180/Math.PI;function Hr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function Cm(n,e){return(n%e+e)%e}function CC(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function DC(n,e,t){return n!==e?(t-n)/(e-n):0}function Ea(n,e,t){return(1-t)*n+t*e}function IC(n,e,t,i){return Ea(n,e,1-Math.exp(-t*i))}function AC(n,e=1){return e-Math.abs(Cm(n,e*2)-e)}function RC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function NC(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function PC(n,e){return n+Math.floor(Math.random()*(e-n+1))}function LC(n,e){return n+Math.random()*(e-n)}function FC(n){return n*(.5-Math.random())}function OC(n){n!==void 0&&(j_=n);let e=j_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function kC(n){return n*Ma}function UC(n){return n*co}function BC(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function VC(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dm(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function HC(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),p=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*p,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*p,a*c);break;case"ZYZ":n.set(l*p,l*f,a*u,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Td(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Im(n,e){if(e.constructor===Float32Array)return n;let t=Td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Am(n,e){if(e.constructor===Float32Array)return n;let t=Td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Rm={DEG2RAD:Ma,RAD2DEG:co,generateUUID:Hr,clamp:Qe,euclideanModulo:Cm,mapLinear:CC,inverseLerp:DC,lerp:Ea,damp:IC,pingpong:AC,smoothstep:RC,smootherstep:NC,randInt:PC,randFloat:LC,randFloatSpread:FC,seededRandom:OC,degToRad:kC,radToDeg:UC,isPowerOfTwo:BC,ceilPowerOfTwo:VC,floorPowerOfTwo:Dm,setQuaternionFromProperEuler:HC,normalize:Am,denormalize:Im},ye=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],p=s[o+2],_=s[o+3];if(d!==_||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*_;m<0&&(h=-h,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let M=Math.acos(m),C=Math.sin(M);g=Math.sin(g*M)/C,a=Math.sin(a*M)/C,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return e[t]=a*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-a*f,e[t+2]=c*p+u*f+a*h-l*d,e[t+3]=u*p-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sp.copy(this).projectOnVector(e),this.sub(Sp)}reflect(e){return this.sub(Sp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sp=new N,$_=new Wn,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],p=i[8],_=r[0],m=r[3],g=r[6],M=r[1],C=r[4],S=r[7],T=r[2],w=r[5],y=r[8];return s[0]=o*_+a*M+l*T,s[3]=o*m+a*C+l*w,s[6]=o*g+a*S+l*y,s[1]=c*_+u*M+d*T,s[4]=c*m+u*C+d*w,s[7]=c*g+u*S+d*y,s[2]=h*_+f*M+p*T,s[5]=h*m+f*C+p*w,s[8]=h*g+f*S+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=t*d+i*h+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(r*c-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Sa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mp.makeScale(e,t)),this}rotate(e){return Sa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mp.makeRotation(-e)),this}translate(e,t){return Sa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mp=new Be,q_=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X_=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zC(){let n={enabled:!0,workingColorSpace:Da,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xt&&(r.r=lr(r.r),r.g=lr(r.g),r.b=lr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gr?Ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Da]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:q_,fromXYZ:X_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:q_,fromXYZ:X_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var lt=zC();function lr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vs,du=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vs===void 0&&(Vs=ao("canvas")),Vs.width=e.width,Vs.height=e.height;let r=Vs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=lr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(lr(t[i]/255)*255):t[i]=lr(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},GC=0,uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:GC++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ep(r[o].image)):s.push(Ep(r[o]))}else s=Ep(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ep(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?du.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var WC=0,wp=new N,Ti=(()=>{class n extends xi{constructor(t=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,r=Vi,s=Vi,o=Nn,a=pr,l=wi,c=Un,u=n.DEFAULT_ANISOTROPY,d=gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:WC++}),this.uuid=Hr(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wp).x}get height(){return this.source.getSize(wp).y}get depth(){return this.source.getSize(wp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Oe(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let s=this[i];if(s===void 0){Oe(`Texture.setValues(): property '${i}' does not exist.`);continue}s&&r&&s.isVector2&&r.isVector2||s&&r&&s.isVector3&&r.isVector3||s&&r&&s.isMatrix3&&r.isMatrix3?s.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lu:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case cu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lu:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case cu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}return n.DEFAULT_IMAGE=null,n.DEFAULT_MAPPING=$p,n.DEFAULT_ANISOTROPY=1,n})(),Vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,S=(f+1)/2,T=(g+1)/2,w=(u+h)/4,y=(d+_)/4,b=(p+m)/4;return C>S&&C>T?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=w/i,s=y/i):S>T?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=w/r,s=b/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=y/s,r=b/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ti({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends fu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ra=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hu=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,h,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,h,f,p,_,m)}set(e,t,i,r,s,o,a,l,c,u,d,h,f,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-_*c,t[9]=-a*l,t[2]=_-h*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h+_*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=_+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,_=c*d;t[0]=h-_*a,t[4]=-o*d,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-h*d,t[8]=p*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*l,f=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jC,e,$C)}lookAt(e,t,i){let r=this.elements;return Hn.subVectors(e,t),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Cr.crossVectors(i,Hn),Cr.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Cr.crossVectors(i,Hn)),Cr.normalize(),Ic.crossVectors(Hn,Cr),r[0]=Cr.x,r[4]=Ic.x,r[8]=Hn.x,r[1]=Cr.y,r[5]=Ic.y,r[9]=Hn.y,r[2]=Cr.z,r[6]=Ic.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],p=i[2],_=i[6],m=i[10],g=i[14],M=i[3],C=i[7],S=i[11],T=i[15],w=r[0],y=r[4],b=r[8],P=r[12],I=r[1],L=r[5],B=r[9],$=r[13],R=r[2],j=r[6],ee=r[10],G=r[14],oe=r[3],Y=r[7],ie=r[11],re=r[15];return s[0]=o*w+a*I+l*R+c*oe,s[4]=o*y+a*L+l*j+c*Y,s[8]=o*b+a*B+l*ee+c*ie,s[12]=o*P+a*$+l*G+c*re,s[1]=u*w+d*I+h*R+f*oe,s[5]=u*y+d*L+h*j+f*Y,s[9]=u*b+d*B+h*ee+f*ie,s[13]=u*P+d*$+h*G+f*re,s[2]=p*w+_*I+m*R+g*oe,s[6]=p*y+_*L+m*j+g*Y,s[10]=p*b+_*B+m*ee+g*ie,s[14]=p*P+_*$+m*G+g*re,s[3]=M*w+C*I+S*R+T*oe,s[7]=M*y+C*L+S*j+T*Y,s[11]=M*b+C*B+S*ee+T*ie,s[15]=M*P+C*$+S*G+T*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],M=l*f-c*h,C=a*f-c*d,S=a*h-l*d,T=o*f-c*u,w=o*h-l*u,y=o*d-a*u;return t*(_*M-m*C+g*S)-i*(p*M-m*T+g*w)+r*(p*C-_*T+g*y)-s*(p*S-_*w+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=t*a-i*o,C=t*l-r*o,S=t*c-s*o,T=i*l-r*a,w=i*c-s*a,y=r*c-s*l,b=u*_-d*p,P=u*m-h*p,I=u*g-f*p,L=d*m-h*_,B=d*g-f*_,$=h*g-f*m,R=M*$-C*B+S*L+T*I-w*P+y*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/R;return e[0]=(a*$-l*B+c*L)*j,e[1]=(r*B-i*$-s*L)*j,e[2]=(_*y-m*w+g*T)*j,e[3]=(h*w-d*y-f*T)*j,e[4]=(l*I-o*$-c*P)*j,e[5]=(t*$-r*I+s*P)*j,e[6]=(m*S-p*y-g*C)*j,e[7]=(u*y-h*S+f*C)*j,e[8]=(o*B-a*I+c*b)*j,e[9]=(i*I-t*B-s*b)*j,e[10]=(p*w-_*S+g*M)*j,e[11]=(d*S-u*w-f*M)*j,e[12]=(a*P-o*L-l*b)*j,e[13]=(t*L-i*P+r*b)*j,e[14]=(_*C-p*T-m*M)*j,e[15]=(u*T-d*C+h*M)*j,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,_=o*u,m=o*d,g=a*d,M=l*c,C=l*u,S=l*d,T=i.x,w=i.y,y=i.z;return r[0]=(1-(_+g))*T,r[1]=(f+S)*T,r[2]=(p-C)*T,r[3]=0,r[4]=(f-S)*w,r[5]=(1-(h+g))*w,r[6]=(m+M)*w,r[7]=0,r[8]=(p+C)*y,r[9]=(m-M)*y,r[10]=(1-(h+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Hs.set(r[0],r[1],r[2]).length(),a=Hs.set(r[4],r[5],r[6]).length(),l=Hs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),gi.copy(this);let c=1/o,u=1/a,d=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=u,gi.elements[5]*=u,gi.elements[6]*=u,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,t.setFromRotationMatrix(gi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ii,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===ii)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===oo)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ii,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===ii)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===oo)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hs=new N,gi=new Rt,jC=new N(0,0,0),$C=new N(1,1,1),Cr=new N,Ic=new N,Hn=new N,Y_=new Rt,Z_=new Wn,fo=(()=>{class n{constructor(t=0,i=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,s=this._order){return this._x=t,this._y=i,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let s=t.elements,o=s[0],a=s[4],l=s[8],c=s[1],u=s[5],d=s[9],h=s[2],f=s[6],p=s[10];switch(i){case"XYZ":this._y=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Y_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Y_,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Z_.setFromEuler(this),this.setFromQuaternion(Z_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}return n.DEFAULT_ORDER="XYZ",n})(),ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qC=0,J_=new N,zs=new Wn,nr=new Rt,Ac=new N,ma=new N,XC=new N,YC=new Wn,K_=new N(1,0,0),Q_=new N(0,1,0),ev=new N(0,0,1),tv={type:"added"},ZC={type:"removed"},Gs={type:"childadded",child:null},Tp={type:"childremoved",child:null},si=(()=>{class n extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qC++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,i=new fo,r=new Wn,s=new N(1,1,1);function o(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new Be}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return zs.setFromAxisAngle(t,i),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,i){return zs.setFromAxisAngle(t,i),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(K_,t)}rotateY(t){return this.rotateOnAxis(Q_,t)}rotateZ(t){return this.rotateOnAxis(ev,t)}translateOnAxis(t,i){return J_.copy(t).applyQuaternion(this.quaternion),this.position.add(J_.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(K_,t)}translateY(t){return this.translateOnAxis(Q_,t)}translateZ(t){return this.translateOnAxis(ev,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Ac.copy(t):Ac.set(t,i,r);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(ma,Ac,this.up):nr.lookAt(Ac,ma,this.up),this.quaternion.setFromRotationMatrix(nr),s&&(nr.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(nr),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tv),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ZC),Tp.child=t,this.dispatchEvent(Tp),Tp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nr.multiply(t.parent.matrixWorld)),t.applyMatrix4(nr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tv),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,s=this.children.length;r<s;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,XC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,YC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,s=t.z,o=this.matrix.elements;o[12]+=i-o[0]*i-o[4]*r-o[8]*s,o[13]+=r-o[1]*i-o[5]*r-o[9]*s,o[14]+=s-o[2]*i-o[6]*r-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let o=this.children;for(let a=0,l=o.length;a<l;a++)o[a].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>Ot(Ct({},l),{boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>Ct({},l)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let h=c[u];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(o(t.materials,this.material[c]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(o(t.animations,c))}}if(i){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),d=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),_=a(t.nodes);l.length>0&&(r.geometries=l),c.length>0&&(r.materials=c),u.length>0&&(r.textures=u),d.length>0&&(r.images=d),h.length>0&&(r.shapes=h),f.length>0&&(r.skeletons=f),p.length>0&&(r.animations=p),_.length>0&&(r.nodes=_)}return r.object=s,r;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}return n.DEFAULT_UP=new N(0,1,0),n.DEFAULT_MATRIX_AUTO_UPDATE=!0,n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,n})(),ri=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},JC={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(JC)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Rc={h:0,s:0,l:0};function Cp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=Cm(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Cp(o,s,e+1/3),this.g=Cp(o,s,e),this.b=Cp(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=sx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return lt.workingToColorSpace(En.copy(this),e),Math.round(Qe(En.r*255,0,255))*65536+Math.round(Qe(En.g*255,0,255))*256+Math.round(Qe(En.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(En.copy(this),t);let i=En.r,r=En.g,s=En.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=tn){lt.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,r=En.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Rc);let i=Ea(Dr.h,Rc.h,t),r=Ea(Dr.s,Rc.s,t),s=Ea(Dr.l,Rc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Xe;Xe.NAMES=sx;var Na=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pa=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fo,this.environmentIntensity=1,this.environmentRotation=new fo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new N,ir=new N,Dp=new N,rr=new N,Ws=new N,js=new N,nv=new N,Ip=new N,Ap=new N,Rp=new N,Np=new Vt,Pp=new Vt,Lp=new Vt,ar=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),yi.subVectors(e,t),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){yi.subVectors(r,t),ir.subVectors(i,t),Dp.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(ir),l=yi.dot(Dp),c=ir.dot(ir),u=ir.dot(Dp),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(a,rr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Np.setScalar(0),Pp.setScalar(0),Lp.setScalar(0),Np.fromBufferAttribute(e,t),Pp.fromBufferAttribute(e,i),Lp.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Np,s.x),o.addScaledVector(Pp,s.y),o.addScaledVector(Lp,s.z),o}static isFrontFacing(e,t,i,r){return yi.subVectors(i,t),ir.subVectors(e,t),yi.cross(ir).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),yi.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ws.subVectors(r,i),js.subVectors(s,i),Ip.subVectors(e,i);let l=Ws.dot(Ip),c=js.dot(Ip);if(l<=0&&c<=0)return t.copy(i);Ap.subVectors(e,r);let u=Ws.dot(Ap),d=js.dot(Ap);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ws,o);Rp.subVectors(e,s);let f=Ws.dot(Rp),p=js.dot(Rp);if(p>=0&&f<=p)return t.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(js,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return nv.subVectors(s,r),a=(d-u)/(d-u+(f-p)),t.copy(r).addScaledVector(nv,a);let g=1/(m+_+h);return o=_*g,a=h*g,t.copy(i).addScaledVector(Ws,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nr=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(s,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Nc.copy(i.boundingBox)),Nc.applyMatrix4(e.matrixWorld),this.union(Nc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),Pc.subVectors(this.max,ga),$s.subVectors(e.a,ga),qs.subVectors(e.b,ga),Xs.subVectors(e.c,ga),Ir.subVectors(qs,$s),Ar.subVectors(Xs,qs),os.subVectors($s,Xs);let t=[0,-Ir.z,Ir.y,0,-Ar.z,Ar.y,0,-os.z,os.y,Ir.z,0,-Ir.x,Ar.z,0,-Ar.x,os.z,0,-os.x,-Ir.y,Ir.x,0,-Ar.y,Ar.x,0,-os.y,os.x,0];return!Fp(t,$s,qs,Xs,Pc)||(t=[1,0,0,0,1,0,0,0,1],!Fp(t,$s,qs,Xs,Pc))?!1:(Lc.crossVectors(Ir,Ar),t=[Lc.x,Lc.y,Lc.z],Fp(t,$s,qs,Xs,Pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sr=[new N,new N,new N,new N,new N,new N,new N,new N],_i=new N,Nc=new Nr,$s=new N,qs=new N,Xs=new N,Ir=new N,Ar=new N,os=new N,ga=new N,Pc=new N,Lc=new N,as=new N;function Fp(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){as.fromArray(n,s);let a=r.x*Math.abs(as.x)+r.y*Math.abs(as.y)+r.z*Math.abs(as.z),l=e.dot(as),c=t.dot(as),u=i.dot(as);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Zt=new N,Fc=new ye,KC=0,vi=class extends xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KC++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wm,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?Td(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fc.fromBufferAttribute(this,t),Fc.applyMatrix3(e),this.setXY(t,Fc.x,Fc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Im(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Am(e,this.array)}};var La=class extends vi{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fa=class extends vi{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Nt=class extends vi{constructor(e,t,i){super(new Float32Array(e),t,i)}},QC=new Nr,ya=new N,Op=new N,mo=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):QC.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Op.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(Op)),this.expandByPoint(ya.copy(e.center).sub(Op))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},e1=0,ni=new Rt,kp=new si,Ys=new N,zn=new Nr,_a=new Nr,fn=new N,kn=class n extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wC(e)?Fa:La)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return kp.lookAt(e),kp.updateMatrix(),this.applyMatrix4(kp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(zn.min,_a.min),zn.expandByPoint(fn),fn.addVectors(zn.max,_a.max),zn.expandByPoint(fn)):(zn.expandByPoint(_a.min),zn.expandByPoint(_a.max))}zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(fn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)fn.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),fn.add(Ys)),r=Math.max(r,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new N,l[P]=new N;let u=new N,d=new N,h=new N,f=new ye,p=new ye,_=new ye,m=new N,g=new N;function M(P,I,L){c[P]=c[I]=c[L]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,I),h.fromBufferAttribute(i,L),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,I),_.fromBufferAttribute(s,L),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let B=1/(p.x*_.y-_.x*p.y);isFinite(B)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(B),a[P].add(m),a[I].add(m),a[L].add(m),l[P].add(g),l[I].add(g),l[L].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let P=0,I=C.length;P<I;++P){let L=C[P],B=L.start,$=L.count;for(let R=B,j=B+$;R<j;R+=3)M(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let S=new N,T=new N,w=new N,y=new N;function b(P){w.fromBufferAttribute(r,P),y.copy(w);let I=a[P];S.copy(I),S.sub(w.multiplyScalar(w.dot(I))).normalize(),T.crossVectors(y,I);let B=T.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,B)}for(let P=0,I=i.count;P<I;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new vi(h,u,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pu=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=wm,this.updateRanges=[],this.version=0,this.uuid=Hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=iv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=iv(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function iv(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Hr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var An=new N,Oa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Td(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Im(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Am(e,this.data.array)}},Up=new N,t1=new N,n1=new Be,Gn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Up.subVectors(i,t).cross(t1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Up),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||n1.getNormalMatrix(e),r=this.coplanarPoint(Up).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},i1=0,ur=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Mo,this.side=Br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sm,this.blendDst=om,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qc,this.stencilZFail=Qc,this.stencilZPass=Qc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Gn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},go=class extends ur{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,va=new N,Js=new N,Ks=new N,Qs=new ye,xa=new ye,ox=new Rt,Oc=new N,ba=new N,kc=new N,rv=new ye,Bp=new ye,sv=new ye,yo=class extends si{constructor(e=new go){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new kn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new pu(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Oa(i,3,0,!1)),Zs.setAttribute("uv",new Oa(i,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new ye(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),ox.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Uc(Oc.set(-.5,-.5,0),Ks,o,Js,r,s),Uc(ba.set(.5,-.5,0),Ks,o,Js,r,s),Uc(kc.set(.5,.5,0),Ks,o,Js,r,s),rv.set(0,0),Bp.set(1,0),sv.set(1,1);let a=e.ray.intersectTriangle(Oc,ba,kc,!1,va);if(a===null&&(Uc(ba.set(-.5,.5,0),Ks,o,Js,r,s),Bp.set(0,1),a=e.ray.intersectTriangle(Oc,kc,ba,!1,va),a===null))return;let l=e.ray.origin.distanceTo(va);l<e.near||l>e.far||t.push({distance:l,point:va.clone(),uv:ar.getInterpolation(va,Oc,ba,kc,rv,Bp,sv,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Uc(n,e,t,i,r,s){Qs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(xa.x=s*Qs.x-r*Qs.y,xa.y=r*Qs.x+s*Qs.y):xa.copy(Qs),n.copy(e),n.x+=xa.x,n.y+=xa.y,n.applyMatrix4(ox)}var or=new N,Vp=new N,Bc=new N,Vc=new N,us=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vp.copy(e).add(t).multiplyScalar(.5),Bc.copy(t).sub(e).normalize(),Vc.copy(this.origin).sub(Vp);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Bc),a=Vc.dot(this.direction),l=-Vc.dot(Bc),c=Vc.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Vp).addScaledVector(Bc,h),f}intersectSphere(e,t){if(e.radius<0)return null;or.subVectors(e.center,this.origin);let i=or.dot(this.direction),r=or.dot(or)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=i.x-o.x,M=i.y-o.y,C=i.z-o.z,S=Math.abs(l),T=Math.abs(c),w=Math.abs(u),y,b,P,I,L,B,$,R,j,ee,G,oe;if(S>=T&&S>=w?(P=l,B=d,j=p,oe=g,l>=0?(y=c,b=u,I=h,L=f,$=_,R=m,ee=M,G=C):(y=u,b=c,I=f,L=h,$=m,R=_,ee=C,G=M)):T>=w?(P=c,B=h,j=_,oe=M,c>=0?(y=u,b=l,I=f,L=d,$=m,R=p,ee=C,G=g):(y=l,b=u,I=d,L=f,$=p,R=m,ee=g,G=C)):(P=u,B=f,j=m,oe=C,u>=0?(y=l,b=c,I=d,L=h,$=p,R=_,ee=g,G=M):(y=c,b=l,I=h,L=d,$=_,R=p,ee=M,G=g)),P===0)return null;let Y=y/P,ie=b/P,re=1/P,Ae=I-Y*B,He=L-ie*B,K=$-Y*j,xe=R-ie*j,Ce=ee-Y*oe,Le=G-ie*oe,be=Ce*xe-Le*K,We=Ae*Le-He*Ce,qt=K*He-xe*Ae;if(r){if(be<0||We<0||qt<0)return null}else if((be<0||We<0||qt<0)&&(be>0||We>0||qt>0))return null;let ke=be+We+qt;if(ke===0)return null;let bt=re*(be*B+We*j+qt*oe);return(ke>0?bt<0:bt>0)?null:this.at(bt/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fo,this.combine=am,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ov=new Rt,ls=new us,Hc=new mo,av=new N,zc=new N,Gc=new N,Wc=new N,Hp=new N,jc=new N,lv=new N,$c=new N,ct=class extends si{constructor(e=new kn,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){jc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Hp.fromBufferAttribute(d,e),o?jc.addScaledVector(Hp,u):jc.addScaledVector(Hp.sub(t),u))}t.add(jc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(s),ls.copy(e.ray).recast(e.near),!(Hc.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Hc,av)===null||ls.origin.distanceToSquared(av)>(e.far-e.near)**2))&&(ov.copy(s).invert(),ls.copy(e.ray).applyMatrix4(ov),!(i.boundingBox!==null&&ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),C=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,T=C;S<T;S+=3){let w=a.getX(S),y=a.getX(S+1),b=a.getX(S+2);r=qc(this,g,e,i,c,u,d,w,y,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let M=a.getX(m),C=a.getX(m+1),S=a.getX(m+2);r=qc(this,o,e,i,c,u,d,M,C,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],M=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,T=C;S<T;S+=3){let w=S,y=S+1,b=S+2;r=qc(this,g,e,i,c,u,d,w,y,b),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let M=m,C=m+1,S=m+2;r=qc(this,o,e,i,c,u,d,M,C,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function r1(n,e,t,i,r,s,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Br,a),l===null)return null;$c.copy(a),$c.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo($c);return c<t.near||c>t.far?null:{distance:c,point:$c.clone(),object:n}}function qc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,zc),n.getVertexPosition(l,Gc),n.getVertexPosition(c,Wc);let u=r1(n,e,t,i,zc,Gc,Wc,lv);if(u){let d=new N;ar.getBarycoord(lv,zc,Gc,Wc,d),r&&(u.uv=ar.getInterpolatedAttribute(r,a,l,c,d,new ye)),s&&(u.uv1=ar.getInterpolatedAttribute(s,a,l,c,d,new ye)),o&&(u.normal=ar.getInterpolatedAttribute(o,a,l,c,d,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new N,materialIndex:0};ar.getNormal(zc,Gc,Wc,h.normal),u.face=h,u.barycoord=d}return u}var mu=class extends Ti{constructor(e=null,t=1,i=1,r,s,o,a,l,c=hn,u=hn,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=new mo,s1=new ye(.5,.5),Xc=new N,Pr=class{constructor(e=new Gn,t=new Gn,i=new Gn,r=new Gn,s=new Gn,o=new Gn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ii,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],M=s[12],C=s[13],S=s[14],T=s[15];if(r[0].setComponents(c-o,f-u,g-p,T-M).normalize(),r[1].setComponents(c+o,f+u,g+p,T+M).normalize(),r[2].setComponents(c+a,f+d,g+_,T+C).normalize(),r[3].setComponents(c-a,f-d,g-_,T-C).normalize(),i)r[4].setComponents(l,h,m,S).normalize(),r[5].setComponents(c-l,f-h,g-m,T-S).normalize();else if(r[4].setComponents(c-l,f-h,g-m,T-S).normalize(),t===ii)r[5].setComponents(c+l,f+h,g+m,T+S).normalize();else if(t===oo)r[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=s1.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Xc.x=r.normal.x>0?e.max.x:e.min.x,Xc.y=r.normal.y>0?e.max.y:e.min.y,Xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cv=new Rt,gu=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];cv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Pr),i[r].setFromProjectionMatrix(cv,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Pr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ka=class extends Ti{constructor(e=[],t=ms,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ds=class extends Ti{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var dr=class extends Ti{constructor(e,t,i=Si,r,s,o,a=hn,l=hn,c,u=cr,d=1){if(u!==cr&&u!==mr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ua=class extends dr{constructor(e,t=Si,i=ms,r,s,o=hn,a=hn,l,c=cr){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ba=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class n extends kn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(d,2));function p(_,m,g,M,C,S,T,w,y,b,P){let I=S/y,L=T/b,B=S/2,$=T/2,R=w/2,j=y+1,ee=b+1,G=0,oe=0,Y=new N;for(let ie=0;ie<ee;ie++){let re=ie*L-$;for(let Ae=0;Ae<j;Ae++){let He=Ae*I-B;Y[_]=He*M,Y[m]=re*C,Y[g]=R,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(Ae/y),d.push(1-ie/b),G+=1}}for(let ie=0;ie<b;ie++)for(let re=0;re<y;re++){let Ae=h+re+j*ie,He=h+re+j*(ie+1),K=h+(re+1)+j*(ie+1),xe=h+(re+1)+j*ie;l.push(Ae,He,xe),l.push(He,K,xe),oe+=6}a.addGroup(f,oe,P),f+=oe,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fr=class n extends kn{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new N,u=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fs=class n extends kn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],p=0,_=[],m=i/2,g=0;M(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2));function M(){let S=new N,T=new N,w=0,y=(t-e)/i;for(let b=0;b<=s;b++){let P=[],I=b/s,L=I*(t-e)+e;for(let B=0;B<=r;B++){let $=B/r,R=$*l+a,j=Math.sin(R),ee=Math.cos(R);T.x=L*j,T.y=-I*i+m,T.z=L*ee,d.push(T.x,T.y,T.z),S.set(j,y,ee).normalize(),h.push(S.x,S.y,S.z),f.push($,1-I),P.push(p++)}_.push(P)}for(let b=0;b<r;b++)for(let P=0;P<s;P++){let I=_[P][b],L=_[P+1][b],B=_[P+1][b+1],$=_[P][b+1];(e>0||P!==0)&&(u.push(I,L,$),w+=3),(t>0||P!==s-1)&&(u.push(L,B,$),w+=3)}c.addGroup(g,w,0),g+=w}function C(S){let T=p,w=new ye,y=new N,b=0,P=S===!0?e:t,I=S===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,m*I,0),h.push(0,I,0),f.push(.5,.5),p++;let L=p;for(let B=0;B<=r;B++){let R=B/r*l+a,j=Math.cos(R),ee=Math.sin(R);y.x=P*ee,y.y=m*I,y.z=P*j,d.push(y.x,y.y,y.z),h.push(0,I,0),w.x=j*.5+.5,w.y=ee*.5*I+.5,f.push(w.x,w.y),p++}for(let B=0;B<r;B++){let $=T+B,R=L+B;S===!0?u.push(R,R+1,$):u.push(R+1,R,$),b+=3}c.addGroup(g,b,S===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new N,r=[],s=[],o=[],a=new N,l=new Rt;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Qe(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Va=class extends ai{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yu=class extends Va{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var uv=new N,dv=new N,zp=new Nm,Gp=new Nm,Wp=new Nm,_u=class extends ai{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(dv.subVectors(r[0],r[1]).add(r[0]),c=dv);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(uv.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=uv),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),zp.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,_,m),Gp.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,_,m),Wp.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(zp.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Gp.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Wp.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(zp.calc(l),Gp.calc(l),Wp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function o1(n,e){let t=1-n;return t*t*e}function a1(n,e){return 2*(1-n)*n*e}function l1(n,e){return n*n*e}function wa(n,e,t,i){return o1(n,e)+a1(n,t)+l1(n,i)}function c1(n,e){let t=1-n;return t*t*t*e}function u1(n,e){let t=1-n;return 3*t*t*n*e}function d1(n,e){return 3*(1-n)*n*n*e}function f1(n,e){return n*n*n*e}function Ta(n,e,t,i,r){return c1(n,e)+u1(n,t)+d1(n,i)+f1(n,r)}var vu=class extends ai{constructor(e=new ye,t=new ye,i=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ta(e,r.x,s.x,o.x,a.x),Ta(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xu=class extends ai{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ta(e,r.x,s.x,o.x,a.x),Ta(e,r.y,s.y,o.y,a.y),Ta(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bu=class extends ai{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends ai{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mu=class extends ai{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(wa(e,r.x,s.x,o.x),wa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends ai{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(wa(e,r.x,s.x,o.x),wa(e,r.y,s.y,o.y),wa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(fv(a,l.x,c.x,u.x,d.x),fv(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},h1=Object.freeze({__proto__:null,ArcCurve:yu,CatmullRomCurve3:_u,CubicBezierCurve:vu,CubicBezierCurve3:xu,EllipseCurve:Va,LineCurve:bu,LineCurve3:Su,QuadraticBezierCurve:Mu,QuadraticBezierCurve3:Lr,SplineCurve:Eu});var Hi=class n extends kn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let M=g*h-o;for(let C=0;C<c;C++){let S=C*d-s;p.push(S,-M,0),_.push(0,0,1),m.push(C/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<a;M++){let C=M+c*g,S=M+c*(g+1),T=M+1+c*(g+1),w=M+1+c*g;f.push(C,S,w),f.push(S,T,w)}this.setIndex(f),this.setAttribute("position",new Nt(p,3)),this.setAttribute("normal",new Nt(_,3)),this.setAttribute("uv",new Nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},hr=class n extends kn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/r,f=new N,p=new ye;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){let g=s+m/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}d+=h}for(let _=0;_<r;_++){let m=_*(i+1);for(let g=0;g<i;g++){let M=g+m,C=M,S=M+i+1,T=M+i+2,w=M+1;a.push(C,S,w),a.push(S,T,w)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(c,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ha=class n extends kn{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],d=[],h=new N,f=new N,p=new N;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let g=0;g<=r;g++){let M=g/r*s;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/r),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=r;m++){let g=(r+1)*_+m-1,M=(r+1)*(_-1)+m-1,C=(r+1)*(_-1)+m,S=(r+1)*_+m;l.push(g,M,S),l.push(M,C,S)}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var _o=class n extends kn{constructor(e=new Lr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ye,u=new N,d=[],h=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2));function _(){for(let C=0;C<t;C++)m(C);m(s===!1?t:0),M(),g()}function m(C){u=e.getPointAt(C/t,u);let S=o.normals[C],T=o.binormals[C];for(let w=0;w<=r;w++){let y=w/r*Math.PI*2,b=Math.sin(y),P=-Math.cos(y);l.x=P*S.x+b*T.x,l.y=P*S.y+b*T.y,l.z=P*S.z+b*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let C=1;C<=t;C++)for(let S=1;S<=r;S++){let T=(r+1)*(C-1)+(S-1),w=(r+1)*C+(S-1),y=(r+1)*C+S,b=(r+1)*(C-1)+S;p.push(T,w,b),p.push(w,y,b)}}function M(){for(let C=0;C<=t;C++)for(let S=0;S<=r;S++)c.x=C/t,c.y=S/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new h1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(hv(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(hv(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=ys(n[t]);for(let r in i)e[r]=i[r]}return e}function hv(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function p1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Pm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var ax={clone:ys,merge:wn},m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=p1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ye().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wu=class extends zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wd,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Tu=class extends ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cu=class extends ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Fr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Du=class extends Fr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xp,endingEnd:Xp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yp:s=e,a=2*t-i;break;case Zp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Yp:o=e,l=2*i-t;break;case Zp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(i-t)/(r-t),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,C=(-1-f)*m+(1.5+f)*_+.5*p,S=f*m-f*_;for(let T=0;T!==a;++T)s[T]=g*o[u+T]+M*o[c+T]+C*o[l+T]+S*o[d+T];return s}},Iu=class extends Fr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},Au=class extends Fr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ru=class extends Fr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(i-t)/(r-t),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let h=a*2,f=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*h+p*2,M=d[g],C=d[g+1],S=e*h+p*2,T=u[S],w=u[S+1],y=_1(i,t,M,T,r);s[p]=lx(y,_,C,w,m)}return s}};function lx(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function y1(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function _1(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=lx(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=y1(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var qn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eo(t,this.TimeBufferType),this.values=eo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:eo(e.times,Array),values:eo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Yc(e.settings)&&(i.settings={inTangents:eo(e.settings.inTangents,Array),outTangents:eo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ru(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case uu:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth;break;case qp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return uu;case this.InterpolantFactoryMethodSmooth:return Kc;case this.InterpolantFactoryMethodBezier:return qp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Yc(this.settings)&&(pv(this.settings.inTangents,e),pv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Yc(this.settings)&&(mv(this.settings.inTangents,e),mv(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ue("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&TC(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Kc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let p=0;p!==i;++p){let _=t[d+p];if(_!==t[h+p]||_!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Yc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function pv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function mv(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=uu;var Or=class extends qn{constructor(e,t,i){super(e,t,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Ca;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Nu.prototype.ValueTypeName="color";var Pu=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Pu.prototype.ValueTypeName="number";var Lu=class extends Fr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Wn.slerpFlat(s,0,o,c-a,o,c,l);return s}},za=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends qn{constructor(e,t,i){super(e,t,i)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Ca;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fu=class extends qn{constructor(e,t,i,r){super(e,t,i,r)}};Fu.prototype.ValueTypeName="vector";var eu={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(gv(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!gv(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gv(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ou=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cx=new Ou,Lm=(()=>{class n{constructor(t){this.manager=t!==void 0?t:cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){let r=this;return new Promise(function(s,o){r.load(t,s,i,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}return n.DEFAULT_MATERIAL_NAME="__DEFAULT",n})();var to=new WeakMap,ku=class extends Lm{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=eu.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=to.get(o);d===void 0&&(d=[],to.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=ao("img");function l(){u(),t&&t(this);let d=to.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}to.delete(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),eu.remove(`image:${e}`);let h=to.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}to.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),eu.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ga=class extends Lm{constructor(e){super(e)}load(e,t,i,r){let s=new Ti,o=new ku(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Wa=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ja=class extends Wa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},jp=new Rt,yv=new N,_v=new N,Uu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;yv.setFromMatrixPosition(e.matrixWorld),t.position.copy(yv),_v.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_v),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){jp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jp,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(jp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zc=new N,Jc=new Wn,Bi=new N,$a=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zc,Jc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Jc,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Zc,Jc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Jc,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Rr=new N,vv=new ye,xv=new ye,Rn=class extends $a{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,vv,xv),t.subVectors(xv,vv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qa=class extends $a{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jp=class extends Uu{constructor(){super(new qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vo=class extends Wa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new Jp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var no=-90,io=1,xo=class extends si{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rn(no,io,e,t);r.layers=this.layers,this.add(r);let s=new Rn(no,io,e,t);s.layers=this.layers,this.add(s);let o=new Rn(no,io,e,t);o.layers=this.layers,this.add(o);let a=new Rn(no,io,e,t);a.layers=this.layers,this.add(a);let l=new Rn(no,io,e,t);l.layers=this.layers,this.add(l);let c=new Rn(no,io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Bu=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fm="\\[\\]\\.:\\/",v1=new RegExp("["+Fm+"]","g"),Om="[^"+Fm+"]",x1="[^"+Fm.replace("\\.","")+"]",b1=/((?:WC+[\/:])*)/.source.replace("WC",Om),S1=/(WCOD+)?/.source.replace("WCOD",x1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Om),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Om),w1=new RegExp("^"+b1+S1+M1+E1+"$"),T1=["material","materials","bones","map"],Kp=class{constructor(e,t,i){let r=i||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},jt=(()=>{class n{constructor(t,i,r){this.path=i,this.parsedPath=r||n.parseTrackName(i),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,i,r):new n(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(v1,"")}static parseTrackName(t){let i=w1.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=r.nodeName.substring(s+1);T1.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===i||l.uuid===i)return l;let c=r(l.children);if(c)return c}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)t[i++]=r[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,s=i.propertyName,o=i.propertyIndex;if(t||(t=n.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=i.nodeName;Ue("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}return n.Composite=Kp,n})();jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WO=new Float32Array(1);var bv=new Rt,Xa=class{constructor(e,t,i=0,r=1/0){this.ray=new us(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bv),this}intersectObject(e,t=!0,i=[]){return Qp(e,this,i,t),i.sort(Sv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Qp(e[r],this,i,t);return i.sort(Sv),i}};function Sv(n,e){return n.distance-e.distance}function Qp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Qp(s[o],e,t,!0)}}var bo=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Qe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Qe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var em=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var Ya=class extends xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function km(n,e,t,i){let r=C1(i);switch(t){case vm:return n*e;case bm:return n*e/r.components*r.byteLength;case $u:return n*e/r.components*r.byteLength;case Vr:return n*e*2/r.components*r.byteLength;case qu:return n*e*2/r.components*r.byteLength;case xm:return n*e*3/r.components*r.byteLength;case wi:return n*e*4/r.components*r.byteLength;case Xu:return n*e*4/r.components*r.byteLength;case Ka:case Qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zu:case Ku:return Math.max(n,16)*Math.max(e,8)/4;case Yu:case Ju:return Math.max(n,8)*Math.max(e,8)/2;case Qu:case ed:case nd:case id:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case td:case nl:case rd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case od:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ad:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ld:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ud:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case md:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _d:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vd:case xd:case bd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Sd:case Md:return Math.ceil(n/4)*Math.ceil(e/4)*8;case il:case Ed:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C1(n){switch(n){case Un:case mm:return{byteLength:1,components:1};case wo:case gm:case Ei:return{byteLength:2,components:1};case Wu:case ju:return{byteLength:2,components:4};case Si:case Gu:case Mi:return{byteLength:4,components:1};case ym:case _m:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Rx(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function I1(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let _=d[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var A1=`#ifdef USE_ALPHAHASH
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
#endif`,N1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O1=`#ifdef USE_AOMAP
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
#endif`,k1=`#ifdef USE_AOMAP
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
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
} // validated`,G1=`#ifdef USE_IRIDESCENCE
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
#endif`,W1=`#ifdef USE_BUMPMAP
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
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Q1=`#define PI 3.141592653589793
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
} // validated`,eD=`vec3 transformedNormal = objectNormal;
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
#endif`,tD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sD="gl_FragColor = linearToOutputTexel( gl_FragColor );",oD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,aD=`#ifdef USE_ENVMAP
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
#endif`,lD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cD=`#ifdef USE_ENVMAP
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
#endif`,uD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dD=`#ifdef USE_ENVMAP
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
#endif`,fD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mD=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gD=`#ifdef USE_GRADIENTMAP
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
}`,yD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_D=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xD=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bD=`#ifdef USE_ENVMAP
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
#endif`,SD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,MD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ED=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,TD=`PhysicalMaterial material;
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
#endif`,CD=`uniform sampler2D dfgLUT;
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
}`,DD=`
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
#endif`,ID=`#if defined( RE_IndirectDiffuse )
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
#endif`,AD=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RD=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ND=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,UD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,BD=`#if defined( USE_POINTS_UV )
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
#endif`,VD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GD=`#if defined( USE_MORPHCOLORS )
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
#endif`,WD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jD=`#ifdef USE_MORPHTARGETS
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
#endif`,$D=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ZD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,KD=`#ifdef USE_NORMALMAP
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
#endif`,QD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eI=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tI=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nI=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iI=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rI=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sI=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oI=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aI=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lI=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cI=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uI=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fI=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hI=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pI=`float getShadowMask() {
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
}`,mI=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gI=`#ifdef USE_SKINNING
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
#endif`,yI=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_I=`#ifdef USE_SKINNING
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
#endif`,vI=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xI=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bI=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SI=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MI=`#ifdef USE_TRANSMISSION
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
#endif`,EI=`#ifdef USE_TRANSMISSION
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
#endif`,wI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,II=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AI=`uniform sampler2D t2D;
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
}`,RI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NI=`uniform float backgroundBlurriness;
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
}`,PI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FI=`#include <common>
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
}`,OI=`#if DEPTH_PACKING == 3200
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
}`,kI=`#define DISTANCE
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
}`,UI=`#define DISTANCE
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
}`,BI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,VI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HI=`uniform float scale;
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
}`,zI=`uniform vec3 diffuse;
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
}`,GI=`#include <common>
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
}`,WI=`uniform vec3 diffuse;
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
}`,jI=`#define LAMBERT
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
}`,$I=`#define LAMBERT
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
}`,qI=`#define MATCAP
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
}`,XI=`#define MATCAP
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
}`,YI=`#define NORMAL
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
}`,ZI=`#define NORMAL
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
}`,JI=`#define PHONG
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
}`,KI=`#define PHONG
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
}`,QI=`#define STANDARD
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
}`,eA=`#define STANDARD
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
}`,tA=`#define TOON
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
}`,nA=`#define TOON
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
}`,iA=`uniform float size;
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
}`,rA=`uniform vec3 diffuse;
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
}`,sA=`#include <common>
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
}`,oA=`uniform vec3 color;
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
}`,aA=`uniform float rotation;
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
}`,lA=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:A1,alphahash_pars_fragment:R1,alphamap_fragment:N1,alphamap_pars_fragment:P1,alphatest_fragment:L1,alphatest_pars_fragment:F1,aomap_fragment:O1,aomap_pars_fragment:k1,batching_pars_vertex:U1,batching_vertex:B1,begin_vertex:V1,beginnormal_vertex:H1,bsdfs:z1,iridescence_fragment:G1,bumpmap_pars_fragment:W1,clipping_planes_fragment:j1,clipping_planes_pars_fragment:$1,clipping_planes_pars_vertex:q1,clipping_planes_vertex:X1,color_fragment:Y1,color_pars_fragment:Z1,color_pars_vertex:J1,color_vertex:K1,common:Q1,defaultnormal_vertex:eD,displacementmap_pars_vertex:tD,displacementmap_vertex:nD,emissivemap_fragment:iD,emissivemap_pars_fragment:rD,colorspace_fragment:sD,colorspace_pars_fragment:oD,envmap_fragment:aD,envmap_common_pars_fragment:lD,envmap_pars_fragment:cD,envmap_pars_vertex:uD,envmap_physical_pars_fragment:bD,envmap_vertex:dD,fog_vertex:fD,fog_pars_vertex:hD,fog_fragment:pD,fog_pars_fragment:mD,gradientmap_pars_fragment:gD,lightmap_pars_fragment:yD,lights_lambert_fragment:_D,lights_lambert_pars_fragment:vD,lights_pars_begin:xD,lights_toon_fragment:SD,lights_toon_pars_fragment:MD,lights_phong_fragment:ED,lights_phong_pars_fragment:wD,lights_physical_fragment:TD,lights_physical_pars_fragment:CD,lights_fragment_begin:DD,lights_fragment_maps:ID,lights_fragment_end:AD,lightprobes_pars_fragment:RD,logdepthbuf_fragment:ND,logdepthbuf_pars_fragment:PD,logdepthbuf_pars_vertex:LD,logdepthbuf_vertex:FD,map_fragment:OD,map_pars_fragment:kD,map_particle_fragment:UD,map_particle_pars_fragment:BD,metalnessmap_fragment:VD,metalnessmap_pars_fragment:HD,morphinstance_vertex:zD,morphcolor_vertex:GD,morphnormal_vertex:WD,morphtarget_pars_vertex:jD,morphtarget_vertex:$D,normal_fragment_begin:qD,normal_fragment_maps:XD,normal_pars_fragment:YD,normal_pars_vertex:ZD,normal_vertex:JD,normalmap_pars_fragment:KD,clearcoat_normal_fragment_begin:QD,clearcoat_normal_fragment_maps:eI,clearcoat_pars_fragment:tI,iridescence_pars_fragment:nI,opaque_fragment:iI,packing:rI,premultiplied_alpha_fragment:sI,project_vertex:oI,dithering_fragment:aI,dithering_pars_fragment:lI,roughnessmap_fragment:cI,roughnessmap_pars_fragment:uI,shadowmap_pars_fragment:dI,shadowmap_pars_vertex:fI,shadowmap_vertex:hI,shadowmask_pars_fragment:pI,skinbase_vertex:mI,skinning_pars_vertex:gI,skinning_vertex:yI,skinnormal_vertex:_I,specularmap_fragment:vI,specularmap_pars_fragment:xI,tonemapping_fragment:bI,tonemapping_pars_fragment:SI,transmission_fragment:MI,transmission_pars_fragment:EI,uv_pars_fragment:wI,uv_pars_vertex:TI,uv_vertex:CI,worldpos_vertex:DI,background_vert:II,background_frag:AI,backgroundCube_vert:RI,backgroundCube_frag:NI,cube_vert:PI,cube_frag:LI,depth_vert:FI,depth_frag:OI,distance_vert:kI,distance_frag:UI,equirect_vert:BI,equirect_frag:VI,linedashed_vert:HI,linedashed_frag:zI,meshbasic_vert:GI,meshbasic_frag:WI,meshlambert_vert:jI,meshlambert_frag:$I,meshmatcap_vert:qI,meshmatcap_frag:XI,meshnormal_vert:YI,meshnormal_frag:ZI,meshphong_vert:JI,meshphong_frag:KI,meshphysical_vert:QI,meshphysical_frag:eA,meshtoon_vert:tA,meshtoon_frag:nA,points_vert:iA,points_frag:rA,shadow_vert:sA,shadow_frag:oA,sprite_vert:aA,sprite_frag:lA},ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},ji={basic:{uniforms:wn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:wn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:wn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:wn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:wn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:wn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:wn([ve.points,ve.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:wn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:wn([ve.common,ve.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:wn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:wn([ve.sprite,ve.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:wn([ve.common,ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:wn([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};ji.physical={uniforms:wn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Cd={r:0,b:0,g:0},cA=new Rt,Nx=new Be;Nx.set(-1,0,0,0,1,0,0,0,1);function uA(n,e,t,i,r,s){let o=new Xe(0),a=r===!0?0:1,l,c,u=null,d=0,h=null;function f(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let S=M.backgroundBlurriness>0;C=e.get(C,S)}return C}function p(M){let C=!1,S=f(M);S===null?m(o,a):S&&S.isColor&&(m(S,1),C=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,C){let S=f(C);S&&S.isCubeTexture?(c===void 0&&(c=new ct(new oi(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:ys(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cA.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nx),c.material.toneMapped=lt.getTransfer(S.colorSpace)!==xt,(u!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ct(new Hi(2,2),new zi({name:"BackgroundMaterial",uniforms:ys(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=lt.getTransfer(S.colorSpace)!==xt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,C){M.getRGB(Cd,Pm(n)),t.buffers.color.setClear(Cd.r,Cd.g,Cd.b,C,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,C=1){o.set(M),a=C,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:p,addToRenderList:_,dispose:g}}function dA(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(L,B,$,R,j){let ee=!1,G=d(L,R,$,B);s!==G&&(s=G,c(s.object)),ee=f(L,R,$,j),ee&&p(L,R,$,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(ee||o)&&(o=!1,S(L,B,$,R),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function d(L,B,$,R){let j=R.wireframe===!0,ee=i[B.id];ee===void 0&&(ee={},i[B.id]=ee);let G=L.isInstancedMesh===!0?L.id:0,oe=ee[G];oe===void 0&&(oe={},ee[G]=oe);let Y=oe[$.id];Y===void 0&&(Y={},oe[$.id]=Y);let ie=Y[j];return ie===void 0&&(ie=h(l()),Y[j]=ie),ie}function h(L){let B=[],$=[],R=[];for(let j=0;j<t;j++)B[j]=0,$[j]=0,R[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:$,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,B,$,R){let j=s.attributes,ee=B.attributes,G=0,oe=$.getAttributes();for(let Y in oe)if(oe[Y].location>=0){let re=j[Y],Ae=ee[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(Ae=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(Ae=L.instanceColor)),re===void 0||re.attribute!==Ae||Ae&&re.data!==Ae.data)return!0;G++}return s.attributesNum!==G||s.index!==R}function p(L,B,$,R){let j={},ee=B.attributes,G=0,oe=$.getAttributes();for(let Y in oe)if(oe[Y].location>=0){let re=ee[Y];re===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(re=L.instanceColor));let Ae={};Ae.attribute=re,re&&re.data&&(Ae.data=re.data),j[Y]=Ae,G++}s.attributes=j,s.attributesNum=G,s.index=R}function _(){let L=s.newAttributes;for(let B=0,$=L.length;B<$;B++)L[B]=0}function m(L){g(L,0)}function g(L,B){let $=s.newAttributes,R=s.enabledAttributes,j=s.attributeDivisors;$[L]=1,R[L]===0&&(n.enableVertexAttribArray(L),R[L]=1),j[L]!==B&&(n.vertexAttribDivisor(L,B),j[L]=B)}function M(){let L=s.newAttributes,B=s.enabledAttributes;for(let $=0,R=B.length;$<R;$++)B[$]!==L[$]&&(n.disableVertexAttribArray($),B[$]=0)}function C(L,B,$,R,j,ee,G){G===!0?n.vertexAttribIPointer(L,B,$,j,ee):n.vertexAttribPointer(L,B,$,R,j,ee)}function S(L,B,$,R){_();let j=R.attributes,ee=$.getAttributes(),G=B.defaultAttributeValues;for(let oe in ee){let Y=ee[oe];if(Y.location>=0){let ie=j[oe];if(ie===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(ie=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(ie=L.instanceColor)),ie!==void 0){let re=ie.normalized,Ae=ie.itemSize,He=e.get(ie);if(He===void 0)continue;let K=He.buffer,xe=He.type,Ce=He.bytesPerElement,Le=xe===n.INT||xe===n.UNSIGNED_INT||ie.gpuType===Gu;if(ie.isInterleavedBufferAttribute){let be=ie.data,We=be.isInterleavedBuffer===!0?be.stride:be.itemSize,qt=ie.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let ke=0;ke<Y.locationSize;ke++)g(Y.location+ke,be.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let ke=0;ke<Y.locationSize;ke++)m(Y.location+ke);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ke=0;ke<Y.locationSize;ke++)C(Y.location+ke,Ae/Y.locationSize,xe,re,We*Ce,(qt+Ae/Y.locationSize*ke)*Ce,Le)}else{if(ie.isInstancedBufferAttribute){for(let be=0;be<Y.locationSize;be++)g(Y.location+be,ie.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let be=0;be<Y.locationSize;be++)m(Y.location+be);n.bindBuffer(n.ARRAY_BUFFER,K);for(let be=0;be<Y.locationSize;be++)C(Y.location+be,Ae/Y.locationSize,xe,re,Ae*Ce,Ae/Y.locationSize*be*Ce,Le)}}else if(G!==void 0){let re=G[oe];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(Y.location,re);break;case 3:n.vertexAttrib3fv(Y.location,re);break;case 4:n.vertexAttrib4fv(Y.location,re);break;default:n.vertexAttrib1fv(Y.location,re)}}}}M()}function T(){P();for(let L in i){let B=i[L];for(let $ in B){let R=B[$];for(let j in R){let ee=R[j];for(let G in ee)u(ee[G].object),delete ee[G];delete R[j]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let B=i[L.id];for(let $ in B){let R=B[$];for(let j in R){let ee=R[j];for(let G in ee)u(ee[G].object),delete ee[G];delete R[j]}}delete i[L.id]}function y(L){for(let B in i){let $=i[B];for(let R in $){let j=$[R];if(j[L.id]===void 0)continue;let ee=j[L.id];for(let G in ee)u(ee[G].object),delete ee[G];delete j[L.id]}}}function b(L){for(let B in i){let $=i[B],R=L.isInstancedMesh===!0?L.id:0,j=$[R];if(j!==void 0){for(let ee in j){let G=j[ee];for(let oe in G)u(G[oe].object),delete G[oe];delete j[ee]}delete $[R],Object.keys($).length===0&&delete i[B]}}}function P(){I(),o=!0,s!==r&&(s=r,c(s.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function fA(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function hA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==wi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Un&&y!==Mi&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:S,maxSamples:T,samples:w}}function pA(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Gn,a=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let M=s?0:i,C=M*4,S=g.clippingState||null;l.value=S,S=u(p,h,C,f);for(let T=0;T!==C;++T)S[T]=t[T];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,S=f;C!==_;++C,S+=4)o.copy(d[C]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ol=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ka(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oi(5,5,5),s=new zi({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:hs});s.uniforms.tEquirect.value=t;let o=new ct(r,s),a=t.minFilter;return t.minFilter===pr&&(t.minFilter=Nn),new xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ux=256,mA=3,gA=20,Px=256,Lx=16,yA=3,_A=new N,vA=new Xe,Id=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xo(1,10,null),this._boxMesh=new ct(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=_A}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(vA));let m=new xo(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ux,Dm(e))}_fromTexture(e,t){e.mapping===ms||e.mapping===Eo?this._setSize(e.image.length===0?ux:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=dx(e,!1,!1),i=Math.log2(e)-mA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ms||e.mapping===Eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=hx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xA(),this._integrationMaterial=bA());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Lx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-yA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Px*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=SA());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function dx(n,e,t){return new ol(n,{minFilter:pr,generateMipmaps:e,type:Ei,colorSpace:Da,depthBuffer:t})}function al(n,e,t){return new zi({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Pn,blending:hs,depthTest:!1,depthWrite:!1})}function xA(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Px}u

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
	`)}function bA(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lx}},`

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
	`)}function SA(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gA}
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
	`)}function fx(){return al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hx(){return al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function MA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Vu||f===Hu)if(e.has(h)){let p=e.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new ol(p.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Vu||f===Hu,_=f===ms||f===Eo;if(p||_){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Id(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return p&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Id(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Vu?h.mapping=ms:f===Hu&&(h.mapping=Eo),h}function l(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function EA(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Sa("WebGLRenderer: "+i+" extension not supported."),r}}}function wA(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let M=_!==null?_.array.length:m.array.length/3-1,C=m.count>=65535?Fa:La,S=new C(Math.ceil(M/3)*6,1),T=S.array;if(_!==null){let y=_.array;g=_.version;for(let b=0,P=0;b<M;b+=3){let I=y[b+0],L=y[b+1],B=y[b+2];T[P++]=I,T[P++]=L,T[P++]=L,T[P++]=B,T[P++]=B,T[P++]=I}}else{g=m.version;for(let y=0,b=0;y<M;y+=3){let P=y+0,I=y+1,L=y+2;T[b++]=P,T[b++]=I,T[b++]=I,T[b++]=L,T[b++]=L,T[b++]=P}}S.version=g;let w=s.get(p);w&&e.remove(w),s.set(p,S)}function h(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in r){let _=r[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function TA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function CA(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function DA(n,e,t){let i=new WeakMap,r=new Vt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let I=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",I)};var f=I;h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],S=0;p===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let T=a.attributes.position.count*S,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let y=new Float32Array(T*w*4*d),b=new Ra(y,T,w,d);b.type=Mi,b.needsUpdate=!0;let P=S*4;for(let L=0;L<d;L++){let B=g[L],$=M[L],R=C[L],j=T*w*4*L;for(let ee=0;ee<B.count;ee++){let G=ee*P;p===!0&&(r.fromBufferAttribute(B,ee),y[j+G+0]=r.x,y[j+G+1]=r.y,y[j+G+2]=r.z,y[j+G+3]=0),_===!0&&(r.fromBufferAttribute($,ee),y[j+G+4]=r.x,y[j+G+5]=r.y,y[j+G+6]=r.z,y[j+G+7]=0),m===!0&&(r.fromBufferAttribute(R,ee),y[j+G+8]=r.x,y[j+G+9]=r.y,y[j+G+10]=r.z,y[j+G+11]=R.itemSize===4?r.w:1)}}h={count:d,texture:b,size:new ye(T,w)},i.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function IA(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var AA={[lm]:"LINEAR_TONE_MAPPING",[cm]:"REINHARD_TONE_MAPPING",[um]:"CINEON_TONE_MAPPING",[dm]:"ACES_FILMIC_TONE_MAPPING",[hm]:"AGX_TONE_MAPPING",[pm]:"NEUTRAL_TONE_MAPPING",[fm]:"CUSTOM_TONE_MAPPING"};function RA(n,e,t,i,r,s){let o=new jn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new kn;u.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let d=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ct(u,d),f=new qa(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,M=null,C=[],S=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let y=0;y<C.length;y++){let b=C[y];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){C=T,S=C.length>0&&C[0].isRenderPass===!0;let w=o.width,y=o.height;C.length>0&&a===null&&(a=new jn(w,y,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),l=new jn(w,y,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&C.some(P=>P.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new dr(w,y),s===!0&&(c.format=mr,c.type=gs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let P=0;P<C.length;P++){let I=C[P];I.setSize&&I.setSize(w,y),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===Gi&&C.length===0)return!1;if(M=w,w!==null){let y=w.width,b=w.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return S===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Gi,!0},this.hasRenderPass=function(){return S},this.end=function(T,w){T.toneMapping=g,m=!0;let y=o,b=a;for(let P=0;P<C.length;P++){let I=C[P];I.enabled!==!1&&(I.render(T,b,y,w),I.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,d.defines={},lt.getTransfer(p)===xt&&(d.defines.SRGB_TRANSFER="");let P=AA[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,T.setRenderTarget(M),T.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Fx=new Ti,Ox=new dr(1,1),kx=new Ua(1),Ux=new Ra,Bx=new hu,Vx=new ka,px=[],mx=[],gx=new Float32Array(16),yx=new Float32Array(9),_x=new Float32Array(4);function Co(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=px[r];if(s===void 0&&(s=new Float32Array(r),px[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rd(n,e){let t=mx[e];t===void 0&&(t=new Int32Array(e),mx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function NA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function PA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function LA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function FA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function OA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;_x.set(i),n.uniformMatrix2fv(this.addr,!1,_x),on(t,i)}}function kA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;yx.set(i),n.uniformMatrix3fv(this.addr,!1,yx),on(t,i)}}function UA(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,i))return;gx.set(i),n.uniformMatrix4fv(this.addr,!1,gx),on(t,i)}}function BA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function VA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function HA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function zA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function GA(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function WA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function jA(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function $A(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Nd(n){return n.version===0&&(n.compareFunction=Em,n.needsUpdate=!0),n}function qA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Nd(Ox):s=Fx,t.setTexture2D(e||s,r)}function XA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Bx,r)}function YA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Nd(kx):s=Vx,t.setTextureCube(e||s,r)}function ZA(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ux,r)}function JA(n){switch(n){case 5126:return NA;case 35664:return PA;case 35665:return LA;case 35666:return FA;case 35674:return OA;case 35675:return kA;case 35676:return UA;case 5124:case 35670:return BA;case 35667:case 35671:return VA;case 35668:case 35672:return HA;case 35669:case 35673:return zA;case 5125:return GA;case 36294:return WA;case 36295:return jA;case 36296:return $A;case 35678:case 36198:case 36298:case 36306:case 35682:return qA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return ZA}}function KA(n,e){n.uniform1fv(this.addr,e)}function QA(n,e){let t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function eR(n,e){let t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function tR(n,e){let t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function nR(n,e){let t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iR(n,e){let t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rR(n,e){let t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sR(n,e){n.uniform1iv(this.addr,e)}function oR(n,e){n.uniform2iv(this.addr,e)}function aR(n,e){n.uniform3iv(this.addr,e)}function lR(n,e){n.uniform4iv(this.addr,e)}function cR(n,e){n.uniform1uiv(this.addr,e)}function uR(n,e){n.uniform2uiv(this.addr,e)}function dR(n,e){n.uniform3uiv(this.addr,e)}function fR(n,e){n.uniform4uiv(this.addr,e)}function hR(n,e,t){let i=this.cache,r=e.length,s=Rd(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Nd(Ox):o=Fx;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function pR(n,e,t){let i=this.cache,r=e.length,s=Rd(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Bx,s[o])}function mR(n,e,t){let i=this.cache,r=e.length,s=Rd(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Nd(kx):o=Vx;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function gR(n,e,t){let i=this.cache,r=e.length,s=Rd(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),on(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ux,s[o])}function yR(n){switch(n){case 5126:return KA;case 35664:return QA;case 35665:return eR;case 35666:return tR;case 35674:return nR;case 35675:return iR;case 35676:return rR;case 5124:case 35670:return sR;case 35667:case 35671:return oR;case 35668:case 35672:return aR;case 35669:case 35673:return lR;case 5125:return cR;case 36294:return uR;case 36295:return dR;case 36296:return fR;case 35678:case 36198:case 36298:case 36306:case 35682:return hR;case 35679:case 36299:case 36307:return pR;case 35680:case 36300:case 36308:case 36293:return mR;case 36289:case 36303:case 36311:case 36292:return gR}}var Vm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=JA(t.type)}},Hm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yR(t.type)}},zm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Um=/(\w+)(\])?(\[|\.)?/g;function vx(n,e){n.seq.push(e),n.map[e.id]=e}function _R(n,e,t){let i=n.name,r=i.length;for(Um.lastIndex=0;;){let s=Um.exec(i),o=Um.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){vx(t,c===void 0?new Vm(a,n,e):new Hm(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new zm(a),vx(t,d)),t=d}}}var To=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);_R(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function xx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vR=37297,xR=0;function bR(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var bx=new Be;function SR(n){lt._getMatrix(bx,lt.workingColorSpace,n);let e=`mat3( ${bx.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+bR(n.getShaderSource(e),a)}else return s}function MR(n,e){let t=SR(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ER={[lm]:"Linear",[cm]:"Reinhard",[um]:"Cineon",[dm]:"ACESFilmic",[hm]:"AgX",[pm]:"Neutral",[fm]:"Custom"};function wR(n,e){let t=ER[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dd=new N;function TR(){lt.getLuminanceCoefficients(Dd);let n=Dd.x.toFixed(4),e=Dd.y.toFixed(4),t=Dd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CR(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function DR(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function IR(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function sl(n){return n!==""}function Mx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ex(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var AR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gm(n){return n.replace(AR,RR)}function RR(n,e){let t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gm(t)}var NR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wx(n){return n.replace(NR,PR)}function PR(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var LR={[Za]:"SHADOWMAP_TYPE_PCF",[So]:"SHADOWMAP_TYPE_VSM"};function FR(n){return LR[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var OR={[Eo]:"ENVMAP_MODE_REFRACTION"};function kR(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":OR[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var UR={[am]:"ENVMAP_BLENDING_MULTIPLY",[Wv]:"ENVMAP_BLENDING_MIX",[jv]:"ENVMAP_BLENDING_ADD"};function BR(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":UR[n.combine]||"ENVMAP_BLENDING_NONE"}function VR(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=FR(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=kR(t),d=BR(t),h=CR(t),f=DR(s),p=r.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sl).join(`
`),m.length>0&&(m+=`
`)):(_=[Tx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),m=[Tx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?et.tonemapping_pars_fragment:"",t.toneMapping!==Gi?wR("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,MR("linearToOutputTexel",t.outputColorSpace),TR(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sl).join(`
`)),o=Gm(o),o=Mx(o,t),o=Ex(o,t),a=Gm(a),a=Mx(a,t),a=Ex(a,t),o=wx(o),a=wx(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+_+o,C=g+m+a,S=xx(r,r.VERTEX_SHADER,M),T=xx(r,r.FRAGMENT_SHADER,C);r.attachShader(p,S),r.attachShader(p,T),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function w(I){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(p)||"",B=r.getShaderInfoLog(S)||"",$=r.getShaderInfoLog(T)||"",R=L.trim(),j=B.trim(),ee=$.trim(),G=!0,oe=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,S,T);else{let Y=Sx(r,S,"vertex"),ie=Sx(r,T,"fragment");Ue("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+Y+`
`+ie)}else R!==""?Oe("WebGLProgram: Program Info Log:",R):(j===""||ee==="")&&(oe=!1);oe&&(I.diagnostics={runnable:G,programLog:R,vertexShader:{log:j,prefix:_},fragmentShader:{log:ee,prefix:m}})}r.deleteShader(S),r.deleteShader(T),y=new To(r,p),b=IR(r,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(p,vR)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xR++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=T,this}var HR=0,Wm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jm(e),t.set(e,i)),i}},jm=class{constructor(e){this.id=HR++,this.code=e,this.usedTimes=0}};function zR(n){return n===Vr||n===nl||n===il}function GR(n,e,t,i,r,s){let o=new ho,a=new Wm,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,b,P,I,L,B){let $=I.fog,R=L.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?I.environment:null,ee=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||j,ee),oe=h[y.type],Y=i.precision;y.precision!==null&&(Y=i.getMaxPrecision(y.precision),Y!==y.precision&&Oe("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let ie=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,re=ie!==void 0?ie.length:0,Ae=0;R.morphAttributes.position!==void 0&&(Ae=1),R.morphAttributes.normal!==void 0&&(Ae=2),R.morphAttributes.color!==void 0&&(Ae=3);let He,K,xe,Ce;if(oe){let _e=ji[oe];He=_e.vertexShader,K=_e.fragmentShader}else{He=y.vertexShader,K=y.fragmentShader;let _e=a.getVertexShaderStage(y),St=a.getFragmentShaderStage(y);a.update(y,_e,St),xe=_e.id,Ce=St.id}let Le=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),We=L.isInstancedMesh===!0,qt=L.isBatchedMesh===!0,ke=!!y.map,bt=!!y.matcap,It=!!G,st=It&&G.isPMREMTexture===!0,pn=!!y.aoMap,Jt=!!y.lightMap,Ln=!!y.bumpMap&&y.wireframe===!1,Ht=!!y.normalMap,Ci=!!y.displacementMap,ln=!!y.emissiveMap,Xn=!!y.metalnessMap,Yn=!!y.roughnessMap,Zn=y.anisotropy>0,k=y.clearcoat>0,Jn=y.diffuseRoughness>0,Ut=y.dispersion>0,Bt=y.retroreflectivity>0,ge=y.iridescence>0,Kt=y.sheen>0,Fe=y.transmission>0,Ve=Zn&&!!y.anisotropyMap,E=k&&!!y.clearcoatMap,v=k&&!!y.clearcoatNormalMap,H=k&&!!y.clearcoatRoughnessMap,se=Jn&&!!y.diffuseRoughnessMap,te=ge&&!!y.iridescenceMap,ce=ge&&!!y.iridescenceThicknessMap,pe=Kt&&!!y.sheenColorMap,Z=Kt&&!!y.sheenRoughnessMap,J=!!y.specularMap,de=!!y.specularColorMap,D=!!y.specularIntensityMap,Q=Fe&&!!y.transmissionMap,X=Fe&&!!y.thicknessMap,fe=!!y.gradientMap,le=!!y.alphaMap,ue=y.alphaTest>0,Ne=!!y.alphaHash,Ye=!!y.extensions,ae=Gi;y.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Pe=st?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,$e={shaderID:oe,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:K,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:Ce,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:qt,batchingColor:qt&&L._colorsTexture!==null,instancing:We,instancingColor:We&&L.instanceColor!==null,instancingMorph:We&&L.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:bt,envMap:It,envMapMode:It&&G.mapping,envMapPMREM:st,envMapMaxLod:st?Pe.length-1:null,envMapSize:st?Pe[0].width:null,aoMap:pn,lightMap:Jt,bumpMap:Ln,normalMap:Ht,displacementMap:Ci,emissiveMap:ln,normalMapObjectSpace:Ht&&y.normalMapType===Xv,normalMapTangentSpace:Ht&&y.normalMapType===wd,packedNormalMap:Ht&&y.normalMapType===wd&&zR(y.normalMap.format),metalnessMap:Xn,roughnessMap:Yn,anisotropy:Zn,anisotropyMap:Ve,clearcoat:k,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:H,diffuseRoughness:Jn,diffuseRoughnessMap:se,dispersion:Ut,retroreflection:Bt,iridescence:ge,iridescenceMap:te,iridescenceThicknessMap:ce,sheen:Kt,sheenColorMap:pe,sheenRoughnessMap:Z,specularMap:J,specularColorMap:de,specularIntensityMap:D,transmission:Fe,transmissionMap:Q,thicknessMap:X,gradientMap:fe,opaque:y.transparent===!1&&y.blending===Mo&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:ue,alphaHash:Ne,combine:y.combine,mapUv:ke&&f(y.map.channel),aoMapUv:pn&&f(y.aoMap.channel),lightMapUv:Jt&&f(y.lightMap.channel),bumpMapUv:Ln&&f(y.bumpMap.channel),normalMapUv:Ht&&f(y.normalMap.channel),displacementMapUv:Ci&&f(y.displacementMap.channel),emissiveMapUv:ln&&f(y.emissiveMap.channel),metalnessMapUv:Xn&&f(y.metalnessMap.channel),roughnessMapUv:Yn&&f(y.roughnessMap.channel),anisotropyMapUv:Ve&&f(y.anisotropyMap.channel),clearcoatMapUv:E&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(y.sheenRoughnessMap.channel),specularMapUv:J&&f(y.specularMap.channel),specularColorMapUv:de&&f(y.specularColorMap.channel),specularIntensityMapUv:D&&f(y.specularIntensityMap.channel),transmissionMapUv:Q&&f(y.transmissionMap.channel),thicknessMapUv:X&&f(y.thicknessMap.channel),alphaMapUv:le&&f(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Ht||Zn),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(ke||le),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&Ht===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:ln&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===rn,flipSided:y.side===Pn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||qt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)b.push(P),b.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(b,y),g(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function M(y){let b=h[y.type],P;if(b){let I=ji[b];P=ax.clone(I.uniforms)}else P=y.uniforms;return P}function C(y,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new VR(n,b,y,r),c.push(P),u.set(b,P)),P}function S(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:C,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:w}}function WR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function jR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Cx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dx(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,_,m,g){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=o(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=g),e++,M}function l(h,f,p,_,m,g,M){M.reversedDepth===!0&&(m=-m);let C=a(h,f,p,_,m,g);p.transmission>0?i.push(C):p.transparent===!0?r.push(C):t.push(C)}function c(h,f,p,_,m,g){let M=a(h,f,p,_,m,g);p.transmission>0?i.unshift(M):p.transparent===!0?r.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||jR),i.length>1&&i.sort(f||Cx),r.length>1&&r.sort(f||Cx)}function d(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function $R(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Dx,n.set(i,[o])):r>=s.length?(o=new Dx,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Xe};break;case"SpotLight":t={position:new N,direction:new N,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function XR(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var YR=0;function ZR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function JR(n){let e=new qR,t=XR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let r=new N,s=new Rt,o=new Rt;function a(c){let u=0,d=0,h=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,M=0,C=0,S=0,T=0,w=0,y=0,b=0,P=0,I=0;c.sort(ZR);for(let B=0,$=c.length;B<$;B++){let R=c[B],j=R.color,ee=R.intensity,G=R.distance,oe=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Vr?oe=R.shadow.map.texture:oe=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=j.r*ee,d+=j.g*ee,h+=j.b*ee;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],ee);I++}else if(R.isSunLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=oe;let Ae=ie.getViewportCount();for(let He=0;He<Ae;He++)i.sunShadowMatrix[_+He]=ie.getMatrix(He),i.sunShadowCascade[_+He]=ie._cascadeData[He];_+=Ae,p++}i.sun[f]=Y,f++}else if(R.isDirectionalLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=oe,i.directionalShadowMatrix[m]=R.shadow.matrix,T++}i.directional[m]=Y,m++}else if(R.isSpotLight){let Y=e.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(j).multiplyScalar(ee),Y.distance=G,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[M]=Y;let ie=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,ie.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[M]=ie.matrix,R.castShadow){let re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,i.spotShadow[M]=re,i.spotShadowMap[M]=oe,y++}M++}else if(R.isRectAreaLight){let Y=e.get(R);Y.color.copy(j).multiplyScalar(ee),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[C]=Y,C++}else if(R.isPointLight){let Y=e.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let ie=R.shadow,re=t.get(R);re.shadowIntensity=ie.intensity,re.shadowBias=ie.bias,re.shadowNormalBias=ie.normalBias,re.shadowRadius=ie.radius,re.shadowMapSize=ie.mapSize,re.shadowCameraNear=ie.camera.near,re.shadowCameraFar=ie.camera.far,i.pointShadow[g]=re,i.pointShadowMap[g]=oe,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=Y,g++}else if(R.isHemisphereLight){let Y=e.get(R);Y.skyColor.copy(R.color).multiplyScalar(ee),Y.groundColor.copy(R.groundColor).multiplyScalar(ee),i.hemi[S]=Y,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let L=i.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==M||L.rectAreaLength!==C||L.hemiLength!==S||L.numSunShadows!==p||L.numDirectionalShadows!==T||L.numPointShadows!==w||L.numSpotShadows!==y||L.numSpotMaps!==b||L.numLightProbes!==I)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=C,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=I,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=M,L.rectAreaLength=C,L.hemiLength=S,L.numSunShadows=p,L.numDirectionalShadows=T,L.numPointShadows=w,L.numSpotShadows=y,L.numSpotMaps=b,L.numLightProbes=I,i.version=YR++)}function l(c,u){let d=0,h=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let S=c[M];if(S.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),d++}else if(S.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(S.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Ix(n){let e=new JR(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function KR(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ix(n),e.set(r,[a])):s>=o.length?(a=new Ix(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var QR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eN=`uniform sampler2D shadow_pass;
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
}`,tN=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],nN=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ax=new Rt,rl=new N,Bm=new N;function iN(n,e,t){let i=new Pr,r=new ye,s=new ye,o=new Vt,a=new Tu,l=new Cu,c={},u=t.maxTextureSize,d={[Br]:Pn,[Pn]:Br,[rn]:rn},h=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:QR,fragmentShader:eN}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new kn;p.setAttribute("position",new vi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ct(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let g=this.type;this.render=function(w,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===wv&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Za);let P=n.getRenderTarget(),I=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),B=n.state;B.setBlending(hs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let $=g!==this.type;$&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(j=>j.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,j=w.length;R<j;R++){let ee=w[R],G=ee.shadow;if(G===void 0){Oe("WebGLShadowMap:",ee,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let oe=G.getFrameExtents();r.multiply(oe),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/oe.x),r.x=s.x*oe.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/oe.y),r.y=s.y*oe.y,G.mapSize.y=s.y));let Y=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||$===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===So){if(ee.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new jn(r.x,r.y,{format:Vr,type:Ei,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),G.map.texture.name=ee.name+".shadowMap",G.map.depthTexture=new dr(r.x,r.y,Mi),G.map.depthTexture.name=ee.name+".shadowMapDepth",G.map.depthTexture.format=cr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=hn,G.map.depthTexture.magFilter=hn}else ee.isPointLight?(G.map=new ol(r.x),G.map.depthTexture=new Ua(r.x,Si)):(G.map=new jn(r.x,r.y),G.map.depthTexture=new dr(r.x,r.y,Si)),G.map.depthTexture.name=ee.name+".shadowMap",G.map.depthTexture.format=cr,this.type===Za?(G.map.depthTexture.compareFunction=Y?Mm:Sm,G.map.depthTexture.minFilter=Nn,G.map.depthTexture.magFilter=Nn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=hn,G.map.depthTexture.magFilter=hn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let ie=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();ee.isPointLight!==!0&&G.updateMatrices(ee,b);let re=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let Ae=0;Ae<ie;Ae++){let He=G.getCamera(Ae);if(ee.isPointLight){let K=G.camera,xe=G.matrix,Ce=ee.distance||K.far;Ce!==K.far&&(K.far=Ce,K.updateProjectionMatrix()),rl.setFromMatrixPosition(ee.matrixWorld),K.position.copy(rl),Bm.copy(K.position),Bm.add(tN[Ae]),K.up.copy(nN[Ae]),K.lookAt(Bm),K.updateMatrixWorld(),xe.makeTranslation(-rl.x,-rl.y,-rl.z),Ax.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Ax,K.coordinateSystem,K.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(G.map),n.clear());let K=G.getViewport(Ae);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),B.viewport(o)}i=G.getFrustum(Ae),S(y,b,He,ee,re,this.type)}G.isPointLightShadow!==!0&&this.type===So&&M(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,I,L)};function M(w,y){let b=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new jn(r.x,r.y,{format:Vr,type:Ei}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,b,h,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,b,f,_,null)}function C(w,y,b,P){let I=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)I=L;else if(I=b.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let B=I.uuid,$=y.uuid,R=c[B];R===void 0&&(R={},c[B]=R);let j=R[$];j===void 0&&(j=I.clone(),R[$]=j,y.addEventListener("dispose",T)),I=j}if(I.visible=y.visible,I.wireframe=y.wireframe,P===So?I.side=y.shadowSide!==null?y.shadowSide:y.side:I.side=y.shadowSide!==null?y.shadowSide:d[y.side],I.alphaMap=y.alphaMap,I.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,I.map=y.map,I.clipShadows=y.clipShadows,I.clippingPlanes=y.clippingPlanes,I.clipIntersection=y.clipIntersection,I.displacementMap=y.displacementMap,I.displacementScale=y.displacementScale,I.displacementBias=y.displacementBias,I.wireframeLinewidth=y.wireframeLinewidth,I.linewidth=y.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=n.properties.get(I);B.light=b}return I}function S(w,y,b,P,I,L){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===So)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let R=e.update(w),j=w.material;if(Array.isArray(j)){let ee=R.groups;for(let G=0,oe=ee.length;G<oe;G++){let Y=ee[G],ie=j[Y.materialIndex];if(ie&&ie.visible){let re=C(w,ie,P,L);w.onBeforeShadow(n,w,y,b,R,re,Y),n.renderBufferDirect(b,null,R,re,w,Y),w.onAfterShadow(n,w,y,b,R,re,Y)}}}else if(j.visible){let ee=C(w,j,P,L);w.onBeforeShadow(n,w,y,b,R,ee,null),n.renderBufferDirect(b,null,R,ee,w,null),w.onAfterShadow(n,w,y,b,R,ee,null)}}let $=w.children;for(let R=0,j=$.length;R<j;R++)S($[R],y,b,P,I,L)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let P=c[b],I=w.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function rN(n,e){function t(){let D=!1,Q=new Vt,X=null,fe=new Vt(0,0,0,0);return{setMask:function(le){X!==le&&!D&&(n.colorMask(le,le,le,le),X=le)},setLocked:function(le){D=le},setClear:function(le,ue,Ne,Ye,ae){ae===!0&&(le*=Ye,ue*=Ye,Ne*=Ye),Q.set(le,ue,Ne,Ye),fe.equals(Q)===!1&&(n.clearColor(le,ue,Ne,Ye),fe.copy(Q))},reset:function(){D=!1,X=null,fe.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,X=null,fe=null,le=null;return{setReversed:function(ue){if(Q!==ue){let Ne=e.get("EXT_clip_control");ue?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Q=ue;let Ye=le;le=null,this.setClear(Ye)}},getReversed:function(){return Q},setTest:function(ue){ue?be(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(ue){X!==ue&&!D&&(n.depthMask(ue),X=ue)},setFunc:function(ue){if(Q&&(ue=rx[ue]),fe!==ue){switch(ue){case tu:n.depthFunc(n.NEVER);break;case nu:n.depthFunc(n.ALWAYS);break;case iu:n.depthFunc(n.LESS);break;case so:n.depthFunc(n.LEQUAL);break;case ru:n.depthFunc(n.EQUAL);break;case su:n.depthFunc(n.GEQUAL);break;case ou:n.depthFunc(n.GREATER);break;case au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=ue}},setLocked:function(ue){D=ue},setClear:function(ue){le!==ue&&(le=ue,Q&&(ue=1-ue),n.clearDepth(ue))},reset:function(){D=!1,X=null,fe=null,le=null,Q=!1}}}function r(){let D=!1,Q=null,X=null,fe=null,le=null,ue=null,Ne=null,Ye=null,ae=null;return{setTest:function(Pe){D||(Pe?be(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Pe){Q!==Pe&&!D&&(n.stencilMask(Pe),Q=Pe)},setFunc:function(Pe,$e,_e){(X!==Pe||fe!==$e||le!==_e)&&(n.stencilFunc(Pe,$e,_e),X=Pe,fe=$e,le=_e)},setOp:function(Pe,$e,_e){(ue!==Pe||Ne!==$e||Ye!==_e)&&(n.stencilOp(Pe,$e,_e),ue=Pe,Ne=$e,Ye=_e)},setLocked:function(Pe){D=Pe},setClear:function(Pe){ae!==Pe&&(n.clearStencil(Pe),ae=Pe)},reset:function(){D=!1,Q=null,X=null,fe=null,le=null,ue=null,Ne=null,Ye=null,ae=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,C=null,S=null,T=null,w=null,y=null,b=new Xe(0,0,0),P=0,I=!1,L=null,B=null,$=null,R=null,j=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,oe=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=oe>=1):Y.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=oe>=2);let ie=null,re={},Ae=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),K=new Vt().fromArray(Ae),xe=new Vt().fromArray(He);function Ce(D,Q,X,fe){let le=new Uint8Array(4),ue=n.createTexture();n.bindTexture(D,ue),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<X;Ne++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(Q+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ue}let Le={};Le[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(n.DEPTH_TEST),o.setFunc(so),Ln(!1),Ht(tm),be(n.CULL_FACE),pn(hs);function be(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function We(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function qt(D,Q){return h[D]!==Q?(n.bindFramebuffer(D,Q),h[D]=Q,D===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Q),D===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Q),!0):!1}function ke(D,Q){let X=p,fe=!1;if(D){X=f.get(Q),X===void 0&&(X=[],f.set(Q,X));let le=D.textures;if(X.length!==le.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Ne=le.length;ue<Ne;ue++)X[ue]=n.COLOR_ATTACHMENT0+ue;X.length=le.length,fe=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,fe=!0);fe&&n.drawBuffers(X)}function bt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let It={[ps]:n.FUNC_ADD,[Cv]:n.FUNC_SUBTRACT,[Dv]:n.FUNC_REVERSE_SUBTRACT};It[Iv]=n.MIN,It[Av]=n.MAX;let st={[Rv]:n.ZERO,[Nv]:n.ONE,[Pv]:n.SRC_COLOR,[sm]:n.SRC_ALPHA,[Bv]:n.SRC_ALPHA_SATURATE,[kv]:n.DST_COLOR,[Fv]:n.DST_ALPHA,[Lv]:n.ONE_MINUS_SRC_COLOR,[om]:n.ONE_MINUS_SRC_ALPHA,[Uv]:n.ONE_MINUS_DST_COLOR,[Ov]:n.ONE_MINUS_DST_ALPHA,[Vv]:n.CONSTANT_COLOR,[Hv]:n.ONE_MINUS_CONSTANT_COLOR,[zv]:n.CONSTANT_ALPHA,[Gv]:n.ONE_MINUS_CONSTANT_ALPHA};function pn(D,Q,X,fe,le,ue,Ne,Ye,ae,Pe){if(D===hs){m===!0&&(We(n.BLEND),m=!1);return}if(m===!1&&(be(n.BLEND),m=!0),D!==Tv){if(D!==g||Pe!==I){if((M!==ps||T!==ps)&&(n.blendEquation(n.FUNC_ADD),M=ps,T=ps),Pe)switch(D){case Mo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nm:n.blendFunc(n.ONE,n.ONE);break;case im:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ue("WebGLState: Invalid blending: ",D);break}else switch(D){case Mo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case nm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case im:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rm:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",D);break}C=null,S=null,w=null,y=null,b.set(0,0,0),P=0,g=D,I=Pe}return}le=le||Q,ue=ue||X,Ne=Ne||fe,(Q!==M||le!==T)&&(n.blendEquationSeparate(It[Q],It[le]),M=Q,T=le),(X!==C||fe!==S||ue!==w||Ne!==y)&&(n.blendFuncSeparate(st[X],st[fe],st[ue],st[Ne]),C=X,S=fe,w=ue,y=Ne),(Ye.equals(b)===!1||ae!==P)&&(n.blendColor(Ye.r,Ye.g,Ye.b,ae),b.copy(Ye),P=ae),g=D,I=!1}function Jt(D,Q){D.side===rn?We(n.CULL_FACE):be(n.CULL_FACE);let X=D.side===Pn;Q&&(X=!X),Ln(X),D.blending===Mo&&D.transparent===!1?pn(hs):pn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let fe=D.stencilWrite;a.setTest(fe),fe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ln(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ln(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function Ht(D){D!==Mv?(be(n.CULL_FACE),D!==B&&(D===tm?n.cullFace(n.BACK):D===Ev?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),B=D}function Ci(D){D!==$&&(G&&n.lineWidth(D),$=D)}function ln(D,Q,X){D?(be(n.POLYGON_OFFSET_FILL),(R!==Q||j!==X)&&(R=Q,j=X,o.getReversed()&&(Q=-Q,X=-X),n.polygonOffset(Q,X))):We(n.POLYGON_OFFSET_FILL)}function Xn(D){D?be(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function Yn(D){D===void 0&&(D=n.TEXTURE0+ee-1),ie!==D&&(n.activeTexture(D),ie=D)}function Zn(D,Q,X){X===void 0&&(ie===null?X=n.TEXTURE0+ee-1:X=ie);let fe=re[X];fe===void 0&&(fe={type:void 0,texture:void 0},re[X]=fe),(fe.type!==D||fe.texture!==Q)&&(ie!==X&&(n.activeTexture(X),ie=X),n.bindTexture(D,Q||Le[D]),fe.type=D,fe.texture=Q)}function k(){let D=re[ie];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Jn(){try{n.compressedTexImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Ut(){try{n.compressedTexImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Bt(){try{n.texSubImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function ge(){try{n.texSubImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Kt(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function Ve(){try{n.texStorage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function E(){try{n.texStorage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function v(){try{n.texImage2D(...arguments)}catch(D){Ue("WebGLState:",D)}}function H(){try{n.texImage3D(...arguments)}catch(D){Ue("WebGLState:",D)}}function se(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function te(D,Q){d[D]!==Q&&(n.pixelStorei(D,Q),d[D]=Q)}function ce(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function pe(D){xe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function Z(D,Q){let X=c.get(Q);X===void 0&&(X=new WeakMap,c.set(Q,X));let fe=X.get(D);fe===void 0&&(fe=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,fe,fe),X.set(D,fe))}function J(D,Q,X){let le=c.get(Q).get(D);l[le]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,X),l[le]=X)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,re={},h={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,C=null,S=null,T=null,w=null,y=null,b=new Xe(0,0,0),P=0,I=!1,L=null,B=null,$=null,R=null,j=null,K.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:be,disable:We,bindFramebuffer:qt,drawBuffers:ke,useProgram:bt,setBlending:pn,setMaterial:Jt,setFlipSided:Ln,setCullFace:Ht,setLineWidth:Ci,setPolygonOffset:ln,setScissorTest:Xn,activeTexture:Yn,bindTexture:Zn,unbindTexture:k,compressedTexImage2D:Jn,compressedTexImage3D:Ut,texImage2D:v,texImage3D:H,pixelStorei:te,getParameter:se,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ve,texStorage3D:E,texSubImage2D:Bt,texSubImage3D:ge,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Fe,scissor:ce,viewport:pe,reset:de}}function sN(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(E=>p.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):ao("canvas")}function M(E,v,H){let se=1,te=Ve(E);if((te.width>H||te.height>H)&&(se=H/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ce=Math.floor(se*te.width),pe=Math.floor(se*te.height);h===void 0&&(h=g(ce,pe));let Z=v?g(ce,pe):h;return Z.width=ce,Z.height=pe,Z.getContext("2d").drawImage(E,0,0,ce,pe),Oe("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ce+"x"+pe+")."),Z}else return"data"in E&&Oe("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function C(E){return E.generateMipmaps}function S(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(E,v,H,se,te,ce=!1){if(E!==null){if(n[E]!==void 0)return n[E];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8),H===n.UNSIGNED_SHORT&&pe&&(Z=pe.R16_EXT),H===n.SHORT&&pe&&(Z=pe.R16_SNORM_EXT)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),v===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8),H===n.UNSIGNED_SHORT&&pe&&(Z=pe.RG16_EXT),H===n.SHORT&&pe&&(Z=pe.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(H===n.UNSIGNED_SHORT&&pe&&(Z=pe.RGB16_EXT),H===n.SHORT&&pe&&(Z=pe.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){let J=ce?Ia:lt.getTransfer(te);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=J===xt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&pe&&(Z=pe.RGBA16_EXT),H===n.SHORT&&pe&&(Z=pe.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(E,v){let H;return E?v===null||v===Si||v===gs?H=n.DEPTH24_STENCIL8:v===Mi?H=n.DEPTH32F_STENCIL8:v===wo&&(H=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Si||v===gs?H=n.DEPTH_COMPONENT24:v===Mi?H=n.DEPTH_COMPONENT32F:v===wo&&(H=n.DEPTH_COMPONENT16),H}function b(E,v){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==Nn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function P(E){let v=new WeakRef(E);i.get(E).__ref=v,p.add(v),_.register(E,v,v)}function I(E){let v=i.get(E).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function L(E){$(E.target)}function B(E){R(E.target)}function $(E){E.removeEventListener("dispose",L),I(E),ee(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function R(E){E.removeEventListener("dispose",B),I(E),oe(E)}function j(){for(let E of p){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):$(v))}p.clear(),d.clear()}function ee(E){let v=i.get(E);if(v.__webglInit===void 0)return;let H=E.source,se=f.get(H);if(se){let te=se[v.__cacheKey];te.usedTimes--,te.usedTimes===0&&G(E),Object.keys(se).length===0&&f.delete(H)}i.remove(E)}function G(E){let v=i.get(E);n.deleteTexture(v.__webglTexture);let H=E.source,se=f.get(H);delete se[v.__cacheKey],o.memory.textures--}function oe(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E&&$(H),E.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(v.__webglFramebuffer[te]))for(let ce=0;ce<v.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(v.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(v.__webglFramebuffer[te]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[te])}else{if(Array.isArray(v.__webglFramebuffer))for(let te=0;te<v.__webglFramebuffer.length;te++)n.deleteFramebuffer(v.__webglFramebuffer[te]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let te=0;te<v.__webglColorRenderbuffer.length;te++)v.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[te]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let se=E.textures;for(let te=0,ce=se.length;te<ce;te++){let pe=i.get(se[te]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),o.memory.textures--),i.remove(se[te])}i.remove(E)}let Y=0;function ie(){Y=0}function re(){return Y}function Ae(E){Y=E}function He(){let E=Y;return E>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),Y+=1,E}function K(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function xe(E,v){let H=i.get(E);if(E.isVideoTexture&&Kt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let se=E.image;if(se===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(H,E,v);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function Ce(E,v){let H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Jt(H,E,v);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function Le(E,v){let H=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Jt(H,E,v);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function be(E,v){let H=i.get(E);if(E.version>0&&H.__version!==E.version){Ln(H,E,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}let We={[lu]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[cu]:n.MIRRORED_REPEAT},qt={[hn]:n.NEAREST,[$v]:n.NEAREST_MIPMAP_NEAREST,[Ja]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[zu]:n.LINEAR_MIPMAP_NEAREST,[pr]:n.LINEAR_MIPMAP_LINEAR},ke={[Zv]:n.NEVER,[Em]:n.ALWAYS,[Jv]:n.LESS,[Sm]:n.LEQUAL,[Kv]:n.EQUAL,[Mm]:n.GEQUAL,[Qv]:n.GREATER,[ex]:n.NOTEQUAL};function bt(E,v){if(v.type===Mi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Nn||v.magFilter===zu||v.magFilter===Ja||v.magFilter===pr||v.minFilter===Nn||v.minFilter===zu||v.minFilter===Ja||v.minFilter===pr)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,We[v.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,We[v.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,We[v.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,qt[v.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,qt[v.minFilter]),v.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===hn||v.minFilter!==Ja&&v.minFilter!==pr||v.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function It(E,v){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",L),P(v));let se=v.source,te=f.get(se);te===void 0&&(te={},f.set(se,te));let ce=K(v);if(ce!==E.__cacheKey){te[ce]===void 0&&(te[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),te[ce].usedTimes++;let pe=te[E.__cacheKey];pe!==void 0&&(te[E.__cacheKey].usedTimes--,pe.usedTimes===0&&G(v)),E.__cacheKey=ce,E.__webglTexture=te[ce].texture}return H}function st(E,v,H){return Math.floor(Math.floor(E/H)/v)}function pn(E,v,H,se){let ce=E.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,H,se,v.data);else{ce.sort((D,Q)=>D.start-Q.start);let pe=0;for(let D=1;D<ce.length;D++){let Q=ce[pe],X=ce[D],fe=Q.start+Q.count,le=st(X.start,v.width,4),ue=st(Q.start,v.width,4);X.start<=fe+1&&le===ue&&st(X.start+X.count-1,v.width,4)===le?Q.count=Math.max(Q.count,X.start+X.count-Q.start):(++pe,ce[pe]=X)}ce.length=pe+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let D=0,Q=ce.length;D<Q;D++){let X=ce[D],fe=Math.floor(X.start/4),le=Math.ceil(X.count/4),ue=fe%v.width,Ne=Math.floor(fe/v.width),Ye=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,ue,Ne,Ye,ae,H,se,v.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function Jt(E,v,H){let se=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=n.TEXTURE_3D);let te=It(E,v),ce=v.source;t.bindTexture(se,E.__webglTexture,n.TEXTURE0+H);let pe=i.get(ce);if(ce.version!==pe.__version||te===!0){if(t.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=lt.getPrimaries(lt.workingColorSpace),Pe=v.colorSpace===gr?null:lt.getPrimaries(v.colorSpace),$e=v.colorSpace===gr||ae===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let J=M(v.image,!1,r.maxTextureSize);J=Fe(v,J);let de=s.convert(v.format,v.colorSpace),D=s.convert(v.type),Q=w(v.internalFormat,de,D,v.normalized,v.colorSpace,v.isVideoTexture);bt(se,v);let X,fe=v.mipmaps,le=v.isVideoTexture!==!0,ue=pe.__version===void 0||te===!0,Ne=ce.dataReady,Ye=b(v,J);if(v.isDepthTexture)Q=y(v.format===mr,v.type),ue&&(le?t.texStorage2D(n.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,de,D,null));else if(v.isDataTexture)if(fe.length>0){le&&ue&&t.texStorage2D(n.TEXTURE_2D,Ye,Q,fe[0].width,fe[0].height);for(let ae=0,Pe=fe.length;ae<Pe;ae++)X=fe[ae],le?Ne&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,de,D,X.data):t.texImage2D(n.TEXTURE_2D,ae,Q,X.width,X.height,0,de,D,X.data);v.generateMipmaps=!1}else le?(ue&&t.texStorage2D(n.TEXTURE_2D,Ye,Q,J.width,J.height),Ne&&pn(v,J,de,D)):t.texImage2D(n.TEXTURE_2D,0,Q,J.width,J.height,0,de,D,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){le&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Q,fe[0].width,fe[0].height,J.depth);for(let ae=0,Pe=fe.length;ae<Pe;ae++)if(X=fe[ae],v.format!==wi)if(de!==null)if(le){if(Ne)if(v.layerUpdates.size>0){let $e=km(X.width,X.height,v.format,v.type);for(let _e of v.layerUpdates){let St=X.data.subarray(_e*$e/X.data.BYTES_PER_ELEMENT,(_e+1)*$e/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,_e,X.width,X.height,1,de,St)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,J.depth,de,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Q,X.width,X.height,J.depth,0,X.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,X.width,X.height,J.depth,de,D,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Q,X.width,X.height,J.depth,0,de,D,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{le&&ue&&t.texStorage2D(n.TEXTURE_2D,Ye,Q,fe[0].width,fe[0].height);for(let ae=0,Pe=fe.length;ae<Pe;ae++)X=fe[ae],v.format!==wi?de!==null?le?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,de,X.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Q,X.width,X.height,0,X.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ne&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,X.width,X.height,de,D,X.data):t.texImage2D(n.TEXTURE_2D,ae,Q,X.width,X.height,0,de,D,X.data)}else if(v.isDataArrayTexture)if(le){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ye,Q,J.width,J.height,J.depth),Ne)if(v.layerUpdates.size>0){let ae=km(J.width,J.height,v.format,v.type);for(let Pe of v.layerUpdates){let $e=J.data.subarray(Pe*ae/J.data.BYTES_PER_ELEMENT,(Pe+1)*ae/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pe,J.width,J.height,1,de,D,$e)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,de,D,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,de,D,J.data);else if(v.isData3DTexture)le?(ue&&t.texStorage3D(n.TEXTURE_3D,Ye,Q,J.width,J.height,J.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,de,D,J.data)):t.texImage3D(n.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,de,D,J.data);else if(v.isFramebufferTexture){if(ue)if(le)t.texStorage2D(n.TEXTURE_2D,Ye,Q,J.width,J.height);else{let ae=J.width,Pe=J.height;for(let $e=0;$e<Ye;$e++)t.texImage2D(n.TEXTURE_2D,$e,Q,ae,Pe,0,de,D,null),ae>>=1,Pe>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),d.add(v),ae.onpaint=Pe=>{let $e=Pe.changedElements;for(let _e of d)$e.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{let $e=n.RGBA,_e=n.RGBA,St=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,$e,_e,St,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(le&&ue){let ae=Ve(fe[0]);t.texStorage2D(n.TEXTURE_2D,Ye,Q,ae.width,ae.height)}for(let ae=0,Pe=fe.length;ae<Pe;ae++)X=fe[ae],le?Ne&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de,D,X):t.texImage2D(n.TEXTURE_2D,ae,Q,de,D,X);v.generateMipmaps=!1}else if(le){if(ue){let ae=Ve(J);t.texStorage2D(n.TEXTURE_2D,Ye,Q,ae.width,ae.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,D,J)}else t.texImage2D(n.TEXTURE_2D,0,Q,de,D,J);C(v)&&v.mipmapsAutoUpdate===!0&&S(se),pe.__version=ce.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Ln(E,v,H){if(v.image.length!==6)return;let se=It(E,v),te=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+H);let ce=i.get(te);if(te.version!==ce.__version||se===!0){t.activeTexture(n.TEXTURE0+H);let pe=lt.getPrimaries(lt.workingColorSpace),Z=v.colorSpace===gr?null:lt.getPrimaries(v.colorSpace),J=v.colorSpace===gr||pe===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let de=v.isCompressedTexture||v.image[0].isCompressedTexture,D=v.image[0]&&v.image[0].isDataTexture,Q=[];for(let _e=0;_e<6;_e++)!de&&!D?Q[_e]=M(v.image[_e],!0,r.maxCubemapSize):Q[_e]=D?v.image[_e].image:v.image[_e],Q[_e]=Fe(v,Q[_e]);let X=Q[0],fe=s.convert(v.format,v.colorSpace),le=s.convert(v.type),ue=w(v.internalFormat,fe,le,v.normalized,v.colorSpace),Ne=v.isVideoTexture!==!0,Ye=ce.__version===void 0||se===!0,ae=te.dataReady,Pe=b(v,X);bt(n.TEXTURE_CUBE_MAP,v);let $e;if(v.isDepthTexture){if(ue=y(v.format===mr,v.type),Ye)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,X.width,X.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,X.width,X.height,0,fe,le,null)}else if(de){Ne&&Ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ue,X.width,X.height);for(let _e=0;_e<6;_e++){$e=Q[_e].mipmaps;for(let St=0;St<$e.length;St++){let cn=$e[St];v.format!==wi?fe!==null?Ne?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,St,0,0,cn.width,cn.height,fe,cn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,St,ue,cn.width,cn.height,0,cn.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,St,0,0,cn.width,cn.height,fe,le,cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,St,ue,cn.width,cn.height,0,fe,le,cn.data)}}}else{if($e=v.mipmaps,Ne&&Ye){$e.length>0&&Pe++;let _e=Ve(Q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,ue,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(D){Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Q[_e].width,Q[_e].height,fe,le,Q[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,Q[_e].width,Q[_e].height,0,fe,le,Q[_e].data);for(let St=0;St<$e.length;St++){let yr=$e[St].image[_e].image;Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,St+1,0,0,yr.width,yr.height,fe,le,yr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,St+1,ue,yr.width,yr.height,0,fe,le,yr.data)}}else{Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,le,Q[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,fe,le,Q[_e]);for(let St=0;St<$e.length;St++){let cn=$e[St];Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,St+1,0,0,fe,le,cn.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,St+1,ue,fe,le,cn.image[_e])}}}C(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ce.__version=te.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Ht(E,v,H,se,te,ce){let pe=s.convert(H.format,H.colorSpace),Z=s.convert(H.type),J=w(H.internalFormat,pe,Z,H.normalized,H.colorSpace),de=i.get(v),D=i.get(H);if(D.__renderTarget=v,!de.__hasExternalTextures){let Q=Math.max(1,v.width>>ce),X=Math.max(1,v.height>>ce);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ce,J,Q,X,v.depth,0,pe,Z,null):t.texImage2D(te,ce,J,Q,X,0,pe,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ge(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,te,D.__webglTexture,0,Bt(v)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,te,D.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ci(E,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,E),v.depthBuffer){let se=v.depthTexture,te=se&&se.isDepthTexture?se.type:null,ce=y(v.stencilBuffer,te),pe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(v),ce,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(v),ce,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ce,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,E)}else{let se=v.textures;for(let te=0;te<se.length;te++){let ce=se[te],pe=s.convert(ce.format,ce.colorSpace),Z=s.convert(ce.type),J=w(ce.internalFormat,pe,Z,ce.normalized,ce.colorSpace);ge(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt(v),J,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt(v),J,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ln(E,v,H){let se=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(v.depthTexture);te.__renderTarget=v;let ce=se?v.depthTexture.image[0]:v.depthTexture.image;(!te.__webglTexture||ce.width!==v.width||ce.height!==v.height)&&(ce.width=v.width,ce.height=v.height,v.depthTexture.needsUpdate=!0),se?be(v.depthTexture,0):xe(v.depthTexture,0);let pe=te.__webglTexture,Z=Bt(v),J=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,de=v.depthTexture.format===mr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===cr)ge(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,J,pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,J,pe,0);else if(v.depthTexture.format===mr)ge(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,J,pe,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,J,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xn(E){let v=i.get(E),H=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let se=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){let te=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),v.__depthDisposeCallback=te}v.__boundDepthTexture=se}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)ln(v.__webglFramebuffer[se],E,se);else E.texture.mipmaps.length>0?ln(v.__webglFramebuffer[0],E,0):ln(v.__webglFramebuffer,E,0);else if(H){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=n.createRenderbuffer(),Ci(v.__webglDepthbuffer[se],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Ci(v.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yn(E,v,H){let se=i.get(E);v!==void 0&&Ht(se.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Xn(E)}function Zn(E){let v=E.texture,H=i.get(E),se=i.get(v);E.addEventListener("dispose",B),P(E);let te=E.textures,ce=E.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=v.version,o.memory.textures++),ce){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=n.createFramebuffer()}else H.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(v.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)H.__webglFramebuffer[Z]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(pe)for(let Z=0,J=te.length;Z<J;Z++){let de=i.get(te[Z]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ge(E)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<te.length;Z++){let J=te[Z];H.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let de=s.convert(J.format,J.colorSpace),D=s.convert(J.type),Q=w(J.internalFormat,de,D,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),X=Bt(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Ci(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),bt(n.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ht(H.__webglFramebuffer[Z][J],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Ht(H.__webglFramebuffer[Z],E,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);C(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let Z=0,J=te.length;Z<J;Z++){let de=te[Z],D=i.get(de),Q=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),bt(Q,de),Ht(H.__webglFramebuffer,E,de,n.COLOR_ATTACHMENT0+Z,Q,0),C(de)&&S(Q)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,se.__webglTexture),bt(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Ht(H.__webglFramebuffer[J],E,v,n.COLOR_ATTACHMENT0,Z,J);else Ht(H.__webglFramebuffer,E,v,n.COLOR_ATTACHMENT0,Z,0);C(v)?S(Z):v.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Xn(E)}function k(E){let v=E.textures;for(let H=0,se=v.length;H<se;H++){let te=v[H];if(C(te)&&te.mipmapsAutoUpdate===!0){let ce=T(E),pe=i.get(te).__webglTexture;t.bindTexture(ce,pe),S(ce),t.unbindTexture()}}}let Jn=[];function Ut(E){if(E.samples>0){if(ge(E)===!1){let v=E.textures,H=E.width,se=E.height,te=n.COLOR_BUFFER_BIT,ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(E),Z=v.length>1;if(Z)for(let de=0;de<v.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<v.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let D=i.get(v[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,H,se,0,0,H,se,te,n.NEAREST),l===!0&&(Jn.length=0,Jn.push(n.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Jn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Jn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<v.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let D=i.get(v[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Bt(E){return Math.min(r.maxSamples,E.samples)}function ge(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Kt(E){let v=o.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Fe(E,v){let H=E.colorSpace,se=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==Da&&H!==gr&&(lt.getTransfer(H)===xt?(se!==wi||te!==Un)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",H)),v}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=ie,this.getTextureUnits=re,this.setTextureUnits=Ae,this.setTexture2D=xe,this.setTexture2DArray=Ce,this.setTexture3D=Le,this.setTextureCube=be,this.rebindTextures=Yn,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Xn,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=ge,this.dispose=j}function oN(n,e){function t(i,r=gr){let s,o=lt.getTransfer(r);if(i===Un)return n.UNSIGNED_BYTE;if(i===Wu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ju)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ym)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_m)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mm)return n.BYTE;if(i===gm)return n.SHORT;if(i===wo)return n.UNSIGNED_SHORT;if(i===Gu)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===vm)return n.ALPHA;if(i===xm)return n.RGB;if(i===wi)return n.RGBA;if(i===cr)return n.DEPTH_COMPONENT;if(i===mr)return n.DEPTH_STENCIL;if(i===bm)return n.RED;if(i===$u)return n.RED_INTEGER;if(i===Vr)return n.RG;if(i===qu)return n.RG_INTEGER;if(i===Xu)return n.RGBA_INTEGER;if(i===Ka||i===Qa||i===el||i===tl)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===el)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Qa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===el)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yu||i===Zu||i===Ju||i===Ku)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Yu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ju)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qu||i===ed||i===td||i===nd||i===id||i===nl||i===rd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Qu||i===ed)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===td)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===nd)return s.COMPRESSED_R11_EAC;if(i===id)return s.COMPRESSED_SIGNED_R11_EAC;if(i===nl)return s.COMPRESSED_RG11_EAC;if(i===rd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sd||i===od||i===ad||i===ld||i===cd||i===ud||i===dd||i===fd||i===hd||i===pd||i===md||i===gd||i===yd||i===_d)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===sd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===od)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ad)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ld)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ud)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===md)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_d)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vd||i===xd||i===bd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===vd)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sd||i===Md||i===il||i===Ed)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Sd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Md)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ed)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var aN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lN=`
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

}`,$m=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ba(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new zi({vertexShader:aN,fragmentShader:lN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qm=class extends xi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new $m,g={},M=t.getContextAttributes(),C=null,S=null,T=[],w=[],y=new ye,b=null,P=null,I=new Rn;I.viewport=new Vt;let L=new Rn;L.viewport=new Vt;let B=[I,L],$=new Bu,R=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=T[K];return xe===void 0&&(xe=new po,T[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=T[K];return xe===void 0&&(xe=new po,T[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=T[K];return xe===void 0&&(xe=new po,T[K]=xe),xe.getHandSpace()};function ee(K){let xe=w.indexOf(K.inputSource);if(xe===-1)return;let Ce=T[xe];Ce!==void 0&&(Ce.update(K.inputSource,K.frame,c||o),Ce.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",oe);for(let K=0;K<T.length;K++){let xe=w[K];xe!==null&&(w[K]=null,T[K].disconnect(xe))}R=null,j=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(C),f=null,h=null,d=null,r=null,S=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",G),r.addEventListener("inputsourceschange",oe),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Le=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=M.stencil?mr:cr,Le=M.stencil?gs:Si);let We={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(We),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new jn(h.textureWidth,h.textureHeight,{format:wi,type:Un,depthTexture:new dr(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ce={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new jn(f.framebufferWidth,f.framebufferHeight,{format:wi,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),He.setContext(r),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(K){for(let xe=0;xe<K.removed.length;xe++){let Ce=K.removed[xe],Le=w.indexOf(Ce);Le>=0&&(w[Le]=null,T[Le].disconnect(Ce))}for(let xe=0;xe<K.added.length;xe++){let Ce=K.added[xe],Le=w.indexOf(Ce);if(Le===-1){for(let We=0;We<T.length;We++)if(We>=w.length){w.push(Ce),Le=We;break}else if(w[We]===null){w[We]=Ce,Le=We;break}if(Le===-1)break}let be=T[Le];be&&be.connect(Ce)}}function Y(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let xe=K.near,Ce=K.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),$.near=L.near=I.near=xe,$.far=L.far=I.far=Ce,(R!==$.near||j!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),R=$.near,j=$.far),$.layers.mask=K.layers.mask|6,I.layers.mask=$.layers.mask&-5,L.layers.mask=$.layers.mask&-3;let Le=K.parent,be=$.cameras;Y($,Le);for(let We=0;We<be.length;We++)Y(be[We],Le);$.projectionMatrix.copy(I.projectionMatrix),$.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),ie(K,$,Le)};function ie(K,xe,Ce){Ce===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(Ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=co*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh($)},this.getCameraTexture=function(K){return g[K]};let re=null;function Ae(K,xe){if(u=xe.getViewerPose(c||o),p=xe,u!==null){let Ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Le=!1;Ce.length!==$.cameras.length&&($.cameras.length=0,Le=!0);for(let ke=0;ke<Ce.length;ke++){let bt=Ce[ke],It=null;if(f!==null)It=f.getViewport(bt);else{let pn=d.getViewSubImage(h,bt);It=pn.viewport,ke===0&&(e.setRenderTargetTextures(S,pn.colorTexture,pn.depthStencilTexture),e.setRenderTarget(S))}let st=B[ke];st===void 0&&(st=new Rn,st.layers.enable(ke),st.viewport=new Vt,B[ke]=st),st.matrix.fromArray(bt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(bt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(It.x,It.y,It.width,It.height),ke===0&&($.matrix.copy(st.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Le===!0&&$.cameras.push(st)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let ke=d.getDepthInformation(Ce[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,r.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let ke=0;ke<Ce.length;ke++){let bt=Ce[ke].camera;if(bt){let It=g[bt];It||(It=new Ba,g[bt]=It);let st=d.getCameraImage(bt);It.sourceTexture=st}}}}for(let Ce=0;Ce<T.length;Ce++){let Le=w[Ce],be=T[Ce];Le!==null&&be!==void 0&&be.update(Le,xe,c||o)}re&&re(K,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let He=new Rx;He.setAnimationLoop(Ae),this.setAnimationLoop=function(K){re=K},this.dispose=function(){}}},cN=new Rt,Hx=new Be;Hx.set(-1,0,0,0,1,0,0,0,1);function uN(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Pm(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,M,C,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,M,C):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Pn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Pn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=e.get(g),C=M.envMap,S=M.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(cN.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function dN(n,e,t,i){let r={},s={};function o(M,C){let S=C.program;i.uniformBlockBinding(M,S,r[M.id])}function a(M,C){let S=r[M.id];S===void 0&&(p(M),S=l(M),r[M.id]=S,M.addEventListener("dispose",m));let T=C.program;i.updateUBOMapping(M,T);let w=e.render.frame;s[M.id]!==w&&(c(M),s[M.id]=w)}function l(M){let C=n.createBuffer(),S=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function c(M){let C=r[M.id],S=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let w=0,y=S.length;w<y;w++){let b=S[w];if(Array.isArray(b))for(let P=0,I=b.length;P<I;P++)u(b[P],w,P,T);else u(b,w,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,C,S,T){if(h(M,C,S,T)===!0){let w=M.__offset,y=M.value;if(Array.isArray(y)){let b=0;for(let P=0;P<y.length;P++){let I=y[P],L=_(I,!0);d(I,M.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function d(M,C,S){typeof M=="number"||typeof M=="boolean"?C[S]=M:M.isMatrix3?(C[S]=M.elements[0],C[S+1]=M.elements[1],C[S+2]=M.elements[2],C[S+3]=0,C[S+4]=M.elements[3],C[S+5]=M.elements[4],C[S+6]=M.elements[5],C[S+7]=0,C[S+8]=M.elements[6],C[S+9]=M.elements[7],C[S+10]=M.elements[8],C[S+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-S),S):M.toArray(C,S)}function h(M,C,S,T){let w=M.value,y=C+"_"+S;if(Array.isArray(w)){T[y]===void 0&&(T[y]=[]);let b=T[y],P=!1;for(let I=0;I<w.length;I++)f(w[I],b,I)===!0&&(P=!0);return P}return f(w,T,y)}function f(M,C,S){if(C[S]===void 0)return typeof M=="number"||typeof M=="boolean"?C[S]=M:ArrayBuffer.isView(M)?C[S]=M.slice():C[S]=M.clone(),!0;{let T=C[S];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return C[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function p(M){let C=M.uniforms,S=0,T=16;for(let y=0,b=C.length;y<b;y++){let P=Array.isArray(C[y])?C[y]:[C[y]];for(let I=0,L=P.length;I<L;I++){let B=P[I],$=Array.isArray(B.value)?B.value:[B.value],R=Array.isArray(C[y])||Array.isArray(B.value),j=S;for(let G=0,oe=$.length;G<oe;G++){let Y=$[G],ie=_(Y,R),re=S%T,Ae=re%ie.boundary,He=re+Ae;S+=Ae,He!==0&&T-He<ie.storage&&(S+=T-He),G===0&&(j=S),S+=ie.storage}let ee=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new ee((S-j)/Float32Array.BYTES_PER_ELEMENT),B.__offset=j}}let w=S%T;return w>0&&(S+=T-w),M.__size=S,M.__cache={},this}function _(M,C){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let C=M.target;C.removeEventListener("dispose",m),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function g(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:a,dispose:g}}var fN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function hN(){return Wi===null&&(Wi=new mu(fN,16,16,Vr,Ei),Wi.name="DFG_LUT",Wi.minFilter=Nn,Wi.magFilter=Nn,Wi.wrapS=Vi,Wi.wrapT=Vi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var Ad=class{constructor(e={}){let{canvas:t=tx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=f,m=new Set([Xu,qu,$u]),g=new Set([Un,Si,wo,gs,Wu,ju]),M=new Uint32Array(4),C=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,w=null,y=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,B=null,$=null,R=null,j=null;this._outputColorSpace=tn;let ee=0,G=0,oe=null,Y=-1,ie=null,re=new Vt,Ae=new Vt,He=null,K=new Xe(0),xe=0,Ce=t.width,Le=t.height,be=1,We=null,qt=null,ke=new Vt(0,0,Ce,Le),bt=new Vt(0,0,Ce,Le),It=!1,st=new Pr,pn=new gu,Jt=!1,Ln=!1,Ht=new Rt,Ci=new N,ln=new Vt,Xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yn=!1;function Zn(){return oe===null?be:1}let k=i;function Jn(x,A){return t.getContext(x,A)}let Ut,Bt,ge,Kt,Fe,Ve,E,v,H,se,te,ce,pe,Z,J,de,D,Q,X,fe,le,ue,Ne;try{let x={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",_e,!1),k===null){let A="webgl2";if(k=Jn(A,x),k===null)throw Jn(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(x){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Ue("WebGLRenderer: "+x.message),x}function Ye(){Ut=new EA(k),Ut.init(),le=new oN(k,Ut),Bt=new hA(k,Ut,e,le),ge=new rN(k,Ut),Bt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),$=k.createFramebuffer(),R=k.createFramebuffer(),j=k.createFramebuffer(),Kt=new CA(k),Fe=new WR,Ve=new sN(k,Ut,ge,Fe,Bt,le,Kt),E=new MA(I),v=new I1(k),ue=new dA(k,v),H=new wA(k,v,Kt,ue),se=new IA(k,H,v,ue,Kt),Q=new DA(k,Bt,Ve),J=new pA(Fe),te=new GR(I,E,Ut,Bt,ue,J),ce=new uN(I,Fe),pe=new $R,Z=new KR(Ut),D=new uA(I,E,ge,se,p,l),de=new iN(I,se,Bt),Ne=new dN(k,Kt,Bt,ge),X=new fA(k,Ut,Kt),fe=new TA(k,Ut,Kt),Kt.programs=te.programs,I.capabilities=Bt,I.extensions=Ut,I.properties=Fe,I.renderLists=pe,I.shadowMap=de,I.state=ge,I.info=Kt}_!==Un&&(P=new RA(_,t.width,t.height,a,r,s));let ae=new qm(I,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let x=Ut.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ut.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(x){x!==void 0&&(be=x,this.setSize(Ce,Le,!1))},this.getSize=function(x){return x.set(Ce,Le)},this.setSize=function(x,A,W=!0){if(ae.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=x,Le=A,t.width=Math.floor(x*be),t.height=Math.floor(A*be),W===!0&&(t.style.width=x+"px",t.style.height=A+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,x,A)},this.getDrawingBufferSize=function(x){return x.set(Ce*be,Le*be).floor()},this.setDrawingBufferSize=function(x,A,W){Ce=x,Le=A,be=W,t.width=Math.floor(x*W),t.height=Math.floor(A*W),this.setViewport(0,0,x,A)},this.setEffects=function(x){if(_===Un){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let A=0;A<x.length;A++)if(x[A].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(re)},this.getViewport=function(x){return x.copy(ke)},this.setViewport=function(x,A,W,V){x.isVector4?ke.set(x.x,x.y,x.z,x.w):ke.set(x,A,W,V),ge.viewport(re.copy(ke).multiplyScalar(Zn()).round())},this.getScissor=function(x){return x.copy(bt)},this.setScissor=function(x,A,W,V){x.isVector4?bt.set(x.x,x.y,x.z,x.w):bt.set(x,A,W,V),ge.scissor(Ae.copy(bt).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(x){ge.setScissorTest(It=x)},this.setOpaqueSort=function(x){We=x},this.setTransparentSort=function(x){qt=x},this.getClearColor=function(x){return x.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(x=!0,A=!0,W=!0){let V=0;if(x){let z=!1;if(oe!==null){let me=oe.texture.format;z=m.has(me)}if(z){let me=oe.texture.type,Te=g.has(me),he=D.getClearColor(),Se=D.getClearAlpha(),Re=he.r,ze=he.g,ot=he.b;Te?(M[0]=Re,M[1]=ze,M[2]=ot,M[3]=Se,k.clearBufferuiv(k.COLOR,0,M)):(C[0]=Re,C[1]=ze,C[2]=ot,C[3]=Se,k.clearBufferiv(k.COLOR,0,C))}else V|=k.COLOR_BUFFER_BIT}A&&(V|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),B=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),pe.dispose(),Z.dispose(),Ve.dispose(),Fe.dispose(),E.dispose(),se.dispose(),H.dispose(),ue.dispose(),Ne.dispose(),te.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Jm),ae.removeEventListener("sessionend",Km),zr.stop()};function Pe(x){x.preventDefault(),Aa("WebGLRenderer: Context Lost."),L=!0}function $e(){Aa("WebGLRenderer: Context Restored."),L=!1;let x=Kt.autoReset,A=de.enabled,W=de.autoUpdate,V=de.needsUpdate,z=de.type;Ye(),Kt.autoReset=x,de.enabled=A,de.autoUpdate=W,de.needsUpdate=V,de.type=z}function _e(x){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function St(x){let A=x.target;A.removeEventListener("dispose",St),cn(A)}function cn(x){yr(x),Fe.remove(x)}function yr(x){let A=Fe.get(x).programs;A!==void 0&&(A.forEach(function(W){te.releaseProgram(W)}),x.isShaderMaterial&&te.releaseShaderCache(x))}this.renderBufferDirect=function(x,A,W,V,z,me){A===null&&(A=Xn);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,he=Yx(x,A,W,V,z);ge.setMaterial(V,Te);let Se=W.index,Re=1;if(V.wireframe===!0){if(Se=H.getWireframeAttribute(W),Se===void 0)return;Re=2}let ze=W.drawRange,ot=W.attributes.position,De=ze.start*Re,at=(ze.start+ze.count)*Re;me!==null&&(De=Math.max(De,me.start*Re),at=Math.min(at,(me.start+me.count)*Re)),Se!==null?(De=Math.max(De,0),at=Math.min(at,Se.count)):ot!=null&&(De=Math.max(De,0),at=Math.min(at,ot.count));let Xt=at-De;if(Xt<0||Xt===1/0)return;ue.setup(z,V,he,W,Se);let Pt,At=X;if(Se!==null&&(Pt=v.get(Se),At=fe,At.setIndex(Pt)),z.isMesh)V.wireframe===!0?(ge.setLineWidth(V.wireframeLinewidth*Zn()),At.setMode(k.LINES)):At.setMode(k.TRIANGLES);else if(z.isLine){let yn=V.linewidth;yn===void 0&&(yn=1),ge.setLineWidth(yn*Zn()),z.isLineSegments?At.setMode(k.LINES):z.isLineLoop?At.setMode(k.LINE_LOOP):At.setMode(k.LINE_STRIP)}else z.isPoints?At.setMode(k.POINTS):z.isSprite&&At.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))At.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let yn=z._multiDrawStarts,Ie=z._multiDrawCounts,Tn=z._multiDrawCount,pt=Se?v.get(Se).bytesPerElement:1,Gr=Fe.get(V).currentProgram.getUniforms();for(let _n=0;_n<Tn;_n++)Gr.setValue(k,"_gl_DrawID",_n),At.render(yn[_n]/pt,Ie[_n])}else if(z.isInstancedMesh)At.renderInstances(De,Xt,z.count);else if(W.isInstancedBufferGeometry){let yn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ie=Math.min(W.instanceCount,yn);At.renderInstances(De,Xt,Ie)}else At.render(De,Xt)};function Zm(x,A,W,V){B!==null&&x.isNodeMaterial&&B.setObject(V,x),Jt===!0&&J.setState(x,W,!1),x.transparent===!0&&x.side===rn&&x.forceSinglePass===!1?(x.side=Pn,x.needsUpdate=!0,Do(x,A,V),x.side=Br,x.needsUpdate=!0,Do(x,A,V),x.side=rn):Do(x,A,V)}this.compile=function(x,A,W=null){W===null&&(W=x),B!==null&&B.renderStart(x,A,W),w=Z.get(W),w.init(A),b.push(w),W.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),x!==W&&x.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),B!==null&&B.updateLights(w.state.lightsArray),Ln=this.localClippingEnabled,Jt=J.init(this.clippingPlanes,Ln),Jt===!0&&J.setGlobalState(this.clippingPlanes,A),B!==null&&de.render(w.state.shadowsArray,W,A);let V=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let me=z.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){let he=me[Te];Zm(he,W,A,z),V.add(he)}else Zm(me,W,A,z),V.add(me)}),w=b.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(x,A,W=null){let V=this.compile(x,A,W);return new Promise(z=>{function me(){if(V.forEach(function(Te){let Se=Fe.get(Te).currentProgram;(Se===void 0||Se.isReady())&&V.delete(Te)}),V.size===0){z(x);return}setTimeout(me,10)}Ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Ud=null;function qx(x){Ud&&Ud(x)}function Jm(){zr.stop()}function Km(){zr.start()}let zr=new Rx;zr.setAnimationLoop(qx),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(x){Ud=x,ae.setAnimationLoop(x),x===null?zr.stop():zr.start()},ae.addEventListener("sessionstart",Jm),ae.addEventListener("sessionend",Km),this.render=function(x,A){if(A!==void 0&&A.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(x,A);let W=ae.enabled===!0&&ae.isPresenting===!0,V=P!==null&&(oe===null||W)&&P.begin(I,oe);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(A),A=ae.getCamera()),x.isScene===!0&&x.onBeforeRender(I,x,A,oe),w=Z.get(x,b.length),w.init(A),w.state.textureUnits=Ve.getTextureUnits(),b.push(w),Ht.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?pn.setFromArrayCamera(A):st.setFromProjectionMatrix(Ht,ii,A.reversedDepth),Ln=this.localClippingEnabled,Jt=J.init(this.clippingPlanes,Ln),T=pe.get(x,y.length),T.init(),y.push(T),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Te=I.xr.getDepthSensingMesh();Te!==null&&Bd(Te,A,-1/0,I.sortObjects)}Bd(x,A,0,I.sortObjects),T.finish(),B!==null&&B.updateLights(w.state.lightsArray),I.sortObjects===!0&&T.sort(We,qt),Yn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Yn&&D.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&J.beginShadows();let z=w.state.shadowsArray;if(de.render(z,x,A),Jt===!0&&J.endShadows(),(V&&P.hasRenderPass())===!1){let Te=T.opaque,he=T.transmissive;if(w.setupLights(),A.isArrayCamera){let Se=A.cameras;if(he.length>0)for(let Re=0,ze=Se.length;Re<ze;Re++){let ot=Se[Re];eg(Te,he,x,ot)}Yn&&D.render(x);for(let Re=0,ze=Se.length;Re<ze;Re++){let ot=Se[Re];Qm(T,x,ot,ot.viewport)}}else he.length>0&&eg(Te,he,x,A),Yn&&D.render(x),Qm(T,x,A)}oe!==null&&G===0&&(Ve.updateMultisampleRenderTarget(oe),Ve.updateRenderTargetMipmap(oe)),V&&P.end(I),x.isScene===!0&&x.onAfterRender(I,x,A),ue.resetDefaultState(),Y=-1,ie=null,b.pop(),b.length>0?(w=b[b.length-1],Ve.setTextureUnits(w.state.textureUnits),Jt===!0&&J.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,B!==null&&B.renderEnd()};function Bd(x,A,W,V){if(x.visible===!1)return;if(x.layers.test(A.layers)){if(x.isGroup)W=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(A);else if(x.isLight)w.pushLight(x),x.castShadow&&w.pushShadow(x);else if(x.isSprite){let Te=A.isArrayCamera?pn:st;if(!x.frustumCulled||x.intersectsFrustum(Te)){V&&ln.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Ht);let he=se.update(x),Se=x.material;Se.visible&&T.push(x,he,Se,W,ln.z,null,A)}}else if(x.isMesh||x.isLine||x.isPoints){let Te=A.isArrayCamera?pn:st;if(!x.frustumCulled||x.intersectsFrustum(Te)){let he=se.update(x),Se=x.material;if(V&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ln.copy(x.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),ln.copy(he.boundingSphere.center)),ln.applyMatrix4(x.matrixWorld).applyMatrix4(Ht)),Array.isArray(Se)){let Re=he.groups;for(let ze=0,ot=Re.length;ze<ot;ze++){let De=Re[ze],at=Se[De.materialIndex];at&&at.visible&&T.push(x,he,at,W,ln.z,De,A)}}else Se.visible&&T.push(x,he,Se,W,ln.z,null,A)}}}let me=x.children;for(let Te=0,he=me.length;Te<he;Te++)Bd(me[Te],A,W,V)}function Qm(x,A,W,V){let{opaque:z,transmissive:me,transparent:Te}=x;w.setupLightsView(W),Jt===!0&&J.setGlobalState(I.clippingPlanes,W),V&&ge.viewport(re.copy(V)),z.length>0&&cl(z,A,W),me.length>0&&cl(me,A,W),Te.length>0&&cl(Te,A,W),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function eg(x,A,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let De=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new jn(1,1,{generateMipmaps:!0,type:De?Ei:Un,minFilter:pr,samples:Math.max(4,Bt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let me=w.state.transmissionRenderTarget[V.id],Te=V.viewport||re;me.setSize(Te.z*I.transmissionResolutionScale,Te.w*I.transmissionResolutionScale);let he=I.getRenderTarget(),Se=I.getActiveCubeFace(),Re=I.getActiveMipmapLevel();I.setRenderTarget(me),I.getClearColor(K),xe=I.getClearAlpha(),xe<1&&I.setClearColor(16777215,.5),I.clear(),Yn&&D.render(W);let ze=I.toneMapping;I.toneMapping=Gi;let ot=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Jt===!0&&J.setGlobalState(I.clippingPlanes,V),cl(x,W,V),Ve.updateMultisampleRenderTarget(me),Ve.updateRenderTargetMipmap(me),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let at=0,Xt=A.length;at<Xt;at++){let Pt=A[at],{object:At,geometry:yn,material:Ie,group:Tn}=Pt;if(Ie.side===rn&&At.layers.test(V.layers)){let pt=Ie.side;Ie.side=Pn,Ie.needsUpdate=!0,tg(At,W,V,yn,Ie,Tn),Ie.side=pt,Ie.needsUpdate=!0,De=!0}}De===!0&&(Ve.updateMultisampleRenderTarget(me),Ve.updateRenderTargetMipmap(me))}I.setRenderTarget(he,Se,Re),I.setClearColor(K,xe),ot!==void 0&&(V.viewport=ot),I.toneMapping=ze}function cl(x,A,W){let V=A.isScene===!0?A.overrideMaterial:null;for(let z=0,me=x.length;z<me;z++){let Te=x[z],{object:he,geometry:Se,group:Re}=Te,ze=Te.material;ze.allowOverride===!0&&V!==null&&(ze=V),he.layers.test(W.layers)&&tg(he,A,W,Se,ze,Re)}}function tg(x,A,W,V,z,me){B!==null&&z.isNodeMaterial&&B.setObject(x,z),x.onBeforeRender(I,A,W,V,z,me),x.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(I,A,W,V,x,me),z.transparent===!0&&z.side===rn&&z.forceSinglePass===!1?(z.side=Pn,z.needsUpdate=!0,I.renderBufferDirect(W,A,V,z,x,me),z.side=Br,z.needsUpdate=!0,I.renderBufferDirect(W,A,V,z,x,me),z.side=rn):I.renderBufferDirect(W,A,V,z,x,me),x.onAfterRender(I,A,W,V,z,me)}function ng(x){let A=0;for(let W of x)W.texture!==null&&A++;return A}function Do(x,A,W){A.isScene!==!0&&(A=Xn);let V=Fe.get(x),z=w.state.lights,me=w.state.shadowsArray,Te=z.state.version,he=te.getParameters(x,z.state,me,A,W,w.state.lightProbeGridArray),Se=te.getProgramCacheKey(he),Re=V.programs;V.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V.fog=A.fog;let ze=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;V.envMap=E.get(x.envMap||V.environment,ze),V.envMapRotation=V.environment!==null&&x.envMap===null?A.environmentRotation:x.envMapRotation,Re===void 0&&(x.addEventListener("dispose",St),Re=new Map,V.programs=Re,V.programVariants=new Map);let ot=Re.get(Se);if(ot!==void 0){if(V.currentProgram===ot&&V.lightsStateVersion===Te)return rg(x,he),ot}else he.uniforms=te.getUniforms(x),B!==null&&x.isNodeMaterial&&B.build(x,W,he),x.onBeforeCompile(he,I),ot=te.acquireProgram(he,Se),Re.set(Se,ot),V.uniforms=he.uniforms;let De=V.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(De.clippingPlanes=J.uniform),rg(x,he),V.needsLights=Jx(x),V.lightsStateVersion=Te,V.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.lightProbe.value=z.state.probe,De.sunLights.value=z.state.sun,De.sunLightShadows.value=z.state.sunShadow,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.sunShadowMatrix.value=z.state.sunShadowMatrix,De.sunShadowCascade.value=z.state.sunShadowCascade,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),V.numLightProbeGrids=ng(w.state.lightProbeGridArray),V.currentProgram=ot,V.uniformsList=null,ot}function Xx(x,A,W,V,z){let me=Fe.get(x),Te=me.currentProgram.id+","+V+","+z,he=me.programVariants.get(Te);return he===void 0?(he=Do(x,A,W),me.programVariants.set(Te,he)):(me.currentProgram=he,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=z),he}function ig(x){if(x.uniformsList===null){let A=x.currentProgram.getUniforms();x.uniformsList=To.seqWithValue(A.seq,x.uniforms)}return x.uniformsList}function rg(x,A){let W=Fe.get(x);W.outputColorSpace=A.outputColorSpace,W.batching=A.batching,W.batchingColor=A.batchingColor,W.instancing=A.instancing,W.instancingColor=A.instancingColor,W.instancingMorph=A.instancingMorph,W.skinning=A.skinning,W.morphTargets=A.morphTargets,W.morphNormals=A.morphNormals,W.morphColors=A.morphColors,W.morphTargetsCount=A.morphTargetsCount,W.numClippingPlanes=A.numClippingPlanes,W.numIntersection=A.numClipIntersection,W.vertexAlphas=A.vertexAlphas,W.vertexTangents=A.vertexTangents,W.toneMapping=A.toneMapping}function Yx(x,A,W,V,z){A.isScene!==!0&&(A=Xn),Ve.resetTextureUnits();let me=A.fog,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?A.environment:null,he=oe===null?I.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:lt.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Re=E.get(V.envMap||Te,Se),ze=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ot=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!W.morphAttributes.position,at=!!W.morphAttributes.normal,Xt=!!W.morphAttributes.color,Pt=Gi;V.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Pt=I.toneMapping);let At=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,yn=At!==void 0?At.length:0,Ie=Fe.get(V),Tn=w.state.lights;if(Jt===!0&&(Ln===!0||x!==ie)){let zt=x===ie&&V.id===Y;J.setState(V,x,zt)}let pt=!1,Gr=!1;V.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==Tn.state.version||z.isBatchedMesh&&Ie.batching===!1||!z.isBatchedMesh&&Ie.batching===!0||z.isBatchedMesh&&Ie.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ie.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ie.instancing===!1||!z.isInstancedMesh&&Ie.instancing===!0||z.isSkinnedMesh&&Ie.skinning===!1||!z.isSkinnedMesh&&Ie.skinning===!0||z.isInstancedMesh&&Ie.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ie.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ie.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ie.instancingMorph===!1&&z.morphTexture!==null||Ie.envMap!==Re||V.fog===!0&&Ie.fog!==me||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==J.numPlanes||Ie.numIntersection!==J.numIntersection)||Ie.vertexAlphas!==ze||Ie.vertexTangents!==ot||Ie.morphTargets!==De||Ie.morphNormals!==at||Ie.morphColors!==Xt||Ie.morphTargetsCount!==yn||Ie.numLightProbeGrids!==ng(w.state.lightProbeGridArray)?pt=!0:(Ie.outputColorSpace!==he||Ie.toneMapping!==Pt)&&(Gr=!0):(pt=!0,Ie.__version=V.version);let _n=Ie.currentProgram;(pt===!0||Gr===!0)&&(_n=Gr===!0?Xx(V,A,z,he,Pt):Do(V,A,z),B&&V.isNodeMaterial&&B.onUpdateProgram(V,_n,Ie));let ul=!1,_r=!1,Wr=!1,dt=_n.getUniforms(),mn=Ie.uniforms;if(ge.useProgram(_n.program)&&(ul=!0,_r=!0,Wr=!0),V.id!==Y&&(Y=V.id,_r=!0),ul||ie!==x){ge.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),dt.setValue(k,"projectionMatrix",x.projectionMatrix),dt.setValue(k,"viewMatrix",x.matrixWorldInverse);let un=dt.map.cameraPosition;un!==void 0&&un.setValue(k,Ci.setFromMatrixPosition(x.matrixWorld)),Bt.logarithmicDepthBuffer&&dt.setValue(k,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&dt.setValue(k,"isOrthographic",x.isOrthographicCamera===!0),ie!==x&&(ie=x,_r=!0,Wr=!0)}if(Ie.needsLights&&(Tn.state.sunShadowMap.length>0&&dt.setValue(k,"sunShadowMap",Tn.state.sunShadowMap,Ve),Tn.state.directionalShadowMap.length>0&&dt.setValue(k,"directionalShadowMap",Tn.state.directionalShadowMap,Ve),Tn.state.spotShadowMap.length>0&&dt.setValue(k,"spotShadowMap",Tn.state.spotShadowMap,Ve),Tn.state.pointShadowMap.length>0&&dt.setValue(k,"pointShadowMap",Tn.state.pointShadowMap,Ve)),z.isSkinnedMesh){dt.setOptional(k,z,"bindMatrix"),dt.setOptional(k,z,"bindMatrixInverse");let zt=z.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),dt.setValue(k,"boneTexture",zt.boneTexture,Ve))}z.isBatchedMesh&&(dt.setOptional(k,z,"batchingTexture"),dt.setValue(k,"batchingTexture",z._matricesTexture,Ve),dt.setOptional(k,z,"batchingIdTexture"),dt.setValue(k,"batchingIdTexture",z._indirectTexture,Ve),dt.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&dt.setValue(k,"batchingColorTexture",z._colorsTexture,Ve));let li=W.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&Q.update(z,W,_n),(_r||Ie.receiveShadow!==z.receiveShadow)&&(Ie.receiveShadow=z.receiveShadow,dt.setValue(k,"receiveShadow",z.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&A.environment!==null&&(mn.envMapIntensity.value=A.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=hN()),_r){if(dt.setValue(k,"toneMappingExposure",I.toneMappingExposure),Ie.needsLights&&Zx(mn,Wr),me&&V.fog===!0&&ce.refreshFogUniforms(mn,me),ce.refreshMaterialUniforms(mn,V,be,Le,w.state.transmissionRenderTarget[x.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let zt=S,un=0;for(let $i of w.state.lightProbeGridArray)$i.texture!==null&&(zt.textures[un]=$i.texture,zt.min[un]=$i.boundingBox.min,zt.max[un]=$i.boundingBox.max,zt.resolution[un]=$i.resolution,un++);for(let $i in zt)zt[$i].length=un;mn.probesSH.value=zt.textures,mn.probesMin.value=zt.min,mn.probesMax.value=zt.max,mn.probesResolution.value=zt.resolution}To.upload(k,ig(Ie),mn,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(To.upload(k,ig(Ie),mn,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&dt.setValue(k,"center",z.center),dt.setValue(k,"modelViewMatrix",z.modelViewMatrix),dt.setValue(k,"normalMatrix",z.normalMatrix),dt.setValue(k,"modelMatrix",z.matrixWorld),V.uniformsGroups!==void 0){let zt=V.uniformsGroups;for(let un=0,$i=zt.length;un<$i;un++){let og=zt[un];Ne.update(og,_n),Ne.bind(og,_n)}}return _n}function Zx(x,A){x.ambientLightColor.needsUpdate=A,x.lightProbe.needsUpdate=A,x.sunLights.needsUpdate=A,x.sunLightShadows.needsUpdate=A,x.directionalLights.needsUpdate=A,x.directionalLightShadows.needsUpdate=A,x.pointLights.needsUpdate=A,x.pointLightShadows.needsUpdate=A,x.spotLights.needsUpdate=A,x.spotLightShadows.needsUpdate=A,x.rectAreaLights.needsUpdate=A,x.hemisphereLights.needsUpdate=A}function Jx(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(x,A,W){let V=Fe.get(x);V.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(x.texture).__webglTexture=A,Fe.get(x.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,A){let W=Fe.get(x);W.__webglFramebuffer=A,W.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(x,A=0,W=0){oe=x,ee=A,G=W;let V=null,z=!1,me=!1;if(x){let he=Fe.get(x);if(he.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(k.FRAMEBUFFER,he.__webglFramebuffer),re.copy(x.viewport),Ae.copy(x.scissor),He=x.scissorTest,ge.viewport(re),ge.scissor(Ae),ge.setScissorTest(He),Y=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(x);else if(he.__hasExternalTextures)Ve.rebindTextures(x,Fe.get(x.texture).__webglTexture,Fe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ze=x.depthTexture;if(he.__boundDepthTexture!==ze){if(ze!==null&&Fe.has(ze)&&(x.width!==ze.image.width||x.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(x)}}let Se=x.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let Re=Fe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Re[A])?V=Re[A][W]:V=Re[A],z=!0):x.samples>0&&Ve.useMultisampledRTT(x)===!1?V=Fe.get(x).__webglMultisampledFramebuffer:Array.isArray(Re)?V=Re[W]:V=Re,re.copy(x.viewport),Ae.copy(x.scissor),He=x.scissorTest}else re.copy(ke).multiplyScalar(be).floor(),Ae.copy(bt).multiplyScalar(be).floor(),He=It;if(W!==0&&(V=$),ge.bindFramebuffer(k.FRAMEBUFFER,V)&&ge.drawBuffers(x,V),ge.viewport(re),ge.scissor(Ae),ge.setScissorTest(He),z){let he=Fe.get(x.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+A,he.__webglTexture,W)}else if(me){let he=A;for(let Se=0;Se<x.textures.length;Se++){let Re=Fe.get(x.textures[Se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Se,Re.__webglTexture,W,he)}}else if(x!==null&&W!==0){let he=Fe.get(x.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,he.__webglTexture,W)}Y=-1};function sg(x){let A=Fe.get(x);return(A.__readFormat!==x.format||A.__readType!==x.type)&&(A.__readFormat=x.format,A.__readType=x.type,A.__formatReadable=Bt.textureFormatReadable(x.format),A.__typeReadable=Bt.textureTypeReadable(x.type)),A}this.readRenderTargetPixels=function(x,A,W,V,z,me,Te,he=0){if(!(x&&x.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se){ge.bindFramebuffer(k.FRAMEBUFFER,Se);try{let Re=x.textures[he],ze=Re.format,ot=Re.type;x.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+he);let De=sg(Re);if(De.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=x.width-V&&W>=0&&W<=x.height-z&&k.readPixels(A,W,V,z,le.convert(ze),le.convert(ot),me)}finally{let Re=oe!==null?Fe.get(oe).__webglFramebuffer:null;ge.bindFramebuffer(k.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(x,A,W,V,z,me,Te,he=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te],Array.isArray(Se)&&(Se=Se[0])),Se)if(A>=0&&A<=x.width-V&&W>=0&&W<=x.height-z){ge.bindFramebuffer(k.FRAMEBUFFER,Se);let Re=x.textures[he],ze=Re.format,ot=Re.type;x.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+he);let De=sg(Re);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.bufferData(k.PIXEL_PACK_BUFFER,me.byteLength,k.STREAM_READ),k.readPixels(A,W,V,z,le.convert(ze),le.convert(ot),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Xt=oe!==null?Fe.get(oe).__webglFramebuffer:null;ge.bindFramebuffer(k.FRAMEBUFFER,Xt);let Pt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ix(k,Pt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,me),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(at),k.deleteSync(Pt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,A=null,W=0){let V=Math.pow(2,-W),z=Math.floor(x.image.width*V),me=Math.floor(x.image.height*V),Te=A!==null?A.x:0,he=A!==null?A.y:0;Ve.setTexture2D(x,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,Te,he,z,me),ge.unbindTexture()},this.copyTextureToTexture=function(x,A,W=null,V=null,z=0,me=0){let Te,he,Se,Re,ze,ot,De,at,Xt,Pt=x.isCompressedTexture?x.mipmaps[me]:x.image;if(W!==null)Te=W.max.x-W.min.x,he=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Re=W.min.x,ze=W.min.y,ot=W.isBox3?W.min.z:0;else{let dt=Math.pow(2,-z);Te=Math.floor(Pt.width*dt),he=Math.floor(Pt.height*dt),x.isDataArrayTexture?Se=Pt.depth:x.isData3DTexture?Se=Math.floor(Pt.depth*dt):Se=1,Re=0,ze=0,ot=0}V!==null?(De=V.x,at=V.y,Xt=V.z):(De=0,at=0,Xt=0);let At=le.convert(A.format),yn=le.convert(A.type),Ie;A.isData3DTexture?(Ve.setTexture3D(A,0),Ie=k.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Ve.setTexture2DArray(A,0),Ie=k.TEXTURE_2D_ARRAY):(Ve.setTexture2D(A,0),Ie=k.TEXTURE_2D),ge.activeTexture(k.TEXTURE0),ge.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,A.flipY),ge.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),ge.pixelStorei(k.UNPACK_ALIGNMENT,A.unpackAlignment);let Tn=ge.getParameter(k.UNPACK_ROW_LENGTH),pt=ge.getParameter(k.UNPACK_IMAGE_HEIGHT),Gr=ge.getParameter(k.UNPACK_SKIP_PIXELS),_n=ge.getParameter(k.UNPACK_SKIP_ROWS),ul=ge.getParameter(k.UNPACK_SKIP_IMAGES);ge.pixelStorei(k.UNPACK_ROW_LENGTH,Pt.width),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Pt.height),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Re),ge.pixelStorei(k.UNPACK_SKIP_ROWS,ze),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,ot);let _r=x.isDataArrayTexture||x.isData3DTexture,Wr=A.isDataArrayTexture||A.isData3DTexture;if(x.isDepthTexture){let dt=Fe.get(x),mn=Fe.get(A),li=Fe.get(dt.__renderTarget),zt=Fe.get(mn.__renderTarget);ge.bindFramebuffer(k.READ_FRAMEBUFFER,li.__webglFramebuffer),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let un=0;un<Se;un++)_r&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(x).__webglTexture,z,ot+un),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,me,Xt+un)),k.blitFramebuffer(Re,ze,Re+Te,ze+he,De,at,De+Te,at+he,k.DEPTH_BUFFER_BIT,k.NEAREST);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||Fe.has(x)){let dt=Fe.get(x),mn=Fe.get(A);ge.bindFramebuffer(k.READ_FRAMEBUFFER,R),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,j);for(let li=0;li<Se;li++)_r?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dt.__webglTexture,z,ot+li):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,z),Wr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mn.__webglTexture,me,Xt+li):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mn.__webglTexture,me),z!==0?k.blitFramebuffer(Re,ze,Re+Te,ze+he,De,at,De+Te,at+he,k.COLOR_BUFFER_BIT,k.NEAREST):Wr?k.copyTexSubImage3D(Ie,me,De,at,Xt+li,Re,ze,Te,he):k.copyTexSubImage2D(Ie,me,De,at,Re,ze,Te,he);ge.bindFramebuffer(k.READ_FRAMEBUFFER,null),ge.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Wr?x.isDataTexture||x.isData3DTexture?k.texSubImage3D(Ie,me,De,at,Xt,Te,he,Se,At,yn,Pt.data):A.isCompressedArrayTexture?k.compressedTexSubImage3D(Ie,me,De,at,Xt,Te,he,Se,At,Pt.data):k.texSubImage3D(Ie,me,De,at,Xt,Te,he,Se,At,yn,Pt):x.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,me,De,at,Te,he,At,yn,Pt.data):x.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,me,De,at,Pt.width,Pt.height,At,Pt.data):k.texSubImage2D(k.TEXTURE_2D,me,De,at,Te,he,At,yn,Pt);ge.pixelStorei(k.UNPACK_ROW_LENGTH,Tn),ge.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pt),ge.pixelStorei(k.UNPACK_SKIP_PIXELS,Gr),ge.pixelStorei(k.UNPACK_SKIP_ROWS,_n),ge.pixelStorei(k.UNPACK_SKIP_IMAGES,ul),me===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&k.generateMipmap(Ie),ge.unbindTexture()},this.initRenderTarget=function(x){Fe.get(x).__webglFramebuffer===void 0&&Ve.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ve.setTextureCube(x,0):x.isData3DTexture?Ve.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ve.setTexture2DArray(x,0):Ve.setTexture2D(x,0),ge.unbindTexture()},this.resetState=function(){ee=0,G=0,oe=null,ge.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var zx={type:"change"},Ym={type:"start"},Wx={type:"end"},Pd=new us,Gx=new Gn,mN=Math.cos(70*Rm.DEG2RAD),an=new N,Bn=2*Math.PI,vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xm=1e-6,Ld=class extends Ya{constructor(e,t=null){super(e,t),this.state=vt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ur.ROTATE,MIDDLE:Ur.DOLLY,RIGHT:Ur.PAN},this.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Wn,this._lastTargetPosition=new N,this._quat=new Wn().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bo,this._sphericalDelta=new bo,this._scale=1,this._panOffset=new N,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new N,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yN.bind(this),this._onPointerDown=gN.bind(this),this._onPointerUp=_N.bind(this),this._onContextMenu=wN.bind(this),this._onMouseWheel=bN.bind(this),this._onKeyDown=SN.bind(this),this._onTouchStart=MN.bind(this),this._onTouchMove=EN.bind(this),this._onMouseDown=vN.bind(this),this._onMouseMove=xN.bind(this),this._interceptControlDown=TN.bind(this),this._interceptControlUp=CN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zx),this.update(),this.state=vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;an.copy(t).sub(this.target),an.applyQuaternion(this._quat),this._spherical.setFromVector3(an),this.autoRotate&&this.state===vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Bn:i>Math.PI&&(i-=Bn),r<-Math.PI?r+=Bn:r>Math.PI&&(r-=Bn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(an.setFromSpherical(this._spherical),an.applyQuaternion(this._quatInverse),t.copy(this.target).add(an),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=an.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=an.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pd.origin.copy(this.object.position),Pd.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pd.direction))<mN?this.object.lookAt(this.target):(Gx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pd.intersectPlane(Gx,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xm||this._lastTargetPosition.distanceToSquared(this.target)>Xm?(this.dispatchEvent(zx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bn/60*this.autoRotateSpeed*e:Bn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){an.setFromMatrixColumn(t,0),an.multiplyScalar(-e),this._panOffset.add(an)}_panUp(e,t){this.screenSpacePanning===!0?an.setFromMatrixColumn(t,1):(an.setFromMatrixColumn(t,0),an.crossVectors(this.object.up,an)),an.multiplyScalar(e),this._panOffset.add(an)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;an.copy(r).sub(this.target);let s=an.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Bn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function gN(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function yN(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function _N(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wx),this.state=vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function vN(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ur.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=vt.DOLLY;break;case Ur.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}break;case Ur.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=vt.PAN}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Ym)}function xN(n){switch(this.state){case vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function bN(n){this.enabled===!1||this.enableZoom===!1||this.state!==vt.NONE||(n.preventDefault(),this.dispatchEvent(Ym),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Wx))}function SN(n){this.enabled!==!1&&this._handleKeyDown(n)}function MN(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case bi.ROTATE:if(this.enableRotate===!1){this.state=vt.NONE;break}this._handleTouchStartRotate(n),this.state=vt.TOUCH_ROTATE;break;case bi.PAN:if(this.enablePan===!1){this.state=vt.NONE;break}this._handleTouchStartPan(n),this.state=vt.TOUCH_PAN;break;default:this.state=vt.NONE}break;case 2:switch(this.touches.TWO){case bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=vt.TOUCH_DOLLY_PAN;break;case bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=vt.TOUCH_DOLLY_ROTATE;break;default:this.state=vt.NONE}break;default:this.state=vt.NONE}this.state!==vt.NONE&&this.dispatchEvent(Ym)}function EN(n){switch(this._trackPointer(n),this.state){case vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=vt.NONE}}function wN(n){this.enabled!==!1&&n.preventDefault()}function TN(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function CN(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var DN=["viewport"],IN=(n,e)=>e.label,AN=(n,e)=>e.id;function RN(n,e){n&1&&(O(0,"span",4),q(1),U()),n&2&&(F(),Ke(" ",e.name," "))}function NN(n,e){if(n&1&&q(0),n&2){let t=ne();Ke(" Placing: ",t.speciesMap[e].name," ")}}function PN(n,e){n&1&&q(0," Moving ")}function LN(n,e){n&1&&q(0," Orbit / Move ")}function FN(n,e){n&1&&q(0),n&2&&Ke(" ",e.headline," ")}function ON(n,e){n&1&&q(0," Tap the soil disc to plant (auto-returns to Orbit after). ")}function kN(n,e){if(n&1&&q(0),n&2){let t=ne();On(" Highlighting ",t.harvestCountInMonth()," plant(s) ready to harvest in ",t.monthName(t.planner.activeMonth()),". ")}}function UN(n,e){n&1&&q(0," Drag to orbit 360\xB0, tap a plant to inspect, or drag the selected plant to move it. ")}function BN(n,e){if(n&1){let t=ht();O(0,"button",28),we("click",function(){Me(t);let r=ne();return Ee(r.planner.activeBrushSpeciesId.set(null))}),q(1," Cancel "),U()}}function VN(n,e){if(n&1){let t=ht();O(0,"div",18),rt(1,"span",29),O(2,"div",30)(3,"span",31),q(4),U(),O(5,"span",32),q(6," \u2725 Drag plant or green base ring to move "),U()(),O(7,"button",33),we("click",function(){let r=Me(t),s=ne();return Ee(s.zoomPlate.emit(r.spec))}),q(8," Plate "),U(),O(9,"button",34),we("click",function(){let r=Me(t),s=ne();return Ee(s.planner.removePlant(r.plant.uid))}),q(10," Remove "),U(),O(11,"button",35),we("click",function(){Me(t);let r=ne();return Ee(r.planner.selectedPlantUid.set(null))}),q(12," \u2715 "),U()()}if(n&2){let t=e;F(),ti("background-color",t.spec.color),F(3),Ke(" ",t.spec.name," ")}}function HN(n,e){n&1&&(O(0,"div",19)(1,"span",36),q(2," N \u2191 Shade \xB7 S \u2193 Sun "),U()())}function zN(n,e){if(n&1){let t=ht();Wt(0),O(1,"button",37),we("click",function(){let r=Me(t).$implicit,s=ne();return Ee(s.planner.setPlotShape(r))}),q(2),U()}if(n&2){let t=e.$implicit,i=ne(),r=i.planner.plotShape()===t;F(),ut(r?"bg-[#1b6b43] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),dn("title",i.plotShapeMeta[t].note),F(),Ke(" ",i.plotShapeMeta[t].label," ")}}function GN(n,e){if(n&1){let t=ht();Wt(0),O(1,"button",38),we("click",function(){let r=Me(t).$implicit,s=ne();return Ee(s.planner.groundStyle.set(r))}),rt(2,"span",39),O(3,"span"),q(4),U()()}if(n&2){let t=e.$implicit,i=ne(),r=i.planner.groundStyle()===t;F(),ut(r?"bg-[#14261c] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),dn("title",i.groundMeta[t].note),F(),ti("background-color",i.groundMeta[t].dotHex),F(2),Yt(i.groundMeta[t].label)}}function WN(n,e){if(n&1){let t=ht();Wt(0),O(1,"button",40),we("click",function(){let r=Me(t).$implicit,s=ne();return Ee(s.planner.activeMonth.set(r.m))}),q(2),U()}if(n&2){let t=e.$implicit,i=ne().planner.activeMonth()===t.m;F(),ut(i?"bg-[#c98b1c] text-white font-semibold shadow-sm":"bg-white text-[#4c5f53] border border-[#dce4de] hover:bg-[#eef4f0]"),F(),Ke(" ",t.label," ")}}function jN(n,e){if(n&1){let t=ht();Wt(0),O(1,"button",43),we("click",function(){let r=Me(t).$implicit,s=wt(0),o=ne(2);return Ee(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),rt(2,"img",44),O(3,"span"),q(4),U()()}if(n&2){let t=e.$implicit,i=$t(ne(2).planner.activeBrushSpeciesId()===t.id);F(),ut(i?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f8faf8] text-[#14261c] border-[#dce4de]"),F(),dn("src","assets/side/"+t.id+".png",er)("alt",t.name),F(2),Yt(t.name)}}function $N(n,e){if(n&1&&(O(0,"div",27)(1,"span",41),q(2," Add: "),U(),Mt(3,jN,5,6,"button",42,AN),U()),n&2){let t=ne();F(3),Et(t.planner.availableSpecies())}}var jx=[{m:null,label:"All"},{m:3,label:"Mar"},{m:4,label:"Apr"},{m:5,label:"May"},{m:6,label:"Jun"},{m:7,label:"Jul"},{m:8,label:"Aug"},{m:9,label:"Sep"},{m:10,label:"Oct"}],Fd=class n{planner=tt(Ui);speciesMap=Tt;seasonMonths=jx;groundMeta=Tc;groundStyles=["woodchips","meadow","humus","gravel"];plotShapeMeta=ha;plotShapes=["circle","row","multi"];zoomPlate=lc();autoRotate=yt(!1);isFullscreen=yt(!1);draggingUid=yt(null);hoveringSelected=yt(!1);hoverYardPos=yt(null);selectedSpec=Ft(()=>{let e=this.planner.selectedPlant();if(!e)return null;let t=Tt[e.speciesId];return t?{plant:e,spec:t}:null});harvestCountInMonth=Ft(()=>{let e=this.planner.activeMonth();return e?this.planner.plants().filter(t=>Tt[t.speciesId]?.harvestMonths.includes(e)).length:0});activeFeedback=Ft(()=>{let e=this.draggingUid();if(e){let r=this.planner.plants().find(s=>s.uid===e);if(r)return this.planner.evaluatePlacement(r.speciesId,r.x,r.y,r.uid)}let t=this.planner.activeBrushSpeciesId(),i=this.hoverYardPos();return t&&i?this.planner.evaluatePlacement(t,i.x,i.y):null});viewportRef;scene;camera;renderer;controls;resizeObserver;animFrameId=0;groundHitMesh;topDiscMat;groundTextureCache=new Map;moveHandleTexture;pedestalGroup=new ri;dynamicGroup=new ri;ghostGroup=new ri;billboards=[];interactiveTargets=[];textureLoader=new Ga;textureCache=new Map;raycaster=new Xa;pointerNdc=new ye;pointerDownPos={x:0,y:0};initialized=!1;get halfW(){return this.planner.yardWidth*.5}get halfH(){return this.planner.yardHeight*.5}constructor(){Us(()=>{let e=this.planner.plants(),t=this.planner.showSynergies(),i=this.planner.showShade(),r=this.planner.showLabels(),s=this.planner.selectedPlantUid(),o=this.planner.spatialLinks(),a=this.planner.activeMonth();this.planner.plotShape(),this.initialized&&this.rebuildSceneContents(e,o,t,i,r,s,a)}),Us(()=>{let e=this.planner.plotShape(),t=this.planner.groundStyle();this.initialized&&this.buildTurntablePedestal(e,t)}),Us(()=>{let e=this.autoRotate();this.controls&&(this.controls.autoRotate=e)}),Us(()=>{let e=this.planner.activeBrushSpeciesId(),t=this.hoverYardPos(),i=this.activeFeedback();this.initialized&&this.updateGhostPreview(e,t,i?.status??"ok")})}onEscapeKey(){this.isFullscreen()&&this.exitFullscreen()}toggleFullscreen(){this.isFullscreen()?this.exitFullscreen():(this.isFullscreen.set(!0),document.documentElement.requestFullscreen?.().catch(()=>{}))}exitFullscreen(){this.isFullscreen.set(!1),document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{})}monthName(e){return jx.find(t=>t.m===e)?.label??`Month ${e}`}ngAfterViewInit(){this.initThree(),this.scene.add(this.pedestalGroup),this.scene.add(this.dynamicGroup),this.scene.add(this.ghostGroup),this.buildTurntablePedestal(this.planner.plotShape(),this.planner.groundStyle()),this.initialized=!0,this.rebuildSceneContents(this.planner.plants(),this.planner.spatialLinks(),this.planner.showSynergies(),this.planner.showShade(),this.planner.showLabels(),this.planner.selectedPlantUid(),this.planner.activeMonth()),this.animate()}ngOnDestroy(){cancelAnimationFrame(this.animFrameId),this.resizeObserver?.disconnect(),this.controls?.dispose(),this.clearGroup(this.pedestalGroup),this.clearGroup(this.dynamicGroup),this.clearGroup(this.ghostGroup),this.textureCache.forEach(e=>e.dispose()),this.textureCache.clear(),this.groundTextureCache.forEach(e=>e.dispose()),this.groundTextureCache.clear(),this.moveHandleTexture?.dispose(),this.renderer?.dispose()}snapCamera(e){if(!this.camera||!this.controls)return;this.autoRotate.set(!1);let t=this.planner.plotShape()!=="circle";e==="top"?(this.camera.position.set(0,t?15.8:12.8,.01),this.controls.target.set(0,0,0)):(this.camera.position.set(0,t?7.2:6.2,t?12.6:9.6),this.controls.target.set(0,.65,0)),this.controls.update()}onPointerDown(e){if(this.pointerDownPos={x:e.clientX,y:e.clientY},!this.planner.activeBrushSpeciesId()&&this.planner.selectedPlantUid()){let t=this.raycastPlantTarget(e);t&&t===this.planner.selectedPlantUid()&&(this.draggingUid.set(t),this.controls.enabled=!1,this.autoRotate.set(!1),e.currentTarget?.setPointerCapture?.(e.pointerId))}}onPointerMove(e){if(!this.initialized)return;let t=this.draggingUid();if(t){let r=this.raycastGround(e);r&&this.planner.movePlant(t,r.x,r.y);return}if(!this.planner.activeBrushSpeciesId()){this.hoverYardPos()!==null&&this.hoverYardPos.set(null);let r=this.planner.selectedPlantUid();if(r){let s=this.raycastPlantTarget(e);this.hoveringSelected.set(s===r)}else this.hoveringSelected()&&this.hoveringSelected.set(!1);return}this.hoveringSelected()&&this.hoveringSelected.set(!1);let i=this.raycastGround(e);this.hoverYardPos.set(i)}onPointerLeave(){this.hoverYardPos.set(null),this.hoveringSelected.set(!1)}onPointerUp(e){if(!this.initialized)return;if(this.draggingUid()){this.draggingUid.set(null),this.controls.enabled=!0;return}if(Math.hypot(e.clientX-this.pointerDownPos.x,e.clientY-this.pointerDownPos.y)>7)return;let i=this.planner.activeBrushSpeciesId();if(i){let s=this.raycastGround(e);s&&(this.planner.placePlant(i,s.x,s.y,e.shiftKey),this.hoverYardPos.set(null));return}let r=this.raycastPlantTarget(e);this.planner.selectedPlantUid.set(r)}initThree(){let e=this.viewportRef.nativeElement,t=e.clientWidth||720,i=e.clientHeight||540;this.scene=new Pa,this.scene.background=new Xe(15986660),this.scene.fog=new Na(15986660,18,36),this.camera=new Rn(40,t/i,.1,80),this.camera.position.set(0,6.2,9.6),this.renderer=new Ad({antialias:!0,alpha:!1}),this.renderer.setSize(t,i),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.outputColorSpace=tn,e.appendChild(this.renderer.domElement);let r=new ja(16776693,8162414,1.05);this.scene.add(r);let s=new vo(16774361,.85);s.position.set(5,11,7),this.scene.add(s);let o=new vo(14280949,.35);o.position.set(-7,6,-6),this.scene.add(o),this.controls=new Ld(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.06,this.controls.target.set(0,.65,0),this.controls.minDistance=4.2,this.controls.maxDistance=24,this.controls.maxPolarAngle=Math.PI/2-.04,this.controls.minPolarAngle=.08,this.controls.autoRotateSpeed=.75,this.controls.touches={ONE:bi.ROTATE,TWO:bi.DOLLY_PAN},this.controls.update(),this.resizeObserver=new ResizeObserver(()=>{let a=e.clientWidth,l=e.clientHeight;a>0&&l>0&&(this.camera.aspect=a/l,this.camera.updateProjectionMatrix(),this.renderer.setSize(a,l))}),this.resizeObserver.observe(e)}buildTurntablePedestal(e,t){this.clearGroup(this.pedestalGroup);let i=this.getGroundTexture(t,e);if(this.topDiscMat=new $n({map:i,roughness:.94,metalness:0}),e==="circle"){let s=new ct(new fr(5.65,72),this.topDiscMat);s.rotation.x=-Math.PI/2,s.position.y=0,this.pedestalGroup.add(s),this.groundHitMesh=s;let o=new ct(new fs(5.65,5.65*.995,.28,72,1,!1),new $n({color:6046771,roughness:.95}));o.position.y=-.145,this.pedestalGroup.add(o);let a=new ct(new fs(5.65*.995,5.65*.97,.48,72,1,!1),new $n({color:9398601,roughness:.95}));a.position.y=-.52,this.pedestalGroup.add(a);let l=new ct(new fs(5.65*.97,5.65*.94,.22,72,1,!1),new $n({color:10791327,roughness:.9}));l.position.y=-.87,this.pedestalGroup.add(l);let c=new ct(new Ha(5.65,.045,12,72),new $n({color:8032106,roughness:.85}));c.rotation.x=Math.PI/2,c.position.y=.01,this.pedestalGroup.add(c);let u=new ct(new fr(5.65*1.06,64),new nn({color:2897961,transparent:!0,opacity:.12}));u.rotation.x=-Math.PI/2,u.position.y=-1,this.pedestalGroup.add(u)}else{let r=this.planner.yardWidth+.6,s=this.planner.yardHeight+.6,o=new ct(new Hi(r,s),this.topDiscMat);o.rotation.x=-Math.PI/2,o.position.y=0,this.pedestalGroup.add(o),this.groundHitMesh=o;let a=new ct(new oi(r,.28,s),new $n({color:6046771,roughness:.95}));a.position.y=-.145,this.pedestalGroup.add(a);let l=new ct(new oi(r-.08,.48,s-.08),new $n({color:9398601,roughness:.95}));l.position.y=-.52,this.pedestalGroup.add(l);let c=new ct(new oi(r-.22,.22,s-.22),new $n({color:10791327,roughness:.9}));c.position.y=-.87,this.pedestalGroup.add(c);let u=new $n({color:8021320,roughness:.88}),d=new ct(new oi(r+.08,.09,.08),u);d.position.set(0,.025,s/2);let h=d.clone();h.position.z=-s/2;let f=new ct(new oi(.08,.09,s+.08),u);f.position.set(-r/2,.025,0);let p=f.clone();p.position.x=r/2,this.pedestalGroup.add(d,h,f,p);let _=new ct(new Hi(r+.9,s+.9),new nn({color:2897961,transparent:!0,opacity:.12}));_.rotation.x=-Math.PI/2,_.position.y=-1,this.pedestalGroup.add(_)}}getGroundTexture(e,t){let i=`${e}_${t}`,r=this.groundTextureCache.get(i);if(r)return r;let s=1024,o=document.createElement("canvas");o.width=s,o.height=s;let a=o.getContext("2d"),l=s/2,c=s/2,u=e==="woodchips"?11:e==="meadow"?29:e==="humus"?47:73,d=()=>(u=(u*1664525+1013904223)%4294967296,u/4294967296),h=a.createRadialGradient(l,c,40,l,c,s*.52);e==="woodchips"?(h.addColorStop(0,"#e3d4bc"),h.addColorStop(.55,"#d5c1a3"),h.addColorStop(1,"#c3ad8c")):e==="meadow"?(h.addColorStop(0,"#e2edd4"),h.addColorStop(.55,"#d3e3c1"),h.addColorStop(1,"#bdd3a7")):e==="humus"?(h.addColorStop(0,"#c8bcab"),h.addColorStop(.55,"#b6a591"),h.addColorStop(1,"#9d8a74")):(h.addColorStop(0,"#efe8d8"),h.addColorStop(.55,"#e3d9c5"),h.addColorStop(1,"#d3c5ad")),a.fillStyle=h,a.fillRect(0,0,s,s);for(let S=0;S<48;S++){let T=d()*Math.PI*2,w=Math.sqrt(d())*(s*.46),y=l+Math.cos(T)*w,b=c+Math.sin(T)*w,P=38+d()*90,I=a.createRadialGradient(y,b,4,y,b,P);e==="woodchips"?I.addColorStop(0,S%2===0?"rgba(148, 108, 66, 0.12)":"rgba(232, 212, 178, 0.14)"):e==="meadow"?I.addColorStop(0,S%2===0?"rgba(116, 158, 96, 0.13)":"rgba(232, 224, 176, 0.13)"):e==="humus"?I.addColorStop(0,S%2===0?"rgba(92, 68, 48, 0.16)":"rgba(110, 128, 92, 0.11)"):I.addColorStop(0,S%2===0?"rgba(186, 156, 118, 0.13)":"rgba(255, 248, 232, 0.16)"),I.addColorStop(1,"rgba(255, 255, 255, 0)"),a.fillStyle=I,a.beginPath(),a.arc(y,b,P,0,Math.PI*2),a.fill()}let f=256,p=document.createElement("canvas");p.width=f,p.height=f;let _=p.getContext("2d"),m=(S,T,w)=>{for(let y of[-f,0,f])for(let b of[-f,0,f]){let P=S+y,I=T+b;P>=-16&&P<=f+16&&I>=-16&&I<=f+16&&w(P,I)}};if(e==="woodchips"){let S=["#b99468","#a67f53","#caa97e","#8e6b47","#d8be96","#7d5f41","#c19f74"];for(let T=0;T<620;T++){let w=d()*f,y=d()*f,b=3.5+d()*5.8,P=1.6+d()*2.4,I=d()*Math.PI,L=S[Math.floor(d()*S.length)],B=.42+d()*.36;m(w,y,($,R)=>{_.save(),_.translate($,R),_.rotate(I),_.fillStyle=L,_.globalAlpha=B,_.beginPath(),_.roundRect(-b/2,-P/2,b,P,1),_.fill(),_.strokeStyle="rgba(72, 48, 28, 0.28)",_.lineWidth=.55,_.stroke(),_.restore()})}}else if(e==="meadow"){for(let S=0;S<520;S++){let T=d()*f,w=d()*f,y=4+d()*4.5,b=(d()-.5)*3,P=S%3===0?"rgba(74, 114, 60, 0.40)":S%3===1?"rgba(104, 146, 78, 0.36)":"rgba(132, 168, 94, 0.34)";m(T,w,(I,L)=>{_.strokeStyle=P,_.lineWidth=.9;for(let B=-1;B<=1;B++)_.beginPath(),_.moveTo(I,L),_.quadraticCurveTo(I+B*1.6,L-y*.55,I+B*2.6+b,L-y),_.stroke()})}for(let S=0;S<75;S++){let T=d()*f,w=d()*f,y=.9+d()*1.1,b=S%4===0?"rgba(244, 210, 102, 0.72)":"rgba(255, 253, 244, 0.78)";m(T,w,(P,I)=>{_.fillStyle=b,_.beginPath(),_.arc(P,I,y,0,Math.PI*2),_.fill()})}}else if(e==="humus"){for(let S=0;S<950;S++){let T=d()*f,w=d()*f,y=.7+d()*1.7,b=S%3===0?"rgba(66, 46, 32, 0.38)":S%3===1?"rgba(98, 72, 48, 0.32)":"rgba(154, 134, 108, 0.28)";m(T,w,(P,I)=>{_.fillStyle=b,_.beginPath(),_.arc(P,I,y,0,Math.PI*2),_.fill()})}for(let S=0;S<120;S++){let T=d()*f,w=d()*f,y=2.6+d()*2.6,b=1.2+d()*1.3,P=d()*Math.PI*2,I=S%2===0?"rgba(142, 96, 54, 0.36)":"rgba(108, 128, 76, 0.32)";m(T,w,(L,B)=>{_.save(),_.translate(L,B),_.rotate(P),_.fillStyle=I,_.beginPath(),_.ellipse(0,0,y,b,0,0,Math.PI*2),_.fill(),_.restore()})}}else{let S=["#dfd4be","#cfc1a6","#c5ae8d","#ebe3d3","#b89f7d","#c9997b"];for(let T=0;T<720;T++){let w=d()*f,y=d()*f,b=1.3+d()*2.4,P=1+d()*1.9,I=d()*Math.PI,L=S[Math.floor(d()*S.length)],B=.58+d()*.32;m(w,y,($,R)=>{_.save(),_.translate($,R),_.rotate(I),_.fillStyle=L,_.globalAlpha=B,_.beginPath(),_.ellipse(0,0,b,P,0,0,Math.PI*2),_.fill(),_.strokeStyle="rgba(98, 80, 56, 0.28)",_.lineWidth=.5,_.stroke(),_.restore()})}}let g=a.createPattern(p,"repeat");g&&(a.fillStyle=g,a.fillRect(0,0,s,s));let M=e==="humus"?"rgba(255, 250, 240, 0.22)":"rgba(54, 78, 56, 0.20)";if(a.strokeStyle=M,a.lineWidth=1.5,t==="circle"){let S=s/11.3;for(let T=1;T<=5;T++)a.setLineDash(T===2||T===4?[]:[8,8]),a.beginPath(),a.arc(l,c,T*S,0,Math.PI*2),a.stroke();a.setLineDash([]),a.beginPath(),a.moveTo(l,36),a.lineTo(l,s-36),a.moveTo(36,c),a.lineTo(s-36,c),a.stroke()}else{let S=this.planner.yardWidth,T=this.planner.yardHeight,w=s/(S+.6),y=s/(T+.6);for(let b=1;b<S;b++){let P=(b+.3)*w;a.beginPath(),a.moveTo(P,0),a.lineTo(P,s),a.stroke()}for(let b=1;b<T;b++){let P=(b+.3)*y;a.beginPath(),a.moveTo(0,P),a.lineTo(s,P),a.stroke()}}a.fillStyle=e==="humus"?"rgba(255, 250, 240, 0.72)":"rgba(34, 62, 44, 0.62)",a.font="bold 28px monospace",a.textAlign="center",a.textBaseline="middle",a.fillText("N \xB7 COOL SHADE",l,42),a.fillText("S \xB7 FULL SUN",l,s-42),a.fillText("W",44,c),a.fillText("E",s-44,c);let C=new ds(o);return C.colorSpace=tn,C.anisotropy=4,this.groundTextureCache.set(i,C),C}rebuildSceneContents(e,t,i,r,s,o,a){this.clearGroup(this.dynamicGroup),this.billboards=[],this.interactiveTargets=[];let l=new Map;for(let c of e)l.set(c.uid,c);for(let c of e){let u=Tt[c.speciesId];if(!u)continue;let d=c.x-this.halfW,h=c.y-this.halfH;if(u.layer<=2){let f=new ct(new hr(u.radiusMeters*.78,u.radiusMeters*1.18,56),new nn({color:2789720,transparent:!0,opacity:.16,side:rn,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.set(d,.012,h),this.dynamicGroup.add(f);let p=new ct(new hr(u.radiusMeters-.02,u.radiusMeters+.02,56),new nn({color:1800774,transparent:!0,opacity:.45,side:rn,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.set(d,.015,h),this.dynamicGroup.add(p);let _=new ct(new hr(.56,.61,40),new nn({color:12736831,transparent:!0,opacity:.35,side:rn,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(d,.016,h),this.dynamicGroup.add(_),this.addUndergroundRoots(d,h,u.radiusMeters)}if(r&&u.castsShade){let f=new fr(u.radiusMeters*.95,40),p=new nn({color:3889264,transparent:!0,opacity:.16,depthWrite:!1}),_=new ct(f,p);_.rotation.x=-Math.PI/2,_.scale.set(1,1.25,1),_.position.set(d,.01,h-u.radiusMeters*.72),this.dynamicGroup.add(_)}}for(let c of e){let u=Tt[c.speciesId];if(!u)continue;let d=c.x-this.halfW,h=c.y-this.halfH,f=c.uid===o,p=a!==null&&u.harvestMonths.includes(a),_=a!==null&&!p,m=this.getBillboardHeight(u),g=new ri;g.position.set(d,0,h);let M=new ct(new fr(Math.max(.28,m*.24),28),new nn({color:2504742,transparent:!0,opacity:_?.08:.18,depthWrite:!1}));if(M.rotation.x=-Math.PI/2,M.position.y=.009,g.add(M),p){let b=new ct(new hr(Math.max(.32,m*.25),Math.max(.48,m*.34),36),new nn({color:14261030,transparent:!0,opacity:.85,side:rn,depthWrite:!1}));b.rotation.x=-Math.PI/2,b.position.y=.02,g.add(b)}if(f){let b=Math.max(.56,Math.min(.95,m*.34)),P=new ct(new fr(b,40),new nn({map:this.getMoveHandleTexture(),transparent:!0,opacity:.96,side:rn,depthWrite:!1}));P.rotation.x=-Math.PI/2,P.position.y=.026,P.userData.uid=c.uid,g.add(P),this.interactiveTargets.push(P)}let C=this.getSpeciesTexture(u.id),S=new nn({map:C,transparent:!0,opacity:_?.36:1,alphaTest:_?.05:.18,side:rn}),T=new Hi(m,m),w=new ct(T,S);w.position.y=m*.5,w.userData.uid=c.uid,g.add(w),this.interactiveTargets.push(w);let y=null;if(s||f){let b=p?`\u2726 ${u.name}`:u.name;y=this.createLabelSprite(b,f,p,_),y.position.y=m+.26,y.userData.uid=c.uid,g.add(y),this.interactiveTargets.push(y)}this.dynamicGroup.add(g),this.billboards.push({uid:c.uid,group:g,card:w,label:y,worldX:d,worldZ:h})}if(i){let c=new Set;for(let u of t){let d=l.get(u.fromUid),h=l.get(u.toUid);if(!d||!h||d.uid===h.uid)continue;let f=[d.uid,h.uid,u.kind].sort().join(":");if(c.has(f))continue;c.add(f);let p=d.x-this.halfW,_=d.y-this.halfH,m=h.x-this.halfW,g=h.y-this.halfH,M=Math.hypot(m-p,g-_),C=new N(p,.25,_),S=new N(m,.25,g),T=new N((p+m)*.5,Math.min(2.1,.45+M*.28),(_+g)*.5),w=new Lr(C,T,S),y=new _o(w,24,u.kind==="warning"?.022:.018,6,!1),b=new nn({color:u.kind==="warning"?14239816:1804882,transparent:!0,opacity:u.kind==="warning"?.85:.65});this.dynamicGroup.add(new ct(y,b))}}}addUndergroundRoots(e,t,i){let r=new nn({color:13212770,transparent:!0,opacity:.42});for(let s=0;s<4;s++){let o=s*Math.PI/2+.4,a=Math.min(i*.85,1.5),l=new Lr(new N(e,-.05,t),new N(e+Math.cos(o)*a*.5,-.35,t+Math.sin(o)*a*.5),new N(e+Math.cos(o)*a,-.62,t+Math.sin(o)*a)),c=new ct(new _o(l,10,.018,5,!1),r);this.dynamicGroup.add(c)}}updateGhostPreview(e,t,i){if(this.clearGroup(this.ghostGroup),!e||!t)return;let r=Tt[e];if(!r)return;let s=t.x-this.halfW,o=t.y-this.halfH,a=this.getBillboardHeight(r),l=i==="great"?1483594:i==="warning"?14427686:2450411,c=new ct(new hr(Math.max(.28,r.radiusMeters*.55),Math.max(.35,r.radiusMeters*.62),36),new nn({color:l,transparent:!0,opacity:.78,side:rn,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.set(s,.025,o),this.ghostGroup.add(c);let u=this.getSpeciesTexture(r.id),d=new ct(new Hi(a,a),new nn({map:u,transparent:!0,opacity:.62,alphaTest:.15,side:rn,depthWrite:!1}));d.position.set(s,a*.5,o),d.userData.isGhostCard=!0,this.ghostGroup.add(d)}getBillboardHeight(e){switch(e.layer){case 1:return 3.4;case 2:return 2.35;case 3:return 1.75;case 7:return 2.25;case 4:return 1.05;default:return .72}}getSpeciesTexture(e){let t=this.textureCache.get(e);if(t)return t;let i=this.textureLoader.load(`assets/side/${e}.png`);return i.colorSpace=tn,i.anisotropy=4,this.textureCache.set(e,i),i}createLabelSprite(e,t,i=!1,r=!1){let s=document.createElement("canvas"),o=s.getContext("2d"),a="600 28px system-ui, -apple-system, sans-serif";o.font=a;let l=Math.ceil(o.measureText(e).width),u=Math.max(96,l+22*2),d=48;s.width=u,s.height=d,o.font=a,o.fillStyle=t?"#14261c":i?"#fff8e6":"rgba(255, 255, 255, 0.92)",o.strokeStyle=t?"#1b6b43":i?"#d99b26":"#c6d4ca",o.lineWidth=3;let h=22;o.beginPath(),o.moveTo(h,2),o.lineTo(u-h,2),o.quadraticCurveTo(u-2,2,u-2,h),o.lineTo(u-2,d-h),o.quadraticCurveTo(u-2,d-2,u-h,d-2),o.lineTo(h,d-2),o.quadraticCurveTo(2,d-2,2,d-h),o.lineTo(2,h),o.quadraticCurveTo(2,2,h,2),o.closePath(),o.fill(),o.stroke(),o.fillStyle=t?"#ffffff":i?"#8a5808":"#14261c",o.textAlign="center",o.textBaseline="middle",o.fillText(e,u/2,d/2+1);let f=new ds(s);f.colorSpace=tn;let p=new go({map:f,transparent:!0,opacity:r?.35:1,depthTest:!1}),_=new yo(p);_.renderOrder=999;let m=.28;return _.scale.set(u/d*m,m,1),_}getMoveHandleTexture(){if(this.moveHandleTexture)return this.moveHandleTexture;let e=256,t=document.createElement("canvas");t.width=e,t.height=e;let i=t.getContext("2d"),r=e/2,s=e/2;i.fillStyle="rgba(27, 107, 67, 0.20)",i.beginPath(),i.arc(r,s,104,0,Math.PI*2),i.fill(),i.strokeStyle="#1b6b43",i.lineWidth=7,i.setLineDash([18,12]),i.beginPath(),i.arc(r,s,104,0,Math.PI*2),i.stroke(),i.setLineDash([]),i.strokeStyle="rgba(255, 255, 255, 0.92)",i.lineWidth=3.5,i.beginPath(),i.arc(r,s,88,0,Math.PI*2),i.stroke();let o=l=>{i.save(),i.translate(r,s),i.rotate(l),i.fillStyle="#1b6b43",i.strokeStyle="#ffffff",i.lineWidth=3,i.beginPath(),i.moveTo(0,-124),i.lineTo(-14,-104),i.lineTo(14,-104),i.closePath(),i.fill(),i.stroke(),i.restore()};o(0),o(Math.PI/2),o(Math.PI),o(-Math.PI/2);let a=new ds(t);return a.colorSpace=tn,this.moveHandleTexture=a,a}raycastPlantTarget(e){this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.raycaster.intersectObjects(this.interactiveTargets,!1);return t.length>0?t[0].object.userData.uid??null:null}raycastGround(e){this.updatePointerNdc(e),this.raycaster.setFromCamera(this.pointerNdc,this.camera);let t=this.raycaster.intersectObject(this.groundHitMesh,!1);if(t.length===0)return null;let i=t[0].point,r=Math.max(.5,Math.min(this.planner.yardWidth-.5,i.x+this.halfW)),s=Math.max(.5,Math.min(this.planner.yardHeight-.5,i.z+this.halfH));return{x:r,y:s}}updatePointerNdc(e){let t=this.renderer.domElement.getBoundingClientRect();this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-((e.clientY-t.top)/t.height)*2+1}clearGroup(e){for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.traverse(i=>{i.geometry&&i.geometry.dispose();let r=i.material;Array.isArray(r)?r.forEach(s=>s.dispose()):r&&(i instanceof yo&&r.map&&r.map?.dispose(),r.dispose())})}}animate=()=>{this.animFrameId=requestAnimationFrame(this.animate),this.controls.update();let e=this.camera.position.x,t=this.camera.position.z;for(let i of this.billboards)i.card.rotation.y=Math.atan2(e-i.worldX,t-i.worldZ);for(let i of this.ghostGroup.children)i.userData.isGhostCard&&(i.rotation.y=Math.atan2(e-i.position.x,t-i.position.z));this.renderer.render(this.scene,this.camera)};static \u0275fac=function(t){return new(t||n)};static \u0275cmp=wr({type:n,selectors:[["app-guild-turntable-3d"]],viewQuery:function(t,i){if(t&1&&_c(DN,7),t&2){let r;vc(r=xc())&&(i.viewportRef=r.first)}},hostBindings:function(t,i){t&1&&we("keydown.escape",function(){return i.onEscapeKey()},!1,uc)},outputs:{zoomPlate:"zoomPlate"},decls:59,vars:35,consts:[["viewport",""],[1,"px-3","sm:px-4","py-2","border-b","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-1.5","text-xs","shrink-0"],[1,"flex","items-center","gap-2","min-w-0"],[1,"font-mono","text-[11px]","font-semibold","text-[#1b6b43]","shrink-0"],[1,"hidden","sm:inline-block","truncate","text-[11px]","font-medium","text-[#2c4637]","bg-[#eaf4ee]","px-2","py-0.5","rounded-full","border","border-[#cde2d4]"],[1,"flex","flex-wrap","items-center","gap-1"],["type","button",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","font-medium","border","bg-white","text-[#56695d]","border-[#dce4de]","hover:bg-[#f4f7f5]","transition-colors","text-[11px]",3,"click"],["type","button","title","Show or hide plant name labels (selected plant always shows its label)",1,"px-2","py-1","rounded-lg","font-medium","border","transition-colors","text-[11px]",3,"click"],["type","button",1,"px-2.5","py-1","rounded-lg","font-semibold","border","transition-colors","text-[11px]",3,"click","title"],[1,"px-3","sm:px-4","py-1.5","border-b","text-xs","font-medium","flex","flex-wrap","items-center","justify-between","gap-2","transition-colors","shrink-0"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded","font-semibold","shrink-0"],[1,"truncate"],["type","button",1,"px-2.5","py-0.5","rounded-md","bg-white/90","border","border-[#c9d7cd]","text-[11px]","font-semibold","text-[#14261c]","hover:bg-white","shrink-0"],[1,"relative","w-full","bg-[#f3efe4]","select-none"],[1,"w-full","h-full","touch-none",3,"pointerdown","pointermove","pointerup","pointercancel","pointerleave"],[1,"pointer-events-none","absolute","top-2.5","right-2.5","flex","items-center","gap-1.5","text-[11px]"],[1,"px-2.5","py-1","rounded-full","bg-white/90","backdrop-blur-sm","border","border-[#dce4de]","text-[#1b6b43]","font-mono","font-bold","shadow-sm"],[1,"absolute","bottom-3","left-1/2","-translate-x-1/2","z-10","max-w-[94%]","flex","items-center","gap-2","px-3","py-1.5","rounded-2xl","bg-white/95","backdrop-blur-md","border","border-[#cddad0]","shadow-md","text-xs"],[1,"pointer-events-none","absolute","bottom-2.5","left-2.5","flex","flex-wrap","items-center","gap-1.5","text-[10px]","sm:text-[11px]"],[1,"px-3","py-2","border-t","border-[#e5ebe6]","bg-[#f8faf8]","flex","flex-wrap","items-center","justify-between","gap-2","shrink-0"],[1,"flex","items-center","gap-1","overflow-x-auto"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold","shrink-0"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"title","class"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0","flex","items-center","gap-1",3,"title","class"],[1,"flex","items-center","gap-1"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"class"],[1,"px-3","py-2","border-t","border-[#dce4de]","bg-white/95","flex","items-center","gap-2","overflow-x-auto","shrink-0"],["type","button",1,"px-2.5","py-0.5","rounded-md","bg-white/90","border","border-[#c9d7cd]","text-[11px]","font-semibold","text-[#14261c]","hover:bg-white","shrink-0",3,"click"],[1,"w-2.5","h-2.5","rounded-full","shrink-0"],[1,"min-w-0"],[1,"font-display","font-bold","text-[#14261c]","truncate","block","leading-tight"],[1,"text-[10px]","text-[#1b6b43]","font-medium","block","leading-tight"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#f3eee2]","hover:bg-[#eae2d0]","text-[#3a3326]","font-semibold","text-[11px]","shrink-0","transition-colors",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#fceaea]","hover:bg-[#f7d8d8]","text-[#9b2626]","font-semibold","text-[11px]","shrink-0","transition-colors",3,"click"],["type","button","aria-label","Deselect plant",1,"px-1.5","py-1","rounded-lg","text-[#56695d]","hover:bg-[#eef3ef]","text-[11px]","shrink-0",3,"click"],[1,"px-2.5","py-1","rounded-full","bg-white/85","backdrop-blur-sm","border","border-[#dce4de]","text-[#294234]","font-mono"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"click","title"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0","flex","items-center","gap-1",3,"click","title"],[1,"w-2","h-2","rounded-full","border","border-black/15","shrink-0"],["type","button",1,"px-2","py-0.5","rounded-full","text-[11px]","font-medium","transition-colors","shrink-0",3,"click"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#1b6b43]","font-semibold","shrink-0"],["type","button",1,"shrink-0","flex","items-center","gap-1.5","px-2","py-1","rounded-xl","border","text-[11px]","font-semibold","transition-all",3,"class"],["type","button",1,"shrink-0","flex","items-center","gap-1.5","px-2","py-1","rounded-xl","border","text-[11px]","font-semibold","transition-all",3,"click"],[1,"w-5","h-5","object-contain",3,"src","alt"]],template:function(t,i){if(t&1){let r=ht();O(0,"div")(1,"div",1)(2,"div",2)(3,"span",3),q(4," 3D Turntable "),U(),ft(5,RN,2,1,"span",4),U(),O(6,"div",5)(7,"button",6),we("click",function(){return Me(r),Ee(i.autoRotate.set(!i.autoRotate()))}),q(8," \u27F3 Spin "),U(),O(9,"button",7),we("click",function(){return Me(r),Ee(i.snapCamera("diorama"))}),q(10," 3/4 "),U(),O(11,"button",7),we("click",function(){return Me(r),Ee(i.snapCamera("top"))}),q(12," Top "),U(),O(13,"button",6),we("click",function(){return Me(r),Ee(i.planner.showShade.set(!i.planner.showShade()))}),q(14," Shade "),U(),O(15,"button",6),we("click",function(){return Me(r),Ee(i.planner.showSynergies.set(!i.planner.showSynergies()))}),q(16," Links "),U(),O(17,"button",8),we("click",function(){return Me(r),Ee(i.planner.showLabels.set(!i.planner.showLabels()))}),q(18," Labels "),U(),O(19,"button",9),we("click",function(){return Me(r),Ee(i.toggleFullscreen())}),q(20),U()()(),O(21,"div",10)(22,"div",2)(23,"span",11),ft(24,NN,1,1)(25,PN,1,0)(26,LN,1,0),U(),O(27,"span",12),ft(28,FN,1,1)(29,ON,1,0)(30,kN,1,2)(31,UN,1,0),U()(),ft(32,BN,2,0,"button",13),U(),O(33,"div",14)(34,"div",15,0),we("pointerdown",function(o){return Me(r),Ee(i.onPointerDown(o))})("pointermove",function(o){return Me(r),Ee(i.onPointerMove(o))})("pointerup",function(o){return Me(r),Ee(i.onPointerUp(o))})("pointercancel",function(o){return Me(r),Ee(i.onPointerUp(o))})("pointerleave",function(){return Me(r),Ee(i.onPointerLeave())}),U(),O(36,"div",16)(37,"span",17),q(38),U()(),ft(39,VN,13,3,"div",18)(40,HN,3,0,"div",19),U(),O(41,"div",20)(42,"div",21)(43,"span",22),q(44," Shape: "),U(),Mt(45,zN,3,4,"button",23,tr),U(),O(47,"div",21)(48,"span",22),q(49," Ground: "),U(),Mt(50,GN,5,6,"button",24,tr),U(),O(52,"div",21)(53,"span",22),q(54," Harvest: "),U(),O(55,"div",25),Mt(56,WN,3,3,"button",26,IN),U()()(),ft(58,$N,5,0,"div",27),U()}if(t&2){let r,s,o,a,l;ut(i.isFullscreen()?"fixed inset-0 z-[80] h-[100dvh] w-screen bg-[#f3efe4] flex flex-col overflow-hidden":"studio-panel overflow-hidden flex flex-col"),F(5),qe((r=i.planner.activePreset())?5:-1,r),F(2),ut(i.autoRotate()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),F(6),ut(i.planner.showShade()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),F(2),ut(i.planner.showSynergies()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),F(2),ut(i.planner.showLabels()?"bg-[#e3f1ea] text-[#145334] border-[#a9d4be]":"bg-white text-[#56695d] border-[#dce4de]"),F(2),ut(i.isFullscreen()?"bg-[#14261c] text-white border-[#14261c]":"bg-[#eaf4ee] text-[#145334] border-[#b7d9c4] hover:bg-[#dcf0e4]"),dn("title",i.isFullscreen()?"Exit fullscreen":"Expand fullscreen (great on mobile)"),F(),Ke(" ",i.isFullscreen()?"\u2715 Exit":"\u26F6 Full"," "),F(),ut(((s=i.activeFeedback())==null?null:s.status)==="great"?"bg-[#e6f6ec] border-[#b7e2c7] text-[#14532d]":((s=i.activeFeedback())==null?null:s.status)==="warning"?"bg-[#fdecec] border-[#f3c2c2] text-[#8a2323]":i.planner.activeBrushSpeciesId()?"bg-[#eef5ff] border-[#c4daf7] text-[#1d4273]":"bg-[#f4f7f4] border-[#e5ebe6] text-[#45594d]"),F(2),ut(i.planner.activeBrushSpeciesId()?"bg-[#1b6b43] text-white":i.draggingUid()?"bg-[#1d4273] text-white":"bg-[#dfe7e1] text-[#263d30]"),F(),qe((o=i.planner.activeBrushSpeciesId())?24:i.draggingUid()?25:26,o),F(4),qe((a=i.activeFeedback())?28:i.planner.activeBrushSpeciesId()?29:i.planner.activeMonth()?30:31,a),F(4),qe(i.planner.activeBrushSpeciesId()?32:-1),F(),ut(i.isFullscreen()?"flex-1 min-h-0":"h-[52vh] min-h-[360px] max-h-[680px] lg:h-[600px] 2xl:h-[680px]"),F(),rs("cursor-crosshair",!!i.planner.activeBrushSpeciesId())("cursor-grabbing",!!i.draggingUid())("cursor-move",!i.planner.activeBrushSpeciesId()&&!i.draggingUid()&&i.hoveringSelected())("cursor-grab",!i.planner.activeBrushSpeciesId()&&!i.draggingUid()&&!i.hoveringSelected()),F(4),Ke(" Score ",i.planner.guildScore(),"/100 "),F(),qe((l=i.selectedSpec())?39:40,l),F(6),Et(i.plotShapes),F(5),Et(i.groundStyles),F(6),Et(i.seasonMonths),F(2),qe(i.isFullscreen()?58:-1)}},dependencies:[ki],encapsulation:2})};var qN=(n,e)=>e.label;function XN(n,e){if(n&1){let t=ht();O(0,"div",25)(1,"button",26),we("click",function(){Me(t),ne();let r=wt(0),s=ne();return Ee(s.zoomPlate.emit(r))}),rt(2,"img",27),O(3,"span",28),q(4," Zoom "),U()(),O(5,"div",29)(6,"div")(7,"div",30),q(8),U(),O(9,"h3",31),q(10),U(),O(11,"p",32),q(12),U(),O(13,"div",33)(14,"span",34),q(15),U(),O(16,"span",35),q(17),U()()(),O(18,"button",36),we("click",function(){Me(t);let r=ne(),s=ne();return Ee(s.planner.removePlant(r.uid))}),q(19," Remove "),U()()()}if(n&2){ne();let t=wt(0);ti("border-left-color",t.color),F(),dn("title","Click to enlarge botanical plate of "+t.name),F(),dn("src","assets/botanicals/"+t.id+".jpg",er)("alt","Botanical illustration of "+t.name),F(6),On(" Selected \xB7 L",t.layer," ",t.layerLabel," "),F(2),Yt(t.name),F(2),Yt(t.shortNote),F(3),Ke(" Mature width: ",(t.radiusMeters*2).toFixed(1),"m (circle on map) "),F(2),Ke(" Prefers: ",t.sunNeed," sun ")}}function YN(n,e){if(n&1&&(Wt(0),ft(1,XN,20,11,"div",24)),n&2){let t=$t(ne().speciesMap[e.speciesId]);F(),qe(t?1:-1)}}function ZN(n,e){if(n&1&&(Wt(0),O(1,"div",37),rt(2,"span",38),O(3,"span",39),q(4),U()()),n&2){let t=e.$implicit,i=ne(),r=i.planner.coveredFunctions().has(t);F(),ut(r?"bg-[#eaf5ee] border-[#b7dec5] text-[#14472c] font-medium":"bg-[#f8faf8] border-[#e4ebe6] text-[#7a8c81]"),F(),ti("background-color",r?i.fnMeta[t].color:"#cbd6ce"),F(2),Yt(i.fnMeta[t].label)}}function JN(n,e){if(n&1&&(O(0,"div",18),rt(1,"div",40),O(2,"span",16),q(3),U()()),n&2){let t=e.$implicit,i=e.$index,r=ne();F(),ut(t>0?"bg-[#1b6b43]":"bg-[#e6ede7]"),ti("height",r.barHeight(t),"%"),dn("title",t+" harvestable species"),F(2),Yt(r.monthLabels[i])}}function KN(n,e){if(n&1&&(O(0,"div",41),q(1),U()),n&2){let t=e.$implicit;F(),Ke(" \u26A0 ",t.label," ")}}function QN(n,e){if(n&1&&(O(0,"div",21),Mt(1,KN,2,1,"div",41,qN),U()),n&2){let t=ne();F(),Et(t.warnings())}}function eP(n,e){n&1&&(O(0,"p",22),q(1," Place nitrogen fixers, comfrey, or aromatic herbs near canopy trees to activate guild synergies. "),U())}function tP(n,e){if(n&1&&(O(0,"li",42),q(1),U()),n&2){let t=e.$implicit;F(),Ke(" \u2713 ",t.label," ")}}function nP(n,e){if(n&1&&(O(0,"ul",23),Mt(1,tP,2,1,"li",42,ss),U()),n&2){let t=ne();F(),Et(t.synergies())}}var Od=class n{planner=tt(Ui);zoomPlate=lc();speciesMap=Tt;fnMeta=V_;monthLabels=z_;allFunctions=["canopy","nitrogen-fixer","accumulator","pollinator","mulch","pest-confuser"];synergies=Ft(()=>this.planner.spatialLinks().filter(e=>e.kind==="synergy"));warnings=Ft(()=>this.planner.spatialLinks().filter(e=>e.kind==="warning"));barHeight(e){if(e===0)return 8;let t=Math.max(4,...this.planner.monthlyHarvest());return Math.max(18,Math.round(e/t*100))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=wr({type:n,selectors:[["app-guild-analytics"]],outputs:{zoomPlate:"zoomPlate"},decls:39,vars:8,consts:[[1,"space-y-4"],[1,"studio-panel","p-5","space-y-4"],[1,"flex","items-center","justify-between"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold"],[1,"font-display","text-lg","font-bold","text-[#14261c]"],[1,"text-right"],[1,"font-mono","text-2xl","font-bold","text-[#1b6b43]"],[1,"font-mono","text-xs","text-[#56695d]"],[1,"w-full","h-2","rounded-full","bg-[#e6ede7]","overflow-hidden"],[1,"h-full","bg-[#1b6b43]","transition-all","duration-300"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","mb-2"],[1,"grid","grid-cols-2","gap-1.5"],[1,"flex","items-center","gap-2","px-2.5","py-1.5","rounded-lg","text-xs","border",3,"class"],[1,"studio-panel","p-5"],[1,"flex","items-center","justify-between","mb-3"],[1,"font-display","text-sm","font-bold","text-[#14261c]"],[1,"font-mono","text-[10px]","text-[#56695d]"],[1,"grid","grid-cols-12","gap-1.5","items-end","h-24","pt-2"],[1,"flex","flex-col","items-center","gap-1","h-full","justify-end"],[1,"studio-panel","p-5","space-y-3"],[1,"font-mono","text-xs","font-normal","text-[#56695d]","ml-1"],[1,"space-y-1.5"],[1,"text-xs","text-[#6a7d71]","italic"],[1,"space-y-1.5","max-h-48","overflow-y-auto","pr-1"],[1,"studio-panel","overflow-hidden","border-l-4",3,"borderLeftColor"],[1,"studio-panel","overflow-hidden","border-l-4"],["type","button",1,"group","relative","w-full","bg-[#f5efe2]","border-b","border-[#e4dac5]","p-3","flex","items-center","justify-center","cursor-zoom-in",3,"click","title"],[1,"max-h-40","w-auto","object-contain","mix-blend-multiply","group-hover:scale-[1.03]","transition-transform","duration-200",3,"src","alt"],[1,"absolute","bottom-2","right-2.5","font-mono","text-[10px]","px-2","py-0.5","rounded","bg-white/90","text-[#3c4f42]","border","border-[#dce4de]"],[1,"p-4","flex","items-start","justify-between","gap-3"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]"],[1,"font-display","font-bold","text-base","text-[#14261c]"],[1,"text-xs","text-[#4b5f53]","mt-0.5"],[1,"mt-2","flex","flex-wrap","gap-1.5","font-mono","text-[10px]"],[1,"px-2","py-0.5","rounded","bg-[#f0f5f1]","text-[#284533]","border","border-[#dce6de]"],[1,"px-2","py-0.5","rounded","bg-[#fdf6e7]","text-[#7c5312]","border","border-[#ecd9b0]","capitalize"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-lg","bg-[#fceaea]","text-[#9b2626]","hover:bg-[#f7d8d8]","text-xs","font-semibold","transition-colors",3,"click"],[1,"flex","items-center","gap-2","px-2.5","py-1.5","rounded-lg","text-xs","border"],[1,"w-2","h-2","rounded-full","shrink-0"],[1,"truncate"],[1,"w-full","rounded-t-md","transition-all","duration-200",3,"title"],[1,"rounded-lg","bg-[#fceaea]","border","border-[#efc4c4]","px-3","py-2","text-xs","text-[#8a2323]"],[1,"rounded-lg","bg-[#eef6f0]","border","border-[#d2e8d8]","px-3","py-1.5","text-xs","text-[#1a4d30]"]],template:function(t,i){if(t&1&&(O(0,"div",0),ft(1,YN,2,2),O(2,"div",1)(3,"div",2)(4,"div")(5,"p",3),q(6," Guild Resilience "),U(),O(7,"h2",4),q(8,"Ecological Balance"),U()(),O(9,"div",5)(10,"span",6),q(11),U(),O(12,"span",7),q(13,"/100"),U()()(),O(14,"div",8),rt(15,"div",9),U(),O(16,"div")(17,"p",10),q(18),U(),O(19,"div",11),Mt(20,ZN,5,5,"div",12,tr),U()()(),O(22,"div",13)(23,"div",14)(24,"h2",15),q(25,"12-Month Harvest Calendar"),U(),O(26,"span",16),q(27,"Active crops / mo"),U()(),O(28,"div",17),Mt(29,JN,4,6,"div",18,ss),U()(),O(31,"div",19)(32,"h2",15),q(33," Spatial Feedback "),O(34,"span",20),q(35),U()(),ft(36,QN,3,0,"div",21)(37,eP,2,0,"p",22)(38,nP,3,0,"ul",23),U()()),t&2){let r;F(),qe((r=i.planner.selectedPlant())?1:-1,r),F(10),Yt(i.planner.guildScore()),F(4),ti("width",i.planner.guildScore(),"%"),F(3),Ke(" Guild Functions Covered (",i.planner.coveredFunctions().size,"/6) "),F(2),Et(i.allFunctions),F(9),Et(i.planner.monthlyHarvest()),F(6),Ke(" (",i.planner.spatialLinks().length,") "),F(),qe(i.warnings().length>0?36:-1),F(),qe(i.synergies().length===0?37:38)}},dependencies:[ki],encapsulation:2})};var ll=(n,e)=>e.id,$x=(n,e)=>e.layer;function iP(n,e){if(n&1&&(O(0,"option",13),q(1),U()),n&2){let t=e.$implicit,i=ne();dn("value",t),F(),On("",i.climateMeta[t].label," (",i.climateMeta[t].zone,")")}}function rP(n,e){if(n&1){let t=ht();Wt(0),O(1,"button",49),we("click",function(){let r=Me(t).$implicit,s=ne();return Ee(s.planner.loadPreset(r.id))}),q(2),U()}if(n&2){let t=e.$implicit,i=ne().planner.activePresetId()===t.id;F(),ut(i?"bg-[#14261c] text-white border-[#14261c] shadow-sm":"bg-white text-[#233d2e] border-[#dce4de] hover:border-[#9ebca8]"),F(),Ke(" ",t.name," ")}}function sP(n,e){if(n&1){let t=ht();O(0,"app-guild-turntable-3d",43),we("zoomPlate",function(r){Me(t);let s=ne();return Ee(s.lightboxSpecies.set(r))}),U()}}function oP(n,e){n&1&&rt(0,"app-guild-canvas")}function aP(n,e){if(n&1){let t=ht();O(0,"div",22)(1,"div",50)(2,"div",51)(3,"span",52),q(4),U(),O(5,"span",53),q(6),U()(),O(7,"p",54),q(8),U()(),O(9,"button",55),we("click",function(){Me(t);let r=ne();return Ee(r.showLibrary.set(!0))}),q(10," Browse All \u2192 "),U()()}if(n&2){let t=e;F(4),Yt(t.name),F(2),Ke(" ",t.site," "),F(2),Yt(t.story)}}function lP(n,e){if(n&1){let t=ht();O(0,"button",56),we("click",function(){Me(t);let r=ne();return Ee(r.planner.activeBrushSpeciesId.set(null))}),q(1," Done "),U()}}function cP(n,e){if(n&1){let t=ht();O(0,"button",57),we("click",function(){Me(t);let r=ne();return Ee(r.selectedLayerFilter.set(null))}),q(1," Show All "),U()}}function uP(n,e){n&1&&(O(0,"span",30),q(1,"Swipe \u2192"),U())}function dP(n,e){if(n&1){let t=ht();O(0,"button",63),we("click",function(){Me(t);let r=ne(2);return Ee(r.selectedLayerFilter.set(null))}),q(1," Reset "),U()}}function fP(n,e){if(n&1){let t=ht();O(0,"button",64),we("click",function(){let r=Me(t).$implicit,s=ne(2);return Ee(s.toggleLayerFilter(r.layer))}),rt(1,"span",65),O(2,"div",66)(3,"span",67),q(4),U(),O(5,"span",68),q(6),U(),O(7,"p",69),q(8),U()()()}if(n&2){let t=e.$implicit,i=ne(2);ut(i.selectedLayerFilter()===t.layer?"bg-[#e6f5ec] border-[#1b6b43]":"bg-white border-[#e5ece7] hover:border-[#b9ccb9]"),F(),ti("background-color",t.color),F(3),On("L",t.layer," ",t.label,""),F(2),Ke("(",t.height,")"),F(2),Yt(t.role)}}function hP(n,e){if(n&1&&(O(0,"div",31)(1,"div",58)(2,"span",59),q(3,"Food Forest Layers (tap to filter)"),U(),ft(4,dP,2,0,"button",60),U(),O(5,"div",61),Mt(6,fP,9,8,"button",62,$x),U()()),n&2){let t=ne();F(4),qe(t.selectedLayerFilter()!==null?4:-1),F(2),Et(t.layerMeta)}}function pP(n,e){if(n&1){let t=ht();Wt(0),O(1,"button",70),we("click",function(){let r=Me(t).$implicit,s=wt(0),o=ne();return Ee(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),O(2,"div",71),rt(3,"img",72),U(),O(4,"span",73),q(5),U(),O(6,"span",74),q(7),U()()}if(n&2){let t=e.$implicit,i=$t(ne().planner.activeBrushSpeciesId()===t.id);F(),ut(i?"bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#e4ebe6]"),F(2),dn("src","assets/side/"+t.id+".png",er)("alt",t.name),F(2),Ke(" ",t.name," "),F(2),On(" L",t.layer," \xB7 ",t.layerLabel," ")}}function mP(n,e){if(n&1){let t=ht();O(0,"button",80),we("click",function(){Me(t);let r=ne(2);return Ee(r.selectedLayerFilter.set(null))}),q(1," Show All "),U()}}function gP(n,e){n&1&&(O(0,"span",77),q(1,"Click to filter"),U())}function yP(n,e){if(n&1){let t=ht();O(0,"button",81),we("click",function(){let r=Me(t).$implicit,s=ne(2);return Ee(s.toggleLayerFilter(r.layer))}),rt(1,"span",65),O(2,"div",66)(3,"div",82)(4,"span",67),q(5),U(),O(6,"span",77),q(7),U()(),O(8,"p",69),q(9),U()()()}if(n&2){let t=e.$implicit,i=ne(2);ut(i.selectedLayerFilter()===t.layer?"bg-[#e6f5ec] border-[#1b6b43]":"bg-white border-[#e5ece7] hover:border-[#b9ccb9]"),F(),ti("background-color",t.color),F(4),On("L",t.layer," ",t.label,""),F(2),Yt(t.height),F(2),Yt(t.role)}}function _P(n,e){if(n&1&&(O(0,"div",38)(1,"div",75)(2,"span",59),q(3,"7 Food Forest Layers"),U(),ft(4,mP,2,0,"button",76)(5,gP,2,0,"span",77),U(),O(6,"div",78),Mt(7,yP,10,8,"button",79,$x),U()()),n&2){let t=ne();F(4),qe(t.selectedLayerFilter()!==null?4:5),F(3),Et(t.layerMeta)}}function vP(n,e){if(n&1){let t=ht();O(0,"button",83),we("click",function(){Me(t);let r=ne();return Ee(r.planner.activeBrushSpeciesId.set(null))}),O(1,"span"),q(2,"\u2715 Cancel Placing"),U(),O(3,"span",84),q(4,"Esc"),U()()}}function xP(n,e){if(n&1){let t=ht();Wt(0),O(1,"button",85),we("click",function(){let r=Me(t).$implicit,s=wt(0),o=ne();return Ee(o.planner.activeBrushSpeciesId.set(s?null:r.id))}),O(2,"div",86),rt(3,"img",87),U(),O(4,"div",88)(5,"div",89)(6,"span",90),q(7),U(),O(8,"span",91),q(9),U()(),O(10,"p",92),q(11),U()()()}if(n&2){let t=e.$implicit,i=$t(ne().planner.activeBrushSpeciesId()===t.id);F(),ut(i?"bg-[#eaf5ee] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#e4ebe6] hover:border-[#b9ccb9]"),F(2),dn("src","assets/botanicals/"+t.id+".jpg",er)("alt",t.name),F(4),Ke(" ",t.name," "),F(),dn("title","Layer "+t.layer+": "+t.layerLabel),F(),On(" L",t.layer," \xB7 ",t.layerLabel," "),F(2),Ke(" ",t.shortNote," ")}}function bP(n,e){if(n&1){let t=ht();O(0,"button",107),we("click",function(){let r=Me(t).$implicit,s=ne(2);return Ee(s.selectedCategory.set(r))}),q(1),U()}if(n&2){let t=e.$implicit,i=ne(2);ut(i.selectedCategory()===t?"bg-[#1b6b43] text-white":"bg-[#f1f5f2] text-[#284533] hover:bg-[#e4ede7]"),F(),Ke(" ",t," ")}}function SP(n,e){if(n&1){let t=ht();O(0,"div",110)(1,"div",66)(2,"p",111),q(3),U(),O(4,"p",112),q(5),U()(),O(6,"div",113)(7,"button",114),we("click",function(){let r=Me(t).$implicit,s=ne(3);return Ee(s.loadSaved(r.id))}),q(8," Load "),U(),O(9,"button",115),we("click",function(){let r=Me(t).$implicit,s=ne(3);return Ee(s.planner.deleteSavedGuild(r.id))}),q(10," \u2715 "),U()()()}if(n&2){let t=e.$implicit,i=ne(3);F(3),Yt(t.name),F(2),On(" ",t.plants.length," plants \xB7 ",i.climateMeta[t.climate].label," ")}}function MP(n,e){if(n&1&&(O(0,"div",104)(1,"h3",108),q(2),U(),O(3,"div",109),Mt(4,SP,11,3,"div",110,ll),U()()),n&2){let t=ne(2);F(2),Ke(" My Saved Guilds (",t.planner.savedGuilds().length,") "),F(2),Et(t.planner.savedGuilds())}}function EP(n,e){if(n&1&&(O(0,"div",122),rt(1,"img",72),U()),n&2){let t=e.$implicit;F(),dn("src","assets/side/"+t+".png",er)("alt",t)}}function wP(n,e){if(n&1){let t=ht();Wt(0),O(1,"button",116),we("click",function(){let r=Me(t).$implicit,s=ne(2);return Ee(s.selectPreset(r))}),O(2,"div",117)(3,"div",24)(4,"span",118),q(5),U(),O(6,"span",112),q(7),U()(),O(8,"h3",119),q(9),U(),O(10,"p",120),q(11),U(),O(12,"p",54),q(13),U()(),O(14,"div",121),Mt(15,EP,2,2,"div",122,tr),U()()}if(n&2){let t=e.$implicit,i=ne(2),r=i.planner.activePresetId()===t.id;F(),ut(r?"bg-[#ecf7f0] border-[#1b6b43] ring-1 ring-[#1b6b43]":"bg-white border-[#dce4de] hover:border-[#9ebca8]"),F(4),Ke(" ",t.category," "),F(2),Ke(" ",t.plants.length," plants "),F(2),Ke(" ",t.name," "),F(2),Yt(t.site),F(2),Ke(" ",t.story," "),F(2),Et(i.uniquePresetSpecies(t))}}function TP(n,e){if(n&1){let t=ht();O(0,"div",93),we("click",function(){Me(t);let r=ne();return Ee(r.showLibrary.set(!1))}),O(1,"div",94),we("click",function(r){return Me(t),Ee(r.stopPropagation())}),O(2,"div",95)(3,"div")(4,"p",26),q(5," Curated Permaculture Guilds "),U(),O(6,"h2",96),q(7," Guild Library & Saved Designs "),U()(),O(8,"button",97),we("click",function(){Me(t);let r=ne();return Ee(r.showLibrary.set(!1))}),q(9," Close "),U()(),O(10,"div",98)(11,"div",99),Mt(12,bP,2,3,"button",100,tr),U(),O(14,"div",82)(15,"input",101,0),we("keydown.enter",function(){Me(t);let r=op(16),s=ne();return Ee(s.saveGuildFromInput(r))}),U(),O(17,"button",102),we("click",function(){Me(t);let r=op(16),s=ne();return Ee(s.saveGuildFromInput(r))}),q(18," Save Current "),U()()(),O(19,"div",103),ft(20,MP,6,1,"div",104),O(21,"div",105),Mt(22,wP,17,7,"button",106,ll),U()()()()}if(n&2){let t=ne();F(12),Et(t.presetCategories),F(8),qe(t.planner.savedGuilds().length>0?20:-1),F(2),Et(t.filteredPresets())}}function CP(n,e){if(n&1){let t=ht();O(0,"div",123),we("click",function(){Me(t);let r=ne();return Ee(r.lightboxSpecies.set(null))}),O(1,"div",124),we("click",function(r){return Me(t),Ee(r.stopPropagation())}),O(2,"div",125)(3,"div")(4,"h3",126),q(5),U(),O(6,"p",127),q(7),U()(),O(8,"button",128),we("click",function(){Me(t);let r=ne();return Ee(r.lightboxSpecies.set(null))}),q(9," Close "),U()(),O(10,"div",129),rt(11,"img",130),U()()()}if(n&2){let t=e;F(5),Yt(t.name),F(2),Yt(t.scientificName),F(4),dn("src","assets/botanicals/"+t.id+".jpg",er)("alt","Botanical plate of "+t.name)}}var kd=class n{planner=tt(Ui);climateMeta=B_;climateZones=["central-eu","maritime","mediterranean"];layerMeta=H_;presets=Bs;presetCategories=["All","Orchard","Small Space","Shade & Edge","Soil & Wildlife"];viewMode=yt("3d");showLayerLegend=yt(!1);showLibrary=yt(!1);selectedCategory=yt("All");selectedLayerFilter=yt(null);shared=yt(!1);lightboxSpecies=yt(null);filteredSpecies=Ft(()=>{let e=this.planner.availableSpecies(),t=this.selectedLayerFilter();return t===null?e:e.filter(i=>i.layer===t)});filteredPresets=Ft(()=>{let e=this.selectedCategory();return e==="All"?this.presets:this.presets.filter(t=>t.category===e)});toggleLayerFilter(e){this.selectedLayerFilter.set(this.selectedLayerFilter()===e?null:e)}selectPreset(e){this.planner.loadPreset(e.id),this.showLibrary.set(!1)}loadSaved(e){this.planner.loadSavedGuild(e),this.showLibrary.set(!1)}saveGuildFromInput(e){let t=e.value.trim();t&&(this.planner.saveCurrentGuild(t),e.value="")}uniquePresetSpecies(e){return Array.from(new Set(e.plants.map(t=>t.speciesId)))}onEscape(){this.lightboxSpecies.set(null),this.showLibrary.set(!1),this.planner.activeBrushSpeciesId.set(null)}onClimateChange(e){let t=e.target.value;this.planner.climate.set(t)}copyShareLink(){let e=this.planner.getShareUrl();navigator.clipboard?.writeText(e).catch(()=>{}),this.shared.set(!0),setTimeout(()=>this.shared.set(!1),2200)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=wr({type:n,selectors:[["app-root"]],hostBindings:function(t,i){t&1&&we("keydown.escape",function(){return i.onEscape()},!1,uc)},decls:76,vars:20,consts:[["saveNameInput",""],[1,"min-h-screen","flex","flex-col"],[1,"bg-white/92","backdrop-blur-md","border-b","border-[#dce4de]","sticky","top-0","z-30"],[1,"max-w-[2200px]","mx-auto","px-3.5","sm:px-6","lg:px-8","py-2.5","flex","flex-wrap","items-center","justify-between","gap-2.5"],[1,"flex","items-center","gap-2.5","sm:gap-3"],[1,"hidden","sm:block","font-mono","text-[9px]","uppercase","tracking-[0.2em]","text-[#1b6b43]","font-semibold","leading-none"],[1,"font-display","text-lg","sm:text-xl","font-extrabold","tracking-tight","text-[#14261c]","leading-tight"],[1,"inline-flex","rounded-xl","bg-[#eaf2ec]","p-0.5","border","border-[#c8dacd]"],["type","button",1,"px-2.5","sm:px-3","py-1","rounded-lg","text-xs","font-semibold","transition-all",3,"click"],[1,"flex","flex-wrap","items-center","gap-1.5","sm:gap-2"],["type","button",1,"px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#1b6b43]","text-white","hover:bg-[#155736]","shadow-sm","transition-colors","flex","items-center","gap-1.5",3,"click"],[1,"font-mono","text-[10px]","px-1.5","py-0.2","rounded-full","bg-white/20"],["aria-label","Climate zone",1,"px-2.5","py-1.5","rounded-xl","text-xs","font-medium","bg-[#f4f7f5]","border","border-[#d6e0d9]","text-[#14261c]","focus:outline-none","focus:border-[#1b6b43]",3,"change","value"],[3,"value"],["type","button","title","Copy a shareable link to this guild layout",1,"px-2.5","sm:px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#f4f7f5]","text-[#14261c]","border","border-[#d6e0d9]","hover:bg-white","transition-colors",3,"click"],["type","button",1,"hidden","sm:inline-flex","px-2.5","py-1.5","rounded-xl","text-xs","font-medium","bg-[#fdf3f3]","text-[#7f2b2b]","border","border-[#f0d0d0]","hover:bg-[#fbe7e7]","transition-colors",3,"click"],[1,"flex-1","max-w-[2200px]","w-full","mx-auto","px-3","sm:px-6","lg:px-8","py-3.5","sm:py-5"],[1,"mb-3.5","flex","items-center","gap-2","overflow-x-auto","pb-1"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold","shrink-0"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-full","text-xs","font-medium","border","transition-all",3,"class"],[1,"grid","grid-cols-1","lg:grid-cols-[290px_minmax(0,1fr)_310px]","xl:grid-cols-[310px_minmax(0,1fr)_330px]","gap-4","lg:gap-6","items-start"],[1,"order-1","lg:order-2","min-w-0","space-y-3"],[1,"studio-panel","px-4","py-3","bg-[#f9fbf8]","border-l-4","border-l-[#1b6b43]","flex","flex-col","sm:flex-row","sm:items-center","justify-between","gap-2"],[1,"lg:hidden","studio-panel","p-3","space-y-2"],[1,"flex","items-center","justify-between","gap-2"],[1,"flex","items-center","gap-2"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#1b6b43]","font-semibold"],["type","button",1,"px-2","py-0.5","rounded-full","text-[10px]","font-semibold","border","transition-colors",3,"click"],["type","button",1,"px-2","py-0.5","rounded-md","bg-[#14261c]","text-white","text-[11px]","font-semibold"],["type","button",1,"text-[11px]","font-semibold","text-[#1b6b43]"],[1,"text-[11px]","text-[#56695d]"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-2.5","space-y-1.5","text-[11px]"],[1,"flex","gap-2","overflow-x-auto","pb-1","snap-x"],["type","button",1,"snap-start","shrink-0","w-24","p-1.5","rounded-xl","border","transition-all","flex","flex-col","items-center","text-center","gap-1",3,"class"],[1,"hidden","lg:block","lg:order-1","min-w-0","studio-panel","p-4","space-y-3"],[1,"flex","items-start","justify-between","gap-2"],[1,"text-xs","text-[#56695d]","mt-0.5"],["type","button","title","Explain the 7 Food Forest Layers (L1\u2013L7)",1,"shrink-0","px-2","py-1","rounded-lg","text-[10px]","font-semibold","border","transition-colors",3,"click"],[1,"rounded-xl","bg-[#f7faf7]","border","border-[#dce6de]","p-2.5","space-y-1.5"],["type","button",1,"w-full","py-2","px-3","rounded-xl","border","text-xs","font-semibold","transition-all","flex","items-center","justify-between","bg-[#14261c]","text-white","border-[#14261c]","hover:bg-[#1f3b2b]"],[1,"space-y-2","max-h-[650px]","overflow-y-auto","pr-1"],["type","button",1,"w-full","text-left","p-2","rounded-xl","border","transition-all","flex","items-center","gap-3",3,"class"],[1,"order-2","lg:order-3","min-w-0"],[3,"zoomPlate"],[1,"border-t","border-[#dce4de]","bg-white/70","py-4","mt-4"],[1,"max-w-[2200px]","mx-auto","px-4","sm:px-8","flex","flex-wrap","items-center","justify-between","gap-2","text-xs","text-[#56695d]"],["href","https://spekachu.github.io/",1,"font-mono","text-[#1b6b43]","hover:underline"],[1,"fixed","inset-0","z-[95]","bg-[#14261c]/75","backdrop-blur-sm","flex","items-center","justify-center","p-3","sm:p-6"],[1,"fixed","inset-0","z-[100]","bg-[#14261c]/80","backdrop-blur-sm","flex","items-center","justify-center","p-4","sm:p-8"],["type","button",1,"shrink-0","px-2.5","py-1","rounded-full","text-xs","font-medium","border","transition-all",3,"click"],[1,"space-y-0.5"],[1,"flex","flex-wrap","items-center","gap-2"],[1,"font-display","font-bold","text-sm","text-[#14261c]"],[1,"font-mono","text-[10px]","px-2","py-0.5","rounded-full","bg-[#e8f4ec]","text-[#145334]"],[1,"text-xs","text-[#4b5f53]","leading-relaxed"],["type","button",1,"shrink-0","self-start","sm:self-center","px-2.5","py-1","rounded-lg","bg-white","border","border-[#d6e0d9]","text-[11px]","font-semibold","text-[#1b6b43]","hover:bg-[#eef5f0]",3,"click"],["type","button",1,"px-2","py-0.5","rounded-md","bg-[#14261c]","text-white","text-[11px]","font-semibold",3,"click"],["type","button",1,"text-[11px]","font-semibold","text-[#1b6b43]",3,"click"],[1,"flex","items-center","justify-between"],[1,"font-semibold","text-[#14261c]"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-1"],["type","button",1,"text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"class"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]",3,"click"],["type","button",1,"text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"click"],[1,"w-2","h-2","rounded-full","mt-1","shrink-0"],[1,"min-w-0"],[1,"font-mono","font-bold","text-[10px]","text-[#14261c]"],[1,"text-[10px]","text-[#56695d]","ml-1"],[1,"text-[10px]","text-[#56695d]","leading-snug"],["type","button",1,"snap-start","shrink-0","w-24","p-1.5","rounded-xl","border","transition-all","flex","flex-col","items-center","text-center","gap-1",3,"click"],[1,"w-12","h-12","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","flex","items-center","justify-center","overflow-hidden"],["loading","lazy",1,"w-full","h-full","object-contain",3,"src","alt"],[1,"font-display","font-bold","text-[11px]","text-[#14261c]","leading-tight","line-clamp-1","w-full"],[1,"font-mono","text-[9px]","text-[#56695d]","truncate","w-full"],[1,"flex","items-center","justify-between","text-[11px]"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]","hover:underline"],[1,"text-[10px]","text-[#56695d]"],[1,"space-y-1"],["type","button",1,"w-full","text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"class"],["type","button",1,"text-[10px]","font-semibold","text-[#1b6b43]","hover:underline",3,"click"],["type","button",1,"w-full","text-left","px-2","py-1","rounded-lg","border","flex","items-start","gap-2","transition-colors",3,"click"],[1,"flex","items-center","gap-1.5"],["type","button",1,"w-full","py-2","px-3","rounded-xl","border","text-xs","font-semibold","transition-all","flex","items-center","justify-between","bg-[#14261c]","text-white","border-[#14261c]","hover:bg-[#1f3b2b]",3,"click"],[1,"font-mono","text-[10px]","opacity-80"],["type","button",1,"w-full","text-left","p-2","rounded-xl","border","transition-all","flex","items-center","gap-3",3,"click"],[1,"w-11","h-14","rounded-lg","bg-[#f5efe2]","border","border-[#e4dac5]","p-0.5","flex","items-center","justify-center","shrink-0","overflow-hidden"],["loading","lazy",1,"w-full","h-full","object-contain","mix-blend-multiply",3,"src","alt"],[1,"min-w-0","flex-1"],[1,"flex","items-center","justify-between","gap-1"],[1,"font-display","font-bold","text-xs","text-[#14261c]","truncate"],[1,"font-mono","text-[10px]","px-1.5","py-0.5","rounded","bg-[#f1f5f2]","text-[#2d4a39]","shrink-0",3,"title"],[1,"text-[11px]","text-[#56695d]","leading-snug","mt-0.5","line-clamp-2"],[1,"fixed","inset-0","z-[95]","bg-[#14261c]/75","backdrop-blur-sm","flex","items-center","justify-center","p-3","sm:p-6",3,"click"],[1,"studio-panel","max-w-4xl","w-full","max-h-[90vh]","flex","flex-col","overflow-hidden",3,"click"],[1,"px-5","py-4","border-b","border-[#dce4de]","bg-[#f8faf8]","flex","items-center","justify-between","gap-3"],[1,"font-display","text-lg","sm:text-xl","font-extrabold","text-[#14261c]"],["type","button",1,"px-3","py-1.5","rounded-xl","bg-[#eaf0ec]","hover:bg-[#dce6df]","text-xs","font-semibold","text-[#14261c]",3,"click"],[1,"px-5","py-3","border-b","border-[#e6ede8]","bg-white","flex","flex-wrap","items-center","justify-between","gap-2"],[1,"flex","flex-wrap","items-center","gap-1.5"],["type","button",1,"px-2.5","py-1","rounded-full","text-xs","font-semibold","transition-colors",3,"class"],["type","text","placeholder","Name current guild...",1,"px-2.5","py-1","rounded-lg","border","border-[#cfdcd3]","text-xs","bg-[#f9fbf9]","focus:outline-none","focus:border-[#1b6b43]","w-40","sm:w-48",3,"keydown.enter"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#14261c]","text-white","text-xs","font-semibold","hover:bg-[#1f3b2b]",3,"click"],[1,"p-5","overflow-y-auto","space-y-5"],[1,"space-y-2"],[1,"grid","grid-cols-1","md:grid-cols-2","gap-3"],["type","button",1,"text-left","rounded-2xl","border","p-4","transition-all","flex","flex-col","justify-between","gap-3","hover:shadow-md",3,"class"],["type","button",1,"px-2.5","py-1","rounded-full","text-xs","font-semibold","transition-colors",3,"click"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#56695d]","font-semibold"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-2.5"],[1,"rounded-xl","border","border-[#d6e2d9]","bg-[#f8fbf9]","p-3","flex","items-center","justify-between","gap-2"],[1,"font-display","font-bold","text-sm","text-[#14261c]","truncate"],[1,"font-mono","text-[10px]","text-[#56695d]"],[1,"flex","items-center","gap-1.5","shrink-0"],["type","button",1,"px-2.5","py-1","rounded-lg","bg-[#1b6b43]","text-white","text-xs","font-semibold",3,"click"],["type","button",1,"px-2","py-1","rounded-lg","bg-[#fceaea]","text-[#9b2626]","text-xs","font-semibold",3,"click"],["type","button",1,"text-left","rounded-2xl","border","p-4","transition-all","flex","flex-col","justify-between","gap-3","hover:shadow-md",3,"click"],[1,"space-y-1.5"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded-full","bg-[#eef4f0]","text-[#1b6b43]","font-semibold"],[1,"font-display","font-bold","text-base","text-[#14261c]"],[1,"font-mono","text-[10px]","text-[#4c6155]"],[1,"flex","items-center","gap-1","pt-2","border-t","border-[#e8efe9]","overflow-hidden"],[1,"w-8","h-8","rounded-lg","bg-[#f5efe2]","border","border-[#e5dbc7]","p-0.5","shrink-0"],[1,"fixed","inset-0","z-[100]","bg-[#14261c]/80","backdrop-blur-sm","flex","items-center","justify-center","p-4","sm:p-8",3,"click"],[1,"studio-panel","max-w-2xl","w-full","p-5","sm:p-6","flex","flex-col","items-center","gap-4","max-h-[92vh]",3,"click"],[1,"w-full","flex","items-center","justify-between","gap-4"],[1,"font-display","text-xl","font-bold","text-[#14261c]"],[1,"italic","text-xs","text-[#56695d]"],["type","button",1,"px-3","py-1.5","rounded-xl","bg-[#eef3ef]","hover:bg-[#dfe8e1]","text-xs","font-semibold","text-[#14261c]",3,"click"],[1,"overflow-y-auto","w-full","flex","justify-center","bg-[#f5efe2]","rounded-xl","p-4","border","border-[#e4dac5]"],[1,"max-h-[72vh]","w-auto","object-contain","mix-blend-multiply",3,"src","alt"]],template:function(t,i){if(t&1&&(O(0,"div",1)(1,"header",2)(2,"div",3)(3,"div",4)(4,"div")(5,"p",5),q(6," Permaculture Guild Studio "),U(),O(7,"h1",6),q(8," GuildCraft "),U()(),O(9,"div",7)(10,"button",8),we("click",function(){return i.viewMode.set("3d")}),q(11," 3D Turntable "),U(),O(12,"button",8),we("click",function(){return i.viewMode.set("2d")}),q(13," 2D Map "),U()()(),O(14,"div",9)(15,"button",10),we("click",function(){return i.showLibrary.set(!0)}),O(16,"span"),q(17,"Guild Library"),U(),O(18,"span",11),q(19),U()(),O(20,"select",12),we("change",function(s){return i.onClimateChange(s)}),Mt(21,iP,2,3,"option",13,tr),U(),O(23,"button",14),we("click",function(){return i.copyShareLink()}),q(24),U(),O(25,"button",15),we("click",function(){return i.planner.loadPreset("blank")}),q(26," Clear "),U()()()(),O(27,"main",16)(28,"div",17)(29,"span",18),q(30," Quick Spin: "),U(),Mt(31,rP,3,3,"button",19,ll),U(),O(33,"div",20)(34,"section",21),ft(35,sP,1,0,"app-guild-turntable-3d")(36,oP,1,0,"app-guild-canvas")(37,aP,11,3,"div",22),O(38,"div",23)(39,"div",24)(40,"div",25)(41,"span",26),q(42," Tap a Plant to Place "),U(),O(43,"button",27),we("click",function(){return i.showLayerLegend.set(!i.showLayerLegend())}),q(44," ? 7 Layers "),U()(),ft(45,lP,2,0,"button",28)(46,cP,2,0,"button",29)(47,uP,2,0,"span",30),U(),ft(48,hP,8,1,"div",31),O(49,"div",32),Mt(50,pP,8,8,"button",33,ll),U()()(),O(52,"aside",34)(53,"div",35)(54,"div")(55,"p",26),q(56),U(),O(57,"p",36),q(58," Click any plant to place it on the bed (hold Shift for multiples). "),U()(),O(59,"button",37),we("click",function(){return i.showLayerLegend.set(!i.showLayerLegend())}),q(60," ? 7 Layers "),U()(),ft(61,_P,9,1,"div",38)(62,vP,5,0,"button",39),O(63,"div",40),Mt(64,xP,12,10,"button",41,ll),U()(),O(66,"aside",42)(67,"app-guild-analytics",43),we("zoomPlate",function(s){return i.lightboxSpecies.set(s)}),U()()()(),O(68,"footer",44)(69,"div",45)(70,"span"),q(71," GuildCraft \xB7 Auto-saved locally. Vintage botanical plates: Public Domain via Wikimedia Commons & original watercolors. "),U(),O(72,"a",46),q(73," Built by Spencer Johnson \u2192 "),U()()(),ft(74,TP,24,1,"div",47)(75,CP,12,4,"div",48),U()),t&2){let r,s;F(10),ut(i.viewMode()==="3d"?"bg-[#1b6b43] text-white shadow-sm":"text-[#1e3a2b] hover:bg-white/70"),F(2),ut(i.viewMode()==="2d"?"bg-[#14261c] text-white shadow-sm":"text-[#1e3a2b] hover:bg-white/70"),F(7),Ke(" ",i.presets.length," "),F(),dn("value",i.planner.climate()),F(),Et(i.climateZones),F(3),Ke(" ",i.shared()?"\u2713 Link Copied":"Share Link"," "),F(7),Et(i.presets),F(4),qe(i.viewMode()==="3d"?35:36),F(2),qe((r=i.planner.activePreset())?37:-1,r),F(6),ut(i.showLayerLegend()?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f4f7f5] text-[#284533] border-[#d3e0d7]"),F(2),qe(i.planner.activeBrushSpeciesId()?45:i.selectedLayerFilter()!==null?46:47),F(3),qe(i.showLayerLegend()?48:-1),F(2),Et(i.filteredSpecies()),F(6),Ke(" Plant Palette (",i.filteredSpecies().length,") "),F(3),ut(i.showLayerLegend()?"bg-[#1b6b43] text-white border-[#1b6b43]":"bg-[#f4f7f5] text-[#284533] border-[#d3e0d7] hover:bg-white"),F(2),qe(i.showLayerLegend()?61:-1),F(),qe(i.planner.activeBrushSpeciesId()?62:-1),F(2),Et(i.filteredSpecies()),F(10),qe(i.showLibrary()?74:-1),F(),qe((s=i.lightboxSpecies())?75:-1,s)}},dependencies:[ki,Dc,Fd,Od],encapsulation:2})};yp(kd,{providers:[w_()]}).catch(n=>console.error(n));
