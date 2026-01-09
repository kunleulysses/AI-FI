var HS=Object.defineProperty;var GS=(n,e,t)=>e in n?HS(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var P=(n,e,t)=>GS(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function t(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=t(a);fetch(a.href,s)}})();var fo=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Wx(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var qx={exports:{}},zu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var VS=Symbol.for("react.transitional.element"),kS=Symbol.for("react.fragment");function Yx(n,e,t){var i=null;if(t!==void 0&&(i=""+t),e.key!==void 0&&(i=""+e.key),"key"in e){t={};for(var a in e)a!=="key"&&(t[a]=e[a])}else t=e;return e=t.ref,{$$typeof:VS,type:n,key:i,ref:e!==void 0?e:null,props:t}}zu.Fragment=kS;zu.jsx=Yx;zu.jsxs=Yx;qx.exports=zu;var X=qx.exports,jx={exports:{}},Fe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vp=Symbol.for("react.transitional.element"),XS=Symbol.for("react.portal"),WS=Symbol.for("react.fragment"),qS=Symbol.for("react.strict_mode"),YS=Symbol.for("react.profiler"),jS=Symbol.for("react.consumer"),ZS=Symbol.for("react.context"),QS=Symbol.for("react.forward_ref"),KS=Symbol.for("react.suspense"),JS=Symbol.for("react.memo"),Zx=Symbol.for("react.lazy"),$S=Symbol.for("react.activity"),Zm=Symbol.iterator;function eb(n){return n===null||typeof n!="object"?null:(n=Zm&&n[Zm]||n["@@iterator"],typeof n=="function"?n:null)}var Qx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Kx=Object.assign,Jx={};function Jr(n,e,t){this.props=n,this.context=e,this.refs=Jx,this.updater=t||Qx}Jr.prototype.isReactComponent={};Jr.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Jr.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function $x(){}$x.prototype=Jr.prototype;function yp(n,e,t){this.props=n,this.context=e,this.refs=Jx,this.updater=t||Qx}var Sp=yp.prototype=new $x;Sp.constructor=yp;Kx(Sp,Jr.prototype);Sp.isPureReactComponent=!0;var Qm=Array.isArray;function Rh(){}var Ct={H:null,A:null,T:null,S:null},e_=Object.prototype.hasOwnProperty;function bp(n,e,t){var i=t.ref;return{$$typeof:vp,type:n,key:e,ref:i!==void 0?i:null,props:t}}function tb(n,e){return bp(n.type,e,n.props)}function Mp(n){return typeof n=="object"&&n!==null&&n.$$typeof===vp}function nb(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Km=/\/+/g;function ff(n,e){return typeof n=="object"&&n!==null&&n.key!=null?nb(""+n.key):e.toString(36)}function ib(n){switch(n.status){case"fulfilled":return n.value;case"rejected":throw n.reason;default:switch(typeof n.status=="string"?n.then(Rh,Rh):(n.status="pending",n.then(function(e){n.status==="pending"&&(n.status="fulfilled",n.value=e)},function(e){n.status==="pending"&&(n.status="rejected",n.reason=e)})),n.status){case"fulfilled":return n.value;case"rejected":throw n.reason}}throw n}function lr(n,e,t,i,a){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var r=!1;if(n===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(n.$$typeof){case vp:case XS:r=!0;break;case Zx:return r=n._init,lr(r(n._payload),e,t,i,a)}}if(r)return a=a(n),r=i===""?"."+ff(n,0):i,Qm(a)?(t="",r!=null&&(t=r.replace(Km,"$&/")+"/"),lr(a,e,t,"",function(h){return h})):a!=null&&(Mp(a)&&(a=tb(a,t+(a.key==null||n&&n.key===a.key?"":(""+a.key).replace(Km,"$&/")+"/")+r)),e.push(a)),1;r=0;var l=i===""?".":i+":";if(Qm(n))for(var u=0;u<n.length;u++)i=n[u],s=l+ff(i,u),r+=lr(i,e,t,s,a);else if(u=eb(n),typeof u=="function")for(n=u.call(n),u=0;!(i=n.next()).done;)i=i.value,s=l+ff(i,u++),r+=lr(i,e,t,s,a);else if(s==="object"){if(typeof n.then=="function")return lr(ib(n),e,t,i,a);throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Hl(n,e,t){if(n==null)return n;var i=[],a=0;return lr(n,i,"","",function(s){return e.call(t,s,a++)}),i}function ab(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Jm=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},sb={map:Hl,forEach:function(n,e,t){Hl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Hl(n,function(){e++}),e},toArray:function(n){return Hl(n,function(e){return e})||[]},only:function(n){if(!Mp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};Fe.Activity=$S;Fe.Children=sb;Fe.Component=Jr;Fe.Fragment=WS;Fe.Profiler=YS;Fe.PureComponent=yp;Fe.StrictMode=qS;Fe.Suspense=KS;Fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ct;Fe.__COMPILER_RUNTIME={__proto__:null,c:function(n){return Ct.H.useMemoCache(n)}};Fe.cache=function(n){return function(){return n.apply(null,arguments)}};Fe.cacheSignal=function(){return null};Fe.cloneElement=function(n,e,t){if(n==null)throw Error("The argument must be a React element, but you passed "+n+".");var i=Kx({},n.props),a=n.key;if(e!=null)for(s in e.key!==void 0&&(a=""+e.key),e)!e_.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(i[s]=e[s]);var s=arguments.length-2;if(s===1)i.children=t;else if(1<s){for(var r=Array(s),l=0;l<s;l++)r[l]=arguments[l+2];i.children=r}return bp(n.type,a,i)};Fe.createContext=function(n){return n={$$typeof:ZS,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null},n.Provider=n,n.Consumer={$$typeof:jS,_context:n},n};Fe.createElement=function(n,e,t){var i,a={},s=null;if(e!=null)for(i in e.key!==void 0&&(s=""+e.key),e)e_.call(e,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=e[i]);var r=arguments.length-2;if(r===1)a.children=t;else if(1<r){for(var l=Array(r),u=0;u<r;u++)l[u]=arguments[u+2];a.children=l}if(n&&n.defaultProps)for(i in r=n.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return bp(n,s,a)};Fe.createRef=function(){return{current:null}};Fe.forwardRef=function(n){return{$$typeof:QS,render:n}};Fe.isValidElement=Mp;Fe.lazy=function(n){return{$$typeof:Zx,_payload:{_status:-1,_result:n},_init:ab}};Fe.memo=function(n,e){return{$$typeof:JS,type:n,compare:e===void 0?null:e}};Fe.startTransition=function(n){var e=Ct.T,t={};Ct.T=t;try{var i=n(),a=Ct.S;a!==null&&a(t,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Rh,Jm)}catch(s){Jm(s)}finally{e!==null&&t.types!==null&&(e.types=t.types),Ct.T=e}};Fe.unstable_useCacheRefresh=function(){return Ct.H.useCacheRefresh()};Fe.use=function(n){return Ct.H.use(n)};Fe.useActionState=function(n,e,t){return Ct.H.useActionState(n,e,t)};Fe.useCallback=function(n,e){return Ct.H.useCallback(n,e)};Fe.useContext=function(n){return Ct.H.useContext(n)};Fe.useDebugValue=function(){};Fe.useDeferredValue=function(n,e){return Ct.H.useDeferredValue(n,e)};Fe.useEffect=function(n,e){return Ct.H.useEffect(n,e)};Fe.useEffectEvent=function(n){return Ct.H.useEffectEvent(n)};Fe.useId=function(){return Ct.H.useId()};Fe.useImperativeHandle=function(n,e,t){return Ct.H.useImperativeHandle(n,e,t)};Fe.useInsertionEffect=function(n,e){return Ct.H.useInsertionEffect(n,e)};Fe.useLayoutEffect=function(n,e){return Ct.H.useLayoutEffect(n,e)};Fe.useMemo=function(n,e){return Ct.H.useMemo(n,e)};Fe.useOptimistic=function(n,e){return Ct.H.useOptimistic(n,e)};Fe.useReducer=function(n,e,t){return Ct.H.useReducer(n,e,t)};Fe.useRef=function(n){return Ct.H.useRef(n)};Fe.useState=function(n){return Ct.H.useState(n)};Fe.useSyncExternalStore=function(n,e,t){return Ct.H.useSyncExternalStore(n,e,t)};Fe.useTransition=function(){return Ct.H.useTransition()};Fe.version="19.2.0";jx.exports=Fe;var et=jx.exports;const rb=Wx(et);var t_={exports:{}},Bu={},n_={exports:{}},i_={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(O,j){var F=O.length;O.push(j);e:for(;0<F;){var $=F-1>>>1,ie=O[$];if(0<a(ie,j))O[$]=j,O[F]=ie,F=$;else break e}}function t(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var j=O[0],F=O.pop();if(F!==j){O[0]=F;e:for(var $=0,ie=O.length,be=ie>>>1;$<be;){var Xe=2*($+1)-1,st=O[Xe],it=Xe+1,ot=O[it];if(0>a(st,F))it<ie&&0>a(ot,st)?(O[$]=ot,O[it]=F,$=it):(O[$]=st,O[Xe]=F,$=Xe);else if(it<ie&&0>a(ot,F))O[$]=ot,O[it]=F,$=it;else break e}}return j}function a(O,j){var F=O.sortIndex-j.sortIndex;return F!==0?F:O.id-j.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var r=Date,l=r.now();n.unstable_now=function(){return r.now()-l}}var u=[],h=[],p=1,o=null,c=3,f=!1,m=!1,_=!1,g=!1,d=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;function y(O){for(var j=t(h);j!==null;){if(j.callback===null)i(h);else if(j.startTime<=O)i(h),j.sortIndex=j.expirationTime,e(u,j);else break;j=t(h)}}function w(O){if(_=!1,y(O),!m)if(t(u)!==null)m=!0,T||(T=!0,I());else{var j=t(h);j!==null&&Y(w,j.startTime-O)}}var T=!1,A=-1,R=5,S=-1;function b(){return g?!0:!(n.unstable_now()-S<R)}function D(){if(g=!1,T){var O=n.unstable_now();S=O;var j=!0;try{e:{m=!1,_&&(_=!1,x(A),A=-1),f=!0;var F=c;try{t:{for(y(O),o=t(u);o!==null&&!(o.expirationTime>O&&b());){var $=o.callback;if(typeof $=="function"){o.callback=null,c=o.priorityLevel;var ie=$(o.expirationTime<=O);if(O=n.unstable_now(),typeof ie=="function"){o.callback=ie,y(O),j=!0;break t}o===t(u)&&i(u),y(O)}else i(u);o=t(u)}if(o!==null)j=!0;else{var be=t(h);be!==null&&Y(w,be.startTime-O),j=!1}}break e}finally{o=null,c=F,f=!1}j=void 0}}finally{j?I():T=!1}}}var I;if(typeof v=="function")I=function(){v(D)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,W=G.port2;G.port1.onmessage=D,I=function(){W.postMessage(null)}}else I=function(){d(D,0)};function Y(O,j){A=d(function(){O(n.unstable_now())},j)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(O){O.callback=null},n.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<O?Math.floor(1e3/O):5},n.unstable_getCurrentPriorityLevel=function(){return c},n.unstable_next=function(O){switch(c){case 1:case 2:case 3:var j=3;break;default:j=c}var F=c;c=j;try{return O()}finally{c=F}},n.unstable_requestPaint=function(){g=!0},n.unstable_runWithPriority=function(O,j){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var F=c;c=O;try{return j()}finally{c=F}},n.unstable_scheduleCallback=function(O,j,F){var $=n.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?$+F:$):F=$,O){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=F+ie,O={id:p++,callback:j,priorityLevel:O,startTime:F,expirationTime:ie,sortIndex:-1},F>$?(O.sortIndex=F,e(h,O),t(u)===null&&O===t(h)&&(_?(x(A),A=-1):_=!0,Y(w,F-$))):(O.sortIndex=ie,e(u,O),m||f||(m=!0,T||(T=!0,I()))),O},n.unstable_shouldYield=b,n.unstable_wrapCallback=function(O){var j=c;return function(){var F=c;c=j;try{return O.apply(this,arguments)}finally{c=F}}}})(i_);n_.exports=i_;var ob=n_.exports,a_={exports:{}},Mn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lb=et;function s_(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function pa(){}var Sn={d:{f:pa,r:function(){throw Error(s_(522))},D:pa,C:pa,L:pa,m:pa,X:pa,S:pa,M:pa},p:0,findDOMNode:null},cb=Symbol.for("react.portal");function ub(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:cb,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}var zo=lb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Fu(n,e){if(n==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Mn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Sn;Mn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(s_(299));return ub(n,e,null,t)};Mn.flushSync=function(n){var e=zo.T,t=Sn.p;try{if(zo.T=null,Sn.p=2,n)return n()}finally{zo.T=e,Sn.p=t,Sn.d.f()}};Mn.preconnect=function(n,e){typeof n=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Sn.d.C(n,e))};Mn.prefetchDNS=function(n){typeof n=="string"&&Sn.d.D(n)};Mn.preinit=function(n,e){if(typeof n=="string"&&e&&typeof e.as=="string"){var t=e.as,i=Fu(t,e.crossOrigin),a=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;t==="style"?Sn.d.S(n,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):t==="script"&&Sn.d.X(n,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Mn.preinitModule=function(n,e){if(typeof n=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var t=Fu(e.as,e.crossOrigin);Sn.d.M(n,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Sn.d.M(n)};Mn.preload=function(n,e){if(typeof n=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var t=e.as,i=Fu(t,e.crossOrigin);Sn.d.L(n,t,{crossOrigin:i,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Mn.preloadModule=function(n,e){if(typeof n=="string")if(e){var t=Fu(e.as,e.crossOrigin);Sn.d.m(n,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Sn.d.m(n)};Mn.requestFormReset=function(n){Sn.d.r(n)};Mn.unstable_batchedUpdates=function(n,e){return n(e)};Mn.useFormState=function(n,e,t){return zo.H.useFormState(n,e,t)};Mn.useFormStatus=function(){return zo.H.useHostTransitionStatus()};Mn.version="19.2.0";function r_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r_)}catch(n){console.error(n)}}r_(),a_.exports=Mn;var fb=a_.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kt=ob,o_=et,hb=fb;function Z(n){var e="https://react.dev/errors/"+n;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l_(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Tl(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function c_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function u_(n){if(n.tag===31){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function $m(n){if(Tl(n)!==n)throw Error(Z(188))}function db(n){var e=n.alternate;if(!e){if(e=Tl(n),e===null)throw Error(Z(188));return e!==n?null:n}for(var t=n,i=e;;){var a=t.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){t=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===t)return $m(a),n;if(s===i)return $m(a),e;s=s.sibling}throw Error(Z(188))}if(t.return!==i.return)t=a,i=s;else{for(var r=!1,l=a.child;l;){if(l===t){r=!0,t=a,i=s;break}if(l===i){r=!0,i=a,t=s;break}l=l.sibling}if(!r){for(l=s.child;l;){if(l===t){r=!0,t=s,i=a;break}if(l===i){r=!0,i=s,t=a;break}l=l.sibling}if(!r)throw Error(Z(189))}}if(t.alternate!==i)throw Error(Z(190))}if(t.tag!==3)throw Error(Z(188));return t.stateNode.current===t?n:e}function f_(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n;for(n=n.child;n!==null;){if(e=f_(n),e!==null)return e;n=n.sibling}return null}var Rt=Object.assign,pb=Symbol.for("react.element"),Gl=Symbol.for("react.transitional.element"),Uo=Symbol.for("react.portal"),hr=Symbol.for("react.fragment"),h_=Symbol.for("react.strict_mode"),Dh=Symbol.for("react.profiler"),d_=Symbol.for("react.consumer"),Ki=Symbol.for("react.context"),Tp=Symbol.for("react.forward_ref"),Uh=Symbol.for("react.suspense"),Lh=Symbol.for("react.suspense_list"),Ep=Symbol.for("react.memo"),Sa=Symbol.for("react.lazy"),Nh=Symbol.for("react.activity"),mb=Symbol.for("react.memo_cache_sentinel"),e0=Symbol.iterator;function ho(n){return n===null||typeof n!="object"?null:(n=e0&&n[e0]||n["@@iterator"],typeof n=="function"?n:null)}var gb=Symbol.for("react.client.reference");function Oh(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===gb?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case hr:return"Fragment";case Dh:return"Profiler";case h_:return"StrictMode";case Uh:return"Suspense";case Lh:return"SuspenseList";case Nh:return"Activity"}if(typeof n=="object")switch(n.$$typeof){case Uo:return"Portal";case Ki:return n.displayName||"Context";case d_:return(n._context.displayName||"Context")+".Consumer";case Tp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Ep:return e=n.displayName||null,e!==null?e:Oh(n.type)||"Memo";case Sa:e=n._payload,n=n._init;try{return Oh(n(e))}catch{}}return null}var Lo=Array.isArray,Ne=o_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ct=hb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ss={pending:!1,data:null,method:null,action:null},Ph=[],dr=-1;function Pi(n){return{current:n}}function sn(n){0>dr||(n.current=Ph[dr],Ph[dr]=null,dr--)}function Tt(n,e){dr++,Ph[dr]=n.current,n.current=e}var Di=Pi(null),el=Pi(null),Oa=Pi(null),eu=Pi(null);function tu(n,e){switch(Tt(Oa,e),Tt(el,n),Tt(Di,null),e.nodeType){case 9:case 11:n=(n=e.documentElement)&&(n=n.namespaceURI)?rg(n):0;break;default:if(n=e.tagName,e=e.namespaceURI)e=rg(e),n=Ny(e,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}sn(Di),Tt(Di,n)}function Or(){sn(Di),sn(el),sn(Oa)}function Ih(n){n.memoizedState!==null&&Tt(eu,n);var e=Di.current,t=Ny(e,n.type);e!==t&&(Tt(el,n),Tt(Di,t))}function nu(n){el.current===n&&(sn(Di),sn(el)),eu.current===n&&(sn(eu),fl._currentValue=Ss)}var hf,t0;function cs(n){if(hf===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);hf=e&&e[1]||"",t0=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+hf+n+t0}var df=!1;function pf(n,e){if(!n||df)return"";df=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var o=function(){throw Error()};if(Object.defineProperty(o.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(o,[])}catch(f){var c=f}Reflect.construct(n,[],o)}else{try{o.call()}catch(f){c=f}n.call(o.prototype)}}else{try{throw Error()}catch(f){c=f}(o=n())&&typeof o.catch=="function"&&o.catch(function(){})}}catch(f){if(f&&c&&typeof f.stack=="string")return[f.stack,c.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],l=s[1];if(r&&l){var u=r.split(`
`),h=l.split(`
`);for(a=i=0;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;for(;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;if(i===u.length||a===h.length)for(i=u.length-1,a=h.length-1;1<=i&&0<=a&&u[i]!==h[a];)a--;for(;1<=i&&0<=a;i--,a--)if(u[i]!==h[a]){if(i!==1||a!==1)do if(i--,a--,0>a||u[i]!==h[a]){var p=`
`+u[i].replace(" at new "," at ");return n.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",n.displayName)),p}while(1<=i&&0<=a);break}}}finally{df=!1,Error.prepareStackTrace=t}return(t=n?n.displayName||n.name:"")?cs(t):""}function xb(n,e){switch(n.tag){case 26:case 27:case 5:return cs(n.type);case 16:return cs("Lazy");case 13:return n.child!==e&&e!==null?cs("Suspense Fallback"):cs("Suspense");case 19:return cs("SuspenseList");case 0:case 15:return pf(n.type,!1);case 11:return pf(n.type.render,!1);case 1:return pf(n.type,!0);case 31:return cs("Activity");default:return""}}function n0(n){try{var e="",t=null;do e+=xb(n,t),t=n,n=n.return;while(n);return e}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var zh=Object.prototype.hasOwnProperty,Ap=Kt.unstable_scheduleCallback,mf=Kt.unstable_cancelCallback,_b=Kt.unstable_shouldYield,vb=Kt.unstable_requestPaint,Xn=Kt.unstable_now,yb=Kt.unstable_getCurrentPriorityLevel,p_=Kt.unstable_ImmediatePriority,m_=Kt.unstable_UserBlockingPriority,iu=Kt.unstable_NormalPriority,Sb=Kt.unstable_LowPriority,g_=Kt.unstable_IdlePriority,bb=Kt.log,Mb=Kt.unstable_setDisableYieldValue,El=null,Wn=null;function Ca(n){if(typeof bb=="function"&&Mb(n),Wn&&typeof Wn.setStrictMode=="function")try{Wn.setStrictMode(El,n)}catch{}}var qn=Math.clz32?Math.clz32:Ab,Tb=Math.log,Eb=Math.LN2;function Ab(n){return n>>>=0,n===0?32:31-(Tb(n)/Eb|0)|0}var Vl=256,kl=262144,Xl=4194304;function us(n){var e=n&42;if(e!==0)return e;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&261888;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function Hu(n,e,t){var i=n.pendingLanes;if(i===0)return 0;var a=0,s=n.suspendedLanes,r=n.pingedLanes;n=n.warmLanes;var l=i&134217727;return l!==0?(i=l&~s,i!==0?a=us(i):(r&=l,r!==0?a=us(r):t||(t=l&~n,t!==0&&(a=us(t))))):(l=i&~s,l!==0?a=us(l):r!==0?a=us(r):t||(t=i&~n,t!==0&&(a=us(t)))),a===0?0:e!==0&&e!==a&&!(e&s)&&(s=a&-a,t=e&-e,s>=t||s===32&&(t&4194048)!==0)?e:a}function Al(n,e){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&e)===0}function wb(n,e){switch(n){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function x_(){var n=Xl;return Xl<<=1,!(Xl&62914560)&&(Xl=4194304),n}function gf(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function wl(n,e){n.pendingLanes|=e,e!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function Cb(n,e,t,i,a,s){var r=n.pendingLanes;n.pendingLanes=t,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=t,n.entangledLanes&=t,n.errorRecoveryDisabledLanes&=t,n.shellSuspendCounter=0;var l=n.entanglements,u=n.expirationTimes,h=n.hiddenUpdates;for(t=r&~t;0<t;){var p=31-qn(t),o=1<<p;l[p]=0,u[p]=-1;var c=h[p];if(c!==null)for(h[p]=null,p=0;p<c.length;p++){var f=c[p];f!==null&&(f.lane&=-536870913)}t&=~o}i!==0&&__(n,i,0),s!==0&&a===0&&n.tag!==0&&(n.suspendedLanes|=s&~(r&~e))}function __(n,e,t){n.pendingLanes|=e,n.suspendedLanes&=~e;var i=31-qn(e);n.entangledLanes|=e,n.entanglements[i]=n.entanglements[i]|1073741824|t&261930}function v_(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-qn(t),a=1<<i;a&e|n[i]&e&&(n[i]|=e),t&=~a}}function y_(n,e){var t=e&-e;return t=t&42?1:wp(t),t&(n.suspendedLanes|e)?0:t}function wp(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function Cp(n){return n&=-n,2<n?8<n?n&134217727?32:268435456:8:2}function S_(){var n=ct.p;return n!==0?n:(n=window.event,n===void 0?32:Xy(n.type))}function i0(n,e){var t=ct.p;try{return ct.p=n,e()}finally{ct.p=t}}var Qa=Math.random().toString(36).slice(2),cn="__reactFiber$"+Qa,On="__reactProps$"+Qa,$r="__reactContainer$"+Qa,Bh="__reactEvents$"+Qa,Rb="__reactListeners$"+Qa,Db="__reactHandles$"+Qa,a0="__reactResources$"+Qa,Cl="__reactMarker$"+Qa;function Rp(n){delete n[cn],delete n[On],delete n[Bh],delete n[Rb],delete n[Db]}function pr(n){var e=n[cn];if(e)return e;for(var t=n.parentNode;t;){if(e=t[$r]||t[cn]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=fg(n);n!==null;){if(t=n[cn])return t;n=fg(n)}return e}n=t,t=n.parentNode}return null}function eo(n){if(n=n[cn]||n[$r]){var e=n.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return n}return null}function No(n){var e=n.tag;if(e===5||e===26||e===27||e===6)return n.stateNode;throw Error(Z(33))}function Tr(n){var e=n[a0];return e||(e=n[a0]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function nn(n){n[Cl]=!0}var b_=new Set,M_={};function Ls(n,e){Pr(n,e),Pr(n+"Capture",e)}function Pr(n,e){for(M_[n]=e,n=0;n<e.length;n++)b_.add(e[n])}var Ub=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),s0={},r0={};function Lb(n){return zh.call(r0,n)?!0:zh.call(s0,n)?!1:Ub.test(n)?r0[n]=!0:(s0[n]=!0,!1)}function Nc(n,e,t){if(Lb(e))if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":n.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){n.removeAttribute(e);return}}n.setAttribute(e,""+t)}}function Wl(n,e,t){if(t===null)n.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttribute(e,""+t)}}function zi(n,e,t,i){if(i===null)n.removeAttribute(t);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttributeNS(e,t,""+i)}}function ti(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function T_(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Nb(n,e,t){var i=Object.getOwnPropertyDescriptor(n.constructor.prototype,e);if(!n.hasOwnProperty(e)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return a.call(this)},set:function(r){t=""+r,s.call(this,r)}}),Object.defineProperty(n,e,{enumerable:i.enumerable}),{getValue:function(){return t},setValue:function(r){t=""+r},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Fh(n){if(!n._valueTracker){var e=T_(n)?"checked":"value";n._valueTracker=Nb(n,e,""+n[e])}}function E_(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=T_(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function au(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}var Ob=/[\n"\\]/g;function si(n){return n.replace(Ob,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Hh(n,e,t,i,a,s,r,l){n.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?n.type=r:n.removeAttribute("type"),e!=null?r==="number"?(e===0&&n.value===""||n.value!=e)&&(n.value=""+ti(e)):n.value!==""+ti(e)&&(n.value=""+ti(e)):r!=="submit"&&r!=="reset"||n.removeAttribute("value"),e!=null?Gh(n,r,ti(e)):t!=null?Gh(n,r,ti(t)):i!=null&&n.removeAttribute("value"),a==null&&s!=null&&(n.defaultChecked=!!s),a!=null&&(n.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?n.name=""+ti(l):n.removeAttribute("name")}function A_(n,e,t,i,a,s,r,l){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(n.type=s),e!=null||t!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Fh(n);return}t=t!=null?""+ti(t):"",e=e!=null?""+ti(e):t,l||e===n.value||(n.value=e),n.defaultValue=e}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,n.checked=l?n.checked:!!i,n.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(n.name=r),Fh(n)}function Gh(n,e,t){e==="number"&&au(n.ownerDocument)===n||n.defaultValue===""+t||(n.defaultValue=""+t)}function Er(n,e,t,i){if(n=n.options,e){e={};for(var a=0;a<t.length;a++)e["$"+t[a]]=!0;for(t=0;t<n.length;t++)a=e.hasOwnProperty("$"+n[t].value),n[t].selected!==a&&(n[t].selected=a),a&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ti(t),e=null,a=0;a<n.length;a++){if(n[a].value===t){n[a].selected=!0,i&&(n[a].defaultSelected=!0);return}e!==null||n[a].disabled||(e=n[a])}e!==null&&(e.selected=!0)}}function w_(n,e,t){if(e!=null&&(e=""+ti(e),e!==n.value&&(n.value=e),t==null)){n.defaultValue!==e&&(n.defaultValue=e);return}n.defaultValue=t!=null?""+ti(t):""}function C_(n,e,t,i){if(e==null){if(i!=null){if(t!=null)throw Error(Z(92));if(Lo(i)){if(1<i.length)throw Error(Z(93));i=i[0]}t=i}t==null&&(t=""),e=t}t=ti(e),n.defaultValue=t,i=n.textContent,i===t&&i!==""&&i!==null&&(n.value=i),Fh(n)}function Ir(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Pb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function o0(n,e,t){var i=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?i?n.setProperty(e,""):e==="float"?n.cssFloat="":n[e]="":i?n.setProperty(e,t):typeof t!="number"||t===0||Pb.has(e)?e==="float"?n.cssFloat=t:n[e]=(""+t).trim():n[e]=t+"px"}function R_(n,e,t){if(e!=null&&typeof e!="object")throw Error(Z(62));if(n=n.style,t!=null){for(var i in t)!t.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?n.setProperty(i,""):i==="float"?n.cssFloat="":n[i]="");for(var a in e)i=e[a],e.hasOwnProperty(a)&&t[a]!==i&&o0(n,a,i)}else for(var s in e)e.hasOwnProperty(s)&&o0(n,s,e[s])}function Dp(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ib=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Oc(n){return zb.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function Ji(){}var Vh=null;function Up(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var mr=null,Ar=null;function l0(n){var e=eo(n);if(e&&(n=e.stateNode)){var t=n[On]||null;e:switch(n=e.stateNode,e.type){case"input":if(Hh(n,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+si(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var a=i[On]||null;if(!a)throw Error(Z(90));Hh(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<t.length;e++)i=t[e],i.form===n.form&&E_(i)}break e;case"textarea":w_(n,t.value,t.defaultValue);break e;case"select":e=t.value,e!=null&&Er(n,!!t.multiple,e,!1)}}}var xf=!1;function D_(n,e,t){if(xf)return n(e,t);xf=!0;try{var i=n(e);return i}finally{if(xf=!1,(mr!==null||Ar!==null)&&(Ju(),mr&&(e=mr,n=Ar,Ar=mr=null,l0(e),n)))for(e=0;e<n.length;e++)l0(n[e])}}function tl(n,e){var t=n.stateNode;if(t===null)return null;var i=t[On]||null;if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Z(231,e,typeof t));return t}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kh=!1;if(oa)try{var po={};Object.defineProperty(po,"passive",{get:function(){kh=!0}}),window.addEventListener("test",po,po),window.removeEventListener("test",po,po)}catch{kh=!1}var Ra=null,Lp=null,Pc=null;function U_(){if(Pc)return Pc;var n,e=Lp,t=e.length,i,a="value"in Ra?Ra.value:Ra.textContent,s=a.length;for(n=0;n<t&&e[n]===a[n];n++);var r=t-n;for(i=1;i<=r&&e[t-i]===a[s-i];i++);return Pc=a.slice(n,1<i?1-i:void 0)}function Ic(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ql(){return!0}function c0(){return!1}function Pn(n){function e(t,i,a,s,r){this._reactName=t,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var l in n)n.hasOwnProperty(l)&&(t=n[l],this[l]=t?t(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ql:c0,this.isPropagationStopped=c0,this}return Rt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ql)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ql)},persist:function(){},isPersistent:ql}),e}var Ns={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gu=Pn(Ns),Rl=Rt({},Ns,{view:0,detail:0}),Bb=Pn(Rl),_f,vf,mo,Vu=Rt({},Rl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Np,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==mo&&(mo&&n.type==="mousemove"?(_f=n.screenX-mo.screenX,vf=n.screenY-mo.screenY):vf=_f=0,mo=n),_f)},movementY:function(n){return"movementY"in n?n.movementY:vf}}),u0=Pn(Vu),Fb=Rt({},Vu,{dataTransfer:0}),Hb=Pn(Fb),Gb=Rt({},Rl,{relatedTarget:0}),yf=Pn(Gb),Vb=Rt({},Ns,{animationName:0,elapsedTime:0,pseudoElement:0}),kb=Pn(Vb),Xb=Rt({},Ns,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Wb=Pn(Xb),qb=Rt({},Ns,{data:0}),f0=Pn(qb),Yb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qb(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Zb[n])?!!e[n]:!1}function Np(){return Qb}var Kb=Rt({},Rl,{key:function(n){if(n.key){var e=Yb[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Ic(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?jb[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Np,charCode:function(n){return n.type==="keypress"?Ic(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ic(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Jb=Pn(Kb),$b=Rt({},Vu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),h0=Pn($b),eM=Rt({},Rl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Np}),tM=Pn(eM),nM=Rt({},Ns,{propertyName:0,elapsedTime:0,pseudoElement:0}),iM=Pn(nM),aM=Rt({},Vu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),sM=Pn(aM),rM=Rt({},Ns,{newState:0,oldState:0}),oM=Pn(rM),lM=[9,13,27,32],Op=oa&&"CompositionEvent"in window,Bo=null;oa&&"documentMode"in document&&(Bo=document.documentMode);var cM=oa&&"TextEvent"in window&&!Bo,L_=oa&&(!Op||Bo&&8<Bo&&11>=Bo),d0=" ",p0=!1;function N_(n,e){switch(n){case"keyup":return lM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function O_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var gr=!1;function uM(n,e){switch(n){case"compositionend":return O_(e);case"keypress":return e.which!==32?null:(p0=!0,d0);case"textInput":return n=e.data,n===d0&&p0?null:n;default:return null}}function fM(n,e){if(gr)return n==="compositionend"||!Op&&N_(n,e)?(n=U_(),Pc=Lp=Ra=null,gr=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return L_&&e.locale!=="ko"?null:e.data;default:return null}}var hM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function m0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!hM[n.type]:e==="textarea"}function P_(n,e,t,i){mr?Ar?Ar.push(i):Ar=[i]:mr=i,e=bu(e,"onChange"),0<e.length&&(t=new Gu("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Fo=null,nl=null;function dM(n){Dy(n,0)}function ku(n){var e=No(n);if(E_(e))return n}function g0(n,e){if(n==="change")return e}var I_=!1;if(oa){var Sf;if(oa){var bf="oninput"in document;if(!bf){var x0=document.createElement("div");x0.setAttribute("oninput","return;"),bf=typeof x0.oninput=="function"}Sf=bf}else Sf=!1;I_=Sf&&(!document.documentMode||9<document.documentMode)}function _0(){Fo&&(Fo.detachEvent("onpropertychange",z_),nl=Fo=null)}function z_(n){if(n.propertyName==="value"&&ku(nl)){var e=[];P_(e,nl,n,Up(n)),D_(dM,e)}}function pM(n,e,t){n==="focusin"?(_0(),Fo=e,nl=t,Fo.attachEvent("onpropertychange",z_)):n==="focusout"&&_0()}function mM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return ku(nl)}function gM(n,e){if(n==="click")return ku(e)}function xM(n,e){if(n==="input"||n==="change")return ku(e)}function _M(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Zn=typeof Object.is=="function"?Object.is:_M;function il(n,e){if(Zn(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var a=t[i];if(!zh.call(e,a)||!Zn(n[a],e[a]))return!1}return!0}function v0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function y0(n,e){var t=v0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=v0(t)}}function B_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?B_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function F_(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var e=au(n.document);e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=au(n.document)}return e}function Pp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}var vM=oa&&"documentMode"in document&&11>=document.documentMode,xr=null,Xh=null,Ho=null,Wh=!1;function S0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Wh||xr==null||xr!==au(i)||(i=xr,"selectionStart"in i&&Pp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ho&&il(Ho,i)||(Ho=i,i=bu(Xh,"onSelect"),0<i.length&&(e=new Gu("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=xr)))}function ns(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var _r={animationend:ns("Animation","AnimationEnd"),animationiteration:ns("Animation","AnimationIteration"),animationstart:ns("Animation","AnimationStart"),transitionrun:ns("Transition","TransitionRun"),transitionstart:ns("Transition","TransitionStart"),transitioncancel:ns("Transition","TransitionCancel"),transitionend:ns("Transition","TransitionEnd")},Mf={},H_={};oa&&(H_=document.createElement("div").style,"AnimationEvent"in window||(delete _r.animationend.animation,delete _r.animationiteration.animation,delete _r.animationstart.animation),"TransitionEvent"in window||delete _r.transitionend.transition);function Os(n){if(Mf[n])return Mf[n];if(!_r[n])return n;var e=_r[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in H_)return Mf[n]=e[t];return n}var G_=Os("animationend"),V_=Os("animationiteration"),k_=Os("animationstart"),yM=Os("transitionrun"),SM=Os("transitionstart"),bM=Os("transitioncancel"),X_=Os("transitionend"),W_=new Map,qh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");qh.push("scrollEnd");function bi(n,e){W_.set(n,e),Ls(e,[n])}var su=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},$n=[],vr=0,Ip=0;function Xu(){for(var n=vr,e=Ip=vr=0;e<n;){var t=$n[e];$n[e++]=null;var i=$n[e];$n[e++]=null;var a=$n[e];$n[e++]=null;var s=$n[e];if($n[e++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&q_(t,a,s)}}function Wu(n,e,t,i){$n[vr++]=n,$n[vr++]=e,$n[vr++]=t,$n[vr++]=i,Ip|=i,n.lanes|=i,n=n.alternate,n!==null&&(n.lanes|=i)}function zp(n,e,t,i){return Wu(n,e,t,i),ru(n)}function Ps(n,e){return Wu(n,null,null,e),ru(n)}function q_(n,e,t){n.lanes|=t;var i=n.alternate;i!==null&&(i.lanes|=t);for(var a=!1,s=n.return;s!==null;)s.childLanes|=t,i=s.alternate,i!==null&&(i.childLanes|=t),s.tag===22&&(n=s.stateNode,n===null||n._visibility&1||(a=!0)),n=s,s=s.return;return n.tag===3?(s=n.stateNode,a&&e!==null&&(a=31-qn(t),n=s.hiddenUpdates,i=n[a],i===null?n[a]=[e]:i.push(e),e.lane=t|536870912),s):null}function ru(n){if(50<Zo)throw Zo=0,dd=null,Error(Z(185));for(var e=n.return;e!==null;)n=e,e=n.return;return n.tag===3?n.stateNode:null}var yr={};function MM(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Vn(n,e,t,i){return new MM(n,e,t,i)}function Bp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function ta(n,e){var t=n.alternate;return t===null?(t=Vn(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&65011712,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t.refCleanup=n.refCleanup,t}function Y_(n,e){n.flags&=65011714;var t=n.alternate;return t===null?(n.childLanes=0,n.lanes=e,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,n.type=t.type,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n}function zc(n,e,t,i,a,s){var r=0;if(i=n,typeof n=="function")Bp(n)&&(r=1);else if(typeof n=="string")r=C1(n,t,Di.current)?26:n==="html"||n==="head"||n==="body"?27:5;else e:switch(n){case Nh:return n=Vn(31,t,e,a),n.elementType=Nh,n.lanes=s,n;case hr:return bs(t.children,a,s,e);case h_:r=8,a|=24;break;case Dh:return n=Vn(12,t,e,a|2),n.elementType=Dh,n.lanes=s,n;case Uh:return n=Vn(13,t,e,a),n.elementType=Uh,n.lanes=s,n;case Lh:return n=Vn(19,t,e,a),n.elementType=Lh,n.lanes=s,n;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ki:r=10;break e;case d_:r=9;break e;case Tp:r=11;break e;case Ep:r=14;break e;case Sa:r=16,i=null;break e}r=29,t=Error(Z(130,n===null?"null":typeof n,"")),i=null}return e=Vn(r,t,e,a),e.elementType=n,e.type=i,e.lanes=s,e}function bs(n,e,t,i){return n=Vn(7,n,i,e),n.lanes=t,n}function Tf(n,e,t){return n=Vn(6,n,null,e),n.lanes=t,n}function j_(n){var e=Vn(18,null,null,0);return e.stateNode=n,e}function Ef(n,e,t){return e=Vn(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}var b0=new WeakMap;function ri(n,e){if(typeof n=="object"&&n!==null){var t=b0.get(n);return t!==void 0?t:(e={value:n,source:e,stack:n0(e)},b0.set(n,e),e)}return{value:n,source:e,stack:n0(e)}}var Sr=[],br=0,ou=null,al=0,ni=[],ii=0,Xa=null,Ei=1,Ai="";function Zi(n,e){Sr[br++]=al,Sr[br++]=ou,ou=n,al=e}function Z_(n,e,t){ni[ii++]=Ei,ni[ii++]=Ai,ni[ii++]=Xa,Xa=n;var i=Ei;n=Ai;var a=32-qn(i)-1;i&=~(1<<a),t+=1;var s=32-qn(e)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Ei=1<<32-qn(e)+a|t<<a|i,Ai=s+n}else Ei=1<<s|t<<a|i,Ai=n}function Fp(n){n.return!==null&&(Zi(n,1),Z_(n,1,0))}function Hp(n){for(;n===ou;)ou=Sr[--br],Sr[br]=null,al=Sr[--br],Sr[br]=null;for(;n===Xa;)Xa=ni[--ii],ni[ii]=null,Ai=ni[--ii],ni[ii]=null,Ei=ni[--ii],ni[ii]=null}function Q_(n,e){ni[ii++]=Ei,ni[ii++]=Ai,ni[ii++]=Xa,Ei=e.id,Ai=e.overflow,Xa=n}var un=null,wt=null,nt=!1,Pa=null,oi=!1,Yh=Error(Z(519));function Wa(n){var e=Error(Z(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw sl(ri(e,n)),Yh}function M0(n){var e=n.stateNode,t=n.type,i=n.memoizedProps;switch(e[cn]=n,e[On]=i,t){case"dialog":Ye("cancel",e),Ye("close",e);break;case"iframe":case"object":case"embed":Ye("load",e);break;case"video":case"audio":for(t=0;t<cl.length;t++)Ye(cl[t],e);break;case"source":Ye("error",e);break;case"img":case"image":case"link":Ye("error",e),Ye("load",e);break;case"details":Ye("toggle",e);break;case"input":Ye("invalid",e),A_(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Ye("invalid",e);break;case"textarea":Ye("invalid",e),C_(e,i.value,i.defaultValue,i.children)}t=i.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||i.suppressHydrationWarning===!0||Ly(e.textContent,t)?(i.popover!=null&&(Ye("beforetoggle",e),Ye("toggle",e)),i.onScroll!=null&&Ye("scroll",e),i.onScrollEnd!=null&&Ye("scrollend",e),i.onClick!=null&&(e.onclick=Ji),e=!0):e=!1,e||Wa(n,!0)}function T0(n){for(un=n.return;un;)switch(un.tag){case 5:case 31:case 13:oi=!1;return;case 27:case 3:oi=!0;return;default:un=un.return}}function Hs(n){if(n!==un)return!1;if(!nt)return T0(n),nt=!0,!1;var e=n.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=n.type,t=!(t!=="form"&&t!=="button")||_d(n.type,n.memoizedProps)),t=!t),t&&wt&&Wa(n),T0(n),e===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Z(317));wt=ug(n)}else if(e===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Z(317));wt=ug(n)}else e===27?(e=wt,Ka(n.type)?(n=bd,bd=null,wt=n):wt=e):wt=un?ui(n.stateNode.nextSibling):null;return!0}function As(){wt=un=null,nt=!1}function Af(){var n=Pa;return n!==null&&(Rn===null?Rn=n:Rn.push.apply(Rn,n),Pa=null),n}function sl(n){Pa===null?Pa=[n]:Pa.push(n)}var jh=Pi(null),Is=null,$i=null;function Ma(n,e,t){Tt(jh,e._currentValue),e._currentValue=t}function na(n){n._currentValue=jh.current,sn(jh)}function Zh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Qh(n,e,t,i){var a=n.child;for(a!==null&&(a.return=n);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;e:for(;s!==null;){var l=s;s=a;for(var u=0;u<e.length;u++)if(l.context===e[u]){s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Zh(s.return,t,n),i||(r=null);break e}s=l.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(Z(341));r.lanes|=t,s=r.alternate,s!==null&&(s.lanes|=t),Zh(r,t,n),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===n){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function to(n,e,t,i){n=null;for(var a=e,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(Z(387));if(r=r.memoizedProps,r!==null){var l=a.type;Zn(a.pendingProps.value,r.value)||(n!==null?n.push(l):n=[l])}}else if(a===eu.current){if(r=a.alternate,r===null)throw Error(Z(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(n!==null?n.push(fl):n=[fl])}a=a.return}n!==null&&Qh(e,n,t,i),e.flags|=262144}function lu(n){for(n=n.firstContext;n!==null;){if(!Zn(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function ws(n){Is=n,$i=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function fn(n){return K_(Is,n)}function Yl(n,e){return Is===null&&ws(n),K_(n,e)}function K_(n,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},$i===null){if(n===null)throw Error(Z(308));$i=e,n.dependencies={lanes:0,firstContext:e},n.flags|=524288}else $i=$i.next=e;return t}var TM=typeof AbortController<"u"?AbortController:function(){var n=[],e=this.signal={aborted:!1,addEventListener:function(t,i){n.push(i)}};this.abort=function(){e.aborted=!0,n.forEach(function(t){return t()})}},EM=Kt.unstable_scheduleCallback,AM=Kt.unstable_NormalPriority,jt={$$typeof:Ki,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Gp(){return{controller:new TM,data:new Map,refCount:0}}function Dl(n){n.refCount--,n.refCount===0&&EM(AM,function(){n.controller.abort()})}var Go=null,Kh=0,zr=0,wr=null;function wM(n,e){if(Go===null){var t=Go=[];Kh=0,zr=hm(),wr={status:"pending",value:void 0,then:function(i){t.push(i)}}}return Kh++,e.then(E0,E0),e}function E0(){if(--Kh===0&&Go!==null){wr!==null&&(wr.status="fulfilled");var n=Go;Go=null,zr=0,wr=null;for(var e=0;e<n.length;e++)(0,n[e])()}}function CM(n,e){var t=[],i={status:"pending",value:null,reason:null,then:function(a){t.push(a)}};return n.then(function(){i.status="fulfilled",i.value=e;for(var a=0;a<t.length;a++)(0,t[a])(e)},function(a){for(i.status="rejected",i.reason=a,a=0;a<t.length;a++)(0,t[a])(void 0)}),i}var A0=Ne.S;Ne.S=function(n,e){fy=Xn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&wM(n,e),A0!==null&&A0(n,e)};var Ms=Pi(null);function Vp(){var n=Ms.current;return n!==null?n:bt.pooledCache}function Bc(n,e){e===null?Tt(Ms,Ms.current):Tt(Ms,e.pool)}function J_(){var n=Vp();return n===null?null:{parent:jt._currentValue,pool:n}}var no=Error(Z(460)),kp=Error(Z(474)),qu=Error(Z(542)),cu={then:function(){}};function w0(n){return n=n.status,n==="fulfilled"||n==="rejected"}function $_(n,e,t){switch(t=n[t],t===void 0?n.push(e):t!==e&&(e.then(Ji,Ji),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,R0(n),n;default:if(typeof e.status=="string")e.then(Ji,Ji);else{if(n=bt,n!==null&&100<n.shellSuspendCounter)throw Error(Z(482));n=e,n.status="pending",n.then(function(i){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=i}},function(i){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw n=e.reason,R0(n),n}throw Ts=e,no}}function fs(n){try{var e=n._init;return e(n._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Ts=t,no):t}}var Ts=null;function C0(){if(Ts===null)throw Error(Z(459));var n=Ts;return Ts=null,n}function R0(n){if(n===no||n===qu)throw Error(Z(483))}var Cr=null,rl=0;function jl(n){var e=rl;return rl+=1,Cr===null&&(Cr=[]),$_(Cr,n,e)}function go(n,e){e=e.props.ref,n.ref=e!==void 0?e:null}function Zl(n,e){throw e.$$typeof===pb?Error(Z(525)):(n=Object.prototype.toString.call(e),Error(Z(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)))}function ev(n){function e(d,x){if(n){var v=d.deletions;v===null?(d.deletions=[x],d.flags|=16):v.push(x)}}function t(d,x){if(!n)return null;for(;x!==null;)e(d,x),x=x.sibling;return null}function i(d){for(var x=new Map;d!==null;)d.key!==null?x.set(d.key,d):x.set(d.index,d),d=d.sibling;return x}function a(d,x){return d=ta(d,x),d.index=0,d.sibling=null,d}function s(d,x,v){return d.index=v,n?(v=d.alternate,v!==null?(v=v.index,v<x?(d.flags|=67108866,x):v):(d.flags|=67108866,x)):(d.flags|=1048576,x)}function r(d){return n&&d.alternate===null&&(d.flags|=67108866),d}function l(d,x,v,y){return x===null||x.tag!==6?(x=Tf(v,d.mode,y),x.return=d,x):(x=a(x,v),x.return=d,x)}function u(d,x,v,y){var w=v.type;return w===hr?p(d,x,v.props.children,y,v.key):x!==null&&(x.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Sa&&fs(w)===x.type)?(x=a(x,v.props),go(x,v),x.return=d,x):(x=zc(v.type,v.key,v.props,null,d.mode,y),go(x,v),x.return=d,x)}function h(d,x,v,y){return x===null||x.tag!==4||x.stateNode.containerInfo!==v.containerInfo||x.stateNode.implementation!==v.implementation?(x=Ef(v,d.mode,y),x.return=d,x):(x=a(x,v.children||[]),x.return=d,x)}function p(d,x,v,y,w){return x===null||x.tag!==7?(x=bs(v,d.mode,y,w),x.return=d,x):(x=a(x,v),x.return=d,x)}function o(d,x,v){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return x=Tf(""+x,d.mode,v),x.return=d,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Gl:return v=zc(x.type,x.key,x.props,null,d.mode,v),go(v,x),v.return=d,v;case Uo:return x=Ef(x,d.mode,v),x.return=d,x;case Sa:return x=fs(x),o(d,x,v)}if(Lo(x)||ho(x))return x=bs(x,d.mode,v,null),x.return=d,x;if(typeof x.then=="function")return o(d,jl(x),v);if(x.$$typeof===Ki)return o(d,Yl(d,x),v);Zl(d,x)}return null}function c(d,x,v,y){var w=x!==null?x.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return w!==null?null:l(d,x,""+v,y);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Gl:return v.key===w?u(d,x,v,y):null;case Uo:return v.key===w?h(d,x,v,y):null;case Sa:return v=fs(v),c(d,x,v,y)}if(Lo(v)||ho(v))return w!==null?null:p(d,x,v,y,null);if(typeof v.then=="function")return c(d,x,jl(v),y);if(v.$$typeof===Ki)return c(d,x,Yl(d,v),y);Zl(d,v)}return null}function f(d,x,v,y,w){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return d=d.get(v)||null,l(x,d,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Gl:return d=d.get(y.key===null?v:y.key)||null,u(x,d,y,w);case Uo:return d=d.get(y.key===null?v:y.key)||null,h(x,d,y,w);case Sa:return y=fs(y),f(d,x,v,y,w)}if(Lo(y)||ho(y))return d=d.get(v)||null,p(x,d,y,w,null);if(typeof y.then=="function")return f(d,x,v,jl(y),w);if(y.$$typeof===Ki)return f(d,x,v,Yl(x,y),w);Zl(x,y)}return null}function m(d,x,v,y){for(var w=null,T=null,A=x,R=x=0,S=null;A!==null&&R<v.length;R++){A.index>R?(S=A,A=null):S=A.sibling;var b=c(d,A,v[R],y);if(b===null){A===null&&(A=S);break}n&&A&&b.alternate===null&&e(d,A),x=s(b,x,R),T===null?w=b:T.sibling=b,T=b,A=S}if(R===v.length)return t(d,A),nt&&Zi(d,R),w;if(A===null){for(;R<v.length;R++)A=o(d,v[R],y),A!==null&&(x=s(A,x,R),T===null?w=A:T.sibling=A,T=A);return nt&&Zi(d,R),w}for(A=i(A);R<v.length;R++)S=f(A,d,R,v[R],y),S!==null&&(n&&S.alternate!==null&&A.delete(S.key===null?R:S.key),x=s(S,x,R),T===null?w=S:T.sibling=S,T=S);return n&&A.forEach(function(D){return e(d,D)}),nt&&Zi(d,R),w}function _(d,x,v,y){if(v==null)throw Error(Z(151));for(var w=null,T=null,A=x,R=x=0,S=null,b=v.next();A!==null&&!b.done;R++,b=v.next()){A.index>R?(S=A,A=null):S=A.sibling;var D=c(d,A,b.value,y);if(D===null){A===null&&(A=S);break}n&&A&&D.alternate===null&&e(d,A),x=s(D,x,R),T===null?w=D:T.sibling=D,T=D,A=S}if(b.done)return t(d,A),nt&&Zi(d,R),w;if(A===null){for(;!b.done;R++,b=v.next())b=o(d,b.value,y),b!==null&&(x=s(b,x,R),T===null?w=b:T.sibling=b,T=b);return nt&&Zi(d,R),w}for(A=i(A);!b.done;R++,b=v.next())b=f(A,d,R,b.value,y),b!==null&&(n&&b.alternate!==null&&A.delete(b.key===null?R:b.key),x=s(b,x,R),T===null?w=b:T.sibling=b,T=b);return n&&A.forEach(function(I){return e(d,I)}),nt&&Zi(d,R),w}function g(d,x,v,y){if(typeof v=="object"&&v!==null&&v.type===hr&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Gl:e:{for(var w=v.key;x!==null;){if(x.key===w){if(w=v.type,w===hr){if(x.tag===7){t(d,x.sibling),y=a(x,v.props.children),y.return=d,d=y;break e}}else if(x.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Sa&&fs(w)===x.type){t(d,x.sibling),y=a(x,v.props),go(y,v),y.return=d,d=y;break e}t(d,x);break}else e(d,x);x=x.sibling}v.type===hr?(y=bs(v.props.children,d.mode,y,v.key),y.return=d,d=y):(y=zc(v.type,v.key,v.props,null,d.mode,y),go(y,v),y.return=d,d=y)}return r(d);case Uo:e:{for(w=v.key;x!==null;){if(x.key===w)if(x.tag===4&&x.stateNode.containerInfo===v.containerInfo&&x.stateNode.implementation===v.implementation){t(d,x.sibling),y=a(x,v.children||[]),y.return=d,d=y;break e}else{t(d,x);break}else e(d,x);x=x.sibling}y=Ef(v,d.mode,y),y.return=d,d=y}return r(d);case Sa:return v=fs(v),g(d,x,v,y)}if(Lo(v))return m(d,x,v,y);if(ho(v)){if(w=ho(v),typeof w!="function")throw Error(Z(150));return v=w.call(v),_(d,x,v,y)}if(typeof v.then=="function")return g(d,x,jl(v),y);if(v.$$typeof===Ki)return g(d,x,Yl(d,v),y);Zl(d,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,x!==null&&x.tag===6?(t(d,x.sibling),y=a(x,v),y.return=d,d=y):(t(d,x),y=Tf(v,d.mode,y),y.return=d,d=y),r(d)):t(d,x)}return function(d,x,v,y){try{rl=0;var w=g(d,x,v,y);return Cr=null,w}catch(A){if(A===no||A===qu)throw A;var T=Vn(29,A,null,d.mode);return T.lanes=y,T.return=d,T}finally{}}}var Cs=ev(!0),tv=ev(!1),ba=!1;function Xp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jh(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Ia(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function za(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,lt&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,e=ru(n),q_(n,null,t),e}return Wu(n,i,e,t),ru(n)}function Vo(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,v_(n,t)}}function wf(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var a=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var r={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,t=t.next}while(t!==null);s===null?a=s=e:s=s.next=e}else a=s=e;t={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}var $h=!1;function ko(){if($h){var n=wr;if(n!==null)throw n}}function Xo(n,e,t,i){$h=!1;var a=n.updateQueue;ba=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var u=l,h=u.next;u.next=null,r===null?s=h:r.next=h,r=u;var p=n.alternate;p!==null&&(p=p.updateQueue,l=p.lastBaseUpdate,l!==r&&(l===null?p.firstBaseUpdate=h:l.next=h,p.lastBaseUpdate=u))}if(s!==null){var o=a.baseState;r=0,p=h=u=null,l=s;do{var c=l.lane&-536870913,f=c!==l.lane;if(f?(tt&c)===c:(i&c)===c){c!==0&&c===zr&&($h=!0),p!==null&&(p=p.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var m=n,_=l;c=e;var g=t;switch(_.tag){case 1:if(m=_.payload,typeof m=="function"){o=m.call(g,o,c);break e}o=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=_.payload,c=typeof m=="function"?m.call(g,o,c):m,c==null)break e;o=Rt({},o,c);break e;case 2:ba=!0}}c=l.callback,c!==null&&(n.flags|=64,f&&(n.flags|=8192),f=a.callbacks,f===null?a.callbacks=[c]:f.push(c))}else f={lane:c,tag:l.tag,payload:l.payload,callback:l.callback,next:null},p===null?(h=p=f,u=o):p=p.next=f,r|=c;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;f=l,l=f.next,f.next=null,a.lastBaseUpdate=f,a.shared.pending=null}}while(!0);p===null&&(u=o),a.baseState=u,a.firstBaseUpdate=h,a.lastBaseUpdate=p,s===null&&(a.shared.lanes=0),Ya|=r,n.lanes=r,n.memoizedState=o}}function nv(n,e){if(typeof n!="function")throw Error(Z(191,n));n.call(e)}function iv(n,e){var t=n.callbacks;if(t!==null)for(n.callbacks=null,n=0;n<t.length;n++)nv(t[n],e)}var Br=Pi(null),uu=Pi(0);function D0(n,e){n=fa,Tt(uu,n),Tt(Br,e),fa=n|e.baseLanes}function ed(){Tt(uu,fa),Tt(Br,Br.current)}function Wp(){fa=uu.current,sn(Br),sn(uu)}var Qn=Pi(null),ci=null;function Ta(n){var e=n.alternate;Tt(Gt,Gt.current&1),Tt(Qn,n),ci===null&&(e===null||Br.current!==null||e.memoizedState!==null)&&(ci=n)}function td(n){Tt(Gt,Gt.current),Tt(Qn,n),ci===null&&(ci=n)}function av(n){n.tag===22?(Tt(Gt,Gt.current),Tt(Qn,n),ci===null&&(ci=n)):Ea()}function Ea(){Tt(Gt,Gt.current),Tt(Qn,Qn.current)}function Gn(n){sn(Qn),ci===n&&(ci=null),sn(Gt)}var Gt=Pi(0);function fu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||yd(t)||Sd(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var la=0,Ge=null,_t=null,qt=null,hu=!1,Rr=!1,Rs=!1,du=0,ol=0,Dr=null,RM=0;function Bt(){throw Error(Z(321))}function qp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Zn(n[t],e[t]))return!1;return!0}function Yp(n,e,t,i,a,s){return la=s,Ge=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ne.H=n===null||n.memoizedState===null?Pv:am,Rs=!1,s=t(i,a),Rs=!1,Rr&&(s=rv(e,t,i,a)),sv(n),s}function sv(n){Ne.H=ll;var e=_t!==null&&_t.next!==null;if(la=0,qt=_t=Ge=null,hu=!1,ol=0,Dr=null,e)throw Error(Z(300));n===null||Zt||(n=n.dependencies,n!==null&&lu(n)&&(Zt=!0))}function rv(n,e,t,i){Ge=n;var a=0;do{if(Rr&&(Dr=null),ol=0,Rr=!1,25<=a)throw Error(Z(301));if(a+=1,qt=_t=null,n.updateQueue!=null){var s=n.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ne.H=Iv,s=e(t,i)}while(Rr);return s}function DM(){var n=Ne.H,e=n.useState()[0];return e=typeof e.then=="function"?Ul(e):e,n=n.useState()[0],(_t!==null?_t.memoizedState:null)!==n&&(Ge.flags|=1024),e}function jp(){var n=du!==0;return du=0,n}function Zp(n,e,t){e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~t}function Qp(n){if(hu){for(n=n.memoizedState;n!==null;){var e=n.queue;e!==null&&(e.pending=null),n=n.next}hu=!1}la=0,qt=_t=Ge=null,Rr=!1,ol=du=0,Dr=null}function yn(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qt===null?Ge.memoizedState=qt=n:qt=qt.next=n,qt}function Vt(){if(_t===null){var n=Ge.alternate;n=n!==null?n.memoizedState:null}else n=_t.next;var e=qt===null?Ge.memoizedState:qt.next;if(e!==null)qt=e,_t=n;else{if(n===null)throw Ge.alternate===null?Error(Z(467)):Error(Z(310));_t=n,n={memoizedState:_t.memoizedState,baseState:_t.baseState,baseQueue:_t.baseQueue,queue:_t.queue,next:null},qt===null?Ge.memoizedState=qt=n:qt=qt.next=n}return qt}function Yu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ul(n){var e=ol;return ol+=1,Dr===null&&(Dr=[]),n=$_(Dr,n,e),e=Ge,(qt===null?e.memoizedState:qt.next)===null&&(e=e.alternate,Ne.H=e===null||e.memoizedState===null?Pv:am),n}function ju(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return Ul(n);if(n.$$typeof===Ki)return fn(n)}throw Error(Z(438,String(n)))}function Kp(n){var e=null,t=Ge.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var i=Ge.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=Yu(),Ge.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(n),i=0;i<n;i++)t[i]=mb;return e.index++,t}function ca(n,e){return typeof e=="function"?e(n):e}function Fc(n){var e=Vt();return Jp(e,_t,n)}function Jp(n,e,t){var i=n.queue;if(i===null)throw Error(Z(311));i.lastRenderedReducer=t;var a=n.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}e.baseQueue=a=s,i.pending=null}if(s=n.baseState,a===null)n.memoizedState=s;else{e=a.next;var l=r=null,u=null,h=e,p=!1;do{var o=h.lane&-536870913;if(o!==h.lane?(tt&o)===o:(la&o)===o){var c=h.revertLane;if(c===0)u!==null&&(u=u.next={lane:0,revertLane:0,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),o===zr&&(p=!0);else if((la&c)===c){h=h.next,c===zr&&(p=!0);continue}else o={lane:0,revertLane:h.revertLane,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},u===null?(l=u=o,r=s):u=u.next=o,Ge.lanes|=c,Ya|=c;o=h.action,Rs&&t(s,o),s=h.hasEagerState?h.eagerState:t(s,o)}else c={lane:o,revertLane:h.revertLane,gesture:h.gesture,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},u===null?(l=u=c,r=s):u=u.next=c,Ge.lanes|=o,Ya|=o;h=h.next}while(h!==null&&h!==e);if(u===null?r=s:u.next=l,!Zn(s,n.memoizedState)&&(Zt=!0,p&&(t=wr,t!==null)))throw t;n.memoizedState=s,n.baseState=r,n.baseQueue=u,i.lastRenderedState=s}return a===null&&(i.lanes=0),[n.memoizedState,i.dispatch]}function Cf(n){var e=Vt(),t=e.queue;if(t===null)throw Error(Z(311));t.lastRenderedReducer=n;var i=t.dispatch,a=t.pending,s=e.memoizedState;if(a!==null){t.pending=null;var r=a=a.next;do s=n(s,r.action),r=r.next;while(r!==a);Zn(s,e.memoizedState)||(Zt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function ov(n,e,t){var i=Ge,a=Vt(),s=nt;if(s){if(t===void 0)throw Error(Z(407));t=t()}else t=e();var r=!Zn((_t||a).memoizedState,t);if(r&&(a.memoizedState=t,Zt=!0),a=a.queue,$p(uv.bind(null,i,a,n),[n]),a.getSnapshot!==e||r||qt!==null&&qt.memoizedState.tag&1){if(i.flags|=2048,Fr(9,{destroy:void 0},cv.bind(null,i,a,t,e),null),bt===null)throw Error(Z(349));s||la&127||lv(i,e,t)}return t}function lv(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ge.updateQueue,e===null?(e=Yu(),Ge.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function cv(n,e,t,i){e.value=t,e.getSnapshot=i,fv(e)&&hv(n)}function uv(n,e,t){return t(function(){fv(e)&&hv(n)})}function fv(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Zn(n,t)}catch{return!0}}function hv(n){var e=Ps(n,2);e!==null&&Ln(e,n,2)}function nd(n){var e=yn();if(typeof n=="function"){var t=n;if(n=t(),Rs){Ca(!0);try{t()}finally{Ca(!1)}}}return e.memoizedState=e.baseState=n,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:n},e}function dv(n,e,t,i){return n.baseState=t,Jp(n,_t,typeof i=="function"?i:ca)}function UM(n,e,t,i,a){if(Qu(n))throw Error(Z(485));if(n=e.action,n!==null){var s={payload:a,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ne.T!==null?t(!0):s.isTransition=!1,i(s),t=e.pending,t===null?(s.next=e.pending=s,pv(e,s)):(s.next=t.next,e.pending=t.next=s)}}function pv(n,e){var t=e.action,i=e.payload,a=n.state;if(e.isTransition){var s=Ne.T,r={};Ne.T=r;try{var l=t(a,i),u=Ne.S;u!==null&&u(r,l),U0(n,e,l)}catch(h){id(n,e,h)}finally{s!==null&&r.types!==null&&(s.types=r.types),Ne.T=s}}else try{s=t(a,i),U0(n,e,s)}catch(h){id(n,e,h)}}function U0(n,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(i){L0(n,e,i)},function(i){return id(n,e,i)}):L0(n,e,t)}function L0(n,e,t){e.status="fulfilled",e.value=t,mv(e),n.state=t,e=n.pending,e!==null&&(t=e.next,t===e?n.pending=null:(t=t.next,e.next=t,pv(n,t)))}function id(n,e,t){var i=n.pending;if(n.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=t,mv(e),e=e.next;while(e!==i)}n.action=null}function mv(n){n=n.listeners;for(var e=0;e<n.length;e++)(0,n[e])()}function gv(n,e){return e}function N0(n,e){if(nt){var t=bt.formState;if(t!==null){e:{var i=Ge;if(nt){if(wt){t:{for(var a=wt,s=oi;a.nodeType!==8;){if(!s){a=null;break t}if(a=ui(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){wt=ui(a.nextSibling),i=a.data==="F!";break e}}Wa(i)}i=!1}i&&(e=t[0])}}return t=yn(),t.memoizedState=t.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:gv,lastRenderedState:e},t.queue=i,t=Lv.bind(null,Ge,i),i.dispatch=t,i=nd(!1),s=im.bind(null,Ge,!1,i.queue),i=yn(),a={state:e,dispatch:null,action:n,pending:null},i.queue=a,t=UM.bind(null,Ge,a,s,t),a.dispatch=t,i.memoizedState=n,[e,t,!1]}function O0(n){var e=Vt();return xv(e,_t,n)}function xv(n,e,t){if(e=Jp(n,e,gv)[0],n=Fc(ca)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var i=Ul(e)}catch(r){throw r===no?qu:r}else i=e;e=Vt();var a=e.queue,s=a.dispatch;return t!==e.memoizedState&&(Ge.flags|=2048,Fr(9,{destroy:void 0},LM.bind(null,a,t),null)),[i,s,n]}function LM(n,e){n.action=e}function P0(n){var e=Vt(),t=_t;if(t!==null)return xv(e,t,n);Vt(),e=e.memoizedState,t=Vt();var i=t.queue.dispatch;return t.memoizedState=n,[e,i,!1]}function Fr(n,e,t,i){return n={tag:n,create:t,deps:i,inst:e,next:null},e=Ge.updateQueue,e===null&&(e=Yu(),Ge.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n),n}function _v(){return Vt().memoizedState}function Hc(n,e,t,i){var a=yn();Ge.flags|=n,a.memoizedState=Fr(1|e,{destroy:void 0},t,i===void 0?null:i)}function Zu(n,e,t,i){var a=Vt();i=i===void 0?null:i;var s=a.memoizedState.inst;_t!==null&&i!==null&&qp(i,_t.memoizedState.deps)?a.memoizedState=Fr(e,s,t,i):(Ge.flags|=n,a.memoizedState=Fr(1|e,s,t,i))}function I0(n,e){Hc(8390656,8,n,e)}function $p(n,e){Zu(2048,8,n,e)}function NM(n){Ge.flags|=4;var e=Ge.updateQueue;if(e===null)e=Yu(),Ge.updateQueue=e,e.events=[n];else{var t=e.events;t===null?e.events=[n]:t.push(n)}}function vv(n){var e=Vt().memoizedState;return NM({ref:e,nextImpl:n}),function(){if(lt&2)throw Error(Z(440));return e.impl.apply(void 0,arguments)}}function yv(n,e){return Zu(4,2,n,e)}function Sv(n,e){return Zu(4,4,n,e)}function bv(n,e){if(typeof e=="function"){n=n();var t=e(n);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Mv(n,e,t){t=t!=null?t.concat([n]):null,Zu(4,4,bv.bind(null,e,n),t)}function em(){}function Tv(n,e){var t=Vt();e=e===void 0?null:e;var i=t.memoizedState;return e!==null&&qp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Ev(n,e){var t=Vt();e=e===void 0?null:e;var i=t.memoizedState;if(e!==null&&qp(e,i[1]))return i[0];if(i=n(),Rs){Ca(!0);try{n()}finally{Ca(!1)}}return t.memoizedState=[i,e],i}function tm(n,e,t){return t===void 0||la&1073741824&&!(tt&261930)?n.memoizedState=e:(n.memoizedState=t,n=dy(),Ge.lanes|=n,Ya|=n,t)}function Av(n,e,t,i){return Zn(t,e)?t:Br.current!==null?(n=tm(n,t,i),Zn(n,e)||(Zt=!0),n):!(la&42)||la&1073741824&&!(tt&261930)?(Zt=!0,n.memoizedState=t):(n=dy(),Ge.lanes|=n,Ya|=n,e)}function wv(n,e,t,i,a){var s=ct.p;ct.p=s!==0&&8>s?s:8;var r=Ne.T,l={};Ne.T=l,im(n,!1,e,t);try{var u=a(),h=Ne.S;if(h!==null&&h(l,u),u!==null&&typeof u=="object"&&typeof u.then=="function"){var p=CM(u,i);Wo(n,e,p,Yn(n))}else Wo(n,e,i,Yn(n))}catch(o){Wo(n,e,{then:function(){},status:"rejected",reason:o},Yn())}finally{ct.p=s,r!==null&&l.types!==null&&(r.types=l.types),Ne.T=r}}function OM(){}function ad(n,e,t,i){if(n.tag!==5)throw Error(Z(476));var a=Cv(n).queue;wv(n,a,e,Ss,t===null?OM:function(){return Rv(n),t(i)})}function Cv(n){var e=n.memoizedState;if(e!==null)return e;e={memoizedState:Ss,baseState:Ss,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:Ss},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},next:null},n.memoizedState=e,n=n.alternate,n!==null&&(n.memoizedState=e),e}function Rv(n){var e=Cv(n);e.next===null&&(e=n.alternate.memoizedState),Wo(n,e.next.queue,{},Yn())}function nm(){return fn(fl)}function Dv(){return Vt().memoizedState}function Uv(){return Vt().memoizedState}function PM(n){for(var e=n.return;e!==null;){switch(e.tag){case 24:case 3:var t=Yn();n=Ia(t);var i=za(e,n,t);i!==null&&(Ln(i,e,t),Vo(i,e,t)),e={cache:Gp()},n.payload=e;return}e=e.return}}function IM(n,e,t){var i=Yn();t={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Qu(n)?Nv(e,t):(t=zp(n,e,t,i),t!==null&&(Ln(t,n,i),Ov(t,e,i)))}function Lv(n,e,t){var i=Yn();Wo(n,e,t,i)}function Wo(n,e,t,i){var a={lane:i,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Qu(n))Nv(e,a);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,l=s(r,t);if(a.hasEagerState=!0,a.eagerState=l,Zn(l,r))return Wu(n,e,a,0),bt===null&&Xu(),!1}catch{}finally{}if(t=zp(n,e,a,i),t!==null)return Ln(t,n,i),Ov(t,e,i),!0}return!1}function im(n,e,t,i){if(i={lane:2,revertLane:hm(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Qu(n)){if(e)throw Error(Z(479))}else e=zp(n,t,i,2),e!==null&&Ln(e,n,2)}function Qu(n){var e=n.alternate;return n===Ge||e!==null&&e===Ge}function Nv(n,e){Rr=hu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Ov(n,e,t){if(t&4194048){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,v_(n,t)}}var ll={readContext:fn,use:ju,useCallback:Bt,useContext:Bt,useEffect:Bt,useImperativeHandle:Bt,useLayoutEffect:Bt,useInsertionEffect:Bt,useMemo:Bt,useReducer:Bt,useRef:Bt,useState:Bt,useDebugValue:Bt,useDeferredValue:Bt,useTransition:Bt,useSyncExternalStore:Bt,useId:Bt,useHostTransitionStatus:Bt,useFormState:Bt,useActionState:Bt,useOptimistic:Bt,useMemoCache:Bt,useCacheRefresh:Bt};ll.useEffectEvent=Bt;var Pv={readContext:fn,use:ju,useCallback:function(n,e){return yn().memoizedState=[n,e===void 0?null:e],n},useContext:fn,useEffect:I0,useImperativeHandle:function(n,e,t){t=t!=null?t.concat([n]):null,Hc(4194308,4,bv.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Hc(4194308,4,n,e)},useInsertionEffect:function(n,e){Hc(4,2,n,e)},useMemo:function(n,e){var t=yn();e=e===void 0?null:e;var i=n();if(Rs){Ca(!0);try{n()}finally{Ca(!1)}}return t.memoizedState=[i,e],i},useReducer:function(n,e,t){var i=yn();if(t!==void 0){var a=t(e);if(Rs){Ca(!0);try{t(e)}finally{Ca(!1)}}}else a=e;return i.memoizedState=i.baseState=a,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:a},i.queue=n,n=n.dispatch=IM.bind(null,Ge,n),[i.memoizedState,n]},useRef:function(n){var e=yn();return n={current:n},e.memoizedState=n},useState:function(n){n=nd(n);var e=n.queue,t=Lv.bind(null,Ge,e);return e.dispatch=t,[n.memoizedState,t]},useDebugValue:em,useDeferredValue:function(n,e){var t=yn();return tm(t,n,e)},useTransition:function(){var n=nd(!1);return n=wv.bind(null,Ge,n.queue,!0,!1),yn().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,e,t){var i=Ge,a=yn();if(nt){if(t===void 0)throw Error(Z(407));t=t()}else{if(t=e(),bt===null)throw Error(Z(349));tt&127||lv(i,e,t)}a.memoizedState=t;var s={value:t,getSnapshot:e};return a.queue=s,I0(uv.bind(null,i,s,n),[n]),i.flags|=2048,Fr(9,{destroy:void 0},cv.bind(null,i,s,t,e),null),t},useId:function(){var n=yn(),e=bt.identifierPrefix;if(nt){var t=Ai,i=Ei;t=(i&~(1<<32-qn(i)-1)).toString(32)+t,e="_"+e+"R_"+t,t=du++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=RM++,e="_"+e+"r_"+t.toString(32)+"_";return n.memoizedState=e},useHostTransitionStatus:nm,useFormState:N0,useActionState:N0,useOptimistic:function(n){var e=yn();e.memoizedState=e.baseState=n;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=im.bind(null,Ge,!0,t),t.dispatch=e,[n,e]},useMemoCache:Kp,useCacheRefresh:function(){return yn().memoizedState=PM.bind(null,Ge)},useEffectEvent:function(n){var e=yn(),t={impl:n};return e.memoizedState=t,function(){if(lt&2)throw Error(Z(440));return t.impl.apply(void 0,arguments)}}},am={readContext:fn,use:ju,useCallback:Tv,useContext:fn,useEffect:$p,useImperativeHandle:Mv,useInsertionEffect:yv,useLayoutEffect:Sv,useMemo:Ev,useReducer:Fc,useRef:_v,useState:function(){return Fc(ca)},useDebugValue:em,useDeferredValue:function(n,e){var t=Vt();return Av(t,_t.memoizedState,n,e)},useTransition:function(){var n=Fc(ca)[0],e=Vt().memoizedState;return[typeof n=="boolean"?n:Ul(n),e]},useSyncExternalStore:ov,useId:Dv,useHostTransitionStatus:nm,useFormState:O0,useActionState:O0,useOptimistic:function(n,e){var t=Vt();return dv(t,_t,n,e)},useMemoCache:Kp,useCacheRefresh:Uv};am.useEffectEvent=vv;var Iv={readContext:fn,use:ju,useCallback:Tv,useContext:fn,useEffect:$p,useImperativeHandle:Mv,useInsertionEffect:yv,useLayoutEffect:Sv,useMemo:Ev,useReducer:Cf,useRef:_v,useState:function(){return Cf(ca)},useDebugValue:em,useDeferredValue:function(n,e){var t=Vt();return _t===null?tm(t,n,e):Av(t,_t.memoizedState,n,e)},useTransition:function(){var n=Cf(ca)[0],e=Vt().memoizedState;return[typeof n=="boolean"?n:Ul(n),e]},useSyncExternalStore:ov,useId:Dv,useHostTransitionStatus:nm,useFormState:P0,useActionState:P0,useOptimistic:function(n,e){var t=Vt();return _t!==null?dv(t,_t,n,e):(t.baseState=n,[n,t.queue.dispatch])},useMemoCache:Kp,useCacheRefresh:Uv};Iv.useEffectEvent=vv;function Rf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Rt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var sd={enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Yn(),a=Ia(i);a.payload=e,t!=null&&(a.callback=t),e=za(n,a,i),e!==null&&(Ln(e,n,i),Vo(e,n,i))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Yn(),a=Ia(i);a.tag=1,a.payload=e,t!=null&&(a.callback=t),e=za(n,a,i),e!==null&&(Ln(e,n,i),Vo(e,n,i))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Yn(),i=Ia(t);i.tag=2,e!=null&&(i.callback=e),e=za(n,i,t),e!==null&&(Ln(e,n,t),Vo(e,n,t))}};function z0(n,e,t,i,a,s,r){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,r):e.prototype&&e.prototype.isPureReactComponent?!il(t,i)||!il(a,s):!0}function B0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&sd.enqueueReplaceState(e,e.state,null)}function Ds(n,e){var t=e;if("ref"in e){t={};for(var i in e)i!=="ref"&&(t[i]=e[i])}if(n=n.defaultProps){t===e&&(t=Rt({},t));for(var a in n)t[a]===void 0&&(t[a]=n[a])}return t}function zv(n){su(n)}function Bv(n){console.error(n)}function Fv(n){su(n)}function pu(n,e){try{var t=n.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function F0(n,e,t){try{var i=n.onCaughtError;i(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function rd(n,e,t){return t=Ia(t),t.tag=3,t.payload={element:null},t.callback=function(){pu(n,e)},t}function Hv(n){return n=Ia(n),n.tag=3,n}function Gv(n,e,t,i){var a=t.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;n.payload=function(){return a(s)},n.callback=function(){F0(e,t,i)}}var r=t.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(n.callback=function(){F0(e,t,i),typeof a!="function"&&(Ba===null?Ba=new Set([this]):Ba.add(this));var l=i.stack;this.componentDidCatch(i.value,{componentStack:l!==null?l:""})})}function zM(n,e,t,i,a){if(t.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=t.alternate,e!==null&&to(e,t,a,!0),t=Qn.current,t!==null){switch(t.tag){case 31:case 13:return ci===null?vu():t.alternate===null&&Ft===0&&(Ft=3),t.flags&=-257,t.flags|=65536,t.lanes=a,i===cu?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([i]):e.add(i),Hf(n,i,a)),!1;case 22:return t.flags|=65536,i===cu?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([i]):t.add(i)),Hf(n,i,a)),!1}throw Error(Z(435,t.tag))}return Hf(n,i,a),vu(),!1}if(nt)return e=Qn.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=a,i!==Yh&&(n=Error(Z(422),{cause:i}),sl(ri(n,t)))):(i!==Yh&&(e=Error(Z(423),{cause:i}),sl(ri(e,t))),n=n.current.alternate,n.flags|=65536,a&=-a,n.lanes|=a,i=ri(i,t),a=rd(n.stateNode,i,a),wf(n,a),Ft!==4&&(Ft=2)),!1;var s=Error(Z(520),{cause:i});if(s=ri(s,t),jo===null?jo=[s]:jo.push(s),Ft!==4&&(Ft=2),e===null)return!0;i=ri(i,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,n=a&-a,t.lanes|=n,n=rd(t.stateNode,i,n),wf(t,n),!1;case 1:if(e=t.type,s=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ba===null||!Ba.has(s))))return t.flags|=65536,a&=-a,t.lanes|=a,a=Hv(a),Gv(a,n,t,i),wf(t,a),!1}t=t.return}while(t!==null);return!1}var sm=Error(Z(461)),Zt=!1;function ln(n,e,t,i){e.child=n===null?tv(e,null,t,i):Cs(e,n.child,t,i)}function H0(n,e,t,i,a){t=t.render;var s=e.ref;if("ref"in i){var r={};for(var l in i)l!=="ref"&&(r[l]=i[l])}else r=i;return ws(e),i=Yp(n,e,t,r,s,a),l=jp(),n!==null&&!Zt?(Zp(n,e,a),ua(n,e,a)):(nt&&l&&Fp(e),e.flags|=1,ln(n,e,i,a),e.child)}function G0(n,e,t,i,a){if(n===null){var s=t.type;return typeof s=="function"&&!Bp(s)&&s.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=s,Vv(n,e,s,i,a)):(n=zc(t.type,null,i,e,e.mode,a),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!rm(n,a)){var r=s.memoizedProps;if(t=t.compare,t=t!==null?t:il,t(r,i)&&n.ref===e.ref)return ua(n,e,a)}return e.flags|=1,n=ta(s,i),n.ref=e.ref,n.return=e,e.child=n}function Vv(n,e,t,i,a){if(n!==null){var s=n.memoizedProps;if(il(s,i)&&n.ref===e.ref)if(Zt=!1,e.pendingProps=i=s,rm(n,a))n.flags&131072&&(Zt=!0);else return e.lanes=n.lanes,ua(n,e,a)}return od(n,e,t,i,a)}function kv(n,e,t,i){var a=i.children,s=n!==null?n.memoizedState:null;if(n===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(e.flags&128){if(s=s!==null?s.baseLanes|t:t,n!==null){for(i=e.child=n.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,e.child=null;return V0(n,e,s,t,i)}if(t&536870912)e.memoizedState={baseLanes:0,cachePool:null},n!==null&&Bc(e,s!==null?s.cachePool:null),s!==null?D0(e,s):ed(),av(e);else return i=e.lanes=536870912,V0(n,e,s!==null?s.baseLanes|t:t,t,i)}else s!==null?(Bc(e,s.cachePool),D0(e,s),Ea(),e.memoizedState=null):(n!==null&&Bc(e,null),ed(),Ea());return ln(n,e,a,t),e.child}function Oo(n,e){return n!==null&&n.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function V0(n,e,t,i,a){var s=Vp();return s=s===null?null:{parent:jt._currentValue,pool:s},e.memoizedState={baseLanes:t,cachePool:s},n!==null&&Bc(e,null),ed(),av(e),n!==null&&to(n,e,i,!0),e.childLanes=a,null}function Gc(n,e){return e=mu({mode:e.mode,children:e.children},n.mode),e.ref=n.ref,n.child=e,e.return=n,e}function k0(n,e,t){return Cs(e,n.child,null,t),n=Gc(e,e.pendingProps),n.flags|=2,Gn(e),e.memoizedState=null,n}function BM(n,e,t){var i=e.pendingProps,a=(e.flags&128)!==0;if(e.flags&=-129,n===null){if(nt){if(i.mode==="hidden")return n=Gc(e,i),e.lanes=536870912,Oo(null,n);if(td(e),(n=wt)?(n=Py(n,oi),n=n!==null&&n.data==="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:Xa!==null?{id:Ei,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},t=j_(n),t.return=e,e.child=t,un=e,wt=null)):n=null,n===null)throw Wa(e);return e.lanes=536870912,null}return Gc(e,i)}var s=n.memoizedState;if(s!==null){var r=s.dehydrated;if(td(e),a)if(e.flags&256)e.flags&=-257,e=k0(n,e,t);else if(e.memoizedState!==null)e.child=n.child,e.flags|=128,e=null;else throw Error(Z(558));else if(Zt||to(n,e,t,!1),a=(t&n.childLanes)!==0,Zt||a){if(i=bt,i!==null&&(r=y_(i,t),r!==0&&r!==s.retryLane))throw s.retryLane=r,Ps(n,r),Ln(i,n,r),sm;vu(),e=k0(n,e,t)}else n=s.treeContext,wt=ui(r.nextSibling),un=e,nt=!0,Pa=null,oi=!1,n!==null&&Q_(e,n),e=Gc(e,i),e.flags|=4096;return e}return n=ta(n.child,{mode:i.mode,children:i.children}),n.ref=e.ref,e.child=n,n.return=e,n}function Vc(n,e){var t=e.ref;if(t===null)n!==null&&n.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(Z(284));(n===null||n.ref!==t)&&(e.flags|=4194816)}}function od(n,e,t,i,a){return ws(e),t=Yp(n,e,t,i,void 0,a),i=jp(),n!==null&&!Zt?(Zp(n,e,a),ua(n,e,a)):(nt&&i&&Fp(e),e.flags|=1,ln(n,e,t,a),e.child)}function X0(n,e,t,i,a,s){return ws(e),e.updateQueue=null,t=rv(e,i,t,a),sv(n),i=jp(),n!==null&&!Zt?(Zp(n,e,s),ua(n,e,s)):(nt&&i&&Fp(e),e.flags|=1,ln(n,e,t,s),e.child)}function W0(n,e,t,i,a){if(ws(e),e.stateNode===null){var s=yr,r=t.contextType;typeof r=="object"&&r!==null&&(s=fn(r)),s=new t(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=sd,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},Xp(e),r=t.contextType,s.context=typeof r=="object"&&r!==null?fn(r):yr,s.state=e.memoizedState,r=t.getDerivedStateFromProps,typeof r=="function"&&(Rf(e,t,r,i),s.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&sd.enqueueReplaceState(s,s.state,null),Xo(e,i,s,a),ko(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(n===null){s=e.stateNode;var l=e.memoizedProps,u=Ds(t,l);s.props=u;var h=s.context,p=t.contextType;r=yr,typeof p=="object"&&p!==null&&(r=fn(p));var o=t.getDerivedStateFromProps;p=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function",l=e.pendingProps!==l,p||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l||h!==r)&&B0(e,s,i,r),ba=!1;var c=e.memoizedState;s.state=c,Xo(e,i,s,a),ko(),h=e.memoizedState,l||c!==h||ba?(typeof o=="function"&&(Rf(e,t,o,i),h=e.memoizedState),(u=ba||z0(e,t,u,i,c,h,r))?(p||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=h),s.props=i,s.state=h,s.context=r,i=u):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,Jh(n,e),r=e.memoizedProps,p=Ds(t,r),s.props=p,o=e.pendingProps,c=s.context,h=t.contextType,u=yr,typeof h=="object"&&h!==null&&(u=fn(h)),l=t.getDerivedStateFromProps,(h=typeof l=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==o||c!==u)&&B0(e,s,i,u),ba=!1,c=e.memoizedState,s.state=c,Xo(e,i,s,a),ko();var f=e.memoizedState;r!==o||c!==f||ba||n!==null&&n.dependencies!==null&&lu(n.dependencies)?(typeof l=="function"&&(Rf(e,t,l,i),f=e.memoizedState),(p=ba||z0(e,t,p,i,c,f,u)||n!==null&&n.dependencies!==null&&lu(n.dependencies))?(h||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,f,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,f,u)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===n.memoizedProps&&c===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===n.memoizedProps&&c===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=f),s.props=i,s.state=f,s.context=u,i=p):(typeof s.componentDidUpdate!="function"||r===n.memoizedProps&&c===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===n.memoizedProps&&c===n.memoizedState||(e.flags|=1024),i=!1)}return s=i,Vc(n,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,t=i&&typeof t.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,n!==null&&i?(e.child=Cs(e,n.child,null,a),e.child=Cs(e,null,t,a)):ln(n,e,t,a),e.memoizedState=s.state,n=e.child):n=ua(n,e,a),n}function q0(n,e,t,i){return As(),e.flags|=256,ln(n,e,t,i),e.child}var Df={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Uf(n){return{baseLanes:n,cachePool:J_()}}function Lf(n,e,t){return n=n!==null?n.childLanes&~t:0,e&&(n|=kn),n}function Xv(n,e,t){var i=e.pendingProps,a=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=n!==null&&n.memoizedState===null?!1:(Gt.current&2)!==0),r&&(a=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,n===null){if(nt){if(a?Ta(e):Ea(),(n=wt)?(n=Py(n,oi),n=n!==null&&n.data!=="&"?n:null,n!==null&&(e.memoizedState={dehydrated:n,treeContext:Xa!==null?{id:Ei,overflow:Ai}:null,retryLane:536870912,hydrationErrors:null},t=j_(n),t.return=e,e.child=t,un=e,wt=null)):n=null,n===null)throw Wa(e);return Sd(n)?e.lanes=32:e.lanes=536870912,null}var l=i.children;return i=i.fallback,a?(Ea(),a=e.mode,l=mu({mode:"hidden",children:l},a),i=bs(i,a,t,null),l.return=e,i.return=e,l.sibling=i,e.child=l,i=e.child,i.memoizedState=Uf(t),i.childLanes=Lf(n,r,t),e.memoizedState=Df,Oo(null,i)):(Ta(e),ld(e,l))}var u=n.memoizedState;if(u!==null&&(l=u.dehydrated,l!==null)){if(s)e.flags&256?(Ta(e),e.flags&=-257,e=Nf(n,e,t)):e.memoizedState!==null?(Ea(),e.child=n.child,e.flags|=128,e=null):(Ea(),l=i.fallback,a=e.mode,i=mu({mode:"visible",children:i.children},a),l=bs(l,a,t,null),l.flags|=2,i.return=e,l.return=e,i.sibling=l,e.child=i,Cs(e,n.child,null,t),i=e.child,i.memoizedState=Uf(t),i.childLanes=Lf(n,r,t),e.memoizedState=Df,e=Oo(null,i));else if(Ta(e),Sd(l)){if(r=l.nextSibling&&l.nextSibling.dataset,r)var h=r.dgst;r=h,i=Error(Z(419)),i.stack="",i.digest=r,sl({value:i,source:null,stack:null}),e=Nf(n,e,t)}else if(Zt||to(n,e,t,!1),r=(t&n.childLanes)!==0,Zt||r){if(r=bt,r!==null&&(i=y_(r,t),i!==0&&i!==u.retryLane))throw u.retryLane=i,Ps(n,i),Ln(r,n,i),sm;yd(l)||vu(),e=Nf(n,e,t)}else yd(l)?(e.flags|=192,e.child=n.child,e=null):(n=u.treeContext,wt=ui(l.nextSibling),un=e,nt=!0,Pa=null,oi=!1,n!==null&&Q_(e,n),e=ld(e,i.children),e.flags|=4096);return e}return a?(Ea(),l=i.fallback,a=e.mode,u=n.child,h=u.sibling,i=ta(u,{mode:"hidden",children:i.children}),i.subtreeFlags=u.subtreeFlags&65011712,h!==null?l=ta(h,l):(l=bs(l,a,t,null),l.flags|=2),l.return=e,i.return=e,i.sibling=l,e.child=i,Oo(null,i),i=e.child,l=n.child.memoizedState,l===null?l=Uf(t):(a=l.cachePool,a!==null?(u=jt._currentValue,a=a.parent!==u?{parent:u,pool:u}:a):a=J_(),l={baseLanes:l.baseLanes|t,cachePool:a}),i.memoizedState=l,i.childLanes=Lf(n,r,t),e.memoizedState=Df,Oo(n.child,i)):(Ta(e),t=n.child,n=t.sibling,t=ta(t,{mode:"visible",children:i.children}),t.return=e,t.sibling=null,n!==null&&(r=e.deletions,r===null?(e.deletions=[n],e.flags|=16):r.push(n)),e.child=t,e.memoizedState=null,t)}function ld(n,e){return e=mu({mode:"visible",children:e},n.mode),e.return=n,n.child=e}function mu(n,e){return n=Vn(22,n,null,e),n.lanes=0,n}function Nf(n,e,t){return Cs(e,n.child,null,t),n=ld(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function Y0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Zh(n.return,e,t)}function Of(n,e,t,i,a,s){var r=n.memoizedState;r===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:a,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=t,r.tailMode=a,r.treeForkCount=s)}function Wv(n,e,t){var i=e.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=Gt.current,l=(r&2)!==0;if(l?(r=r&1|2,e.flags|=128):r&=1,Tt(Gt,r),ln(n,e,i,t),i=nt?al:0,!l&&n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Y0(n,t,e);else if(n.tag===19)Y0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(a){case"forwards":for(t=e.child,a=null;t!==null;)n=t.alternate,n!==null&&fu(n)===null&&(a=t),t=t.sibling;t=a,t===null?(a=e.child,e.child=null):(a=t.sibling,t.sibling=null),Of(e,!1,a,t,s,i);break;case"backwards":case"unstable_legacy-backwards":for(t=null,a=e.child,e.child=null;a!==null;){if(n=a.alternate,n!==null&&fu(n)===null){e.child=a;break}n=a.sibling,a.sibling=t,t=a,a=n}Of(e,!0,t,null,s,i);break;case"together":Of(e,!1,null,null,void 0,i);break;default:e.memoizedState=null}return e.child}function ua(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ya|=e.lanes,!(t&e.childLanes))if(n!==null){if(to(n,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(n!==null&&e.child!==n.child)throw Error(Z(153));if(e.child!==null){for(n=e.child,t=ta(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=ta(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function rm(n,e){return n.lanes&e?!0:(n=n.dependencies,!!(n!==null&&lu(n)))}function FM(n,e,t){switch(e.tag){case 3:tu(e,e.stateNode.containerInfo),Ma(e,jt,n.memoizedState.cache),As();break;case 27:case 5:Ih(e);break;case 4:tu(e,e.stateNode.containerInfo);break;case 10:Ma(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,td(e),null;break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(Ta(e),e.flags|=128,null):t&e.child.childLanes?Xv(n,e,t):(Ta(e),n=ua(n,e,t),n!==null?n.sibling:null);Ta(e);break;case 19:var a=(n.flags&128)!==0;if(i=(t&e.childLanes)!==0,i||(to(n,e,t,!1),i=(t&e.childLanes)!==0),a){if(i)return Wv(n,e,t);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Tt(Gt,Gt.current),i)break;return null;case 22:return e.lanes=0,kv(n,e,t,e.pendingProps);case 24:Ma(e,jt,n.memoizedState.cache)}return ua(n,e,t)}function qv(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps)Zt=!0;else{if(!rm(n,t)&&!(e.flags&128))return Zt=!1,FM(n,e,t);Zt=!!(n.flags&131072)}else Zt=!1,nt&&e.flags&1048576&&Z_(e,al,e.index);switch(e.lanes=0,e.tag){case 16:e:{var i=e.pendingProps;if(n=fs(e.elementType),e.type=n,typeof n=="function")Bp(n)?(i=Ds(n,i),e.tag=1,e=W0(null,e,n,i,t)):(e.tag=0,e=od(null,e,n,i,t));else{if(n!=null){var a=n.$$typeof;if(a===Tp){e.tag=11,e=H0(null,e,n,i,t);break e}else if(a===Ep){e.tag=14,e=G0(null,e,n,i,t);break e}}throw e=Oh(n)||n,Error(Z(306,e,""))}}return e;case 0:return od(n,e,e.type,e.pendingProps,t);case 1:return i=e.type,a=Ds(i,e.pendingProps),W0(n,e,i,a,t);case 3:e:{if(tu(e,e.stateNode.containerInfo),n===null)throw Error(Z(387));i=e.pendingProps;var s=e.memoizedState;a=s.element,Jh(n,e),Xo(e,i,null,t);var r=e.memoizedState;if(i=r.cache,Ma(e,jt,i),i!==s.cache&&Qh(e,[jt],t,!0),ko(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=q0(n,e,i,t);break e}else if(i!==a){a=ri(Error(Z(424)),e),sl(a),e=q0(n,e,i,t);break e}else{switch(n=e.stateNode.containerInfo,n.nodeType){case 9:n=n.body;break;default:n=n.nodeName==="HTML"?n.ownerDocument.body:n}for(wt=ui(n.firstChild),un=e,nt=!0,Pa=null,oi=!0,t=tv(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling}else{if(As(),i===a){e=ua(n,e,t);break e}ln(n,e,i,t)}e=e.child}return e;case 26:return Vc(n,e),n===null?(t=dg(e.type,null,e.pendingProps,null))?e.memoizedState=t:nt||(t=e.type,n=e.pendingProps,i=Mu(Oa.current).createElement(t),i[cn]=e,i[On]=n,dn(i,t,n),nn(i),e.stateNode=i):e.memoizedState=dg(e.type,n.memoizedProps,e.pendingProps,n.memoizedState),null;case 27:return Ih(e),n===null&&nt&&(i=e.stateNode=Iy(e.type,e.pendingProps,Oa.current),un=e,oi=!0,a=wt,Ka(e.type)?(bd=a,wt=ui(i.firstChild)):wt=a),ln(n,e,e.pendingProps.children,t),Vc(n,e),n===null&&(e.flags|=4194304),e.child;case 5:return n===null&&nt&&((a=i=wt)&&(i=m1(i,e.type,e.pendingProps,oi),i!==null?(e.stateNode=i,un=e,wt=ui(i.firstChild),oi=!1,a=!0):a=!1),a||Wa(e)),Ih(e),a=e.type,s=e.pendingProps,r=n!==null?n.memoizedProps:null,i=s.children,_d(a,s)?i=null:r!==null&&_d(a,r)&&(e.flags|=32),e.memoizedState!==null&&(a=Yp(n,e,DM,null,null,t),fl._currentValue=a),Vc(n,e),ln(n,e,i,t),e.child;case 6:return n===null&&nt&&((n=t=wt)&&(t=g1(t,e.pendingProps,oi),t!==null?(e.stateNode=t,un=e,wt=null,n=!0):n=!1),n||Wa(e)),null;case 13:return Xv(n,e,t);case 4:return tu(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Cs(e,null,i,t):ln(n,e,i,t),e.child;case 11:return H0(n,e,e.type,e.pendingProps,t);case 7:return ln(n,e,e.pendingProps,t),e.child;case 8:return ln(n,e,e.pendingProps.children,t),e.child;case 12:return ln(n,e,e.pendingProps.children,t),e.child;case 10:return i=e.pendingProps,Ma(e,e.type,i.value),ln(n,e,i.children,t),e.child;case 9:return a=e.type._context,i=e.pendingProps.children,ws(e),a=fn(a),i=i(a),e.flags|=1,ln(n,e,i,t),e.child;case 14:return G0(n,e,e.type,e.pendingProps,t);case 15:return Vv(n,e,e.type,e.pendingProps,t);case 19:return Wv(n,e,t);case 31:return BM(n,e,t);case 22:return kv(n,e,t,e.pendingProps);case 24:return ws(e),i=fn(jt),n===null?(a=Vp(),a===null&&(a=bt,s=Gp(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=t),a=s),e.memoizedState={parent:i,cache:a},Xp(e),Ma(e,jt,a)):(n.lanes&t&&(Jh(n,e),Xo(e,null,null,t),ko()),a=n.memoizedState,s=e.memoizedState,a.parent!==i?(a={parent:i,cache:i},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),Ma(e,jt,i)):(i=s.cache,Ma(e,jt,i),i!==a.cache&&Qh(e,[jt],t,!0))),ln(n,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(Z(156,e.tag))}function Bi(n){n.flags|=4}function Pf(n,e,t,i,a){if((e=(n.mode&32)!==0)&&(e=!1),e){if(n.flags|=16777216,(a&335544128)===a)if(n.stateNode.complete)n.flags|=8192;else if(gy())n.flags|=8192;else throw Ts=cu,kp}else n.flags&=-16777217}function j0(n,e){if(e.type!=="stylesheet"||e.state.loading&4)n.flags&=-16777217;else if(n.flags|=16777216,!Fy(e))if(gy())n.flags|=8192;else throw Ts=cu,kp}function Ql(n,e){e!==null&&(n.flags|=4),n.flags&16384&&(e=n.tag!==22?x_():536870912,n.lanes|=e,Hr|=e)}function xo(n,e){if(!nt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function At(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function HM(n,e,t){var i=e.pendingProps;switch(Hp(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return At(e),null;case 1:return At(e),null;case 3:return t=e.stateNode,i=null,n!==null&&(i=n.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),na(jt),Or(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(n===null||n.child===null)&&(Hs(e)?Bi(e):n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Af())),At(e),null;case 26:var a=e.type,s=e.memoizedState;return n===null?(Bi(e),s!==null?(At(e),j0(e,s)):(At(e),Pf(e,a,null,i,t))):s?s!==n.memoizedState?(Bi(e),At(e),j0(e,s)):(At(e),e.flags&=-16777217):(n=n.memoizedProps,n!==i&&Bi(e),At(e),Pf(e,a,n,i,t)),null;case 27:if(nu(e),t=Oa.current,a=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==i&&Bi(e);else{if(!i){if(e.stateNode===null)throw Error(Z(166));return At(e),null}n=Di.current,Hs(e)?M0(e):(n=Iy(a,i,t),e.stateNode=n,Bi(e))}return At(e),null;case 5:if(nu(e),a=e.type,n!==null&&e.stateNode!=null)n.memoizedProps!==i&&Bi(e);else{if(!i){if(e.stateNode===null)throw Error(Z(166));return At(e),null}if(s=Di.current,Hs(e))M0(e);else{var r=Mu(Oa.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[cn]=e,s[On]=i;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(dn(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&Bi(e)}}return At(e),Pf(e,e.type,n===null?null:n.memoizedProps,e.pendingProps,t),null;case 6:if(n&&e.stateNode!=null)n.memoizedProps!==i&&Bi(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Z(166));if(n=Oa.current,Hs(e)){if(n=e.stateNode,t=e.memoizedProps,i=null,a=un,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}n[cn]=e,n=!!(n.nodeValue===t||i!==null&&i.suppressHydrationWarning===!0||Ly(n.nodeValue,t)),n||Wa(e,!0)}else n=Mu(n).createTextNode(i),n[cn]=e,e.stateNode=n}return At(e),null;case 31:if(t=e.memoizedState,n===null||n.memoizedState!==null){if(i=Hs(e),t!==null){if(n===null){if(!i)throw Error(Z(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Z(557));n[cn]=e}else As(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;At(e),n=!1}else t=Af(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=t),n=!0;if(!n)return e.flags&256?(Gn(e),e):(Gn(e),null);if(e.flags&128)throw Error(Z(558))}return At(e),null;case 13:if(i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(a=Hs(e),i!==null&&i.dehydrated!==null){if(n===null){if(!a)throw Error(Z(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(Z(317));a[cn]=e}else As(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;At(e),a=!1}else a=Af(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=a),a=!0;if(!a)return e.flags&256?(Gn(e),e):(Gn(e),null)}return Gn(e),e.flags&128?(e.lanes=t,e):(t=i!==null,n=n!==null&&n.memoizedState!==null,t&&(i=e.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),t!==n&&t&&(e.child.flags|=8192),Ql(e,e.updateQueue),At(e),null);case 4:return Or(),n===null&&dm(e.stateNode.containerInfo),At(e),null;case 10:return na(e.type),At(e),null;case 19:if(sn(Gt),i=e.memoizedState,i===null)return At(e),null;if(a=(e.flags&128)!==0,s=i.rendering,s===null)if(a)xo(i,!1);else{if(Ft!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(s=fu(n),s!==null){for(e.flags|=128,xo(i,!1),n=s.updateQueue,e.updateQueue=n,Ql(e,n),e.subtreeFlags=0,n=t,t=e.child;t!==null;)Y_(t,n),t=t.sibling;return Tt(Gt,Gt.current&1|2),nt&&Zi(e,i.treeForkCount),e.child}n=n.sibling}i.tail!==null&&Xn()>xu&&(e.flags|=128,a=!0,xo(i,!1),e.lanes=4194304)}else{if(!a)if(n=fu(s),n!==null){if(e.flags|=128,a=!0,n=n.updateQueue,e.updateQueue=n,Ql(e,n),xo(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!nt)return At(e),null}else 2*Xn()-i.renderingStartTime>xu&&t!==536870912&&(e.flags|=128,a=!0,xo(i,!1),e.lanes=4194304);i.isBackwards?(s.sibling=e.child,e.child=s):(n=i.last,n!==null?n.sibling=s:e.child=s,i.last=s)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=Xn(),n.sibling=null,t=Gt.current,Tt(Gt,a?t&1|2:t&1),nt&&Zi(e,i.treeForkCount),n):(At(e),null);case 22:case 23:return Gn(e),Wp(),i=e.memoizedState!==null,n!==null?n.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?t&536870912&&!(e.flags&128)&&(At(e),e.subtreeFlags&6&&(e.flags|=8192)):At(e),t=e.updateQueue,t!==null&&Ql(e,t.retryQueue),t=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==t&&(e.flags|=2048),n!==null&&sn(Ms),null;case 24:return t=null,n!==null&&(t=n.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),na(jt),At(e),null;case 25:return null;case 30:return null}throw Error(Z(156,e.tag))}function GM(n,e){switch(Hp(e),e.tag){case 1:return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return na(jt),Or(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 26:case 27:case 5:return nu(e),null;case 31:if(e.memoizedState!==null){if(Gn(e),e.alternate===null)throw Error(Z(340));As()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 13:if(Gn(e),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Z(340));As()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return sn(Gt),null;case 4:return Or(),null;case 10:return na(e.type),null;case 22:case 23:return Gn(e),Wp(),n!==null&&sn(Ms),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 24:return na(jt),null;case 25:return null;default:return null}}function Yv(n,e){switch(Hp(e),e.tag){case 3:na(jt),Or();break;case 26:case 27:case 5:nu(e);break;case 4:Or();break;case 31:e.memoizedState!==null&&Gn(e);break;case 13:Gn(e);break;case 19:sn(Gt);break;case 10:na(e.type);break;case 22:case 23:Gn(e),Wp(),n!==null&&sn(Ms);break;case 24:na(jt)}}function Ll(n,e){try{var t=e.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var a=i.next;t=a;do{if((t.tag&n)===n){i=void 0;var s=t.create,r=t.inst;i=s(),r.destroy=i}t=t.next}while(t!==a)}}catch(l){dt(e,e.return,l)}}function qa(n,e,t){try{var i=e.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&n)===n){var r=i.inst,l=r.destroy;if(l!==void 0){r.destroy=void 0,a=e;var u=t,h=l;try{h()}catch(p){dt(a,u,p)}}}i=i.next}while(i!==s)}}catch(p){dt(e,e.return,p)}}function jv(n){var e=n.updateQueue;if(e!==null){var t=n.stateNode;try{iv(e,t)}catch(i){dt(n,n.return,i)}}}function Zv(n,e,t){t.props=Ds(n.type,n.memoizedProps),t.state=n.memoizedState;try{t.componentWillUnmount()}catch(i){dt(n,e,i)}}function qo(n,e){try{var t=n.ref;if(t!==null){switch(n.tag){case 26:case 27:case 5:var i=n.stateNode;break;case 30:i=n.stateNode;break;default:i=n.stateNode}typeof t=="function"?n.refCleanup=t(i):t.current=i}}catch(a){dt(n,e,a)}}function wi(n,e){var t=n.ref,i=n.refCleanup;if(t!==null)if(typeof i=="function")try{i()}catch(a){dt(n,e,a)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(a){dt(n,e,a)}else t.current=null}function Qv(n){var e=n.type,t=n.memoizedProps,i=n.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&i.focus();break e;case"img":t.src?i.src=t.src:t.srcSet&&(i.srcset=t.srcSet)}}catch(a){dt(n,n.return,a)}}function If(n,e,t){try{var i=n.stateNode;c1(i,n.type,t,e),i[On]=e}catch(a){dt(n,n.return,a)}}function Kv(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&Ka(n.type)||n.tag===4}function zf(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Kv(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&Ka(n.type)||n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function cd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(n,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(n),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ji));else if(i!==4&&(i===27&&Ka(n.type)&&(t=n.stateNode,e=null),n=n.child,n!==null))for(cd(n,e,t),n=n.sibling;n!==null;)cd(n,e,t),n=n.sibling}function gu(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(i===27&&Ka(n.type)&&(t=n.stateNode),n=n.child,n!==null))for(gu(n,e,t),n=n.sibling;n!==null;)gu(n,e,t),n=n.sibling}function Jv(n){var e=n.stateNode,t=n.memoizedProps;try{for(var i=n.type,a=e.attributes;a.length;)e.removeAttributeNode(a[0]);dn(e,i,t),e[cn]=n,e[On]=t}catch(s){dt(n,n.return,s)}}var Qi=!1,Yt=!1,Bf=!1,Z0=typeof WeakSet=="function"?WeakSet:Set,tn=null;function VM(n,e){if(n=n.containerInfo,gd=wu,n=F_(n),Pp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var r=0,l=-1,u=-1,h=0,p=0,o=n,c=null;t:for(;;){for(var f;o!==t||a!==0&&o.nodeType!==3||(l=r+a),o!==s||i!==0&&o.nodeType!==3||(u=r+i),o.nodeType===3&&(r+=o.nodeValue.length),(f=o.firstChild)!==null;)c=o,o=f;for(;;){if(o===n)break t;if(c===t&&++h===a&&(l=r),c===s&&++p===i&&(u=r),(f=o.nextSibling)!==null)break;o=c,c=o.parentNode}o=f}t=l===-1||u===-1?null:{start:l,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(xd={focusedElem:n,selectionRange:t},wu=!1,tn=e;tn!==null;)if(e=tn,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,tn=n;else for(;tn!==null;){switch(e=tn,s=e.alternate,n=e.flags,e.tag){case 0:if(n&4&&(n=e.updateQueue,n=n!==null?n.events:null,n!==null))for(t=0;t<n.length;t++)a=n[t],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(n&1024&&s!==null){n=void 0,t=e,a=s.memoizedProps,s=s.memoizedState,i=t.stateNode;try{var m=Ds(t.type,a);n=i.getSnapshotBeforeUpdate(m,s),i.__reactInternalSnapshotBeforeUpdate=n}catch(_){dt(t,t.return,_)}}break;case 3:if(n&1024){if(n=e.stateNode.containerInfo,t=n.nodeType,t===9)vd(n);else if(t===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":vd(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(n&1024)throw Error(Z(163))}if(n=e.sibling,n!==null){n.return=e.return,tn=n;break}tn=e.return}}function $v(n,e,t){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Hi(n,t),i&4&&Ll(5,t);break;case 1:if(Hi(n,t),i&4)if(n=t.stateNode,e===null)try{n.componentDidMount()}catch(r){dt(t,t.return,r)}else{var a=Ds(t.type,e.memoizedProps);e=e.memoizedState;try{n.componentDidUpdate(a,e,n.__reactInternalSnapshotBeforeUpdate)}catch(r){dt(t,t.return,r)}}i&64&&jv(t),i&512&&qo(t,t.return);break;case 3:if(Hi(n,t),i&64&&(n=t.updateQueue,n!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{iv(n,e)}catch(r){dt(t,t.return,r)}}break;case 27:e===null&&i&4&&Jv(t);case 26:case 5:Hi(n,t),e===null&&i&4&&Qv(t),i&512&&qo(t,t.return);break;case 12:Hi(n,t);break;case 31:Hi(n,t),i&4&&ny(n,t);break;case 13:Hi(n,t),i&4&&iy(n,t),i&64&&(n=t.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(t=KM.bind(null,t),x1(n,t))));break;case 22:if(i=t.memoizedState!==null||Qi,!i){e=e!==null&&e.memoizedState!==null||Yt,a=Qi;var s=Yt;Qi=i,(Yt=e)&&!s?Yi(n,t,(t.subtreeFlags&8772)!==0):Hi(n,t),Qi=a,Yt=s}break;case 30:break;default:Hi(n,t)}}function ey(n){var e=n.alternate;e!==null&&(n.alternate=null,ey(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&Rp(e)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var Ut=null,Cn=!1;function Fi(n,e,t){for(t=t.child;t!==null;)ty(n,e,t),t=t.sibling}function ty(n,e,t){if(Wn&&typeof Wn.onCommitFiberUnmount=="function")try{Wn.onCommitFiberUnmount(El,t)}catch{}switch(t.tag){case 26:Yt||wi(t,e),Fi(n,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Yt||wi(t,e);var i=Ut,a=Cn;Ka(t.type)&&(Ut=t.stateNode,Cn=!1),Fi(n,e,t),Qo(t.stateNode),Ut=i,Cn=a;break;case 5:Yt||wi(t,e);case 6:if(i=Ut,a=Cn,Ut=null,Fi(n,e,t),Ut=i,Cn=a,Ut!==null)if(Cn)try{(Ut.nodeType===9?Ut.body:Ut.nodeName==="HTML"?Ut.ownerDocument.body:Ut).removeChild(t.stateNode)}catch(s){dt(t,e,s)}else try{Ut.removeChild(t.stateNode)}catch(s){dt(t,e,s)}break;case 18:Ut!==null&&(Cn?(n=Ut,lg(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.stateNode),Xr(n)):lg(Ut,t.stateNode));break;case 4:i=Ut,a=Cn,Ut=t.stateNode.containerInfo,Cn=!0,Fi(n,e,t),Ut=i,Cn=a;break;case 0:case 11:case 14:case 15:qa(2,t,e),Yt||qa(4,t,e),Fi(n,e,t);break;case 1:Yt||(wi(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"&&Zv(t,e,i)),Fi(n,e,t);break;case 21:Fi(n,e,t);break;case 22:Yt=(i=Yt)||t.memoizedState!==null,Fi(n,e,t),Yt=i;break;default:Fi(n,e,t)}}function ny(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{Xr(n)}catch(t){dt(e,e.return,t)}}}function iy(n,e){if(e.memoizedState===null&&(n=e.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{Xr(n)}catch(t){dt(e,e.return,t)}}function kM(n){switch(n.tag){case 31:case 13:case 19:var e=n.stateNode;return e===null&&(e=n.stateNode=new Z0),e;case 22:return n=n.stateNode,e=n._retryCache,e===null&&(e=n._retryCache=new Z0),e;default:throw Error(Z(435,n.tag))}}function Kl(n,e){var t=kM(n);e.forEach(function(i){if(!t.has(i)){t.add(i);var a=JM.bind(null,n,i);i.then(a,a)}})}function An(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var a=t[i],s=n,r=e,l=r;e:for(;l!==null;){switch(l.tag){case 27:if(Ka(l.type)){Ut=l.stateNode,Cn=!1;break e}break;case 5:Ut=l.stateNode,Cn=!1;break e;case 3:case 4:Ut=l.stateNode.containerInfo,Cn=!0;break e}l=l.return}if(Ut===null)throw Error(Z(160));ty(s,r,a),Ut=null,Cn=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)ay(e,n),e=e.sibling}var xi=null;function ay(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:An(e,n),wn(n),i&4&&(qa(3,n,n.return),Ll(3,n),qa(5,n,n.return));break;case 1:An(e,n),wn(n),i&512&&(Yt||t===null||wi(t,t.return)),i&64&&Qi&&(n=n.updateQueue,n!==null&&(i=n.callbacks,i!==null&&(t=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=t===null?i:t.concat(i))));break;case 26:var a=xi;if(An(e,n),wn(n),i&512&&(Yt||t===null||wi(t,t.return)),i&4){var s=t!==null?t.memoizedState:null;if(i=n.memoizedState,t===null)if(i===null)if(n.stateNode===null){e:{i=n.type,t=n.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":s=a.getElementsByTagName("title")[0],(!s||s[Cl]||s[cn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=a.createElement(i),a.head.insertBefore(s,a.querySelector("head > title"))),dn(s,i,t),s[cn]=n,nn(s),i=s;break e;case"link":var r=mg("link","href",a).get(i+(t.href||""));if(r){for(var l=0;l<r.length;l++)if(s=r[l],s.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&s.getAttribute("rel")===(t.rel==null?null:t.rel)&&s.getAttribute("title")===(t.title==null?null:t.title)&&s.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){r.splice(l,1);break t}}s=a.createElement(i),dn(s,i,t),a.head.appendChild(s);break;case"meta":if(r=mg("meta","content",a).get(i+(t.content||""))){for(l=0;l<r.length;l++)if(s=r[l],s.getAttribute("content")===(t.content==null?null:""+t.content)&&s.getAttribute("name")===(t.name==null?null:t.name)&&s.getAttribute("property")===(t.property==null?null:t.property)&&s.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&s.getAttribute("charset")===(t.charSet==null?null:t.charSet)){r.splice(l,1);break t}}s=a.createElement(i),dn(s,i,t),a.head.appendChild(s);break;default:throw Error(Z(468,i))}s[cn]=n,nn(s),i=s}n.stateNode=i}else gg(a,n.type,n.stateNode);else n.stateNode=pg(a,i,n.memoizedProps);else s!==i?(s===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):s.count--,i===null?gg(a,n.type,n.stateNode):pg(a,i,n.memoizedProps)):i===null&&n.stateNode!==null&&If(n,n.memoizedProps,t.memoizedProps)}break;case 27:An(e,n),wn(n),i&512&&(Yt||t===null||wi(t,t.return)),t!==null&&i&4&&If(n,n.memoizedProps,t.memoizedProps);break;case 5:if(An(e,n),wn(n),i&512&&(Yt||t===null||wi(t,t.return)),n.flags&32){a=n.stateNode;try{Ir(a,"")}catch(m){dt(n,n.return,m)}}i&4&&n.stateNode!=null&&(a=n.memoizedProps,If(n,a,t!==null?t.memoizedProps:a)),i&1024&&(Bf=!0);break;case 6:if(An(e,n),wn(n),i&4){if(n.stateNode===null)throw Error(Z(162));i=n.memoizedProps,t=n.stateNode;try{t.nodeValue=i}catch(m){dt(n,n.return,m)}}break;case 3:if(Wc=null,a=xi,xi=Tu(e.containerInfo),An(e,n),xi=a,wn(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Xr(e.containerInfo)}catch(m){dt(n,n.return,m)}Bf&&(Bf=!1,sy(n));break;case 4:i=xi,xi=Tu(n.stateNode.containerInfo),An(e,n),wn(n),xi=i;break;case 12:An(e,n),wn(n);break;case 31:An(e,n),wn(n),i&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Kl(n,i)));break;case 13:An(e,n),wn(n),n.child.flags&8192&&n.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Ku=Xn()),i&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Kl(n,i)));break;case 22:a=n.memoizedState!==null;var u=t!==null&&t.memoizedState!==null,h=Qi,p=Yt;if(Qi=h||a,Yt=p||u,An(e,n),Yt=p,Qi=h,wn(n),i&8192)e:for(e=n.stateNode,e._visibility=a?e._visibility&-2:e._visibility|1,a&&(t===null||u||Qi||Yt||hs(n)),t=null,e=n;;){if(e.tag===5||e.tag===26){if(t===null){u=t=e;try{if(s=u.stateNode,a)r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{l=u.stateNode;var o=u.memoizedProps.style,c=o!=null&&o.hasOwnProperty("display")?o.display:null;l.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(m){dt(u,u.return,m)}}}else if(e.tag===6){if(t===null){u=e;try{u.stateNode.nodeValue=a?"":u.memoizedProps}catch(m){dt(u,u.return,m)}}}else if(e.tag===18){if(t===null){u=e;try{var f=u.stateNode;a?cg(f,!0):cg(u.stateNode,!1)}catch(m){dt(u,u.return,m)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===n)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=n.updateQueue,i!==null&&(t=i.retryQueue,t!==null&&(i.retryQueue=null,Kl(n,t))));break;case 19:An(e,n),wn(n),i&4&&(i=n.updateQueue,i!==null&&(n.updateQueue=null,Kl(n,i)));break;case 30:break;case 21:break;default:An(e,n),wn(n)}}function wn(n){var e=n.flags;if(e&2){try{for(var t,i=n.return;i!==null;){if(Kv(i)){t=i;break}i=i.return}if(t==null)throw Error(Z(160));switch(t.tag){case 27:var a=t.stateNode,s=zf(n);gu(n,s,a);break;case 5:var r=t.stateNode;t.flags&32&&(Ir(r,""),t.flags&=-33);var l=zf(n);gu(n,l,r);break;case 3:case 4:var u=t.stateNode.containerInfo,h=zf(n);cd(n,h,u);break;default:throw Error(Z(161))}}catch(p){dt(n,n.return,p)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function sy(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var e=n;sy(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),n=n.sibling}}function Hi(n,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)$v(n,e.alternate,e),e=e.sibling}function hs(n){for(n=n.child;n!==null;){var e=n;switch(e.tag){case 0:case 11:case 14:case 15:qa(4,e,e.return),hs(e);break;case 1:wi(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&Zv(e,e.return,t),hs(e);break;case 27:Qo(e.stateNode);case 26:case 5:wi(e,e.return),hs(e);break;case 22:e.memoizedState===null&&hs(e);break;case 30:hs(e);break;default:hs(e)}n=n.sibling}}function Yi(n,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,a=n,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:Yi(a,s,t),Ll(4,s);break;case 1:if(Yi(a,s,t),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(h){dt(i,i.return,h)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var u=a.shared.hiddenCallbacks;if(u!==null)for(a.shared.hiddenCallbacks=null,a=0;a<u.length;a++)nv(u[a],l)}catch(h){dt(i,i.return,h)}}t&&r&64&&jv(s),qo(s,s.return);break;case 27:Jv(s);case 26:case 5:Yi(a,s,t),t&&i===null&&r&4&&Qv(s),qo(s,s.return);break;case 12:Yi(a,s,t);break;case 31:Yi(a,s,t),t&&r&4&&ny(a,s);break;case 13:Yi(a,s,t),t&&r&4&&iy(a,s);break;case 22:s.memoizedState===null&&Yi(a,s,t),qo(s,s.return);break;case 30:break;default:Yi(a,s,t)}e=e.sibling}}function om(n,e){var t=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==t&&(n!=null&&n.refCount++,t!=null&&Dl(t))}function lm(n,e){n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Dl(n))}function di(n,e,t,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ry(n,e,t,i),e=e.sibling}function ry(n,e,t,i){var a=e.flags;switch(e.tag){case 0:case 11:case 15:di(n,e,t,i),a&2048&&Ll(9,e);break;case 1:di(n,e,t,i);break;case 3:di(n,e,t,i),a&2048&&(n=null,e.alternate!==null&&(n=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==n&&(e.refCount++,n!=null&&Dl(n)));break;case 12:if(a&2048){di(n,e,t,i),n=e.stateNode;try{var s=e.memoizedProps,r=s.id,l=s.onPostCommit;typeof l=="function"&&l(r,e.alternate===null?"mount":"update",n.passiveEffectDuration,-0)}catch(u){dt(e,e.return,u)}}else di(n,e,t,i);break;case 31:di(n,e,t,i);break;case 13:di(n,e,t,i);break;case 23:break;case 22:s=e.stateNode,r=e.alternate,e.memoizedState!==null?s._visibility&2?di(n,e,t,i):Yo(n,e):s._visibility&2?di(n,e,t,i):(s._visibility|=2,cr(n,e,t,i,(e.subtreeFlags&10256)!==0||!1)),a&2048&&om(r,e);break;case 24:di(n,e,t,i),a&2048&&lm(e.alternate,e);break;default:di(n,e,t,i)}}function cr(n,e,t,i,a){for(a=a&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=n,r=e,l=t,u=i,h=r.flags;switch(r.tag){case 0:case 11:case 15:cr(s,r,l,u,a),Ll(8,r);break;case 23:break;case 22:var p=r.stateNode;r.memoizedState!==null?p._visibility&2?cr(s,r,l,u,a):Yo(s,r):(p._visibility|=2,cr(s,r,l,u,a)),a&&h&2048&&om(r.alternate,r);break;case 24:cr(s,r,l,u,a),a&&h&2048&&lm(r.alternate,r);break;default:cr(s,r,l,u,a)}e=e.sibling}}function Yo(n,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=n,i=e,a=i.flags;switch(i.tag){case 22:Yo(t,i),a&2048&&om(i.alternate,i);break;case 24:Yo(t,i),a&2048&&lm(i.alternate,i);break;default:Yo(t,i)}e=e.sibling}}var Po=8192;function Gs(n,e,t){if(n.subtreeFlags&Po)for(n=n.child;n!==null;)oy(n,e,t),n=n.sibling}function oy(n,e,t){switch(n.tag){case 26:Gs(n,e,t),n.flags&Po&&n.memoizedState!==null&&R1(t,xi,n.memoizedState,n.memoizedProps);break;case 5:Gs(n,e,t);break;case 3:case 4:var i=xi;xi=Tu(n.stateNode.containerInfo),Gs(n,e,t),xi=i;break;case 22:n.memoizedState===null&&(i=n.alternate,i!==null&&i.memoizedState!==null?(i=Po,Po=16777216,Gs(n,e,t),Po=i):Gs(n,e,t));break;default:Gs(n,e,t)}}function ly(n){var e=n.alternate;if(e!==null&&(n=e.child,n!==null)){e.child=null;do e=n.sibling,n.sibling=null,n=e;while(n!==null)}}function _o(n){var e=n.deletions;if(n.flags&16){if(e!==null)for(var t=0;t<e.length;t++){var i=e[t];tn=i,uy(i,n)}ly(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)cy(n),n=n.sibling}function cy(n){switch(n.tag){case 0:case 11:case 15:_o(n),n.flags&2048&&qa(9,n,n.return);break;case 3:_o(n);break;case 12:_o(n);break;case 22:var e=n.stateNode;n.memoizedState!==null&&e._visibility&2&&(n.return===null||n.return.tag!==13)?(e._visibility&=-3,kc(n)):_o(n);break;default:_o(n)}}function kc(n){var e=n.deletions;if(n.flags&16){if(e!==null)for(var t=0;t<e.length;t++){var i=e[t];tn=i,uy(i,n)}ly(n)}for(n=n.child;n!==null;){switch(e=n,e.tag){case 0:case 11:case 15:qa(8,e,e.return),kc(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,kc(e));break;default:kc(e)}n=n.sibling}}function uy(n,e){for(;tn!==null;){var t=tn;switch(t.tag){case 0:case 11:case 15:qa(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var i=t.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Dl(t.memoizedState.cache)}if(i=t.child,i!==null)i.return=t,tn=i;else e:for(t=n;tn!==null;){i=tn;var a=i.sibling,s=i.return;if(ey(i),i===t){tn=null;break e}if(a!==null){a.return=s,tn=a;break e}tn=s}}}var XM={getCacheForType:function(n){var e=fn(jt),t=e.data.get(n);return t===void 0&&(t=n(),e.data.set(n,t)),t},cacheSignal:function(){return fn(jt).controller.signal}},WM=typeof WeakMap=="function"?WeakMap:Map,lt=0,bt=null,je=null,tt=0,ft=0,Hn=null,Da=!1,io=!1,cm=!1,fa=0,Ft=0,Ya=0,Es=0,um=0,kn=0,Hr=0,jo=null,Rn=null,ud=!1,Ku=0,fy=0,xu=1/0,_u=null,Ba=null,Qt=0,Fa=null,Gr=null,ia=0,fd=0,hd=null,hy=null,Zo=0,dd=null;function Yn(){return lt&2&&tt!==0?tt&-tt:Ne.T!==null?hm():S_()}function dy(){if(kn===0)if(!(tt&536870912)||nt){var n=kl;kl<<=1,!(kl&3932160)&&(kl=262144),kn=n}else kn=536870912;return n=Qn.current,n!==null&&(n.flags|=32),kn}function Ln(n,e,t){(n===bt&&(ft===2||ft===9)||n.cancelPendingCommit!==null)&&(Vr(n,0),Ua(n,tt,kn,!1)),wl(n,t),(!(lt&2)||n!==bt)&&(n===bt&&(!(lt&2)&&(Es|=t),Ft===4&&Ua(n,tt,kn,!1)),Ii(n))}function py(n,e,t){if(lt&6)throw Error(Z(327));var i=!t&&(e&127)===0&&(e&n.expiredLanes)===0||Al(n,e),a=i?jM(n,e):Ff(n,e,!0),s=i;do{if(a===0){io&&!i&&Ua(n,e,0,!1);break}else{if(t=n.current.alternate,s&&!qM(t)){a=Ff(n,e,!1),s=!1;continue}if(a===2){if(s=e,n.errorRecoveryDisabledLanes&s)var r=0;else r=n.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var l=n;a=jo;var u=l.current.memoizedState.isDehydrated;if(u&&(Vr(l,r).flags|=256),r=Ff(l,r,!1),r!==2){if(cm&&!u){l.errorRecoveryDisabledLanes|=s,Es|=s,a=4;break e}s=Rn,Rn=a,s!==null&&(Rn===null?Rn=s:Rn.push.apply(Rn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){Vr(n,0),Ua(n,e,0,!0);break}e:{switch(i=n,s=a,s){case 0:case 1:throw Error(Z(345));case 4:if((e&4194048)!==e)break;case 6:Ua(i,e,kn,!Da);break e;case 2:Rn=null;break;case 3:case 5:break;default:throw Error(Z(329))}if((e&62914560)===e&&(a=Ku+300-Xn(),10<a)){if(Ua(i,e,kn,!Da),Hu(i,0,!0)!==0)break e;ia=e,i.timeoutHandle=Oy(Q0.bind(null,i,t,Rn,_u,ud,e,kn,Es,Hr,Da,s,"Throttled",-0,0),a);break e}Q0(i,t,Rn,_u,ud,e,kn,Es,Hr,Da,s,null,-0,0)}}break}while(!0);Ii(n)}function Q0(n,e,t,i,a,s,r,l,u,h,p,o,c,f){if(n.timeoutHandle=-1,o=e.subtreeFlags,o&8192||(o&16785408)===16785408){o={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ji},oy(e,s,o);var m=(s&62914560)===s?Ku-Xn():(s&4194048)===s?fy-Xn():0;if(m=D1(o,m),m!==null){ia=s,n.cancelPendingCommit=m(J0.bind(null,n,e,s,t,i,a,r,l,u,p,o,null,c,f)),Ua(n,s,r,!h);return}}J0(n,e,s,t,i,a,r,l,u)}function qM(n){for(var e=n;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var i=0;i<t.length;i++){var a=t[i],s=a.getSnapshot;a=a.value;try{if(!Zn(s(),a))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ua(n,e,t,i){e&=~um,e&=~Es,n.suspendedLanes|=e,n.pingedLanes&=~e,i&&(n.warmLanes|=e),i=n.expirationTimes;for(var a=e;0<a;){var s=31-qn(a),r=1<<s;i[s]=-1,a&=~r}t!==0&&__(n,t,e)}function Ju(){return lt&6?!0:(Nl(0),!1)}function fm(){if(je!==null){if(ft===0)var n=je.return;else n=je,$i=Is=null,Qp(n),Cr=null,rl=0,n=je;for(;n!==null;)Yv(n.alternate,n),n=n.return;je=null}}function Vr(n,e){var t=n.timeoutHandle;t!==-1&&(n.timeoutHandle=-1,h1(t)),t=n.cancelPendingCommit,t!==null&&(n.cancelPendingCommit=null,t()),ia=0,fm(),bt=n,je=t=ta(n.current,null),tt=e,ft=0,Hn=null,Da=!1,io=Al(n,e),cm=!1,Hr=kn=um=Es=Ya=Ft=0,Rn=jo=null,ud=!1,e&8&&(e|=e&32);var i=n.entangledLanes;if(i!==0)for(n=n.entanglements,i&=e;0<i;){var a=31-qn(i),s=1<<a;e|=n[a],i&=~s}return fa=e,Xu(),t}function my(n,e){Ge=null,Ne.H=ll,e===no||e===qu?(e=C0(),ft=3):e===kp?(e=C0(),ft=4):ft=e===sm?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Hn=e,je===null&&(Ft=1,pu(n,ri(e,n.current)))}function gy(){var n=Qn.current;return n===null?!0:(tt&4194048)===tt?ci===null:(tt&62914560)===tt||tt&536870912?n===ci:!1}function xy(){var n=Ne.H;return Ne.H=ll,n===null?ll:n}function _y(){var n=Ne.A;return Ne.A=XM,n}function vu(){Ft=4,Da||(tt&4194048)!==tt&&Qn.current!==null||(io=!0),!(Ya&134217727)&&!(Es&134217727)||bt===null||Ua(bt,tt,kn,!1)}function Ff(n,e,t){var i=lt;lt|=2;var a=xy(),s=_y();(bt!==n||tt!==e)&&(_u=null,Vr(n,e)),e=!1;var r=Ft;e:do try{if(ft!==0&&je!==null){var l=je,u=Hn;switch(ft){case 8:fm(),r=6;break e;case 3:case 2:case 9:case 6:Qn.current===null&&(e=!0);var h=ft;if(ft=0,Hn=null,Mr(n,l,u,h),t&&io){r=0;break e}break;default:h=ft,ft=0,Hn=null,Mr(n,l,u,h)}}YM(),r=Ft;break}catch(p){my(n,p)}while(!0);return e&&n.shellSuspendCounter++,$i=Is=null,lt=i,Ne.H=a,Ne.A=s,je===null&&(bt=null,tt=0,Xu()),r}function YM(){for(;je!==null;)vy(je)}function jM(n,e){var t=lt;lt|=2;var i=xy(),a=_y();bt!==n||tt!==e?(_u=null,xu=Xn()+500,Vr(n,e)):io=Al(n,e);e:do try{if(ft!==0&&je!==null){e=je;var s=Hn;t:switch(ft){case 1:ft=0,Hn=null,Mr(n,e,s,1);break;case 2:case 9:if(w0(s)){ft=0,Hn=null,K0(e);break}e=function(){ft!==2&&ft!==9||bt!==n||(ft=7),Ii(n)},s.then(e,e);break e;case 3:ft=7;break e;case 4:ft=5;break e;case 7:w0(s)?(ft=0,Hn=null,K0(e)):(ft=0,Hn=null,Mr(n,e,s,7));break;case 5:var r=null;switch(je.tag){case 26:r=je.memoizedState;case 5:case 27:var l=je;if(r?Fy(r):l.stateNode.complete){ft=0,Hn=null;var u=l.sibling;if(u!==null)je=u;else{var h=l.return;h!==null?(je=h,$u(h)):je=null}break t}}ft=0,Hn=null,Mr(n,e,s,5);break;case 6:ft=0,Hn=null,Mr(n,e,s,6);break;case 8:fm(),Ft=6;break e;default:throw Error(Z(462))}}ZM();break}catch(p){my(n,p)}while(!0);return $i=Is=null,Ne.H=i,Ne.A=a,lt=t,je!==null?0:(bt=null,tt=0,Xu(),Ft)}function ZM(){for(;je!==null&&!_b();)vy(je)}function vy(n){var e=qv(n.alternate,n,fa);n.memoizedProps=n.pendingProps,e===null?$u(n):je=e}function K0(n){var e=n,t=e.alternate;switch(e.tag){case 15:case 0:e=X0(t,e,e.pendingProps,e.type,void 0,tt);break;case 11:e=X0(t,e,e.pendingProps,e.type.render,e.ref,tt);break;case 5:Qp(e);default:Yv(t,e),e=je=Y_(e,fa),e=qv(t,e,fa)}n.memoizedProps=n.pendingProps,e===null?$u(n):je=e}function Mr(n,e,t,i){$i=Is=null,Qp(e),Cr=null,rl=0;var a=e.return;try{if(zM(n,a,e,t,tt)){Ft=1,pu(n,ri(t,n.current)),je=null;return}}catch(s){if(a!==null)throw je=a,s;Ft=1,pu(n,ri(t,n.current)),je=null;return}e.flags&32768?(nt||i===1?n=!0:io||tt&536870912?n=!1:(Da=n=!0,(i===2||i===9||i===3||i===6)&&(i=Qn.current,i!==null&&i.tag===13&&(i.flags|=16384))),yy(e,n)):$u(e)}function $u(n){var e=n;do{if(e.flags&32768){yy(e,Da);return}n=e.return;var t=HM(e.alternate,e,fa);if(t!==null){je=t;return}if(e=e.sibling,e!==null){je=e;return}je=e=n}while(e!==null);Ft===0&&(Ft=5)}function yy(n,e){do{var t=GM(n.alternate,n);if(t!==null){t.flags&=32767,je=t;return}if(t=n.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(n=n.sibling,n!==null)){je=n;return}je=n=t}while(n!==null);Ft=6,je=null}function J0(n,e,t,i,a,s,r,l,u){n.cancelPendingCommit=null;do ef();while(Qt!==0);if(lt&6)throw Error(Z(327));if(e!==null){if(e===n.current)throw Error(Z(177));if(s=e.lanes|e.childLanes,s|=Ip,Cb(n,t,s,r,l,u),n===bt&&(je=bt=null,tt=0),Gr=e,Fa=n,ia=t,fd=s,hd=a,hy=i,e.subtreeFlags&10256||e.flags&10256?(n.callbackNode=null,n.callbackPriority=0,$M(iu,function(){return Ey(),null})):(n.callbackNode=null,n.callbackPriority=0),i=(e.flags&13878)!==0,e.subtreeFlags&13878||i){i=Ne.T,Ne.T=null,a=ct.p,ct.p=2,r=lt,lt|=4;try{VM(n,e,t)}finally{lt=r,ct.p=a,Ne.T=i}}Qt=1,Sy(),by(),My()}}function Sy(){if(Qt===1){Qt=0;var n=Fa,e=Gr,t=(e.flags&13878)!==0;if(e.subtreeFlags&13878||t){t=Ne.T,Ne.T=null;var i=ct.p;ct.p=2;var a=lt;lt|=4;try{ay(e,n);var s=xd,r=F_(n.containerInfo),l=s.focusedElem,u=s.selectionRange;if(r!==l&&l&&l.ownerDocument&&B_(l.ownerDocument.documentElement,l)){if(u!==null&&Pp(l)){var h=u.start,p=u.end;if(p===void 0&&(p=h),"selectionStart"in l)l.selectionStart=h,l.selectionEnd=Math.min(p,l.value.length);else{var o=l.ownerDocument||document,c=o&&o.defaultView||window;if(c.getSelection){var f=c.getSelection(),m=l.textContent.length,_=Math.min(u.start,m),g=u.end===void 0?_:Math.min(u.end,m);!f.extend&&_>g&&(r=g,g=_,_=r);var d=y0(l,_),x=y0(l,g);if(d&&x&&(f.rangeCount!==1||f.anchorNode!==d.node||f.anchorOffset!==d.offset||f.focusNode!==x.node||f.focusOffset!==x.offset)){var v=o.createRange();v.setStart(d.node,d.offset),f.removeAllRanges(),_>g?(f.addRange(v),f.extend(x.node,x.offset)):(v.setEnd(x.node,x.offset),f.addRange(v))}}}}for(o=[],f=l;f=f.parentNode;)f.nodeType===1&&o.push({element:f,left:f.scrollLeft,top:f.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<o.length;l++){var y=o[l];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}wu=!!gd,xd=gd=null}finally{lt=a,ct.p=i,Ne.T=t}}n.current=e,Qt=2}}function by(){if(Qt===2){Qt=0;var n=Fa,e=Gr,t=(e.flags&8772)!==0;if(e.subtreeFlags&8772||t){t=Ne.T,Ne.T=null;var i=ct.p;ct.p=2;var a=lt;lt|=4;try{$v(n,e.alternate,e)}finally{lt=a,ct.p=i,Ne.T=t}}Qt=3}}function My(){if(Qt===4||Qt===3){Qt=0,vb();var n=Fa,e=Gr,t=ia,i=hy;e.subtreeFlags&10256||e.flags&10256?Qt=5:(Qt=0,Gr=Fa=null,Ty(n,n.pendingLanes));var a=n.pendingLanes;if(a===0&&(Ba=null),Cp(t),e=e.stateNode,Wn&&typeof Wn.onCommitFiberRoot=="function")try{Wn.onCommitFiberRoot(El,e,void 0,(e.current.flags&128)===128)}catch{}if(i!==null){e=Ne.T,a=ct.p,ct.p=2,Ne.T=null;try{for(var s=n.onRecoverableError,r=0;r<i.length;r++){var l=i[r];s(l.value,{componentStack:l.stack})}}finally{Ne.T=e,ct.p=a}}ia&3&&ef(),Ii(n),a=n.pendingLanes,t&261930&&a&42?n===dd?Zo++:(Zo=0,dd=n):Zo=0,Nl(0)}}function Ty(n,e){(n.pooledCacheLanes&=e)===0&&(e=n.pooledCache,e!=null&&(n.pooledCache=null,Dl(e)))}function ef(){return Sy(),by(),My(),Ey()}function Ey(){if(Qt!==5)return!1;var n=Fa,e=fd;fd=0;var t=Cp(ia),i=Ne.T,a=ct.p;try{ct.p=32>t?32:t,Ne.T=null,t=hd,hd=null;var s=Fa,r=ia;if(Qt=0,Gr=Fa=null,ia=0,lt&6)throw Error(Z(331));var l=lt;if(lt|=4,cy(s.current),ry(s,s.current,r,t),lt=l,Nl(0,!1),Wn&&typeof Wn.onPostCommitFiberRoot=="function")try{Wn.onPostCommitFiberRoot(El,s)}catch{}return!0}finally{ct.p=a,Ne.T=i,Ty(n,e)}}function $0(n,e,t){e=ri(t,e),e=rd(n.stateNode,e,2),n=za(n,e,2),n!==null&&(wl(n,2),Ii(n))}function dt(n,e,t){if(n.tag===3)$0(n,n,t);else for(;e!==null;){if(e.tag===3){$0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ba===null||!Ba.has(i))){n=ri(t,n),t=Hv(2),i=za(e,t,2),i!==null&&(Gv(t,i,e,n),wl(i,2),Ii(i));break}}e=e.return}}function Hf(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new WM;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(t)||(cm=!0,a.add(t),n=QM.bind(null,n,e,t),e.then(n,n))}function QM(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),n.pingedLanes|=n.suspendedLanes&t,n.warmLanes&=~t,bt===n&&(tt&t)===t&&(Ft===4||Ft===3&&(tt&62914560)===tt&&300>Xn()-Ku?!(lt&2)&&Vr(n,0):um|=t,Hr===tt&&(Hr=0)),Ii(n)}function Ay(n,e){e===0&&(e=x_()),n=Ps(n,e),n!==null&&(wl(n,e),Ii(n))}function KM(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Ay(n,t)}function JM(n,e){var t=0;switch(n.tag){case 31:case 13:var i=n.stateNode,a=n.memoizedState;a!==null&&(t=a.retryLane);break;case 19:i=n.stateNode;break;case 22:i=n.stateNode._retryCache;break;default:throw Error(Z(314))}i!==null&&i.delete(e),Ay(n,t)}function $M(n,e){return Ap(n,e)}var yu=null,ur=null,pd=!1,Su=!1,Gf=!1,La=0;function Ii(n){n!==ur&&n.next===null&&(ur===null?yu=ur=n:ur=ur.next=n),Su=!0,pd||(pd=!0,t1())}function Nl(n,e){if(!Gf&&Su){Gf=!0;do for(var t=!1,i=yu;i!==null;){if(n!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,l=i.pingedLanes;s=(1<<31-qn(42|n)+1)-1,s&=a&~(r&~l),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(t=!0,eg(i,s))}else s=tt,s=Hu(i,i===bt?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||Al(i,s)||(t=!0,eg(i,s));i=i.next}while(t);Gf=!1}}function e1(){wy()}function wy(){Su=pd=!1;var n=0;La!==0&&f1()&&(n=La);for(var e=Xn(),t=null,i=yu;i!==null;){var a=i.next,s=Cy(i,e);s===0?(i.next=null,t===null?yu=a:t.next=a,a===null&&(ur=t)):(t=i,(n!==0||s&3)&&(Su=!0)),i=a}Qt!==0&&Qt!==5||Nl(n),La!==0&&(La=0)}function Cy(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,a=n.expirationTimes,s=n.pendingLanes&-62914561;0<s;){var r=31-qn(s),l=1<<r,u=a[r];u===-1?(!(l&t)||l&i)&&(a[r]=wb(l,e)):u<=e&&(n.expiredLanes|=l),s&=~l}if(e=bt,t=tt,t=Hu(n,n===e?t:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),i=n.callbackNode,t===0||n===e&&(ft===2||ft===9)||n.cancelPendingCommit!==null)return i!==null&&i!==null&&mf(i),n.callbackNode=null,n.callbackPriority=0;if(!(t&3)||Al(n,t)){if(e=t&-t,e===n.callbackPriority)return e;switch(i!==null&&mf(i),Cp(t)){case 2:case 8:t=m_;break;case 32:t=iu;break;case 268435456:t=g_;break;default:t=iu}return i=Ry.bind(null,n),t=Ap(t,i),n.callbackPriority=e,n.callbackNode=t,e}return i!==null&&i!==null&&mf(i),n.callbackPriority=2,n.callbackNode=null,2}function Ry(n,e){if(Qt!==0&&Qt!==5)return n.callbackNode=null,n.callbackPriority=0,null;var t=n.callbackNode;if(ef()&&n.callbackNode!==t)return null;var i=tt;return i=Hu(n,n===bt?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),i===0?null:(py(n,i,e),Cy(n,Xn()),n.callbackNode!=null&&n.callbackNode===t?Ry.bind(null,n):null)}function eg(n,e){if(ef())return null;py(n,e,!0)}function t1(){d1(function(){lt&6?Ap(p_,e1):wy()})}function hm(){if(La===0){var n=zr;n===0&&(n=Vl,Vl<<=1,!(Vl&261888)&&(Vl=256)),La=n}return La}function tg(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:Oc(""+n)}function ng(n,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,n.id&&t.setAttribute("form",n.id),e.parentNode.insertBefore(t,e),n=new FormData(n),t.parentNode.removeChild(t),n}function n1(n,e,t,i,a){if(e==="submit"&&t&&t.stateNode===a){var s=tg((a[On]||null).action),r=i.submitter;r&&(e=(e=r[On]||null)?tg(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var l=new Gu("action","action",null,i,a);n.push({event:l,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(La!==0){var u=r?ng(a,r):new FormData(a);ad(t,{pending:!0,data:u,method:a.method,action:s},null,u)}}else typeof s=="function"&&(l.preventDefault(),u=r?ng(a,r):new FormData(a),ad(t,{pending:!0,data:u,method:a.method,action:s},s,u))},currentTarget:a}]})}}for(var Vf=0;Vf<qh.length;Vf++){var kf=qh[Vf],i1=kf.toLowerCase(),a1=kf[0].toUpperCase()+kf.slice(1);bi(i1,"on"+a1)}bi(G_,"onAnimationEnd");bi(V_,"onAnimationIteration");bi(k_,"onAnimationStart");bi("dblclick","onDoubleClick");bi("focusin","onFocus");bi("focusout","onBlur");bi(yM,"onTransitionRun");bi(SM,"onTransitionStart");bi(bM,"onTransitionCancel");bi(X_,"onTransitionEnd");Pr("onMouseEnter",["mouseout","mouseover"]);Pr("onMouseLeave",["mouseout","mouseover"]);Pr("onPointerEnter",["pointerout","pointerover"]);Pr("onPointerLeave",["pointerout","pointerover"]);Ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cl));function Dy(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],a=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var r=i.length-1;0<=r;r--){var l=i[r],u=l.instance,h=l.currentTarget;if(l=l.listener,u!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=h;try{s(a)}catch(p){su(p)}a.currentTarget=null,s=u}else for(r=0;r<i.length;r++){if(l=i[r],u=l.instance,h=l.currentTarget,l=l.listener,u!==s&&a.isPropagationStopped())break e;s=l,a.currentTarget=h;try{s(a)}catch(p){su(p)}a.currentTarget=null,s=u}}}}function Ye(n,e){var t=e[Bh];t===void 0&&(t=e[Bh]=new Set);var i=n+"__bubble";t.has(i)||(Uy(e,n,2,!1),t.add(i))}function Xf(n,e,t){var i=0;e&&(i|=4),Uy(t,n,i,e)}var Jl="_reactListening"+Math.random().toString(36).slice(2);function dm(n){if(!n[Jl]){n[Jl]=!0,b_.forEach(function(t){t!=="selectionchange"&&(s1.has(t)||Xf(t,!1,n),Xf(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Jl]||(e[Jl]=!0,Xf("selectionchange",!1,e))}}function Uy(n,e,t,i){switch(Xy(e)){case 2:var a=N1;break;case 8:a=O1;break;default:a=xm}t=a.bind(null,e,t,n),a=void 0,!kh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?n.addEventListener(e,t,{capture:!0,passive:a}):n.addEventListener(e,t,!0):a!==void 0?n.addEventListener(e,t,{passive:a}):n.addEventListener(e,t,!1)}function Wf(n,e,t,i,a){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var l=i.stateNode.containerInfo;if(l===a)break;if(r===4)for(r=i.return;r!==null;){var u=r.tag;if((u===3||u===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;l!==null;){if(r=pr(l),r===null)return;if(u=r.tag,u===5||u===6||u===26||u===27){i=s=r;continue e}l=l.parentNode}}i=i.return}D_(function(){var h=s,p=Up(t),o=[];e:{var c=W_.get(n);if(c!==void 0){var f=Gu,m=n;switch(n){case"keypress":if(Ic(t)===0)break e;case"keydown":case"keyup":f=Jb;break;case"focusin":m="focus",f=yf;break;case"focusout":m="blur",f=yf;break;case"beforeblur":case"afterblur":f=yf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=u0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=Hb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=tM;break;case G_:case V_:case k_:f=kb;break;case X_:f=iM;break;case"scroll":case"scrollend":f=Bb;break;case"wheel":f=sM;break;case"copy":case"cut":case"paste":f=Wb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=h0;break;case"toggle":case"beforetoggle":f=oM}var _=(e&4)!==0,g=!_&&(n==="scroll"||n==="scrollend"),d=_?c!==null?c+"Capture":null:c;_=[];for(var x=h,v;x!==null;){var y=x;if(v=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||v===null||d===null||(y=tl(x,d),y!=null&&_.push(ul(x,y,v))),g)break;x=x.return}0<_.length&&(c=new f(c,m,null,t,p),o.push({event:c,listeners:_}))}}if(!(e&7)){e:{if(c=n==="mouseover"||n==="pointerover",f=n==="mouseout"||n==="pointerout",c&&t!==Vh&&(m=t.relatedTarget||t.fromElement)&&(pr(m)||m[$r]))break e;if((f||c)&&(c=p.window===p?p:(c=p.ownerDocument)?c.defaultView||c.parentWindow:window,f?(m=t.relatedTarget||t.toElement,f=h,m=m?pr(m):null,m!==null&&(g=Tl(m),_=m.tag,m!==g||_!==5&&_!==27&&_!==6)&&(m=null)):(f=null,m=h),f!==m)){if(_=u0,y="onMouseLeave",d="onMouseEnter",x="mouse",(n==="pointerout"||n==="pointerover")&&(_=h0,y="onPointerLeave",d="onPointerEnter",x="pointer"),g=f==null?c:No(f),v=m==null?c:No(m),c=new _(y,x+"leave",f,t,p),c.target=g,c.relatedTarget=v,y=null,pr(p)===h&&(_=new _(d,x+"enter",m,t,p),_.target=v,_.relatedTarget=g,y=_),g=y,f&&m)t:{for(_=r1,d=f,x=m,v=0,y=d;y;y=_(y))v++;y=0;for(var w=x;w;w=_(w))y++;for(;0<v-y;)d=_(d),v--;for(;0<y-v;)x=_(x),y--;for(;v--;){if(d===x||x!==null&&d===x.alternate){_=d;break t}d=_(d),x=_(x)}_=null}else _=null;f!==null&&ig(o,c,f,_,!1),m!==null&&g!==null&&ig(o,g,m,_,!0)}}e:{if(c=h?No(h):window,f=c.nodeName&&c.nodeName.toLowerCase(),f==="select"||f==="input"&&c.type==="file")var T=g0;else if(m0(c))if(I_)T=xM;else{T=mM;var A=pM}else f=c.nodeName,!f||f.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?h&&Dp(h.elementType)&&(T=g0):T=gM;if(T&&(T=T(n,h))){P_(o,T,t,p);break e}A&&A(n,c,h),n==="focusout"&&h&&c.type==="number"&&h.memoizedProps.value!=null&&Gh(c,"number",c.value)}switch(A=h?No(h):window,n){case"focusin":(m0(A)||A.contentEditable==="true")&&(xr=A,Xh=h,Ho=null);break;case"focusout":Ho=Xh=xr=null;break;case"mousedown":Wh=!0;break;case"contextmenu":case"mouseup":case"dragend":Wh=!1,S0(o,t,p);break;case"selectionchange":if(vM)break;case"keydown":case"keyup":S0(o,t,p)}var R;if(Op)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else gr?N_(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(L_&&t.locale!=="ko"&&(gr||S!=="onCompositionStart"?S==="onCompositionEnd"&&gr&&(R=U_()):(Ra=p,Lp="value"in Ra?Ra.value:Ra.textContent,gr=!0)),A=bu(h,S),0<A.length&&(S=new f0(S,n,null,t,p),o.push({event:S,listeners:A}),R?S.data=R:(R=O_(t),R!==null&&(S.data=R)))),(R=cM?uM(n,t):fM(n,t))&&(S=bu(h,"onBeforeInput"),0<S.length&&(A=new f0("onBeforeInput","beforeinput",null,t,p),o.push({event:A,listeners:S}),A.data=R)),n1(o,n,h,t,p)}Dy(o,e)})}function ul(n,e,t){return{instance:n,listener:e,currentTarget:t}}function bu(n,e){for(var t=e+"Capture",i=[];n!==null;){var a=n,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=tl(n,t),a!=null&&i.unshift(ul(n,a,s)),a=tl(n,e),a!=null&&i.push(ul(n,a,s))),n.tag===3)return i;n=n.return}return[]}function r1(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function ig(n,e,t,i,a){for(var s=e._reactName,r=[];t!==null&&t!==i;){var l=t,u=l.alternate,h=l.stateNode;if(l=l.tag,u!==null&&u===i)break;l!==5&&l!==26&&l!==27||h===null||(u=h,a?(h=tl(t,s),h!=null&&r.unshift(ul(t,h,u))):a||(h=tl(t,s),h!=null&&r.push(ul(t,h,u)))),t=t.return}r.length!==0&&n.push({event:e,listeners:r})}var o1=/\r\n?/g,l1=/\u0000|\uFFFD/g;function ag(n){return(typeof n=="string"?n:""+n).replace(o1,`
`).replace(l1,"")}function Ly(n,e){return e=ag(e),ag(n)===e}function xt(n,e,t,i,a,s){switch(t){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||Ir(n,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&Ir(n,""+i);break;case"className":Wl(n,"class",i);break;case"tabIndex":Wl(n,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Wl(n,t,i);break;case"style":R_(n,i,s);break;case"data":if(e!=="object"){Wl(n,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||t!=="href")){n.removeAttribute(t);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){n.removeAttribute(t);break}i=Oc(""+i),n.setAttribute(t,i);break;case"action":case"formAction":if(typeof i=="function"){n.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(t==="formAction"?(e!=="input"&&xt(n,e,"name",a.name,a,null),xt(n,e,"formEncType",a.formEncType,a,null),xt(n,e,"formMethod",a.formMethod,a,null),xt(n,e,"formTarget",a.formTarget,a,null)):(xt(n,e,"encType",a.encType,a,null),xt(n,e,"method",a.method,a,null),xt(n,e,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){n.removeAttribute(t);break}i=Oc(""+i),n.setAttribute(t,i);break;case"onClick":i!=null&&(n.onclick=Ji);break;case"onScroll":i!=null&&Ye("scroll",n);break;case"onScrollEnd":i!=null&&Ye("scrollend",n);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(Z(61));if(t=i.__html,t!=null){if(a.children!=null)throw Error(Z(60));n.innerHTML=t}}break;case"multiple":n.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":n.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){n.removeAttribute("xlink:href");break}t=Oc(""+i),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?n.setAttribute(t,""+i):n.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?n.setAttribute(t,""):n.removeAttribute(t);break;case"capture":case"download":i===!0?n.setAttribute(t,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?n.setAttribute(t,i):n.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?n.setAttribute(t,i):n.removeAttribute(t);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?n.removeAttribute(t):n.setAttribute(t,i);break;case"popover":Ye("beforetoggle",n),Ye("toggle",n),Nc(n,"popover",i);break;case"xlinkActuate":zi(n,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":zi(n,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":zi(n,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":zi(n,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":zi(n,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":zi(n,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":zi(n,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":zi(n,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":zi(n,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Nc(n,"is",i);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Ib.get(t)||t,Nc(n,t,i))}}function md(n,e,t,i,a,s){switch(t){case"style":R_(n,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(Z(61));if(t=i.__html,t!=null){if(a.children!=null)throw Error(Z(60));n.innerHTML=t}}break;case"children":typeof i=="string"?Ir(n,i):(typeof i=="number"||typeof i=="bigint")&&Ir(n,""+i);break;case"onScroll":i!=null&&Ye("scroll",n);break;case"onScrollEnd":i!=null&&Ye("scrollend",n);break;case"onClick":i!=null&&(n.onclick=Ji);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!M_.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(a=t.endsWith("Capture"),e=t.slice(2,a?t.length-7:void 0),s=n[On]||null,s=s!=null?s[t]:null,typeof s=="function"&&n.removeEventListener(e,s,a),typeof i=="function")){typeof s!="function"&&s!==null&&(t in n?n[t]=null:n.hasAttribute(t)&&n.removeAttribute(t)),n.addEventListener(e,i,a);break e}t in n?n[t]=i:i===!0?n.setAttribute(t,""):Nc(n,t,i)}}}function dn(n,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ye("error",n),Ye("load",n);var i=!1,a=!1,s;for(s in t)if(t.hasOwnProperty(s)){var r=t[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Z(137,e));default:xt(n,e,s,r,t,null)}}a&&xt(n,e,"srcSet",t.srcSet,t,null),i&&xt(n,e,"src",t.src,t,null);return;case"input":Ye("invalid",n);var l=s=r=a=null,u=null,h=null;for(i in t)if(t.hasOwnProperty(i)){var p=t[i];if(p!=null)switch(i){case"name":a=p;break;case"type":r=p;break;case"checked":u=p;break;case"defaultChecked":h=p;break;case"value":s=p;break;case"defaultValue":l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Z(137,e));break;default:xt(n,e,i,p,t,null)}}A_(n,s,l,u,h,r,a,!1);return;case"select":Ye("invalid",n),i=r=s=null;for(a in t)if(t.hasOwnProperty(a)&&(l=t[a],l!=null))switch(a){case"value":s=l;break;case"defaultValue":r=l;break;case"multiple":i=l;default:xt(n,e,a,l,t,null)}e=s,t=r,n.multiple=!!i,e!=null?Er(n,!!i,e,!1):t!=null&&Er(n,!!i,t,!0);return;case"textarea":Ye("invalid",n),s=a=i=null;for(r in t)if(t.hasOwnProperty(r)&&(l=t[r],l!=null))switch(r){case"value":i=l;break;case"defaultValue":a=l;break;case"children":s=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(Z(91));break;default:xt(n,e,r,l,t,null)}C_(n,i,a,s);return;case"option":for(u in t)if(t.hasOwnProperty(u)&&(i=t[u],i!=null))switch(u){case"selected":n.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:xt(n,e,u,i,t,null)}return;case"dialog":Ye("beforetoggle",n),Ye("toggle",n),Ye("cancel",n),Ye("close",n);break;case"iframe":case"object":Ye("load",n);break;case"video":case"audio":for(i=0;i<cl.length;i++)Ye(cl[i],n);break;case"image":Ye("error",n),Ye("load",n);break;case"details":Ye("toggle",n);break;case"embed":case"source":case"link":Ye("error",n),Ye("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(h in t)if(t.hasOwnProperty(h)&&(i=t[h],i!=null))switch(h){case"children":case"dangerouslySetInnerHTML":throw Error(Z(137,e));default:xt(n,e,h,i,t,null)}return;default:if(Dp(e)){for(p in t)t.hasOwnProperty(p)&&(i=t[p],i!==void 0&&md(n,e,p,i,t,void 0));return}}for(l in t)t.hasOwnProperty(l)&&(i=t[l],i!=null&&xt(n,e,l,i,t,null))}function c1(n,e,t,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,l=null,u=null,h=null,p=null;for(f in t){var o=t[f];if(t.hasOwnProperty(f)&&o!=null)switch(f){case"checked":break;case"value":break;case"defaultValue":u=o;default:i.hasOwnProperty(f)||xt(n,e,f,null,i,o)}}for(var c in i){var f=i[c];if(o=t[c],i.hasOwnProperty(c)&&(f!=null||o!=null))switch(c){case"type":s=f;break;case"name":a=f;break;case"checked":h=f;break;case"defaultChecked":p=f;break;case"value":r=f;break;case"defaultValue":l=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Z(137,e));break;default:f!==o&&xt(n,e,c,f,i,o)}}Hh(n,r,l,u,h,p,s,a);return;case"select":f=r=l=c=null;for(s in t)if(u=t[s],t.hasOwnProperty(s)&&u!=null)switch(s){case"value":break;case"multiple":f=u;default:i.hasOwnProperty(s)||xt(n,e,s,null,i,u)}for(a in i)if(s=i[a],u=t[a],i.hasOwnProperty(a)&&(s!=null||u!=null))switch(a){case"value":c=s;break;case"defaultValue":l=s;break;case"multiple":r=s;default:s!==u&&xt(n,e,a,s,i,u)}e=l,t=r,i=f,c!=null?Er(n,!!t,c,!1):!!i!=!!t&&(e!=null?Er(n,!!t,e,!0):Er(n,!!t,t?[]:"",!1));return;case"textarea":f=c=null;for(l in t)if(a=t[l],t.hasOwnProperty(l)&&a!=null&&!i.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:xt(n,e,l,null,i,a)}for(r in i)if(a=i[r],s=t[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":c=a;break;case"defaultValue":f=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(Z(91));break;default:a!==s&&xt(n,e,r,a,i,s)}w_(n,c,f);return;case"option":for(var m in t)if(c=t[m],t.hasOwnProperty(m)&&c!=null&&!i.hasOwnProperty(m))switch(m){case"selected":n.selected=!1;break;default:xt(n,e,m,null,i,c)}for(u in i)if(c=i[u],f=t[u],i.hasOwnProperty(u)&&c!==f&&(c!=null||f!=null))switch(u){case"selected":n.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:xt(n,e,u,c,i,f)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in t)c=t[_],t.hasOwnProperty(_)&&c!=null&&!i.hasOwnProperty(_)&&xt(n,e,_,null,i,c);for(h in i)if(c=i[h],f=t[h],i.hasOwnProperty(h)&&c!==f&&(c!=null||f!=null))switch(h){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(Z(137,e));break;default:xt(n,e,h,c,i,f)}return;default:if(Dp(e)){for(var g in t)c=t[g],t.hasOwnProperty(g)&&c!==void 0&&!i.hasOwnProperty(g)&&md(n,e,g,void 0,i,c);for(p in i)c=i[p],f=t[p],!i.hasOwnProperty(p)||c===f||c===void 0&&f===void 0||md(n,e,p,c,i,f);return}}for(var d in t)c=t[d],t.hasOwnProperty(d)&&c!=null&&!i.hasOwnProperty(d)&&xt(n,e,d,null,i,c);for(o in i)c=i[o],f=t[o],!i.hasOwnProperty(o)||c===f||c==null&&f==null||xt(n,e,o,c,i,f)}function sg(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function u1(){if(typeof performance.getEntriesByType=="function"){for(var n=0,e=0,t=performance.getEntriesByType("resource"),i=0;i<t.length;i++){var a=t[i],s=a.transferSize,r=a.initiatorType,l=a.duration;if(s&&l&&sg(r)){for(r=0,l=a.responseEnd,i+=1;i<t.length;i++){var u=t[i],h=u.startTime;if(h>l)break;var p=u.transferSize,o=u.initiatorType;p&&sg(o)&&(u=u.responseEnd,r+=p*(u<l?1:(l-h)/(u-h)))}if(--i,e+=8*(s+r)/(a.duration/1e3),n++,10<n)break}}if(0<n)return e/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var gd=null,xd=null;function Mu(n){return n.nodeType===9?n:n.ownerDocument}function rg(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ny(n,e){if(n===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&e==="foreignObject"?0:n}function _d(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var qf=null;function f1(){var n=window.event;return n&&n.type==="popstate"?n===qf?!1:(qf=n,!0):(qf=null,!1)}var Oy=typeof setTimeout=="function"?setTimeout:void 0,h1=typeof clearTimeout=="function"?clearTimeout:void 0,og=typeof Promise=="function"?Promise:void 0,d1=typeof queueMicrotask=="function"?queueMicrotask:typeof og<"u"?function(n){return og.resolve(null).then(n).catch(p1)}:Oy;function p1(n){setTimeout(function(){throw n})}function Ka(n){return n==="head"}function lg(n,e){var t=e,i=0;do{var a=t.nextSibling;if(n.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"||t==="/&"){if(i===0){n.removeChild(a),Xr(e);return}i--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")i++;else if(t==="html")Qo(n.ownerDocument.documentElement);else if(t==="head"){t=n.ownerDocument.head,Qo(t);for(var s=t.firstChild;s;){var r=s.nextSibling,l=s.nodeName;s[Cl]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&s.rel.toLowerCase()==="stylesheet"||t.removeChild(s),s=r}}else t==="body"&&Qo(n.ownerDocument.body);t=a}while(t);Xr(e)}function cg(n,e){var t=n;n=0;do{var i=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),i&&i.nodeType===8)if(t=i.data,t==="/$"){if(n===0)break;n--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||n++;t=i}while(t)}function vd(n){var e=n.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":vd(t),Rp(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}n.removeChild(t)}}function m1(n,e,t,i){for(;n.nodeType===1;){var a=t;if(n.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(i){if(!n[Cl])switch(e){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(s=n.getAttribute("rel"),s==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(s!==a.rel||n.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||n.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||n.getAttribute("title")!==(a.title==null?null:a.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(s=n.getAttribute("src"),(s!==(a.src==null?null:a.src)||n.getAttribute("type")!==(a.type==null?null:a.type)||n.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(e==="input"&&n.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&n.getAttribute("name")===s)return n}else return n;if(n=ui(n.nextSibling),n===null)break}return null}function g1(n,e,t){if(e==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=ui(n.nextSibling),n===null))return null;return n}function Py(n,e){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=ui(n.nextSibling),n===null))return null;return n}function yd(n){return n.data==="$?"||n.data==="$~"}function Sd(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function x1(n,e){var t=n.ownerDocument;if(n.data==="$~")n._reactRetry=e;else if(n.data!=="$?"||t.readyState!=="loading")e();else{var i=function(){e(),t.removeEventListener("DOMContentLoaded",i)};t.addEventListener("DOMContentLoaded",i),n._reactRetry=i}}function ui(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return n}var bd=null;function ug(n){n=n.nextSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"||t==="/&"){if(e===0)return ui(n.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}n=n.nextSibling}return null}function fg(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return n;e--}else t!=="/$"&&t!=="/&"||e++}n=n.previousSibling}return null}function Iy(n,e,t){switch(e=Mu(t),n){case"html":if(n=e.documentElement,!n)throw Error(Z(452));return n;case"head":if(n=e.head,!n)throw Error(Z(453));return n;case"body":if(n=e.body,!n)throw Error(Z(454));return n;default:throw Error(Z(451))}}function Qo(n){for(var e=n.attributes;e.length;)n.removeAttributeNode(e[0]);Rp(n)}var fi=new Map,hg=new Set;function Tu(n){return typeof n.getRootNode=="function"?n.getRootNode():n.nodeType===9?n:n.ownerDocument}var da=ct.d;ct.d={f:_1,r:v1,D:y1,C:S1,L:b1,m:M1,X:E1,S:T1,M:A1};function _1(){var n=da.f(),e=Ju();return n||e}function v1(n){var e=eo(n);e!==null&&e.tag===5&&e.type==="form"?Rv(e):da.r(n)}var ao=typeof document>"u"?null:document;function zy(n,e,t){var i=ao;if(i&&typeof e=="string"&&e){var a=si(e);a='link[rel="'+n+'"][href="'+a+'"]',typeof t=="string"&&(a+='[crossorigin="'+t+'"]'),hg.has(a)||(hg.add(a),n={rel:n,crossOrigin:t,href:e},i.querySelector(a)===null&&(e=i.createElement("link"),dn(e,"link",n),nn(e),i.head.appendChild(e)))}}function y1(n){da.D(n),zy("dns-prefetch",n,null)}function S1(n,e){da.C(n,e),zy("preconnect",n,e)}function b1(n,e,t){da.L(n,e,t);var i=ao;if(i&&n&&e){var a='link[rel="preload"][as="'+si(e)+'"]';e==="image"&&t&&t.imageSrcSet?(a+='[imagesrcset="'+si(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(a+='[imagesizes="'+si(t.imageSizes)+'"]')):a+='[href="'+si(n)+'"]';var s=a;switch(e){case"style":s=kr(n);break;case"script":s=so(n)}fi.has(s)||(n=Rt({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:n,as:e},t),fi.set(s,n),i.querySelector(a)!==null||e==="style"&&i.querySelector(Ol(s))||e==="script"&&i.querySelector(Pl(s))||(e=i.createElement("link"),dn(e,"link",n),nn(e),i.head.appendChild(e)))}}function M1(n,e){da.m(n,e);var t=ao;if(t&&n){var i=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+si(i)+'"][href="'+si(n)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=so(n)}if(!fi.has(s)&&(n=Rt({rel:"modulepreload",href:n},e),fi.set(s,n),t.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Pl(s)))return}i=t.createElement("link"),dn(i,"link",n),nn(i),t.head.appendChild(i)}}}function T1(n,e,t){da.S(n,e,t);var i=ao;if(i&&n){var a=Tr(i).hoistableStyles,s=kr(n);e=e||"default";var r=a.get(s);if(!r){var l={loading:0,preload:null};if(r=i.querySelector(Ol(s)))l.loading=5;else{n=Rt({rel:"stylesheet",href:n,"data-precedence":e},t),(t=fi.get(s))&&pm(n,t);var u=r=i.createElement("link");nn(u),dn(u,"link",n),u._p=new Promise(function(h,p){u.onload=h,u.onerror=p}),u.addEventListener("load",function(){l.loading|=1}),u.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Xc(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:l},a.set(s,r)}}}function E1(n,e){da.X(n,e);var t=ao;if(t&&n){var i=Tr(t).hoistableScripts,a=so(n),s=i.get(a);s||(s=t.querySelector(Pl(a)),s||(n=Rt({src:n,async:!0},e),(e=fi.get(a))&&mm(n,e),s=t.createElement("script"),nn(s),dn(s,"link",n),t.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function A1(n,e){da.M(n,e);var t=ao;if(t&&n){var i=Tr(t).hoistableScripts,a=so(n),s=i.get(a);s||(s=t.querySelector(Pl(a)),s||(n=Rt({src:n,async:!0,type:"module"},e),(e=fi.get(a))&&mm(n,e),s=t.createElement("script"),nn(s),dn(s,"link",n),t.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function dg(n,e,t,i){var a=(a=Oa.current)?Tu(a):null;if(!a)throw Error(Z(446));switch(n){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=kr(t.href),t=Tr(a).hoistableStyles,i=t.get(e),i||(i={type:"style",instance:null,count:0,state:null},t.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){n=kr(t.href);var s=Tr(a).hoistableStyles,r=s.get(n);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(n,r),(s=a.querySelector(Ol(n)))&&!s._p&&(r.instance=s,r.state.loading=5),fi.has(n)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},fi.set(n,t),s||w1(a,n,t,r.state))),e&&i===null)throw Error(Z(528,""));return r}if(e&&i!==null)throw Error(Z(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=so(t),t=Tr(a).hoistableScripts,i=t.get(e),i||(i={type:"script",instance:null,count:0,state:null},t.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(Z(444,n))}}function kr(n){return'href="'+si(n)+'"'}function Ol(n){return'link[rel="stylesheet"]['+n+"]"}function By(n){return Rt({},n,{"data-precedence":n.precedence,precedence:null})}function w1(n,e,t,i){n.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=n.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),dn(e,"link",t),nn(e),n.head.appendChild(e))}function so(n){return'[src="'+si(n)+'"]'}function Pl(n){return"script[async]"+n}function pg(n,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var i=n.querySelector('style[data-href~="'+si(t.href)+'"]');if(i)return e.instance=i,nn(i),i;var a=Rt({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return i=(n.ownerDocument||n).createElement("style"),nn(i),dn(i,"style",a),Xc(i,t.precedence,n),e.instance=i;case"stylesheet":a=kr(t.href);var s=n.querySelector(Ol(a));if(s)return e.state.loading|=4,e.instance=s,nn(s),s;i=By(t),(a=fi.get(a))&&pm(i,a),s=(n.ownerDocument||n).createElement("link"),nn(s);var r=s;return r._p=new Promise(function(l,u){r.onload=l,r.onerror=u}),dn(s,"link",i),e.state.loading|=4,Xc(s,t.precedence,n),e.instance=s;case"script":return s=so(t.src),(a=n.querySelector(Pl(s)))?(e.instance=a,nn(a),a):(i=t,(a=fi.get(s))&&(i=Rt({},t),mm(i,a)),n=n.ownerDocument||n,a=n.createElement("script"),nn(a),dn(a,"link",i),n.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(Z(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(i=e.instance,e.state.loading|=4,Xc(i,t.precedence,n));return e.instance}function Xc(n,e,t){for(var i=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var l=i[r];if(l.dataset.precedence===e)s=l;else if(s!==a)break}s?s.parentNode.insertBefore(n,s.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(n,e.firstChild))}function pm(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.title==null&&(n.title=e.title)}function mm(n,e){n.crossOrigin==null&&(n.crossOrigin=e.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=e.referrerPolicy),n.integrity==null&&(n.integrity=e.integrity)}var Wc=null;function mg(n,e,t){if(Wc===null){var i=new Map,a=Wc=new Map;a.set(t,i)}else a=Wc,i=a.get(t),i||(i=new Map,a.set(t,i));if(i.has(n))return i;for(i.set(n,null),t=t.getElementsByTagName(n),a=0;a<t.length;a++){var s=t[a];if(!(s[Cl]||s[cn]||n==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=n+r;var l=i.get(r);l?l.push(s):i.set(r,[s])}}return i}function gg(n,e,t){n=n.ownerDocument||n,n.head.insertBefore(t,e==="title"?n.querySelector("head > title"):null)}function C1(n,e,t){if(t===1||e.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return n=e.disabled,typeof e.precedence=="string"&&n==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Fy(n){return!(n.type==="stylesheet"&&!(n.state.loading&3))}function R1(n,e,t,i){if(t.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var a=kr(i.href),s=e.querySelector(Ol(a));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=Eu.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=s,nn(s);return}s=e.ownerDocument||e,i=By(i),(a=fi.get(a))&&pm(i,a),s=s.createElement("link"),nn(s);var r=s;r._p=new Promise(function(l,u){r.onload=l,r.onerror=u}),dn(s,"link",i),t.instance=s}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&!(t.state.loading&3)&&(n.count++,t=Eu.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}var Yf=0;function D1(n,e){return n.stylesheets&&n.count===0&&qc(n,n.stylesheets),0<n.count||0<n.imgCount?function(t){var i=setTimeout(function(){if(n.stylesheets&&qc(n,n.stylesheets),n.unsuspend){var s=n.unsuspend;n.unsuspend=null,s()}},6e4+e);0<n.imgBytes&&Yf===0&&(Yf=62500*u1());var a=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&qc(n,n.stylesheets),n.unsuspend)){var s=n.unsuspend;n.unsuspend=null,s()}},(n.imgBytes>Yf?50:800)+e);return n.unsuspend=t,function(){n.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function Eu(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)qc(this,this.stylesheets);else if(this.unsuspend){var n=this.unsuspend;this.unsuspend=null,n()}}}var Au=null;function qc(n,e){n.stylesheets=null,n.unsuspend!==null&&(n.count++,Au=new Map,e.forEach(U1,n),Au=null,Eu.call(n))}function U1(n,e){if(!(e.state.loading&4)){var t=Au.get(n);if(t)var i=t.get(null);else{t=new Map,Au.set(n,t);for(var a=n.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(t.set(r.dataset.precedence,r),i=r)}i&&t.set(null,i)}a=e.instance,r=a.getAttribute("data-precedence"),s=t.get(r)||i,s===i&&t.set(null,a),t.set(r,a),this.count++,i=Eu.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(a,n.firstChild)),e.state.loading|=4}}var fl={$$typeof:Ki,Provider:null,Consumer:null,_currentValue:Ss,_currentValue2:Ss,_threadCount:0};function L1(n,e,t,i,a,s,r,l,u){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gf(0),this.hiddenUpdates=gf(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function Hy(n,e,t,i,a,s,r,l,u,h,p,o){return n=new L1(n,e,t,r,u,h,p,o,l),e=1,s===!0&&(e|=24),s=Vn(3,null,null,e),n.current=s,s.stateNode=n,e=Gp(),e.refCount++,n.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:t,cache:e},Xp(s),n}function Gy(n){return n?(n=yr,n):yr}function Vy(n,e,t,i,a,s){a=Gy(a),i.context===null?i.context=a:i.pendingContext=a,i=Ia(e),i.payload={element:t},s=s===void 0?null:s,s!==null&&(i.callback=s),t=za(n,i,e),t!==null&&(Ln(t,n,e),Vo(t,n,e))}function xg(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function gm(n,e){xg(n,e),(n=n.alternate)&&xg(n,e)}function ky(n){if(n.tag===13||n.tag===31){var e=Ps(n,67108864);e!==null&&Ln(e,n,67108864),gm(n,67108864)}}function _g(n){if(n.tag===13||n.tag===31){var e=Yn();e=wp(e);var t=Ps(n,e);t!==null&&Ln(t,n,e),gm(n,e)}}var wu=!0;function N1(n,e,t,i){var a=Ne.T;Ne.T=null;var s=ct.p;try{ct.p=2,xm(n,e,t,i)}finally{ct.p=s,Ne.T=a}}function O1(n,e,t,i){var a=Ne.T;Ne.T=null;var s=ct.p;try{ct.p=8,xm(n,e,t,i)}finally{ct.p=s,Ne.T=a}}function xm(n,e,t,i){if(wu){var a=Md(i);if(a===null)Wf(n,e,i,Cu,t),vg(n,i);else if(I1(a,n,e,t,i))i.stopPropagation();else if(vg(n,i),e&4&&-1<P1.indexOf(n)){for(;a!==null;){var s=eo(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=us(s.pendingLanes);if(r!==0){var l=s;for(l.pendingLanes|=2,l.entangledLanes|=2;r;){var u=1<<31-qn(r);l.entanglements[1]|=u,r&=~u}Ii(s),!(lt&6)&&(xu=Xn()+500,Nl(0))}}break;case 31:case 13:l=Ps(s,2),l!==null&&Ln(l,s,2),Ju(),gm(s,2)}if(s=Md(i),s===null&&Wf(n,e,i,Cu,t),s===a)break;a=s}a!==null&&i.stopPropagation()}else Wf(n,e,i,null,t)}}function Md(n){return n=Up(n),_m(n)}var Cu=null;function _m(n){if(Cu=null,n=pr(n),n!==null){var e=Tl(n);if(e===null)n=null;else{var t=e.tag;if(t===13){if(n=c_(e),n!==null)return n;n=null}else if(t===31){if(n=u_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null)}}return Cu=n,null}function Xy(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yb()){case p_:return 2;case m_:return 8;case iu:case Sb:return 32;case g_:return 268435456;default:return 32}default:return 32}}var Td=!1,Ha=null,Ga=null,Va=null,hl=new Map,dl=new Map,Aa=[],P1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function vg(n,e){switch(n){case"focusin":case"focusout":Ha=null;break;case"dragenter":case"dragleave":Ga=null;break;case"mouseover":case"mouseout":Va=null;break;case"pointerover":case"pointerout":hl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":dl.delete(e.pointerId)}}function vo(n,e,t,i,a,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},e!==null&&(e=eo(e),e!==null&&ky(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),n)}function I1(n,e,t,i,a){switch(e){case"focusin":return Ha=vo(Ha,n,e,t,i,a),!0;case"dragenter":return Ga=vo(Ga,n,e,t,i,a),!0;case"mouseover":return Va=vo(Va,n,e,t,i,a),!0;case"pointerover":var s=a.pointerId;return hl.set(s,vo(hl.get(s)||null,n,e,t,i,a)),!0;case"gotpointercapture":return s=a.pointerId,dl.set(s,vo(dl.get(s)||null,n,e,t,i,a)),!0}return!1}function Wy(n){var e=pr(n.target);if(e!==null){var t=Tl(e);if(t!==null){if(e=t.tag,e===13){if(e=c_(t),e!==null){n.blockedOn=e,i0(n.priority,function(){_g(t)});return}}else if(e===31){if(e=u_(t),e!==null){n.blockedOn=e,i0(n.priority,function(){_g(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Yc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Md(n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Vh=i,t.target.dispatchEvent(i),Vh=null}else return e=eo(t),e!==null&&ky(e),n.blockedOn=t,!1;e.shift()}return!0}function yg(n,e,t){Yc(n)&&t.delete(e)}function z1(){Td=!1,Ha!==null&&Yc(Ha)&&(Ha=null),Ga!==null&&Yc(Ga)&&(Ga=null),Va!==null&&Yc(Va)&&(Va=null),hl.forEach(yg),dl.forEach(yg)}function $l(n,e){n.blockedOn===e&&(n.blockedOn=null,Td||(Td=!0,Kt.unstable_scheduleCallback(Kt.unstable_NormalPriority,z1)))}var ec=null;function Sg(n){ec!==n&&(ec=n,Kt.unstable_scheduleCallback(Kt.unstable_NormalPriority,function(){ec===n&&(ec=null);for(var e=0;e<n.length;e+=3){var t=n[e],i=n[e+1],a=n[e+2];if(typeof i!="function"){if(_m(i||t)===null)continue;break}var s=eo(t);s!==null&&(n.splice(e,3),e-=3,ad(s,{pending:!0,data:a,method:t.method,action:i},i,a))}}))}function Xr(n){function e(u){return $l(u,n)}Ha!==null&&$l(Ha,n),Ga!==null&&$l(Ga,n),Va!==null&&$l(Va,n),hl.forEach(e),dl.forEach(e);for(var t=0;t<Aa.length;t++){var i=Aa[t];i.blockedOn===n&&(i.blockedOn=null)}for(;0<Aa.length&&(t=Aa[0],t.blockedOn===null);)Wy(t),t.blockedOn===null&&Aa.shift();if(t=(n.ownerDocument||n).$$reactFormReplay,t!=null)for(i=0;i<t.length;i+=3){var a=t[i],s=t[i+1],r=a[On]||null;if(typeof s=="function")r||Sg(t);else if(r){var l=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[On]||null)l=r.formAction;else if(_m(a)!==null)continue}else l=r.action;typeof l=="function"?t[i+1]=l:(t.splice(i,3),i-=3),Sg(t)}}}function qy(){function n(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function e(){a!==null&&(a(),a=null),i||setTimeout(t,20)}function t(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){i=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),a!==null&&(a(),a=null)}}}function vm(n){this._internalRoot=n}tf.prototype.render=vm.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Z(409));var t=e.current,i=Yn();Vy(t,i,n,e,null,null)};tf.prototype.unmount=vm.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Vy(n.current,2,null,n,null,null),Ju(),e[$r]=null}};function tf(n){this._internalRoot=n}tf.prototype.unstable_scheduleHydration=function(n){if(n){var e=S_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Aa.length&&e!==0&&e<Aa[t].priority;t++);Aa.splice(t,0,n),t===0&&Wy(n)}};var bg=o_.version;if(bg!=="19.2.0")throw Error(Z(527,bg,"19.2.0"));ct.findDOMNode=function(n){var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Z(188)):(n=Object.keys(n).join(","),Error(Z(268,n)));return n=db(e),n=n!==null?f_(n):null,n=n===null?null:n.stateNode,n};var B1={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:Ne,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tc.isDisabled&&tc.supportsFiber)try{El=tc.inject(B1),Wn=tc}catch{}}Bu.createRoot=function(n,e){if(!l_(n))throw Error(Z(299));var t=!1,i="",a=zv,s=Bv,r=Fv;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Hy(n,1,!1,null,null,t,i,null,a,s,r,qy),n[$r]=e.current,dm(n),new vm(e)};Bu.hydrateRoot=function(n,e,t){if(!l_(n))throw Error(Z(299));var i=!1,a="",s=zv,r=Bv,l=Fv,u=null;return t!=null&&(t.unstable_strictMode===!0&&(i=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError),t.formState!==void 0&&(u=t.formState)),e=Hy(n,1,!0,e,t??null,i,a,u,s,r,l,qy),e.context=Gy(null),t=e.current,i=Yn(),i=wp(i),a=Ia(i),a.callback=null,za(t,a,i),t=i,e.current.lanes=t,wl(e,t),Ii(e),n[$r]=e.current,dm(n),new tf(e)};Bu.version="19.2.0";function Yy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yy)}catch(n){console.error(n)}}Yy(),t_.exports=Bu;var F1=t_.exports;const H1=Wx(F1),G1="modulepreload",V1=function(n){return"/"+n},Mg={},aa=function(e,t,i){let a=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));a=Promise.allSettled(t.map(u=>{if(u=V1(u),u in Mg)return;Mg[u]=!0;const h=u.endsWith(".css"),p=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${p}`))return;const o=document.createElement("link");if(o.rel=h?"stylesheet":G1,h||(o.as="script"),o.crossOrigin="",o.href=u,l&&o.setAttribute("nonce",l),document.head.appendChild(o),h)return new Promise((c,f)=>{o.addEventListener("load",c),o.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return a.then(r=>{for(const l of r||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ym="181",k1=0,Tg=1,X1=2,jy=1,Zy=2,ji=3,ja=0,bn=1,_i=2,Ui=0,Ur=1,Ru=2,Eg=3,Ag=4,W1=5,ps=100,q1=101,Y1=102,j1=103,Z1=104,Q1=200,K1=201,J1=202,$1=203,Ed=204,Ad=205,e3=206,t3=207,n3=208,i3=209,a3=210,s3=211,r3=212,o3=213,l3=214,wd=0,Cd=1,Rd=2,Wr=3,Dd=4,Ud=5,Ld=6,Nd=7,Qy=0,c3=1,u3=2,ka=0,Ky=1,Jy=2,$y=3,Sm=4,eS=5,tS=6,nS=7,iS=300,qr=301,Yr=302,Od=303,Pd=304,nf=306,Id=1e3,ea=1001,zd=1002,jn=1003,f3=1004,nc=1005,Dn=1006,jf=1007,ys=1008,Ni=1009,aS=1010,sS=1011,pl=1012,bm=1013,Us=1014,Ci=1015,Li=1016,Mm=1017,Tm=1018,ml=1020,rS=35902,oS=35899,lS=1021,cS=1022,yi=1023,gl=1026,xl=1027,Em=1028,Am=1029,wm=1030,Cm=1031,Rm=1033,jc=33776,Zc=33777,Qc=33778,Kc=33779,Bd=35840,Fd=35841,Hd=35842,Gd=35843,Vd=36196,kd=37492,Xd=37496,Wd=37808,qd=37809,Yd=37810,jd=37811,Zd=37812,Qd=37813,Kd=37814,Jd=37815,$d=37816,ep=37817,tp=37818,np=37819,ip=37820,ap=37821,sp=36492,rp=36494,op=36495,lp=36283,cp=36284,up=36285,fp=36286,h3=3200,d3=3201,uS=0,p3=1,wa="",ei="srgb",jr="srgb-linear",Du="linear",ut="srgb",Vs=7680,wg=519,m3=512,g3=513,x3=514,fS=515,_3=516,v3=517,y3=518,S3=519,hp=35044,Cg="300 es",Ri=2e3,Uu=2001;function hS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _l(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function b3(){const n=_l("canvas");return n.style.display="block",n}const Rg={};function Lu(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ie(...n){const e="THREE."+n.shift();console.warn(e,...n)}function Pt(...n){const e="THREE."+n.shift();console.error(e,...n)}function vl(...n){const e=n.join(" ");e in Rg||(Rg[e]=!0,Ie(...n))}function M3(n,e,t){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}class ro{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(t);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dg=1234567;const Ko=Math.PI/180,yl=180/Math.PI;function sa(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Dm(n,e){return(n%e+e)%e}function T3(n,e,t,i,a){return i+(n-e)*(a-i)/(t-e)}function E3(n,e,t){return n!==e?(t-n)/(e-n):0}function Jo(n,e,t){return(1-t)*n+t*e}function A3(n,e,t,i){return Jo(n,e,1-Math.exp(-t*i))}function w3(n,e=1){return e-Math.abs(Dm(n,e*2)-e)}function C3(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function R3(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function D3(n,e){return n+Math.floor(Math.random()*(e-n+1))}function U3(n,e){return n+Math.random()*(e-n)}function L3(n){return n*(.5-Math.random())}function N3(n){n!==void 0&&(Dg=n);let e=Dg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function O3(n){return n*Ko}function P3(n){return n*yl}function I3(n){return(n&n-1)===0&&n!==0}function z3(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function B3(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function F3(n,e,t,i,a){const s=Math.cos,r=Math.sin,l=s(t/2),u=r(t/2),h=s((e+i)/2),p=r((e+i)/2),o=s((e-i)/2),c=r((e-i)/2),f=s((i-e)/2),m=r((i-e)/2);switch(a){case"XYX":n.set(l*p,u*o,u*c,l*h);break;case"YZY":n.set(u*c,l*p,u*o,l*h);break;case"ZXZ":n.set(u*o,u*c,l*p,l*h);break;case"XZX":n.set(l*p,u*m,u*f,l*h);break;case"YXY":n.set(u*f,l*p,u*m,l*h);break;case"ZYZ":n.set(u*m,u*f,l*p,l*h);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function vi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ht(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const St={DEG2RAD:Ko,RAD2DEG:yl,generateUUID:sa,clamp:$e,euclideanModulo:Dm,mapLinear:T3,inverseLerp:E3,lerp:Jo,damp:A3,pingpong:w3,smoothstep:C3,smootherstep:R3,randInt:D3,randFloat:U3,randFloatSpread:L3,seededRandom:N3,degToRad:O3,radToDeg:P3,isPowerOfTwo:I3,ceilPowerOfTwo:z3,floorPowerOfTwo:B3,setQuaternionFromProperEuler:F3,normalize:ht,denormalize:vi};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),a=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Il{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,s,r,l){let u=i[a+0],h=i[a+1],p=i[a+2],o=i[a+3],c=s[r+0],f=s[r+1],m=s[r+2],_=s[r+3];if(l<=0){e[t+0]=u,e[t+1]=h,e[t+2]=p,e[t+3]=o;return}if(l>=1){e[t+0]=c,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(o!==_||u!==c||h!==f||p!==m){let g=u*c+h*f+p*m+o*_;g<0&&(c=-c,f=-f,m=-m,_=-_,g=-g);let d=1-l;if(g<.9995){const x=Math.acos(g),v=Math.sin(x);d=Math.sin(d*x)/v,l=Math.sin(l*x)/v,u=u*d+c*l,h=h*d+f*l,p=p*d+m*l,o=o*d+_*l}else{u=u*d+c*l,h=h*d+f*l,p=p*d+m*l,o=o*d+_*l;const x=1/Math.sqrt(u*u+h*h+p*p+o*o);u*=x,h*=x,p*=x,o*=x}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=o}static multiplyQuaternionsFlat(e,t,i,a,s,r){const l=i[a],u=i[a+1],h=i[a+2],p=i[a+3],o=s[r],c=s[r+1],f=s[r+2],m=s[r+3];return e[t]=l*m+p*o+u*f-h*c,e[t+1]=u*m+p*c+h*o-l*f,e[t+2]=h*m+p*f+l*c-u*o,e[t+3]=p*m-l*o-u*c-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,a=e._y,s=e._z,r=e._order,l=Math.cos,u=Math.sin,h=l(i/2),p=l(a/2),o=l(s/2),c=u(i/2),f=u(a/2),m=u(s/2);switch(r){case"XYZ":this._x=c*p*o+h*f*m,this._y=h*f*o-c*p*m,this._z=h*p*m+c*f*o,this._w=h*p*o-c*f*m;break;case"YXZ":this._x=c*p*o+h*f*m,this._y=h*f*o-c*p*m,this._z=h*p*m-c*f*o,this._w=h*p*o+c*f*m;break;case"ZXY":this._x=c*p*o-h*f*m,this._y=h*f*o+c*p*m,this._z=h*p*m+c*f*o,this._w=h*p*o-c*f*m;break;case"ZYX":this._x=c*p*o-h*f*m,this._y=h*f*o+c*p*m,this._z=h*p*m-c*f*o,this._w=h*p*o+c*f*m;break;case"YZX":this._x=c*p*o+h*f*m,this._y=h*f*o+c*p*m,this._z=h*p*m-c*f*o,this._w=h*p*o-c*f*m;break;case"XZY":this._x=c*p*o-h*f*m,this._y=h*f*o-c*p*m,this._z=h*p*m+c*f*o,this._w=h*p*o+c*f*m;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],a=t[4],s=t[8],r=t[1],l=t[5],u=t[9],h=t[2],p=t[6],o=t[10],c=i+l+o;if(c>0){const f=.5/Math.sqrt(c+1);this._w=.25/f,this._x=(p-u)*f,this._y=(s-h)*f,this._z=(r-a)*f}else if(i>l&&i>o){const f=2*Math.sqrt(1+i-l-o);this._w=(p-u)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+h)/f}else if(l>o){const f=2*Math.sqrt(1+l-i-o);this._w=(s-h)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(u+p)/f}else{const f=2*Math.sqrt(1+o-i-l);this._w=(r-a)/f,this._x=(s+h)/f,this._y=(u+p)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,a=e._y,s=e._z,r=e._w,l=t._x,u=t._y,h=t._z,p=t._w;return this._x=i*p+r*l+a*h-s*u,this._y=a*p+r*u+s*l-i*h,this._z=s*p+r*h+i*u-a*l,this._w=r*p-i*l-a*u-s*h,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,a=e._y,s=e._z,r=e._w,l=this.dot(e);l<0&&(i=-i,a=-a,s=-s,r=-r,l=-l);let u=1-t;if(l<.9995){const h=Math.acos(l),p=Math.sin(h);u=Math.sin(u*h)/p,t=Math.sin(t*h)/p,this._x=this._x*u+i*t,this._y=this._y*u+a*t,this._z=this._z*u+s*t,this._w=this._w*u+r*t,this._onChangeCallback()}else this._x=this._x*u+i*t,this._y=this._y*u+a*t,this._z=this._z*u+s*t,this._w=this._w*u+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ug.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ug.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*a,this.y=s[1]*t+s[4]*i+s[7]*a,this.z=s[2]*t+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*t+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*t+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*t+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const t=this.x,i=this.y,a=this.z,s=e.x,r=e.y,l=e.z,u=e.w,h=2*(r*a-l*i),p=2*(l*t-s*a),o=2*(s*i-r*t);return this.x=t+u*h+r*o-l*p,this.y=i+u*p+l*h-s*o,this.z=a+u*o+s*p-r*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a,this.y=s[1]*t+s[5]*i+s[9]*a,this.z=s[2]*t+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,a=e.y,s=e.z,r=t.x,l=t.y,u=t.z;return this.x=a*u-s*l,this.y=s*r-i*u,this.z=i*l-a*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zf.copy(this).projectOnVector(e),this.sub(Zf)}reflect(e){return this.sub(Zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zf=new N,Ug=new Il;class Ve{constructor(e,t,i,a,s,r,l,u,h){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,l,u,h)}set(e,t,i,a,s,r,l,u,h){const p=this.elements;return p[0]=e,p[1]=a,p[2]=l,p[3]=t,p[4]=s,p[5]=u,p[6]=i,p[7]=r,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],l=i[3],u=i[6],h=i[1],p=i[4],o=i[7],c=i[2],f=i[5],m=i[8],_=a[0],g=a[3],d=a[6],x=a[1],v=a[4],y=a[7],w=a[2],T=a[5],A=a[8];return s[0]=r*_+l*x+u*w,s[3]=r*g+l*v+u*T,s[6]=r*d+l*y+u*A,s[1]=h*_+p*x+o*w,s[4]=h*g+p*v+o*T,s[7]=h*d+p*y+o*A,s[2]=c*_+f*x+m*w,s[5]=c*g+f*v+m*T,s[8]=c*d+f*y+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],u=e[6],h=e[7],p=e[8];return t*r*p-t*l*h-i*s*p+i*l*u+a*s*h-a*r*u}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],u=e[6],h=e[7],p=e[8],o=p*r-l*h,c=l*u-p*s,f=h*s-r*u,m=t*o+i*c+a*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=o*_,e[1]=(a*h-p*i)*_,e[2]=(l*i-a*r)*_,e[3]=c*_,e[4]=(p*t-a*u)*_,e[5]=(a*s-l*t)*_,e[6]=f*_,e[7]=(i*u-h*t)*_,e[8]=(r*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,s,r,l){const u=Math.cos(s),h=Math.sin(s);return this.set(i*u,i*h,-i*(u*r+h*l)+r+e,-a*h,a*u,-a*(-h*r+u*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(Qf.makeScale(e,t)),this}rotate(e){return this.premultiply(Qf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qf=new Ve,Lg=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ng=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H3(){const n={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ut&&(a.r=ra(a.r),a.g=ra(a.g),a.b=ra(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ut&&(a.r=Lr(a.r),a.g=Lr(a.g),a.b=Lr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===wa?Du:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,s){return vl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(a,s)},toWorkingColorSpace:function(a,s){return vl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(a,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jr]:{primaries:e,whitePoint:i,transfer:Du,toXYZ:Lg,fromXYZ:Ng,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:Lg,fromXYZ:Ng,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),n}const at=H3();function ra(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ks;class G3{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=_l("canvas")),ks.width=e.width,ks.height=e.height;const a=ks.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_l("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=ra(s[r]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ra(t[i]/255)*255):t[i]=ra(t[i]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let V3=0;class Um{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V3++}),this.uuid=sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,l=a.length;r<l;r++)a[r].isDataTexture?s.push(Kf(a[r].image)):s.push(Kf(a[r]))}else s=Kf(a);i.url=s}return t||(e.images[this.uuid]=i),i}}function Kf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?G3.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}let k3=0;const Jf=new N;class rn extends ro{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,i=ea,a=ea,s=Dn,r=ys,l=yi,u=Ni,h=rn.DEFAULT_ANISOTROPY,p=wa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k3++}),this.uuid=sa(),this.name="",this.source=new Um(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jf).x}get height(){return this.source.getSize(Jf).y}get depth(){return this.source.getSize(Jf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iS)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Id:e.x=e.x-Math.floor(e.x);break;case ea:e.x=e.x<0?0:1;break;case zd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Id:e.y=e.y-Math.floor(e.y);break;case ea:e.y=e.y<0?0:1;break;case zd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=iS;rn.DEFAULT_ANISOTROPY=1;class Ht{constructor(e=0,t=0,i=0,a=1){Ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*t+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*t+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*t+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,s;const u=e.elements,h=u[0],p=u[4],o=u[8],c=u[1],f=u[5],m=u[9],_=u[2],g=u[6],d=u[10];if(Math.abs(p-c)<.01&&Math.abs(o-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(p+c)<.1&&Math.abs(o+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(h+1)/2,y=(f+1)/2,w=(d+1)/2,T=(p+c)/4,A=(o+_)/4,R=(m+g)/4;return v>y&&v>w?v<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(v),a=T/i,s=A/i):y>w?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=T/a,s=R/a):w<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(w),i=A/s,a=R/s),this.set(i,a,s,t),this}let x=Math.sqrt((g-m)*(g-m)+(o-_)*(o-_)+(c-p)*(c-p));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(o-_)/x,this.z=(c-p)/x,this.w=Math.acos((h+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class X3 extends ro{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);const a={width:e,height:t,depth:i.depth},s=new rn(a);this.textures=[];const r=i.count;for(let l=0;l<r;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Um(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Si extends X3{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class dS extends rn{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=jn,this.minFilter=jn,this.wrapR=ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class W3 extends rn{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=jn,this.minFilter=jn,this.wrapR=ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ja{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,l=s.count;r<l;r++)e.isMesh===!0?e.getVertexPosition(r,pi):pi.fromBufferAttribute(s,r),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ic.copy(i.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yo),ac.subVectors(this.max,yo),Xs.subVectors(e.a,yo),Ws.subVectors(e.b,yo),qs.subVectors(e.c,yo),ma.subVectors(Ws,Xs),ga.subVectors(qs,Ws),is.subVectors(Xs,qs);let t=[0,-ma.z,ma.y,0,-ga.z,ga.y,0,-is.z,is.y,ma.z,0,-ma.x,ga.z,0,-ga.x,is.z,0,-is.x,-ma.y,ma.x,0,-ga.y,ga.x,0,-is.y,is.x,0];return!$f(t,Xs,Ws,qs,ac)||(t=[1,0,0,0,1,0,0,0,1],!$f(t,Xs,Ws,qs,ac))?!1:(sc.crossVectors(ma,ga),t=[sc.x,sc.y,sc.z],$f(t,Xs,Ws,qs,ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gi=[new N,new N,new N,new N,new N,new N,new N,new N],pi=new N,ic=new Ja,Xs=new N,Ws=new N,qs=new N,ma=new N,ga=new N,is=new N,yo=new N,ac=new N,sc=new N,as=new N;function $f(n,e,t,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){as.fromArray(n,s);const l=a.x*Math.abs(as.x)+a.y*Math.abs(as.y)+a.z*Math.abs(as.z),u=e.dot(as),h=t.dot(as),p=i.dot(as);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>l)return!1}return!0}const q3=new Ja,So=new N,eh=new N;class zs{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):q3.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);const t=So.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(So,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(eh)),this.expandByPoint(So.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Vi=new N,th=new N,rc=new N,xa=new N,nh=new N,oc=new N,ih=new N;class af{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){th.copy(e).add(t).multiplyScalar(.5),rc.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(th);const s=e.distanceTo(t)*.5,r=-this.direction.dot(rc),l=xa.dot(this.direction),u=-xa.dot(rc),h=xa.lengthSq(),p=Math.abs(1-r*r);let o,c,f,m;if(p>0)if(o=r*u-l,c=r*l-u,m=s*p,o>=0)if(c>=-m)if(c<=m){const _=1/p;o*=_,c*=_,f=o*(o+r*c+2*l)+c*(r*o+c+2*u)+h}else c=s,o=Math.max(0,-(r*c+l)),f=-o*o+c*(c+2*u)+h;else c=-s,o=Math.max(0,-(r*c+l)),f=-o*o+c*(c+2*u)+h;else c<=-m?(o=Math.max(0,-(-r*s+l)),c=o>0?-s:Math.min(Math.max(-s,-u),s),f=-o*o+c*(c+2*u)+h):c<=m?(o=0,c=Math.min(Math.max(-s,-u),s),f=c*(c+2*u)+h):(o=Math.max(0,-(r*s+l)),c=o>0?s:Math.min(Math.max(-s,-u),s),f=-o*o+c*(c+2*u)+h);else c=r>0?-s:s,o=Math.max(0,-(r*c+l)),f=-o*o+c*(c+2*u)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,o),a&&a.copy(th).addScaledVector(rc,c),f}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);const i=Vi.dot(this.direction),a=Vi.dot(Vi)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),l=i-r,u=i+r;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,s,r,l,u;const h=1/this.direction.x,p=1/this.direction.y,o=1/this.direction.z,c=this.origin;return h>=0?(i=(e.min.x-c.x)*h,a=(e.max.x-c.x)*h):(i=(e.max.x-c.x)*h,a=(e.min.x-c.x)*h),p>=0?(s=(e.min.y-c.y)*p,r=(e.max.y-c.y)*p):(s=(e.max.y-c.y)*p,r=(e.min.y-c.y)*p),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),o>=0?(l=(e.min.z-c.z)*o,u=(e.max.z-c.z)*o):(l=(e.max.z-c.z)*o,u=(e.min.z-c.z)*o),i>u||l>a)||((l>i||i!==i)&&(i=l),(u<a||a!==a)&&(a=u),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,a,s){nh.subVectors(t,e),oc.subVectors(i,e),ih.crossVectors(nh,oc);let r=this.direction.dot(ih),l;if(r>0){if(a)return null;l=1}else if(r<0)l=-1,r=-r;else return null;xa.subVectors(this.origin,e);const u=l*this.direction.dot(oc.crossVectors(xa,oc));if(u<0)return null;const h=l*this.direction.dot(nh.cross(xa));if(h<0||u+h>r)return null;const p=-l*xa.dot(ih);return p<0?null:this.at(p/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,t,i,a,s,r,l,u,h,p,o,c,f,m,_,g){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,s,r,l,u,h,p,o,c,f,m,_,g)}set(e,t,i,a,s,r,l,u,h,p,o,c,f,m,_,g){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=a,d[1]=s,d[5]=r,d[9]=l,d[13]=u,d[2]=h,d[6]=p,d[10]=o,d[14]=c,d[3]=f,d[7]=m,d[11]=_,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,a=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),r=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),l=Math.sin(i),u=Math.cos(a),h=Math.sin(a),p=Math.cos(s),o=Math.sin(s);if(e.order==="XYZ"){const c=r*p,f=r*o,m=l*p,_=l*o;t[0]=u*p,t[4]=-u*o,t[8]=h,t[1]=f+m*h,t[5]=c-_*h,t[9]=-l*u,t[2]=_-c*h,t[6]=m+f*h,t[10]=r*u}else if(e.order==="YXZ"){const c=u*p,f=u*o,m=h*p,_=h*o;t[0]=c+_*l,t[4]=m*l-f,t[8]=r*h,t[1]=r*o,t[5]=r*p,t[9]=-l,t[2]=f*l-m,t[6]=_+c*l,t[10]=r*u}else if(e.order==="ZXY"){const c=u*p,f=u*o,m=h*p,_=h*o;t[0]=c-_*l,t[4]=-r*o,t[8]=m+f*l,t[1]=f+m*l,t[5]=r*p,t[9]=_-c*l,t[2]=-r*h,t[6]=l,t[10]=r*u}else if(e.order==="ZYX"){const c=r*p,f=r*o,m=l*p,_=l*o;t[0]=u*p,t[4]=m*h-f,t[8]=c*h+_,t[1]=u*o,t[5]=_*h+c,t[9]=f*h-m,t[2]=-h,t[6]=l*u,t[10]=r*u}else if(e.order==="YZX"){const c=r*u,f=r*h,m=l*u,_=l*h;t[0]=u*p,t[4]=_-c*o,t[8]=m*o+f,t[1]=o,t[5]=r*p,t[9]=-l*p,t[2]=-h*p,t[6]=f*o+m,t[10]=c-_*o}else if(e.order==="XZY"){const c=r*u,f=r*h,m=l*u,_=l*h;t[0]=u*p,t[4]=-o,t[8]=h*p,t[1]=c*o+_,t[5]=r*p,t[9]=f*o-m,t[2]=m*o-f,t[6]=l*p,t[10]=_*o+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y3,e,j3)}lookAt(e,t,i){const a=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),_a.crossVectors(i,Bn),_a.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),_a.crossVectors(i,Bn)),_a.normalize(),lc.crossVectors(Bn,_a),a[0]=_a.x,a[4]=lc.x,a[8]=Bn.x,a[1]=_a.y,a[5]=lc.y,a[9]=Bn.y,a[2]=_a.z,a[6]=lc.z,a[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,a=t.elements,s=this.elements,r=i[0],l=i[4],u=i[8],h=i[12],p=i[1],o=i[5],c=i[9],f=i[13],m=i[2],_=i[6],g=i[10],d=i[14],x=i[3],v=i[7],y=i[11],w=i[15],T=a[0],A=a[4],R=a[8],S=a[12],b=a[1],D=a[5],I=a[9],G=a[13],W=a[2],Y=a[6],O=a[10],j=a[14],F=a[3],$=a[7],ie=a[11],be=a[15];return s[0]=r*T+l*b+u*W+h*F,s[4]=r*A+l*D+u*Y+h*$,s[8]=r*R+l*I+u*O+h*ie,s[12]=r*S+l*G+u*j+h*be,s[1]=p*T+o*b+c*W+f*F,s[5]=p*A+o*D+c*Y+f*$,s[9]=p*R+o*I+c*O+f*ie,s[13]=p*S+o*G+c*j+f*be,s[2]=m*T+_*b+g*W+d*F,s[6]=m*A+_*D+g*Y+d*$,s[10]=m*R+_*I+g*O+d*ie,s[14]=m*S+_*G+g*j+d*be,s[3]=x*T+v*b+y*W+w*F,s[7]=x*A+v*D+y*Y+w*$,s[11]=x*R+v*I+y*O+w*ie,s[15]=x*S+v*G+y*j+w*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],a=e[8],s=e[12],r=e[1],l=e[5],u=e[9],h=e[13],p=e[2],o=e[6],c=e[10],f=e[14],m=e[3],_=e[7],g=e[11],d=e[15];return m*(+s*u*o-a*h*o-s*l*c+i*h*c+a*l*f-i*u*f)+_*(+t*u*f-t*h*c+s*r*c-a*r*f+a*h*p-s*u*p)+g*(+t*h*o-t*l*f-s*r*o+i*r*f+s*l*p-i*h*p)+d*(-a*l*p-t*u*o+t*l*c+a*r*o-i*r*c+i*u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],a=e[2],s=e[3],r=e[4],l=e[5],u=e[6],h=e[7],p=e[8],o=e[9],c=e[10],f=e[11],m=e[12],_=e[13],g=e[14],d=e[15],x=o*g*h-_*c*h+_*u*f-l*g*f-o*u*d+l*c*d,v=m*c*h-p*g*h-m*u*f+r*g*f+p*u*d-r*c*d,y=p*_*h-m*o*h+m*l*f-r*_*f-p*l*d+r*o*d,w=m*o*u-p*_*u-m*l*c+r*_*c+p*l*g-r*o*g,T=t*x+i*v+a*y+s*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=x*A,e[1]=(_*c*s-o*g*s-_*a*f+i*g*f+o*a*d-i*c*d)*A,e[2]=(l*g*s-_*u*s+_*a*h-i*g*h-l*a*d+i*u*d)*A,e[3]=(o*u*s-l*c*s-o*a*h+i*c*h+l*a*f-i*u*f)*A,e[4]=v*A,e[5]=(p*g*s-m*c*s+m*a*f-t*g*f-p*a*d+t*c*d)*A,e[6]=(m*u*s-r*g*s-m*a*h+t*g*h+r*a*d-t*u*d)*A,e[7]=(r*c*s-p*u*s+p*a*h-t*c*h-r*a*f+t*u*f)*A,e[8]=y*A,e[9]=(m*o*s-p*_*s-m*i*f+t*_*f+p*i*d-t*o*d)*A,e[10]=(r*_*s-m*l*s+m*i*h-t*_*h-r*i*d+t*l*d)*A,e[11]=(p*l*s-r*o*s-p*i*h+t*o*h+r*i*f-t*l*f)*A,e[12]=w*A,e[13]=(p*_*a-m*o*a+m*i*c-t*_*c-p*i*g+t*o*g)*A,e[14]=(m*l*a-r*_*a-m*i*u+t*_*u+r*i*g-t*l*g)*A,e[15]=(r*o*a-p*l*a+p*i*u-t*o*u-r*i*c+t*l*c)*A,this}scale(e){const t=this.elements,i=e.x,a=e.y,s=e.z;return t[0]*=i,t[4]*=a,t[8]*=s,t[1]*=i,t[5]*=a,t[9]*=s,t[2]*=i,t[6]*=a,t[10]*=s,t[3]*=i,t[7]*=a,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),a=Math.sin(t),s=1-i,r=e.x,l=e.y,u=e.z,h=s*r,p=s*l;return this.set(h*r+i,h*l-a*u,h*u+a*l,0,h*l+a*u,p*l+i,p*u-a*r,0,h*u-a*l,p*u+a*r,s*u*u+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){const a=this.elements,s=t._x,r=t._y,l=t._z,u=t._w,h=s+s,p=r+r,o=l+l,c=s*h,f=s*p,m=s*o,_=r*p,g=r*o,d=l*o,x=u*h,v=u*p,y=u*o,w=i.x,T=i.y,A=i.z;return a[0]=(1-(_+d))*w,a[1]=(f+y)*w,a[2]=(m-v)*w,a[3]=0,a[4]=(f-y)*T,a[5]=(1-(c+d))*T,a[6]=(g+x)*T,a[7]=0,a[8]=(m+v)*A,a[9]=(g-x)*A,a[10]=(1-(c+_))*A,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){const a=this.elements;let s=Ys.set(a[0],a[1],a[2]).length();const r=Ys.set(a[4],a[5],a[6]).length(),l=Ys.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),e.x=a[12],e.y=a[13],e.z=a[14],mi.copy(this);const h=1/s,p=1/r,o=1/l;return mi.elements[0]*=h,mi.elements[1]*=h,mi.elements[2]*=h,mi.elements[4]*=p,mi.elements[5]*=p,mi.elements[6]*=p,mi.elements[8]*=o,mi.elements[9]*=o,mi.elements[10]*=o,t.setFromRotationMatrix(mi),i.x=s,i.y=r,i.z=l,this}makePerspective(e,t,i,a,s,r,l=Ri,u=!1){const h=this.elements,p=2*s/(t-e),o=2*s/(i-a),c=(t+e)/(t-e),f=(i+a)/(i-a);let m,_;if(u)m=s/(r-s),_=r*s/(r-s);else if(l===Ri)m=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(l===Uu)m=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=o,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,a,s,r,l=Ri,u=!1){const h=this.elements,p=2/(t-e),o=2/(i-a),c=-(t+e)/(t-e),f=-(i+a)/(i-a);let m,_;if(u)m=1/(r-s),_=r/(r-s);else if(l===Ri)m=-2/(r-s),_=-(r+s)/(r-s);else if(l===Uu)m=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=o,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=m,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ys=new N,mi=new vt,Y3=new N(0,0,0),j3=new N(1,1,1),_a=new N,lc=new N,Bn=new N,Og=new vt,Pg=new Il;class Oi{constructor(e=0,t=0,i=0,a=Oi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],l=a[8],u=a[1],h=a[5],p=a[9],o=a[2],c=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-o,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-o,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-$e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-o,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-p,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Og.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Og,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pg.setFromEuler(this),this.setFromQuaternion(Pg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oi.DEFAULT_ORDER="XYZ";class Lm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Z3=0;const Ig=new N,js=new Il,ki=new vt,cc=new N,bo=new N,Q3=new N,K3=new Il,zg=new N(1,0,0),Bg=new N(0,1,0),Fg=new N(0,0,1),Hg={type:"added"},J3={type:"removed"},Zs={type:"childadded",child:null},ah={type:"childremoved",child:null};class kt extends ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z3++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new N,t=new Oi,i=new Il,a=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ve}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(zg,e)}rotateY(e){return this.rotateOnAxis(Bg,e)}rotateZ(e){return this.rotateOnAxis(Fg,e)}translateOnAxis(e,t){return Ig.copy(e).applyQuaternion(this.quaternion),this.position.add(Ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zg,e)}translateY(e){return this.translateOnAxis(Bg,e)}translateZ(e){return this.translateOnAxis(Fg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cc.copy(e):cc.set(e,t,i);const a=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(bo,cc,this.up):ki.lookAt(cc,bo,this.up),this.quaternion.setFromRotationMatrix(ki),a&&(ki.extractRotation(a.matrixWorld),js.setFromRotationMatrix(ki),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hg),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(J3),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hg),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,e,Q3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,K3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const u=l.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){const o=u[h];s(e.shapes,o)}else s(e.shapes,u)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(s(e.materials,this.material[u]));a.material=l}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){const u=this.animations[l];a.animations.push(s(e.animations,u))}}if(t){const l=r(e.geometries),u=r(e.materials),h=r(e.textures),p=r(e.images),o=r(e.shapes),c=r(e.skeletons),f=r(e.animations),m=r(e.nodes);l.length>0&&(i.geometries=l),u.length>0&&(i.materials=u),h.length>0&&(i.textures=h),p.length>0&&(i.images=p),o.length>0&&(i.shapes=o),c.length>0&&(i.skeletons=c),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=a,i;function r(l){const u=[];for(const h in l){const p=l[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}}kt.DEFAULT_UP=new N(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gi=new N,Xi=new N,sh=new N,Wi=new N,Qs=new N,Ks=new N,Gg=new N,rh=new N,oh=new N,lh=new N,ch=new Ht,uh=new Ht,fh=new Ht;class li{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),gi.subVectors(e,t),a.cross(gi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,t,i,a,s){gi.subVectors(a,t),Xi.subVectors(i,t),sh.subVectors(e,t);const r=gi.dot(gi),l=gi.dot(Xi),u=gi.dot(sh),h=Xi.dot(Xi),p=Xi.dot(sh),o=r*h-l*l;if(o===0)return s.set(0,0,0),null;const c=1/o,f=(h*u-l*p)*c,m=(r*p-l*u)*c;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,a,s,r,l,u){return this.getBarycoord(e,t,i,a,Wi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Wi.x),u.addScaledVector(r,Wi.y),u.addScaledVector(l,Wi.z),u)}static getInterpolatedAttribute(e,t,i,a,s,r){return ch.setScalar(0),uh.setScalar(0),fh.setScalar(0),ch.fromBufferAttribute(e,t),uh.fromBufferAttribute(e,i),fh.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(ch,s.x),r.addScaledVector(uh,s.y),r.addScaledVector(fh,s.z),r}static isFrontFacing(e,t,i,a){return gi.subVectors(i,t),Xi.subVectors(e,t),gi.cross(Xi).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),gi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,s){return li.getInterpolation(e,this.a,this.b,this.c,t,i,a,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,a=this.b,s=this.c;let r,l;Qs.subVectors(a,i),Ks.subVectors(s,i),rh.subVectors(e,i);const u=Qs.dot(rh),h=Ks.dot(rh);if(u<=0&&h<=0)return t.copy(i);oh.subVectors(e,a);const p=Qs.dot(oh),o=Ks.dot(oh);if(p>=0&&o<=p)return t.copy(a);const c=u*o-p*h;if(c<=0&&u>=0&&p<=0)return r=u/(u-p),t.copy(i).addScaledVector(Qs,r);lh.subVectors(e,s);const f=Qs.dot(lh),m=Ks.dot(lh);if(m>=0&&f<=m)return t.copy(s);const _=f*h-u*m;if(_<=0&&h>=0&&m<=0)return l=h/(h-m),t.copy(i).addScaledVector(Ks,l);const g=p*m-f*o;if(g<=0&&o-p>=0&&f-m>=0)return Gg.subVectors(s,a),l=(o-p)/(o-p+(f-m)),t.copy(a).addScaledVector(Gg,l);const d=1/(g+_+c);return r=_*d,l=c*d,t.copy(i).addScaledVector(Qs,r).addScaledVector(Ks,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},va={h:0,s:0,l:0},uc={h:0,s:0,l:0};function hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,a=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,a),this}setHSL(e,t,i,a=at.workingColorSpace){if(e=Dm(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,r=2*i-s;this.r=hh(r,s,e+1/3),this.g=hh(r,s,e),this.b=hh(r,s,e-1/3)}return at.colorSpaceToWorking(this,a),this}setStyle(e,t=ei){function i(s){s!==void 0&&parseFloat(s)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],l=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(s,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const i=pS[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return at.workingToColorSpace(mn.copy(this),e),Math.round($e(mn.r*255,0,255))*65536+Math.round($e(mn.g*255,0,255))*256+Math.round($e(mn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(mn.copy(this),t);const i=mn.r,a=mn.g,s=mn.b,r=Math.max(i,a,s),l=Math.min(i,a,s);let u,h;const p=(l+r)/2;if(l===r)u=0,h=0;else{const o=r-l;switch(h=p<=.5?o/(r+l):o/(2-r-l),r){case i:u=(a-s)/o+(a<s?6:0);break;case a:u=(s-i)/o+2;break;case s:u=(i-a)/o+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=ei){at.workingToColorSpace(mn.copy(this),e);const t=mn.r,i=mn.g,a=mn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(va),this.setHSL(va.h+e,va.s+t,va.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(va),e.getHSL(uc);const i=Jo(va.h,uc.h,t),a=Jo(va.s,uc.s,t),s=Jo(va.l,uc.l,t);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*a,this.g=s[1]*t+s[4]*i+s[7]*a,this.b=s[2]*t+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new ye;ye.NAMES=pS;let $3=0;class $a extends ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$3++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=Ur,this.side=ja,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=Ad,this.blendEquation=ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(i.blending=this.blending),this.side!==ja&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ed&&(i.blendSrc=this.blendSrc),this.blendDst!==Ad&&(i.blendDst=this.blendDst),this.blendEquation!==ps&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wg&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const l in s){const u=s[l];delete u.metadata,r.push(u)}return r}if(t){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const a=t.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class oo extends $a{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=Qy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new N,fc=new Te;let eT=0;class Nn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eT++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hp,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXY(t,fc.x,fc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=vi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=vi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=vi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=vi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),a=ht(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),a=ht(a,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hp&&(e.usage=this.usage),e}}class mS extends Nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class gS extends Nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class pt extends Nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let tT=0;const Jn=new vt,dh=new kt,Js=new N,Fn=new Ja,Mo=new Ja,en=new N;class Xt extends ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tT++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hS(e)?gS:mS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,i){return Jn.makeTranslation(e,t,i),this.applyMatrix4(Jn),this}scale(e,t,i){return Jn.makeScale(e,t,i),this.applyMatrix4(Jn),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pt(i,3))}else{const i=Math.min(e.length,t.count);for(let a=0;a<i;a++){const s=e[a];t.setXYZ(a,s.x,s.y,s.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ja);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){const s=t[i];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){const l=t[s];Mo.setFromBufferAttribute(l),this.morphTargetsRelative?(en.addVectors(Fn.min,Mo.min),Fn.expandByPoint(en),en.addVectors(Fn.max,Mo.max),Fn.expandByPoint(en)):(Fn.expandByPoint(Mo.min),Fn.expandByPoint(Mo.max))}Fn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)en.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(en));if(t)for(let s=0,r=t.length;s<r;s++){const l=t[s],u=this.morphTargetsRelative;for(let h=0,p=l.count;h<p;h++)en.fromBufferAttribute(l,h),u&&(Js.fromBufferAttribute(e,h),en.add(Js)),a=Math.max(a,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,a=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),l=[],u=[];for(let R=0;R<i.count;R++)l[R]=new N,u[R]=new N;const h=new N,p=new N,o=new N,c=new Te,f=new Te,m=new Te,_=new N,g=new N;function d(R,S,b){h.fromBufferAttribute(i,R),p.fromBufferAttribute(i,S),o.fromBufferAttribute(i,b),c.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,b),p.sub(h),o.sub(h),f.sub(c),m.sub(c);const D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(_.copy(p).multiplyScalar(m.y).addScaledVector(o,-f.y).multiplyScalar(D),g.copy(o).multiplyScalar(f.x).addScaledVector(p,-m.x).multiplyScalar(D),l[R].add(_),l[S].add(_),l[b].add(_),u[R].add(g),u[S].add(g),u[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,S=x.length;R<S;++R){const b=x[R],D=b.start,I=b.count;for(let G=D,W=D+I;G<W;G+=3)d(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const v=new N,y=new N,w=new N,T=new N;function A(R){w.fromBufferAttribute(a,R),T.copy(w);const S=l[R];v.copy(S),v.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(T,S);const D=y.dot(u[R])<0?-1:1;r.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,S=x.length;R<S;++R){const b=x[R],D=b.start,I=b.count;for(let G=D,W=D+I;G<W;G+=3)A(e.getX(G+0)),A(e.getX(G+1)),A(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let c=0,f=i.count;c<f;c++)i.setXYZ(c,0,0,0);const a=new N,s=new N,r=new N,l=new N,u=new N,h=new N,p=new N,o=new N;if(e)for(let c=0,f=e.count;c<f;c+=3){const m=e.getX(c+0),_=e.getX(c+1),g=e.getX(c+2);a.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),p.subVectors(r,s),o.subVectors(a,s),p.cross(o),l.fromBufferAttribute(i,m),u.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),l.add(p),u.add(p),h.add(p),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let c=0,f=t.count;c<f;c+=3)a.fromBufferAttribute(t,c+0),s.fromBufferAttribute(t,c+1),r.fromBufferAttribute(t,c+2),p.subVectors(r,s),o.subVectors(a,s),p.cross(o),i.setXYZ(c+0,p.x,p.y,p.z),i.setXYZ(c+1,p.x,p.y,p.z),i.setXYZ(c+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(l,u){const h=l.array,p=l.itemSize,o=l.normalized,c=new h.constructor(u.length*p);let f=0,m=0;for(let _=0,g=u.length;_<g;_++){l.isInterleavedBufferAttribute?f=u[_]*l.data.stride+l.offset:f=u[_]*p;for(let d=0;d<p;d++)c[m++]=h[f++]}return new Nn(c,p,o)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,i=this.index.array,a=this.attributes;for(const l in a){const u=a[l],h=e(u,i);t.setAttribute(l,h)}const s=this.morphAttributes;for(const l in s){const u=[],h=s[l];for(let p=0,o=h.length;p<o;p++){const c=h[p],f=e(c,i);u.push(f)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,u=r.length;l<u;l++){const h=r[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const u=this.parameters;for(const h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const u in i){const h=i[u];e.data.attributes[u]=h.toJSON(e.data)}const a={};let s=!1;for(const u in this.morphAttributes){const h=this.morphAttributes[u],p=[];for(let o=0,c=h.length;o<c;o++){const f=h[o];p.push(f.toJSON(e.data))}p.length>0&&(a[u]=p,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const h in a){const p=a[h];this.setAttribute(h,p.clone(t))}const s=e.morphAttributes;for(const h in s){const p=[],o=s[h];for(let c=0,f=o.length;c<f;c++)p.push(o[c].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let h=0,p=r.length;h<p;h++){const o=r[h];this.addGroup(o.start,o.count,o.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vg=new vt,ss=new af,hc=new zs,kg=new N,dc=new N,pc=new N,mc=new N,ph=new N,gc=new N,Xg=new N,xc=new N;class We extends kt{constructor(e=new Xt,t=new oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(a,e);const l=this.morphTargetInfluences;if(s&&l){gc.set(0,0,0);for(let u=0,h=s.length;u<h;u++){const p=l[u],o=s[u];p!==0&&(ph.fromBufferAttribute(o,e),r?gc.addScaledVector(ph,p):gc.addScaledVector(ph.sub(t),p))}t.add(gc)}return t}raycast(e,t){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(hc.containsPoint(ss.origin)===!1&&(ss.intersectSphere(hc,kg)===null||ss.origin.distanceToSquared(kg)>(e.far-e.near)**2))&&(Vg.copy(s).invert(),ss.copy(e.ray).applyMatrix4(Vg),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let a;const s=this.geometry,r=this.material,l=s.index,u=s.attributes.position,h=s.attributes.uv,p=s.attributes.uv1,o=s.attributes.normal,c=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(r))for(let m=0,_=c.length;m<_;m++){const g=c[m],d=r[g.materialIndex],x=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,w=v;y<w;y+=3){const T=l.getX(y),A=l.getX(y+1),R=l.getX(y+2);a=_c(this,d,e,i,h,p,o,T,A,R),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,d=_;g<d;g+=3){const x=l.getX(g),v=l.getX(g+1),y=l.getX(g+2);a=_c(this,r,e,i,h,p,o,x,v,y),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(u!==void 0)if(Array.isArray(r))for(let m=0,_=c.length;m<_;m++){const g=c[m],d=r[g.materialIndex],x=Math.max(g.start,f.start),v=Math.min(u.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,w=v;y<w;y+=3){const T=y,A=y+1,R=y+2;a=_c(this,d,e,i,h,p,o,T,A,R),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{const m=Math.max(0,f.start),_=Math.min(u.count,f.start+f.count);for(let g=m,d=_;g<d;g+=3){const x=g,v=g+1,y=g+2;a=_c(this,r,e,i,h,p,o,x,v,y),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}}function nT(n,e,t,i,a,s,r,l){let u;if(e.side===bn?u=i.intersectTriangle(r,s,a,!0,l):u=i.intersectTriangle(a,s,r,e.side===ja,l),u===null)return null;xc.copy(l),xc.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(xc);return h<t.near||h>t.far?null:{distance:h,point:xc.clone(),object:n}}function _c(n,e,t,i,a,s,r,l,u,h){n.getVertexPosition(l,dc),n.getVertexPosition(u,pc),n.getVertexPosition(h,mc);const p=nT(n,e,t,i,dc,pc,mc,Xg);if(p){const o=new N;li.getBarycoord(Xg,dc,pc,mc,o),a&&(p.uv=li.getInterpolatedAttribute(a,l,u,h,o,new Te)),s&&(p.uv1=li.getInterpolatedAttribute(s,l,u,h,o,new Te)),r&&(p.normal=li.getInterpolatedAttribute(r,l,u,h,o,new N),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const c={a:l,b:u,c:h,normal:new N,materialIndex:0};li.getNormal(dc,pc,mc,c.normal),p.face=c,p.barycoord=o}return p}class ha extends Xt{constructor(e=1,t=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const l=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const u=[],h=[],p=[],o=[];let c=0,f=0;m("z","y","x",-1,-1,i,t,e,r,s,0),m("z","y","x",1,-1,i,t,-e,r,s,1),m("x","z","y",1,1,e,i,t,a,r,2),m("x","z","y",1,-1,e,i,-t,a,r,3),m("x","y","z",1,-1,e,t,i,a,s,4),m("x","y","z",-1,-1,e,t,-i,a,s,5),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(p,3)),this.setAttribute("uv",new pt(o,2));function m(_,g,d,x,v,y,w,T,A,R,S){const b=y/A,D=w/R,I=y/2,G=w/2,W=T/2,Y=A+1,O=R+1;let j=0,F=0;const $=new N;for(let ie=0;ie<O;ie++){const be=ie*D-G;for(let Xe=0;Xe<Y;Xe++){const st=Xe*b-I;$[_]=st*x,$[g]=be*v,$[d]=W,h.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[d]=T>0?1:-1,p.push($.x,$.y,$.z),o.push(Xe/A),o.push(1-ie/R),j+=1}}for(let ie=0;ie<R;ie++)for(let be=0;be<A;be++){const Xe=c+be+Y*ie,st=c+be+Y*(ie+1),it=c+(be+1)+Y*(ie+1),ot=c+(be+1)+Y*ie;u.push(Xe,st,ot),u.push(st,it,ot),F+=6}l.addGroup(f,F,S),f+=F,c+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const a=n[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function _n(n){const e={};for(let t=0;t<n.length;t++){const i=Zr(n[t]);for(const a in i)e[a]=i[a]}return e}function iT(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xS(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const Sl={clone:Zr,merge:_n};var aT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends $a{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aT,this.fragmentShader=sT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zr(e.uniforms),this.uniformsGroups=iT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?t.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[a]={type:"m4",value:r.toArray()}:t.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class _S extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ya=new N,Wg=new Te,qg=new Te;class ai extends _S{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ya.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ya.x,ya.y).multiplyScalar(-e/ya.z),ya.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ya.x,ya.y).multiplyScalar(-e/ya.z)}getViewSize(e,t){return this.getViewBounds(e,Wg,qg),t.subVectors(qg,Wg)}setViewOffset(e,t,i,a,s,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ko*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const u=r.fullWidth,h=r.fullHeight;s+=r.offsetX*a/u,t-=r.offsetY*i/h,a*=r.width/u,i*=r.height/h}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $s=-90,er=1;class rT extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ai($s,er,e,t);a.layers=this.layers,this.add(a);const s=new ai($s,er,e,t);s.layers=this.layers,this.add(s);const r=new ai($s,er,e,t);r.layers=this.layers,this.add(r);const l=new ai($s,er,e,t);l.layers=this.layers,this.add(l);const u=new ai($s,er,e,t);u.layers=this.layers,this.add(u);const h=new ai($s,er,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,a,s,r,l,u]=t;for(const h of t)this.remove(h);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Uu)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,l,u,h,p]=this.children,o=e.getRenderTarget(),c=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,s),e.setRenderTarget(i,1,a),e.render(t,r),e.setRenderTarget(i,2,a),e.render(t,l),e.setRenderTarget(i,3,a),e.render(t,u),e.setRenderTarget(i,4,a),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,a),e.render(t,p),e.setRenderTarget(o,c,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class vS extends rn{constructor(e=[],t=qr,i,a,s,r,l,u,h,p){super(e,t,i,a,s,r,l,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class oT extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new vS(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new ha(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:Zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Ui});s.uniforms.tEquirect.value=t;const r=new We(a,s),l=t.minFilter;return t.minFilter===ys&&(t.minFilter=Dn),new rT(1,10,this).update(e,r),t.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,a);e.setRenderTarget(s)}}class Un extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lT={type:"move"};class mh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,s=null,r=null;const l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){r=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),d=this._getHandJoint(h,_);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}const p=h.joints["index-finger-tip"],o=h.joints["thumb-tip"],c=p.position.distanceTo(o.position),f=.02,m=.005;h.inputState.pinching&&c>f+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=f-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1));l!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(lT)))}return l!==null&&(l.visible=a!==null),u!==null&&(u.visible=s!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class $o{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new $o(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class cT extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class uT{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hp,this.updateRanges=[],this.version=0,this.uuid=sa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let a=0,s=this.stride;a<s;a++)this.array[e+a]=t.array[i+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const xn=new N;class Nu{constructor(e,t,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=vi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ht(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=vi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=vi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=vi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=vi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),a=ht(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this}setXYZW(e,t,i,a,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),i=ht(i,this.array),a=ht(a,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=a,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Lu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return new Nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Nu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Lu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yS extends $a{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let tr;const To=new N,nr=new N,ir=new N,ar=new Te,Eo=new Te,SS=new vt,vc=new N,Ao=new N,yc=new N,Yg=new Te,gh=new Te,jg=new Te;class xh extends kt{constructor(e=new yS){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new uT(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new Nu(i,3,0,!1)),tr.setAttribute("uv",new Nu(i,2,3,!1))}this.geometry=tr,this.material=e,this.center=new Te(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),nr.setFromMatrixScale(this.matrixWorld),SS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&nr.multiplyScalar(-ir.z);const i=this.material.rotation;let a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));const r=this.center;Sc(vc.set(-.5,-.5,0),ir,r,nr,a,s),Sc(Ao.set(.5,-.5,0),ir,r,nr,a,s),Sc(yc.set(.5,.5,0),ir,r,nr,a,s),Yg.set(0,0),gh.set(1,0),jg.set(1,1);let l=e.ray.intersectTriangle(vc,Ao,yc,!1,To);if(l===null&&(Sc(Ao.set(-.5,.5,0),ir,r,nr,a,s),gh.set(0,1),l=e.ray.intersectTriangle(vc,yc,Ao,!1,To),l===null))return;const u=e.ray.origin.distanceTo(To);u<e.near||u>e.far||t.push({distance:u,point:To.clone(),uv:li.getInterpolation(To,vc,Ao,yc,Yg,gh,jg,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Sc(n,e,t,i,a,s){ar.subVectors(n,t).addScalar(.5).multiply(i),a!==void 0?(Eo.x=s*ar.x-a*ar.y,Eo.y=a*ar.x+s*ar.y):Eo.copy(ar),n.copy(e),n.x+=Eo.x,n.y+=Eo.y,n.applyMatrix4(SS)}class bS extends rn{constructor(e=null,t=1,i=1,a,s,r,l,u,h=jn,p=jn,o,c){super(null,r,l,u,h,p,a,s,o,c),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zg extends Nn{constructor(e,t,i,a=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const sr=new vt,Qg=new vt,bc=[],Kg=new Ja,fT=new vt,wo=new We,Co=new zs;class Jg extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,fT)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ja),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),Kg.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(Kg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sr),Co.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=e*s+1;for(let l=0;l<i.length;l++)i[l]=a[r+l]}raycast(e,t){const i=this.matrixWorld,a=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,sr),Qg.multiplyMatrices(i,sr),wo.matrixWorld=Qg,wo.raycast(e,bc);for(let r=0,l=bc.length;r<l;r++){const u=bc[r];u.instanceId=s,u.object=this,t.push(u)}bc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Zg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new bS(new Float32Array(a*this.count),a,this.count,Em,Ci));const s=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const l=this.geometry.morphTargetsRelative?1:1-r,u=a*e;s[u]=l,s.set(i,u+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _h=new N,hT=new N,dT=new Ve;class ds{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const a=_h.subVectors(i,t).cross(hT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(_h),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||dT.getNormalMatrix(e),a=this.coplanarPoint(_h).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new zs,pT=new Te(.5,.5),Mc=new N;class Nm{constructor(e=new ds,t=new ds,i=new ds,a=new ds,s=new ds,r=new ds){this.planes=[e,t,i,a,s,r]}set(e,t,i,a,s,r){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(a),l[4].copy(s),l[5].copy(r),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ri,i=!1){const a=this.planes,s=e.elements,r=s[0],l=s[1],u=s[2],h=s[3],p=s[4],o=s[5],c=s[6],f=s[7],m=s[8],_=s[9],g=s[10],d=s[11],x=s[12],v=s[13],y=s[14],w=s[15];if(a[0].setComponents(h-r,f-p,d-m,w-x).normalize(),a[1].setComponents(h+r,f+p,d+m,w+x).normalize(),a[2].setComponents(h+l,f+o,d+_,w+v).normalize(),a[3].setComponents(h-l,f-o,d-_,w-v).normalize(),i)a[4].setComponents(u,c,g,y).normalize(),a[5].setComponents(h-u,f-c,d-g,w-y).normalize();else if(a[4].setComponents(h-u,f-c,d-g,w-y).normalize(),t===Ri)a[5].setComponents(h+u,f+c,d+g,w+y).normalize();else if(t===Uu)a[5].setComponents(u,c,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=pT.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const a=t[i];if(Mc.x=a.normal.x>0?e.max.x:e.min.x,Mc.y=a.normal.y>0?e.max.y:e.min.y,Mc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class MS extends $a{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ou=new N,Pu=new N,$g=new vt,Ro=new af,Tc=new zs,vh=new N,ex=new N;class mT extends kt{constructor(e=new Xt,t=new MS){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let a=1,s=t.count;a<s;a++)Ou.fromBufferAttribute(t,a-1),Pu.fromBufferAttribute(t,a),i[a]=i[a-1],i[a]+=Ou.distanceTo(Pu);e.setAttribute("lineDistance",new pt(i,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,a=this.matrixWorld,s=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(a),Tc.radius+=s,e.ray.intersectsSphere(Tc)===!1)return;$g.copy(a).invert(),Ro.copy(e.ray).applyMatrix4($g);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=this.isLineSegments?2:1,p=i.index,c=i.attributes.position;if(p!==null){const f=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let _=f,g=m-1;_<g;_+=h){const d=p.getX(_),x=p.getX(_+1),v=Ec(this,e,Ro,u,d,x,_);v&&t.push(v)}if(this.isLineLoop){const _=p.getX(m-1),g=p.getX(f),d=Ec(this,e,Ro,u,_,g,m-1);d&&t.push(d)}}else{const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let _=f,g=m-1;_<g;_+=h){const d=Ec(this,e,Ro,u,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){const _=Ec(this,e,Ro,u,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Ec(n,e,t,i,a,s,r){const l=n.geometry.attributes.position;if(Ou.fromBufferAttribute(l,a),Pu.fromBufferAttribute(l,s),t.distanceSqToSegment(Ou,Pu,vh,ex)>i)return;vh.applyMatrix4(n.matrixWorld);const h=e.ray.origin.distanceTo(vh);if(!(h<e.near||h>e.far))return{distance:h,point:ex.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const tx=new N,nx=new N;class gT extends mT{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let a=0,s=t.count;a<s;a+=2)tx.fromBufferAttribute(t,a),nx.fromBufferAttribute(t,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+tx.distanceTo(nx);e.setAttribute("lineDistance",new pt(i,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sf extends $a{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ix=new vt,dp=new af,Ac=new zs,wc=new N;class Om extends kt{constructor(e=new Xt,t=new sf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ac.copy(i.boundingSphere),Ac.applyMatrix4(a),Ac.radius+=s,e.ray.intersectsSphere(Ac)===!1)return;ix.copy(a).invert(),dp.copy(e.ray).applyMatrix4(ix);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),u=l*l,h=i.index,o=i.attributes.position;if(h!==null){const c=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let m=c,_=f;m<_;m++){const g=h.getX(m);wc.fromBufferAttribute(o,g),ax(wc,g,u,a,e,t,this)}}else{const c=Math.max(0,r.start),f=Math.min(o.count,r.start+r.count);for(let m=c,_=f;m<_;m++)wc.fromBufferAttribute(o,m),ax(wc,m,u,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const l=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function ax(n,e,t,i,a,s,r){const l=dp.distanceSqToPoint(n);if(l<t){const u=new N;dp.closestPointToPoint(n,u),u.applyMatrix4(i);const h=a.ray.origin.distanceTo(u);if(h<a.near||h>a.far)return;s.push({distance:h,distanceToRay:Math.sqrt(l),point:u,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class xT extends rn{constructor(e,t,i,a,s=Dn,r=Dn,l,u,h){super(e,t,i,a,s,r,l,u,h),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;const p=this;function o(){p.needsUpdate=!0,p._requestVideoFrameCallbackId=e.requestVideoFrameCallback(o)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(o))}clone(){return new this.constructor(this.image).copy(this)}update(){const e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}}class _T extends rn{constructor(e,t,i,a,s,r,l,u,h){super(e,t,i,a,s,r,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class TS extends rn{constructor(e,t,i=Us,a,s,r,l=jn,u=jn,h,p=gl,o=1){if(p!==gl&&p!==xl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:e,height:t,depth:o};super(c,a,s,r,l,u,p,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Um(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ES extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pm extends Xt{constructor(e=1,t=1,i=4,a=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:a,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),s=Math.max(1,Math.floor(s));const r=[],l=[],u=[],h=[],p=t/2,o=Math.PI/2*e,c=t,f=2*o+c,m=i*2+s,_=a+1,g=new N,d=new N;for(let x=0;x<=m;x++){let v=0,y=0,w=0,T=0;if(x<=i){const S=x/i,b=S*Math.PI/2;y=-p-e*Math.cos(b),w=e*Math.sin(b),T=-e*Math.cos(b),v=S*o}else if(x<=i+s){const S=(x-i)/s;y=-p+S*t,w=e,T=0,v=o+S*c}else{const S=(x-i-s)/i,b=S*Math.PI/2;y=p+e*Math.sin(b),w=e*Math.cos(b),T=e*Math.sin(b),v=o+c+S*o}const A=Math.max(0,Math.min(1,v/f));let R=0;x===0?R=.5/a:x===m&&(R=-.5/a);for(let S=0;S<=a;S++){const b=S/a,D=b*Math.PI*2,I=Math.sin(D),G=Math.cos(D);d.x=-w*G,d.y=y,d.z=w*I,l.push(d.x,d.y,d.z),g.set(-w*G,T,w*I),g.normalize(),u.push(g.x,g.y,g.z),h.push(b+R,A)}if(x>0){const S=(x-1)*_;for(let b=0;b<a;b++){const D=S+b,I=S+b+1,G=x*_+b,W=x*_+b+1;r.push(D,I,G),r.push(I,W,G)}}}this.setIndex(r),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Za extends Xt{constructor(e=1,t=1,i=1,a=32,s=1,r=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:l,thetaLength:u};const h=this;a=Math.floor(a),s=Math.floor(s);const p=[],o=[],c=[],f=[];let m=0;const _=[],g=i/2;let d=0;x(),r===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(p),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(f,2));function x(){const y=new N,w=new N;let T=0;const A=(t-e)/i;for(let R=0;R<=s;R++){const S=[],b=R/s,D=b*(t-e)+e;for(let I=0;I<=a;I++){const G=I/a,W=G*u+l,Y=Math.sin(W),O=Math.cos(W);w.x=D*Y,w.y=-b*i+g,w.z=D*O,o.push(w.x,w.y,w.z),y.set(Y,A,O).normalize(),c.push(y.x,y.y,y.z),f.push(G,1-b),S.push(m++)}_.push(S)}for(let R=0;R<a;R++)for(let S=0;S<s;S++){const b=_[S][R],D=_[S+1][R],I=_[S+1][R+1],G=_[S][R+1];(e>0||S!==0)&&(p.push(b,D,G),T+=3),(t>0||S!==s-1)&&(p.push(D,I,G),T+=3)}h.addGroup(d,T,0),d+=T}function v(y){const w=m,T=new Te,A=new N;let R=0;const S=y===!0?e:t,b=y===!0?1:-1;for(let I=1;I<=a;I++)o.push(0,g*b,0),c.push(0,b,0),f.push(.5,.5),m++;const D=m;for(let I=0;I<=a;I++){const W=I/a*u+l,Y=Math.cos(W),O=Math.sin(W);A.x=S*O,A.y=g*b,A.z=S*Y,o.push(A.x,A.y,A.z),c.push(0,b,0),T.x=Y*.5+.5,T.y=O*.5*b+.5,f.push(T.x,T.y),m++}for(let I=0;I<a;I++){const G=w+I,W=D+I;y===!0?p.push(W,W+1,G):p.push(W+1,W,G),R+=3}h.addGroup(d,R,y===!0?1:2),d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Za(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qr extends Za{constructor(e=1,t=1,i=32,a=1,s=!1,r=0,l=Math.PI*2){super(0,e,t,i,a,s,r,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:l}}static fromJSON(e){return new Qr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zl extends Xt{constructor(e=[],t=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:a};const s=[],r=[];l(a),h(i),p(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function l(x){const v=new N,y=new N,w=new N;for(let T=0;T<t.length;T+=3)f(t[T+0],v),f(t[T+1],y),f(t[T+2],w),u(v,y,w,x)}function u(x,v,y,w){const T=w+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const S=x.clone().lerp(y,R/T),b=v.clone().lerp(y,R/T),D=T-R;for(let I=0;I<=D;I++)I===0&&R===T?A[R][I]=S:A[R][I]=S.clone().lerp(b,I/D)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){const b=Math.floor(S/2);S%2===0?(c(A[R][b+1]),c(A[R+1][b]),c(A[R][b])):(c(A[R][b+1]),c(A[R+1][b+1]),c(A[R+1][b]))}}function h(x){const v=new N;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(x),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function p(){const x=new N;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];const y=g(x)/2/Math.PI+.5,w=d(x)/Math.PI+.5;r.push(y,1-w)}m(),o()}function o(){for(let x=0;x<r.length;x+=6){const v=r[x+0],y=r[x+2],w=r[x+4],T=Math.max(v,y,w),A=Math.min(v,y,w);T>.9&&A<.1&&(v<.2&&(r[x+0]+=1),y<.2&&(r[x+2]+=1),w<.2&&(r[x+4]+=1))}}function c(x){s.push(x.x,x.y,x.z)}function f(x,v){const y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function m(){const x=new N,v=new N,y=new N,w=new N,T=new Te,A=new Te,R=new Te;for(let S=0,b=0;S<s.length;S+=9,b+=6){x.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),T.set(r[b+0],r[b+1]),A.set(r[b+2],r[b+3]),R.set(r[b+4],r[b+5]),w.copy(x).add(v).add(y).divideScalar(3);const D=g(w);_(T,b+0,x,D),_(A,b+2,v,D),_(R,b+4,y,D)}}function _(x,v,y,w){w<0&&x.x===1&&(r[v]=x.x-1),y.x===0&&y.z===0&&(r[v]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.vertices,e.indices,e.radius,e.details)}}class bl extends zl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bl(e.radius,e.detail)}}class Ml extends zl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,a,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ml(e.radius,e.detail)}}class Bs extends Xt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};const s=e/2,r=t/2,l=Math.floor(i),u=Math.floor(a),h=l+1,p=u+1,o=e/l,c=t/u,f=[],m=[],_=[],g=[];for(let d=0;d<p;d++){const x=d*c-r;for(let v=0;v<h;v++){const y=v*o-s;m.push(y,-x,0),_.push(0,0,1),g.push(v/l),g.push(1-d/u)}}for(let d=0;d<u;d++)for(let x=0;x<l;x++){const v=x+h*d,y=x+h*(d+1),w=x+1+h*(d+1),T=x+1+h*d;f.push(v,y,T),f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.width,e.height,e.widthSegments,e.heightSegments)}}class rf extends Xt{constructor(e=1,t=32,i=16,a=0,s=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const u=Math.min(r+l,Math.PI);let h=0;const p=[],o=new N,c=new N,f=[],m=[],_=[],g=[];for(let d=0;d<=i;d++){const x=[],v=d/i;let y=0;d===0&&r===0?y=.5/t:d===i&&u===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){const T=w/t;o.x=-e*Math.cos(a+T*s)*Math.sin(r+v*l),o.y=e*Math.cos(r+v*l),o.z=e*Math.sin(a+T*s)*Math.sin(r+v*l),m.push(o.x,o.y,o.z),c.copy(o).normalize(),_.push(c.x,c.y,c.z),g.push(T+y,1-v),x.push(h++)}p.push(x)}for(let d=0;d<i;d++)for(let x=0;x<t;x++){const v=p[d][x+1],y=p[d][x],w=p[d+1][x],T=p[d+1][x+1];(d!==0||r>0)&&f.push(v,y,T),(d!==i-1||u<Math.PI)&&f.push(y,w,T)}this.setIndex(f),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Im extends zl{constructor(e=1,t=0){const i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,a,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Im(e.radius,e.detail)}}class zm extends Xt{constructor(e=1,t=.4,i=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:a,arc:s},i=Math.floor(i),a=Math.floor(a);const r=[],l=[],u=[],h=[],p=new N,o=new N,c=new N;for(let f=0;f<=i;f++)for(let m=0;m<=a;m++){const _=m/a*s,g=f/i*Math.PI*2;o.x=(e+t*Math.cos(g))*Math.cos(_),o.y=(e+t*Math.cos(g))*Math.sin(_),o.z=t*Math.sin(g),l.push(o.x,o.y,o.z),p.x=e*Math.cos(_),p.y=e*Math.sin(_),c.subVectors(o,p).normalize(),u.push(c.x,c.y,c.z),h.push(m/a),h.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=a;m++){const _=(a+1)*f+m-1,g=(a+1)*(f-1)+m-1,d=(a+1)*(f-1)+m,x=(a+1)*f+m;r.push(_,g,x),r.push(g,d,x)}this.setIndex(r),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zm(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vT extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hn extends $a{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uS,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yT extends $a{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ST extends $a{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yh={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class bT{constructor(e,t,i){const a=this;let s=!1,r=0,l=0,u;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(p){l++,s===!1&&a.onStart!==void 0&&a.onStart(p,r,l),s=!0},this.itemEnd=function(p){r++,a.onProgress!==void 0&&a.onProgress(p,r,l),r===l&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(p){a.onError!==void 0&&a.onError(p)},this.resolveURL=function(p){return u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,o){return h.push(p,o),this},this.removeHandler=function(p){const o=h.indexOf(p);return o!==-1&&h.splice(o,2),this},this.getHandler=function(p){for(let o=0,c=h.length;o<c;o+=2){const f=h[o],m=h[o+1];if(f.global&&(f.lastIndex=0),f.test(p))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const MT=new bT;class Bm{constructor(e){this.manager=e!==void 0?e:MT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(a,s){i.load(e,a,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Bm.DEFAULT_MATERIAL_NAME="__DEFAULT";const rr=new WeakMap;class TT extends Bm{constructor(e){super(e)}load(e,t,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=yh.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(r),s.manager.itemEnd(e)},0);else{let o=rr.get(r);o===void 0&&(o=[],rr.set(r,o)),o.push({onLoad:t,onError:a})}return r}const l=_l("img");function u(){p(),t&&t(this);const o=rr.get(this)||[];for(let c=0;c<o.length;c++){const f=o[c];f.onLoad&&f.onLoad(this)}rr.delete(this),s.manager.itemEnd(e)}function h(o){p(),a&&a(o),yh.remove(`image:${e}`);const c=rr.get(this)||[];for(let f=0;f<c.length;f++){const m=c[f];m.onError&&m.onError(o)}rr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function p(){l.removeEventListener("load",u,!1),l.removeEventListener("error",h,!1)}return l.addEventListener("load",u,!1),l.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),yh.add(`image:${e}`,l),s.manager.itemStart(e),l.src=e,l}}class ET extends Bm{constructor(e){super(e)}load(e,t,i,a){const s=new rn,r=new TT(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},i,a),s}}class AS extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class AT extends AS{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Sh=new vt,sx=new N,rx=new N;class wT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Ni,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nm,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;sx.setFromMatrixPosition(e.matrixWorld),t.position.copy(sx),rx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rx),t.updateMatrixWorld(),Sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fm extends _S{constructor(e=-1,t=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,l=a+t,u=a-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,r=s+h*this.view.width,l-=p*this.view.offsetY,u=l-p*this.view.height}this.projectionMatrix.makeOrthographic(s,r,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class CT extends wT{constructor(){super(new Fm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class RT extends AS{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new CT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class DT extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class UT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}const ox=new vt;class LT{constructor(e,t,i=0,a=1/0){this.ray=new af(e,t),this.near=i,this.far=a,this.camera=null,this.layers=new Lm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ox.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ox),this}intersectObject(e,t=!0,i=[]){return pp(e,this,i,t),i.sort(lx),i}intersectObjects(e,t=!0,i=[]){for(let a=0,s=e.length;a<s;a++)pp(e[a],this,i,t);return i.sort(lx),i}}function lx(n,e){return n.distance-e.distance}function pp(n,e,t,i){let a=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(a=!1),a===!0&&i===!0){const s=n.children;for(let r=0,l=s.length;r<l;r++)pp(s[r],e,t,!0)}}class NT extends gT{constructor(e=10,t=10,i=4473924,a=8947848){i=new ye(i),a=new ye(a);const s=t/2,r=e/t,l=e/2,u=[],h=[];for(let c=0,f=0,m=-l;c<=t;c++,m+=r){u.push(-l,0,m,l,0,m),u.push(m,0,-l,m,0,l);const _=c===s?i:a;_.toArray(h,f),f+=3,_.toArray(h,f),f+=3,_.toArray(h,f),f+=3,_.toArray(h,f),f+=3}const p=new Xt;p.setAttribute("position",new pt(u,3)),p.setAttribute("color",new pt(h,3));const o=new MS({vertexColors:!0,toneMapped:!1});super(p,o),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}function cx(n,e,t,i){const a=OT(i);switch(t){case lS:return n*e;case Em:return n*e/a.components*a.byteLength;case Am:return n*e/a.components*a.byteLength;case wm:return n*e*2/a.components*a.byteLength;case Cm:return n*e*2/a.components*a.byteLength;case cS:return n*e*3/a.components*a.byteLength;case yi:return n*e*4/a.components*a.byteLength;case Rm:return n*e*4/a.components*a.byteLength;case jc:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fd:case Gd:return Math.max(n,16)*Math.max(e,8)/4;case Bd:case Hd:return Math.max(n,8)*Math.max(e,8)/2;case Vd:case kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $d:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ep:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tp:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case np:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ip:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ap:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sp:case rp:case op:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lp:case cp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case up:case fp:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function OT(n){switch(n){case Ni:case aS:return{byteLength:1,components:1};case pl:case sS:case Li:return{byteLength:2,components:1};case Mm:case Tm:return{byteLength:2,components:4};case Us:case bm:case Ci:return{byteLength:4,components:1};case rS:case oS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ym}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ym);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wS(){let n=null,e=!1,t=null,i=null;function a(s,r){t(s,r),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function PT(n){const e=new WeakMap;function t(l,u){const h=l.array,p=l.usage,o=h.byteLength,c=n.createBuffer();n.bindBuffer(u,c),n.bufferData(u,h,p),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:o}}function i(l,u,h){const p=u.array,o=u.updateRanges;if(n.bindBuffer(h,l),o.length===0)n.bufferSubData(h,0,p);else{o.sort((f,m)=>f.start-m.start);let c=0;for(let f=1;f<o.length;f++){const m=o[c],_=o[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++c,o[c]=_)}o.length=c+1;for(let f=0,m=o.length;f<m;f++){const _=o[f];n.bufferSubData(h,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function r(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=e.get(l);if(h===void 0)e.set(l,t(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,u),h.version=l.version}}return{get:a,remove:s,update:r}}var IT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zT=`#ifdef USE_ALPHAHASH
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
#endif`,BT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,HT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,VT=`#ifdef USE_AOMAP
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
#endif`,kT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,XT=`#ifdef USE_BATCHING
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
#endif`,WT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ZT=`#ifdef USE_IRIDESCENCE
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
#endif`,QT=`#ifdef USE_BUMPMAP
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
#endif`,KT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,JT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tE=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iE=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,aE=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sE=`#define PI 3.141592653589793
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
} // validated`,rE=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,oE=`vec3 transformedNormal = objectNormal;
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
#endif`,lE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hE="gl_FragColor = linearToOutputTexel( gl_FragColor );",dE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pE=`#ifdef USE_ENVMAP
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
#endif`,mE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gE=`#ifdef USE_ENVMAP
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
#endif`,xE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_E=`#ifdef USE_ENVMAP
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
#endif`,vE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ME=`#ifdef USE_GRADIENTMAP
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
}`,TE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,EE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,AE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wE=`uniform bool receiveShadow;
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
#endif`,CE=`#ifdef USE_ENVMAP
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
#endif`,RE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,DE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,UE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NE=`PhysicalMaterial material;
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
#endif`,OE=`uniform sampler2D dfgLUT;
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
}`,PE=`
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
#endif`,IE=`#if defined( RE_IndirectDiffuse )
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
#endif`,zE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,BE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,XE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WE=`#if defined( USE_POINTS_UV )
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
#endif`,qE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,QE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KE=`#ifdef USE_MORPHTARGETS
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
#endif`,JE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$E=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,aA=`#ifdef USE_NORMALMAP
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
#endif`,sA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_A=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yA=`float getShadowMask() {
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
}`,SA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bA=`#ifdef USE_SKINNING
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
#endif`,MA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,TA=`#ifdef USE_SKINNING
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
#endif`,EA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,RA=`#ifdef USE_TRANSMISSION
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
#endif`,DA=`#ifdef USE_TRANSMISSION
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
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IA=`uniform sampler2D t2D;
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
}`,zA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,FA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GA=`#include <common>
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
}`,VA=`#if DEPTH_PACKING == 3200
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
}`,kA=`#define DISTANCE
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
}`,XA=`#define DISTANCE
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
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YA=`uniform float scale;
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
}`,jA=`uniform vec3 diffuse;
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
}`,ZA=`#include <common>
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
}`,QA=`uniform vec3 diffuse;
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
}`,KA=`#define LAMBERT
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
}`,JA=`#define LAMBERT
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
}`,$A=`#define MATCAP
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
}`,e2=`#define MATCAP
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
}`,t2=`#define NORMAL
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
}`,n2=`#define NORMAL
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
}`,i2=`#define PHONG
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
}`,a2=`#define PHONG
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
}`,s2=`#define STANDARD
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
}`,r2=`#define STANDARD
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
}`,o2=`#define TOON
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
}`,l2=`#define TOON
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
}`,c2=`uniform float size;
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
}`,u2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,h2=`uniform vec3 color;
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
}`,d2=`uniform float rotation;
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
}`,p2=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:IT,alphahash_pars_fragment:zT,alphamap_fragment:BT,alphamap_pars_fragment:FT,alphatest_fragment:HT,alphatest_pars_fragment:GT,aomap_fragment:VT,aomap_pars_fragment:kT,batching_pars_vertex:XT,batching_vertex:WT,begin_vertex:qT,beginnormal_vertex:YT,bsdfs:jT,iridescence_fragment:ZT,bumpmap_pars_fragment:QT,clipping_planes_fragment:KT,clipping_planes_pars_fragment:JT,clipping_planes_pars_vertex:$T,clipping_planes_vertex:eE,color_fragment:tE,color_pars_fragment:nE,color_pars_vertex:iE,color_vertex:aE,common:sE,cube_uv_reflection_fragment:rE,defaultnormal_vertex:oE,displacementmap_pars_vertex:lE,displacementmap_vertex:cE,emissivemap_fragment:uE,emissivemap_pars_fragment:fE,colorspace_fragment:hE,colorspace_pars_fragment:dE,envmap_fragment:pE,envmap_common_pars_fragment:mE,envmap_pars_fragment:gE,envmap_pars_vertex:xE,envmap_physical_pars_fragment:CE,envmap_vertex:_E,fog_vertex:vE,fog_pars_vertex:yE,fog_fragment:SE,fog_pars_fragment:bE,gradientmap_pars_fragment:ME,lightmap_pars_fragment:TE,lights_lambert_fragment:EE,lights_lambert_pars_fragment:AE,lights_pars_begin:wE,lights_toon_fragment:RE,lights_toon_pars_fragment:DE,lights_phong_fragment:UE,lights_phong_pars_fragment:LE,lights_physical_fragment:NE,lights_physical_pars_fragment:OE,lights_fragment_begin:PE,lights_fragment_maps:IE,lights_fragment_end:zE,logdepthbuf_fragment:BE,logdepthbuf_pars_fragment:FE,logdepthbuf_pars_vertex:HE,logdepthbuf_vertex:GE,map_fragment:VE,map_pars_fragment:kE,map_particle_fragment:XE,map_particle_pars_fragment:WE,metalnessmap_fragment:qE,metalnessmap_pars_fragment:YE,morphinstance_vertex:jE,morphcolor_vertex:ZE,morphnormal_vertex:QE,morphtarget_pars_vertex:KE,morphtarget_vertex:JE,normal_fragment_begin:$E,normal_fragment_maps:eA,normal_pars_fragment:tA,normal_pars_vertex:nA,normal_vertex:iA,normalmap_pars_fragment:aA,clearcoat_normal_fragment_begin:sA,clearcoat_normal_fragment_maps:rA,clearcoat_pars_fragment:oA,iridescence_pars_fragment:lA,opaque_fragment:cA,packing:uA,premultiplied_alpha_fragment:fA,project_vertex:hA,dithering_fragment:dA,dithering_pars_fragment:pA,roughnessmap_fragment:mA,roughnessmap_pars_fragment:gA,shadowmap_pars_fragment:xA,shadowmap_pars_vertex:_A,shadowmap_vertex:vA,shadowmask_pars_fragment:yA,skinbase_vertex:SA,skinning_pars_vertex:bA,skinning_vertex:MA,skinnormal_vertex:TA,specularmap_fragment:EA,specularmap_pars_fragment:AA,tonemapping_fragment:wA,tonemapping_pars_fragment:CA,transmission_fragment:RA,transmission_pars_fragment:DA,uv_pars_fragment:UA,uv_pars_vertex:LA,uv_vertex:NA,worldpos_vertex:OA,background_vert:PA,background_frag:IA,backgroundCube_vert:zA,backgroundCube_frag:BA,cube_vert:FA,cube_frag:HA,depth_vert:GA,depth_frag:VA,distanceRGBA_vert:kA,distanceRGBA_frag:XA,equirect_vert:WA,equirect_frag:qA,linedashed_vert:YA,linedashed_frag:jA,meshbasic_vert:ZA,meshbasic_frag:QA,meshlambert_vert:KA,meshlambert_frag:JA,meshmatcap_vert:$A,meshmatcap_frag:e2,meshnormal_vert:t2,meshnormal_frag:n2,meshphong_vert:i2,meshphong_frag:a2,meshphysical_vert:s2,meshphysical_frag:r2,meshtoon_vert:o2,meshtoon_frag:l2,points_vert:c2,points_frag:u2,shadow_vert:f2,shadow_frag:h2,sprite_vert:d2,sprite_frag:p2},ce={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ti={basic:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ye(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:_n([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:_n([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:_n([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new ye(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:_n([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:_n([ce.points,ce.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:_n([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:_n([ce.common,ce.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:_n([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:_n([ce.sprite,ce.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:_n([ce.common,ce.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:_n([ce.lights,ce.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};Ti.physical={uniforms:_n([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Cc={r:0,b:0,g:0},os=new Oi,m2=new vt;function g2(n,e,t,i,a,s,r){const l=new ye(0);let u=s===!0?0:1,h,p,o=null,c=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function _(v){let y=!1;const w=m(v);w===null?d(l,u):w&&w.isColor&&(d(w,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){const w=m(y);w&&(w.isCubeTexture||w.mapping===nf)?(p===void 0&&(p=new We(new ha(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Zr(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),os.copy(y.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),p.material.uniforms.envMap.value=w,p.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(m2.makeRotationFromEuler(os)),p.material.toneMapped=at.getTransfer(w.colorSpace)!==ut,(o!==w||c!==w.version||f!==n.toneMapping)&&(p.material.needsUpdate=!0,o=w,c=w.version,f=n.toneMapping),p.layers.enableAll(),v.unshift(p,p.geometry,p.material,0,0,null)):w&&w.isTexture&&(h===void 0&&(h=new We(new Bs(2,2),new an({name:"BackgroundMaterial",uniforms:Zr(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:ja,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=w,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=at.getTransfer(w.colorSpace)!==ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),h.material.uniforms.uvTransform.value.copy(w.matrix),(o!==w||c!==w.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,o=w,c=w.version,f=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function d(v,y){v.getRGB(Cc,xS(n)),i.buffers.color.setClear(Cc.r,Cc.g,Cc.b,y,r)}function x(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return l},setClearColor:function(v,y=1){l.set(v),u=y,d(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(v){u=v,d(l,u)},render:_,addToRenderList:g,dispose:x}}function x2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=c(null);let s=a,r=!1;function l(b,D,I,G,W){let Y=!1;const O=o(G,I,D);s!==O&&(s=O,h(s.object)),Y=f(b,G,I,W),Y&&m(b,G,I,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,y(b,D,I,G),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function u(){return n.createVertexArray()}function h(b){return n.bindVertexArray(b)}function p(b){return n.deleteVertexArray(b)}function o(b,D,I){const G=I.wireframe===!0;let W=i[b.id];W===void 0&&(W={},i[b.id]=W);let Y=W[D.id];Y===void 0&&(Y={},W[D.id]=Y);let O=Y[G];return O===void 0&&(O=c(u()),Y[G]=O),O}function c(b){const D=[],I=[],G=[];for(let W=0;W<t;W++)D[W]=0,I[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:G,object:b,attributes:{},index:null}}function f(b,D,I,G){const W=s.attributes,Y=D.attributes;let O=0;const j=I.getAttributes();for(const F in j)if(j[F].location>=0){const ie=W[F];let be=Y[F];if(be===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(be=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(be=b.instanceColor)),ie===void 0||ie.attribute!==be||be&&ie.data!==be.data)return!0;O++}return s.attributesNum!==O||s.index!==G}function m(b,D,I,G){const W={},Y=D.attributes;let O=0;const j=I.getAttributes();for(const F in j)if(j[F].location>=0){let ie=Y[F];ie===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor));const be={};be.attribute=ie,ie&&ie.data&&(be.data=ie.data),W[F]=be,O++}s.attributes=W,s.attributesNum=O,s.index=G}function _(){const b=s.newAttributes;for(let D=0,I=b.length;D<I;D++)b[D]=0}function g(b){d(b,0)}function d(b,D){const I=s.newAttributes,G=s.enabledAttributes,W=s.attributeDivisors;I[b]=1,G[b]===0&&(n.enableVertexAttribArray(b),G[b]=1),W[b]!==D&&(n.vertexAttribDivisor(b,D),W[b]=D)}function x(){const b=s.newAttributes,D=s.enabledAttributes;for(let I=0,G=D.length;I<G;I++)D[I]!==b[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function v(b,D,I,G,W,Y,O){O===!0?n.vertexAttribIPointer(b,D,I,W,Y):n.vertexAttribPointer(b,D,I,G,W,Y)}function y(b,D,I,G){_();const W=G.attributes,Y=I.getAttributes(),O=D.defaultAttributeValues;for(const j in Y){const F=Y[j];if(F.location>=0){let $=W[j];if($===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){const ie=$.normalized,be=$.itemSize,Xe=e.get($);if(Xe===void 0)continue;const st=Xe.buffer,it=Xe.type,ot=Xe.bytesPerElement,K=it===n.INT||it===n.UNSIGNED_INT||$.gpuType===bm;if($.isInterleavedBufferAttribute){const te=$.data,ge=te.stride,He=$.offset;if(te.isInstancedInterleavedBuffer){for(let Ee=0;Ee<F.locationSize;Ee++)d(F.location+Ee,te.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ee=0;Ee<F.locationSize;Ee++)g(F.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Ee=0;Ee<F.locationSize;Ee++)v(F.location+Ee,be/F.locationSize,it,ie,ge*ot,(He+be/F.locationSize*Ee)*ot,K)}else{if($.isInstancedBufferAttribute){for(let te=0;te<F.locationSize;te++)d(F.location+te,$.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let te=0;te<F.locationSize;te++)g(F.location+te);n.bindBuffer(n.ARRAY_BUFFER,st);for(let te=0;te<F.locationSize;te++)v(F.location+te,be/F.locationSize,it,ie,be*ot,be/F.locationSize*te*ot,K)}}else if(O!==void 0){const ie=O[j];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(F.location,ie);break;case 3:n.vertexAttrib3fv(F.location,ie);break;case 4:n.vertexAttrib4fv(F.location,ie);break;default:n.vertexAttrib1fv(F.location,ie)}}}}x()}function w(){R();for(const b in i){const D=i[b];for(const I in D){const G=D[I];for(const W in G)p(G[W].object),delete G[W];delete D[I]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;const D=i[b.id];for(const I in D){const G=D[I];for(const W in G)p(G[W].object),delete G[W];delete D[I]}delete i[b.id]}function A(b){for(const D in i){const I=i[D];if(I[b.id]===void 0)continue;const G=I[b.id];for(const W in G)p(G[W].object),delete G[W];delete I[b.id]}}function R(){S(),r=!0,s!==a&&(s=a,h(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function _2(n,e,t){let i;function a(h){i=h}function s(h,p){n.drawArrays(i,h,p),t.update(p,i,1)}function r(h,p,o){o!==0&&(n.drawArraysInstanced(i,h,p,o),t.update(p,i,o))}function l(h,p,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,p,0,o);let f=0;for(let m=0;m<o;m++)f+=p[m];t.update(f,i,1)}function u(h,p,o,c){if(o===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)r(h[m],p[m],c[m]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,p,0,c,0,o);let m=0;for(let _=0;_<o;_++)m+=p[_]*c[_];t.update(m,i,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function v2(n,e,t,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(A){return!(A!==yi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){const R=A===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ni&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ci&&!R)}function u(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=u(h);p!==h&&(Ie("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const o=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:u,textureFormatReadable:r,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:w,maxSamples:T}}function y2(n){const e=this;let t=null,i=0,a=!1,s=!1;const r=new ds,l=new Ve,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(o,c){const f=o.length!==0||c||i!==0||a;return a=c,i=o.length,f},this.beginShadows=function(){s=!0,p(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(o,c){t=p(o,c,0)},this.setState=function(o,c,f){const m=o.clippingPlanes,_=o.clipIntersection,g=o.clipShadows,d=n.get(o);if(!a||m===null||m.length===0||s&&!g)s?p(null):h();else{const x=s?0:i,v=x*4;let y=d.clippingState||null;u.value=y,y=p(m,c,v,f);for(let w=0;w!==v;++w)y[w]=t[w];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(o,c,f,m){const _=o!==null?o.length:0;let g=null;if(_!==0){if(g=u.value,m!==!0||g===null){const d=f+_*4,x=c.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let v=0,y=f;v!==_;++v,y+=4)r.copy(o[v]).applyMatrix4(x,l),r.normal.toArray(g,y),g[y+3]=r.constant}u.value=g,u.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function S2(n){let e=new WeakMap;function t(r,l){return l===Od?r.mapping=qr:l===Pd&&(r.mapping=Yr),r}function i(r){if(r&&r.isTexture){const l=r.mapping;if(l===Od||l===Pd)if(e.has(r)){const u=e.get(r).texture;return t(u,r.mapping)}else{const u=r.image;if(u&&u.height>0){const h=new oT(u.height);return h.fromEquirectangularTexture(n,r),e.set(r,h),r.addEventListener("dispose",a),t(h.texture,r.mapping)}else return null}}return r}function a(r){const l=r.target;l.removeEventListener("dispose",a);const u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Na=4,ux=[.125,.215,.35,.446,.526,.582],ms=20,b2=256,Do=new Fm,fx=new ye;let bh=null,Mh=0,Th=0,Eh=!1;const M2=new N;class hx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,a=100,s={}){const{size:r=256,position:l=M2}=s;bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,i,a,u,l),t>0&&this._blur(u,0,0,t),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=px(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,Mh,Th),this._renderer.xr.enabled=Eh,e.scissorTest=!1,or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qr||e.mapping===Yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Li,format:yi,colorSpace:jr,depthBuffer:!1},a=dx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dx(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=T2(s)),this._blurMaterial=A2(s,e,t),this._ggxMaterial=E2(s,e,t)}return a}_compileMaterial(e){const t=new We(new Xt,e);this._renderer.compile(t,Do)}_sceneToCubeUV(e,t,i,a,s){const u=new ai(90,1,t,i),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],o=this._renderer,c=o.autoClear,f=o.toneMapping;o.getClearColor(fx),o.toneMapping=ka,o.autoClear=!1,o.state.buffers.depth.getReversed()&&(o.setRenderTarget(a),o.clearDepth(),o.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new We(new ha,new oo({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,g=_.material;let d=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,d=!0):(g.color.copy(fx),d=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(u.up.set(0,h[v],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x+p[v],s.y,s.z)):y===1?(u.up.set(0,0,h[v]),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y+p[v],s.z)):(u.up.set(0,h[v],0),u.position.set(s.x,s.y,s.z),u.lookAt(s.x,s.y,s.z+p[v]));const w=this._cubeSize;or(a,y*w,v>2?w:0,w,w),o.setRenderTarget(a),d&&o.render(_,u),o.render(e,u)}o.toneMapping=f,o.autoClear=c,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,a=e.mapping===qr||e.mapping===Yr;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=mx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=px());const s=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const l=s.uniforms;l.envMap.value=e;const u=this._cubeSize;or(t,0,0,3*u,2*u),i.setRenderTarget(t),i.render(r,Do)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const a=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,l=this._lodMeshes[i];l.material=r;const u=r.uniforms,h=i/(this._lodMeshes.length-1),p=t/(this._lodMeshes.length-1),o=Math.sqrt(h*h-p*p),c=.05+h*.95,f=o*c,{_lodMax:m}=this,_=this._sizeLods[i],g=3*_*(i>m-Na?i-m+Na:0),d=4*(this._cubeSize-_);u.envMap.value=e.texture,u.roughness.value=f,u.mipInt.value=m-t,or(s,g,d,3*_,2*_),a.setRenderTarget(s),a.render(l,Do),u.envMap.value=s.texture,u.roughness.value=0,u.mipInt.value=m-i,or(e,g,d,3*_,2*_),a.setRenderTarget(e),a.render(l,Do)}_blur(e,t,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,i,a,"latitudinal",s),this._halfBlur(r,e,i,i,a,"longitudinal",s)}_halfBlur(e,t,i,a,s,r,l){const u=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&Pt("blur direction must be either latitudinal or longitudinal!");const p=3,o=this._lodMeshes[a];o.material=h;const c=h.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ms-1),_=s/m,g=isFinite(s)?1+Math.floor(p*_):ms;g>ms&&Ie(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ms}`);const d=[];let x=0;for(let A=0;A<ms;++A){const R=A/_,S=Math.exp(-R*R/2);d.push(S),A===0?x+=S:A<g&&(x+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/x;c.envMap.value=e.texture,c.samples.value=g,c.weights.value=d,c.latitudinal.value=r==="latitudinal",l&&(c.poleAxis.value=l);const{_lodMax:v}=this;c.dTheta.value=m,c.mipInt.value=v-i;const y=this._sizeLods[a],w=3*y*(a>v-Na?a-v+Na:0),T=4*(this._cubeSize-y);or(t,w,T,3*y,2*y),u.setRenderTarget(t),u.render(o,Do)}}function T2(n){const e=[],t=[],i=[];let a=n;const s=n-Na+1+ux.length;for(let r=0;r<s;r++){const l=Math.pow(2,a);e.push(l);let u=1/l;r>n-Na?u=ux[r-n+Na-1]:r===0&&(u=0),t.push(u);const h=1/(l-2),p=-h,o=1+h,c=[p,p,o,p,o,o,p,p,o,o,p,o],f=6,m=6,_=3,g=2,d=1,x=new Float32Array(_*m*f),v=new Float32Array(g*m*f),y=new Float32Array(d*m*f);for(let T=0;T<f;T++){const A=T%3*2/3-1,R=T>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(S,_*m*T),v.set(c,g*m*T);const b=[T,T,T,T,T,T];y.set(b,d*m*T)}const w=new Xt;w.setAttribute("position",new Nn(x,_)),w.setAttribute("uv",new Nn(v,g)),w.setAttribute("faceIndex",new Nn(y,d)),i.push(new We(w,null)),a>Na&&a--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function dx(n,e,t){const i=new Si(n,e,t);return i.texture.mapping=nf,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function or(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function E2(n,e,t){return new an({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:b2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:of(),fragmentShader:`

			precision highp float;
			precision highp int;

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function A2(n,e,t){const i=new Float32Array(ms),a=new N(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:ms,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:of(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function px(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function mx(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function w2(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const u=l.mapping,h=u===Od||u===Pd,p=u===qr||u===Yr;if(h||p){let o=e.get(l);const c=o!==void 0?o.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==c)return t===null&&(t=new hx(n)),o=h?t.fromEquirectangular(l,o):t.fromCubemap(l,o),o.texture.pmremVersion=l.pmremVersion,e.set(l,o),o.texture;if(o!==void 0)return o.texture;{const f=l.image;return h&&f&&f.height>0||p&&f&&a(f)?(t===null&&(t=new hx(n)),o=h?t.fromEquirectangular(l):t.fromCubemap(l),o.texture.pmremVersion=l.pmremVersion,e.set(l,o),l.addEventListener("dispose",s),o.texture):null}}}return l}function a(l){let u=0;const h=6;for(let p=0;p<h;p++)l[p]!==void 0&&u++;return u===h}function s(l){const u=l.target;u.removeEventListener("dispose",s);const h=e.get(u);h!==void 0&&(e.delete(u),h.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:r}}function C2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const a=n.getExtension(i);return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const a=t(i);return a===null&&vl("WebGLRenderer: "+i+" extension not supported."),a}}}function R2(n,e,t,i){const a={},s=new WeakMap;function r(o){const c=o.target;c.index!==null&&e.remove(c.index);for(const m in c.attributes)e.remove(c.attributes[m]);c.removeEventListener("dispose",r),delete a[c.id];const f=s.get(c);f&&(e.remove(f),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function l(o,c){return a[c.id]===!0||(c.addEventListener("dispose",r),a[c.id]=!0,t.memory.geometries++),c}function u(o){const c=o.attributes;for(const f in c)e.update(c[f],n.ARRAY_BUFFER)}function h(o){const c=[],f=o.index,m=o.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let v=0,y=x.length;v<y;v+=3){const w=x[v+0],T=x[v+1],A=x[v+2];c.push(w,T,T,A,A,w)}}else if(m!==void 0){const x=m.array;_=m.version;for(let v=0,y=x.length/3-1;v<y;v+=3){const w=v+0,T=v+1,A=v+2;c.push(w,T,T,A,A,w)}}else return;const g=new(hS(c)?gS:mS)(c,1);g.version=_;const d=s.get(o);d&&e.remove(d),s.set(o,g)}function p(o){const c=s.get(o);if(c){const f=o.index;f!==null&&c.version<f.version&&h(o)}else h(o);return s.get(o)}return{get:l,update:u,getWireframeAttribute:p}}function D2(n,e,t){let i;function a(c){i=c}let s,r;function l(c){s=c.type,r=c.bytesPerElement}function u(c,f){n.drawElements(i,f,s,c*r),t.update(f,i,1)}function h(c,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,c*r,m),t.update(f,i,m))}function p(c,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,c,0,m);let g=0;for(let d=0;d<m;d++)g+=f[d];t.update(g,i,1)}function o(c,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<c.length;d++)h(c[d]/r,f[d],_[d]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,c,0,_,0,m);let d=0;for(let x=0;x<m;x++)d+=f[x]*_[x];t.update(d,i,1)}}this.setMode=a,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=o}function U2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,l){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:Pt("WebGLInfo: Unknown draw mode:",r);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function L2(n,e,t){const i=new WeakMap,a=new Ht;function s(r,l,u){const h=r.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,o=p!==void 0?p.length:0;let c=i.get(l);if(c===void 0||c.count!==o){let S=function(){A.dispose(),i.delete(l),l.removeEventListener("dispose",S)};c!==void 0&&c.texture.dispose();const f=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],x=l.morphAttributes.color||[];let v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let y=l.attributes.position.count*v,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const T=new Float32Array(y*w*4*o),A=new dS(T,y,w,o);A.type=Ci,A.needsUpdate=!0;const R=v*4;for(let b=0;b<o;b++){const D=g[b],I=d[b],G=x[b],W=y*w*4*b;for(let Y=0;Y<D.count;Y++){const O=Y*R;f===!0&&(a.fromBufferAttribute(D,Y),T[W+O+0]=a.x,T[W+O+1]=a.y,T[W+O+2]=a.z,T[W+O+3]=0),m===!0&&(a.fromBufferAttribute(I,Y),T[W+O+4]=a.x,T[W+O+5]=a.y,T[W+O+6]=a.z,T[W+O+7]=0),_===!0&&(a.fromBufferAttribute(G,Y),T[W+O+8]=a.x,T[W+O+9]=a.y,T[W+O+10]=a.z,T[W+O+11]=G.itemSize===4?a.w:1)}}c={count:o,texture:A,size:new Te(y,w)},i.set(l,c),l.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let f=0;for(let _=0;_<h.length;_++)f+=h[_];const m=l.morphTargetsRelative?1:1-f;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",h)}u.getUniforms().setValue(n,"morphTargetsTexture",c.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:s}}function N2(n,e,t,i){let a=new WeakMap;function s(u){const h=i.render.frame,p=u.geometry,o=e.get(u,p);if(a.get(o)!==h&&(e.update(o),a.set(o,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),a.get(u)!==h&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),a.set(u,h))),u.isSkinnedMesh){const c=u.skeleton;a.get(c)!==h&&(c.update(),a.set(c,h))}return o}function r(){a=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:r}}const CS=new rn,gx=new TS(1,1),RS=new dS,DS=new W3,US=new vS,xx=[],_x=[],vx=new Float32Array(16),yx=new Float32Array(9),Sx=new Float32Array(4);function lo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const a=e*t;let s=xx[a];if(s===void 0&&(s=new Float32Array(a),xx[a]=s),e!==0){i.toArray(s,0);for(let r=1,l=0;r!==e;++r)l+=t,n[r].toArray(s,l)}return s}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lf(n,e){let t=_x[e];t===void 0&&(t=new Int32Array(e),_x[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function P2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function I2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function z2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function B2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;Sx.set(i),n.uniformMatrix2fv(this.addr,!1,Sx),$t(t,i)}}function F2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;yx.set(i),n.uniformMatrix3fv(this.addr,!1,yx),$t(t,i)}}function H2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;vx.set(i),n.uniformMatrix4fv(this.addr,!1,vx),$t(t,i)}}function G2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function V2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function k2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function X2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function W2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function q2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function Y2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function j2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function Z2(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(gx.compareFunction=fS,s=gx):s=CS,t.setTexture2D(e||s,a)}function Q2(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||DS,a)}function K2(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||US,a)}function J2(n,e,t){const i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||RS,a)}function $2(n){switch(n){case 5126:return O2;case 35664:return P2;case 35665:return I2;case 35666:return z2;case 35674:return B2;case 35675:return F2;case 35676:return H2;case 5124:case 35670:return G2;case 35667:case 35671:return V2;case 35668:case 35672:return k2;case 35669:case 35673:return X2;case 5125:return W2;case 36294:return q2;case 36295:return Y2;case 36296:return j2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return Q2;case 35680:case 36300:case 36308:case 36293:return K2;case 36289:case 36303:case 36311:case 36292:return J2}}function ew(n,e){n.uniform1fv(this.addr,e)}function tw(n,e){const t=lo(e,this.size,2);n.uniform2fv(this.addr,t)}function nw(n,e){const t=lo(e,this.size,3);n.uniform3fv(this.addr,t)}function iw(n,e){const t=lo(e,this.size,4);n.uniform4fv(this.addr,t)}function aw(n,e){const t=lo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sw(n,e){const t=lo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rw(n,e){const t=lo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ow(n,e){n.uniform1iv(this.addr,e)}function lw(n,e){n.uniform2iv(this.addr,e)}function cw(n,e){n.uniform3iv(this.addr,e)}function uw(n,e){n.uniform4iv(this.addr,e)}function fw(n,e){n.uniform1uiv(this.addr,e)}function hw(n,e){n.uniform2uiv(this.addr,e)}function dw(n,e){n.uniform3uiv(this.addr,e)}function pw(n,e){n.uniform4uiv(this.addr,e)}function mw(n,e,t){const i=this.cache,a=e.length,s=lf(t,a);Jt(i,s)||(n.uniform1iv(this.addr,s),$t(i,s));for(let r=0;r!==a;++r)t.setTexture2D(e[r]||CS,s[r])}function gw(n,e,t){const i=this.cache,a=e.length,s=lf(t,a);Jt(i,s)||(n.uniform1iv(this.addr,s),$t(i,s));for(let r=0;r!==a;++r)t.setTexture3D(e[r]||DS,s[r])}function xw(n,e,t){const i=this.cache,a=e.length,s=lf(t,a);Jt(i,s)||(n.uniform1iv(this.addr,s),$t(i,s));for(let r=0;r!==a;++r)t.setTextureCube(e[r]||US,s[r])}function _w(n,e,t){const i=this.cache,a=e.length,s=lf(t,a);Jt(i,s)||(n.uniform1iv(this.addr,s),$t(i,s));for(let r=0;r!==a;++r)t.setTexture2DArray(e[r]||RS,s[r])}function vw(n){switch(n){case 5126:return ew;case 35664:return tw;case 35665:return nw;case 35666:return iw;case 35674:return aw;case 35675:return sw;case 35676:return rw;case 5124:case 35670:return ow;case 35667:case 35671:return lw;case 35668:case 35672:return cw;case 35669:case 35673:return uw;case 5125:return fw;case 36294:return hw;case 36295:return dw;case 36296:return pw;case 35678:case 36198:case 36298:case 36306:case 35682:return mw;case 35679:case 36299:case 36307:return gw;case 35680:case 36300:case 36308:case 36293:return xw;case 36289:case 36303:case 36311:case 36292:return _w}}class yw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$2(t.type)}}class Sw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vw(t.type)}}class bw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const l=a[s];l.setValue(e,t[l.id],i)}}}const Ah=/(\w+)(\])?(\[|\.)?/g;function bx(n,e){n.seq.push(e),n.map[e.id]=e}function Mw(n,e,t){const i=n.name,a=i.length;for(Ah.lastIndex=0;;){const s=Ah.exec(i),r=Ah.lastIndex;let l=s[1];const u=s[2]==="]",h=s[3];if(u&&(l=l|0),h===void 0||h==="["&&r+2===a){bx(t,h===void 0?new yw(l,n,e):new Sw(l,n,e));break}else{let o=t.map[l];o===void 0&&(o=new bw(l),bx(t,o)),t=o}}}class Jc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const s=e.getActiveUniform(t,a),r=e.getUniformLocation(t,s.name);Mw(s,r,this)}}setValue(e,t,i,a){const s=this.map[t];s!==void 0&&s.setValue(e,i,a)}setOptional(e,t,i){const a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let s=0,r=t.length;s!==r;++s){const l=t[s],u=i[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,a)}}static seqWithValue(e,t){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in t&&i.push(r)}return i}}function Mx(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Tw=37297;let Ew=0;function Aw(n,e){const t=n.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let r=a;r<s;r++){const l=r+1;i.push(`${l===e?">":" "} ${l}: ${t[r]}`)}return i.join(`
`)}const Tx=new Ve;function ww(n){at._getMatrix(Tx,at.workingColorSpace,n);const e=`mat3( ${Tx.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Du:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ex(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const l=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Aw(n.getShaderSource(e),l)}else return s}function Cw(n,e){const t=ww(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Rw(n,e){let t;switch(e){case Ky:t="Linear";break;case Jy:t="Reinhard";break;case $y:t="Cineon";break;case Sm:t="ACESFilmic";break;case tS:t="AgX";break;case nS:t="Neutral";break;case eS:t="Custom";break;default:Ie("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rc=new N;function Dw(){at.getLuminanceCoefficients(Rc);const n=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Lw(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Nw(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(e,a),r=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[r]={type:s.type,location:n.getAttribLocation(e,r),locationSize:l}}return t}function Io(n){return n!==""}function Ax(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ow=/^[ \t]*#include +<([\w\d./]+)>/gm;function mp(n){return n.replace(Ow,Iw)}const Pw=new Map;function Iw(n,e){let t=ke[e];if(t===void 0){const i=Pw.get(e);if(i!==void 0)t=ke[i],Ie('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return mp(t)}const zw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cx(n){return n.replace(zw,Bw)}function Bw(n,e,t,i){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Rx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Fw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jy?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zy?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function Hw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qr:case Yr:e="ENVMAP_TYPE_CUBE";break;case nf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gw(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Yr:e="ENVMAP_MODE_REFRACTION";break}return e}function Vw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qy:e="ENVMAP_BLENDING_MULTIPLY";break;case c3:e="ENVMAP_BLENDING_MIX";break;case u3:e="ENVMAP_BLENDING_ADD";break}return e}function kw(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Xw(n,e,t,i){const a=n.getContext(),s=t.defines;let r=t.vertexShader,l=t.fragmentShader;const u=Fw(t),h=Hw(t),p=Gw(t),o=Vw(t),c=kw(t),f=Uw(t),m=Lw(s),_=a.createProgram();let g,d,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Io).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Io).join(`
`),d.length>0&&(d+=`
`)):(g=[Rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),d=[Rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+o:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ka?"#define TONE_MAPPING":"",t.toneMapping!==ka?ke.tonemapping_pars_fragment:"",t.toneMapping!==ka?Rw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Cw("linearToOutputTexel",t.outputColorSpace),Dw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),r=mp(r),r=Ax(r,t),r=wx(r,t),l=mp(l),l=Ax(l,t),l=wx(l,t),r=Cx(r),l=Cx(l),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",t.glslVersion===Cg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const v=x+g+r,y=x+d+l,w=Mx(a,a.VERTEX_SHADER,v),T=Mx(a,a.FRAGMENT_SHADER,y);a.attachShader(_,w),a.attachShader(_,T),t.index0AttributeName!==void 0?a.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function A(D){if(n.debug.checkShaderErrors){const I=a.getProgramInfoLog(_)||"",G=a.getShaderInfoLog(w)||"",W=a.getShaderInfoLog(T)||"",Y=I.trim(),O=G.trim(),j=W.trim();let F=!0,$=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,_,w,T);else{const ie=Ex(a,w,"vertex"),be=Ex(a,T,"fragment");Pt("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Y+`
`+ie+`
`+be)}else Y!==""?Ie("WebGLProgram: Program Info Log:",Y):(O===""||j==="")&&($=!1);$&&(D.diagnostics={runnable:F,programLog:Y,vertexShader:{log:O,prefix:g},fragmentShader:{log:j,prefix:d}})}a.deleteShader(w),a.deleteShader(T),R=new Jc(a,_),S=Nw(a,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=a.getProgramParameter(_,Tw)),b},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ew++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}let Ww=0;class qw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(e);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Yw(e),t.set(e,i)),i}}class Yw{constructor(e){this.id=Ww++,this.code=e,this.usedTimes=0}}function jw(n,e,t,i,a,s,r){const l=new Lm,u=new qw,h=new Set,p=[],o=a.logarithmicDepthBuffer,c=a.vertexTextures;let f=a.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return h.add(S),S===0?"uv":`uv${S}`}function g(S,b,D,I,G){const W=I.fog,Y=G.geometry,O=S.isMeshStandardMaterial?I.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),F=j&&j.mapping===nf?j.image.height:null,$=m[S.type];S.precision!==null&&(f=a.getMaxPrecision(S.precision),f!==S.precision&&Ie("WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ie=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,be=ie!==void 0?ie.length:0;let Xe=0;Y.morphAttributes.position!==void 0&&(Xe=1),Y.morphAttributes.normal!==void 0&&(Xe=2),Y.morphAttributes.color!==void 0&&(Xe=3);let st,it,ot,K;if($){const mt=Ti[$];st=mt.vertexShader,it=mt.fragmentShader}else st=S.vertexShader,it=S.fragmentShader,u.update(S),ot=u.getVertexShaderID(S),K=u.getFragmentShaderID(S);const te=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),He=G.isInstancedMesh===!0,Ee=G.isBatchedMesh===!0,Ze=!!S.map,on=!!S.matcap,qe=!!j,Dt=!!S.aoMap,U=!!S.lightMap,Qe=!!S.bumpMap,Ke=!!S.normalMap,Mt=!!S.displacementMap,ve=!!S.emissiveMap,Lt=!!S.metalnessMap,we=!!S.roughnessMap,Be=S.anisotropy>0,C=S.clearcoat>0,M=S.dispersion>0,H=S.iridescence>0,Q=S.sheen>0,ee=S.transmission>0,q=Be&&!!S.anisotropyMap,Me=C&&!!S.clearcoatMap,ue=C&&!!S.clearcoatNormalMap,Ce=C&&!!S.clearcoatRoughnessMap,Se=H&&!!S.iridescenceMap,ne=H&&!!S.iridescenceThicknessMap,re=Q&&!!S.sheenColorMap,Le=Q&&!!S.sheenRoughnessMap,De=!!S.specularMap,pe=!!S.specularColorMap,Pe=!!S.specularIntensityMap,L=ee&&!!S.transmissionMap,fe=ee&&!!S.thicknessMap,oe=!!S.gradientMap,le=!!S.alphaMap,ae=S.alphaTest>0,J=!!S.alphaHash,xe=!!S.extensions;let ze=ka;S.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ze=n.toneMapping);const Et={shaderID:$,shaderType:S.type,shaderName:S.name,vertexShader:st,fragmentShader:it,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ee,batchingColor:Ee&&G._colorsTexture!==null,instancing:He,instancingColor:He&&G.instanceColor!==null,instancingMorph:He&&G.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:jr,alphaToCoverage:!!S.alphaToCoverage,map:Ze,matcap:on,envMap:qe,envMapMode:qe&&j.mapping,envMapCubeUVHeight:F,aoMap:Dt,lightMap:U,bumpMap:Qe,normalMap:Ke,displacementMap:c&&Mt,emissiveMap:ve,normalMapObjectSpace:Ke&&S.normalMapType===p3,normalMapTangentSpace:Ke&&S.normalMapType===uS,metalnessMap:Lt,roughnessMap:we,anisotropy:Be,anisotropyMap:q,clearcoat:C,clearcoatMap:Me,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ce,dispersion:M,iridescence:H,iridescenceMap:Se,iridescenceThicknessMap:ne,sheen:Q,sheenColorMap:re,sheenRoughnessMap:Le,specularMap:De,specularColorMap:pe,specularIntensityMap:Pe,transmission:ee,transmissionMap:L,thicknessMap:fe,gradientMap:oe,opaque:S.transparent===!1&&S.blending===Ur&&S.alphaToCoverage===!1,alphaMap:le,alphaTest:ae,alphaHash:J,combine:S.combine,mapUv:Ze&&_(S.map.channel),aoMapUv:Dt&&_(S.aoMap.channel),lightMapUv:U&&_(S.lightMap.channel),bumpMapUv:Qe&&_(S.bumpMap.channel),normalMapUv:Ke&&_(S.normalMap.channel),displacementMapUv:Mt&&_(S.displacementMap.channel),emissiveMapUv:ve&&_(S.emissiveMap.channel),metalnessMapUv:Lt&&_(S.metalnessMap.channel),roughnessMapUv:we&&_(S.roughnessMap.channel),anisotropyMapUv:q&&_(S.anisotropyMap.channel),clearcoatMapUv:Me&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:re&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Le&&_(S.sheenRoughnessMap.channel),specularMapUv:De&&_(S.specularMap.channel),specularColorMapUv:pe&&_(S.specularColorMap.channel),specularIntensityMapUv:Pe&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:fe&&_(S.thicknessMap.channel),alphaMapUv:le&&_(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ke||Be),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!Y.attributes.uv&&(Ze||le),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:o,reversedDepthBuffer:ge,skinning:G.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Xe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ze&&S.map.isVideoTexture===!0&&at.getTransfer(S.map.colorSpace)===ut,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&at.getTransfer(S.emissiveMap.colorSpace)===ut,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===_i,flipSided:S.side===bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:xe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&S.extensions.multiDraw===!0||Ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Et.vertexUv1s=h.has(1),Et.vertexUv2s=h.has(2),Et.vertexUv3s=h.has(3),h.clear(),Et}function d(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(x(b,S),v(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function v(S,b){l.disableAll(),b.supportsVertexTextures&&l.enable(0),b.instancing&&l.enable(1),b.instancingColor&&l.enable(2),b.instancingMorph&&l.enable(3),b.matcap&&l.enable(4),b.envMap&&l.enable(5),b.normalMapObjectSpace&&l.enable(6),b.normalMapTangentSpace&&l.enable(7),b.clearcoat&&l.enable(8),b.iridescence&&l.enable(9),b.alphaTest&&l.enable(10),b.vertexColors&&l.enable(11),b.vertexAlphas&&l.enable(12),b.vertexUv1s&&l.enable(13),b.vertexUv2s&&l.enable(14),b.vertexUv3s&&l.enable(15),b.vertexTangents&&l.enable(16),b.anisotropy&&l.enable(17),b.alphaHash&&l.enable(18),b.batching&&l.enable(19),b.dispersion&&l.enable(20),b.batchingColor&&l.enable(21),b.gradientMap&&l.enable(22),S.push(l.mask),l.disableAll(),b.fog&&l.enable(0),b.useFog&&l.enable(1),b.flatShading&&l.enable(2),b.logarithmicDepthBuffer&&l.enable(3),b.reversedDepthBuffer&&l.enable(4),b.skinning&&l.enable(5),b.morphTargets&&l.enable(6),b.morphNormals&&l.enable(7),b.morphColors&&l.enable(8),b.premultipliedAlpha&&l.enable(9),b.shadowMapEnabled&&l.enable(10),b.doubleSided&&l.enable(11),b.flipSided&&l.enable(12),b.useDepthPacking&&l.enable(13),b.dithering&&l.enable(14),b.transmission&&l.enable(15),b.sheen&&l.enable(16),b.opaque&&l.enable(17),b.pointsUvs&&l.enable(18),b.decodeVideoTexture&&l.enable(19),b.decodeVideoTextureEmissive&&l.enable(20),b.alphaToCoverage&&l.enable(21),S.push(l.mask)}function y(S){const b=m[S.type];let D;if(b){const I=Ti[b];D=Sl.clone(I.uniforms)}else D=S.uniforms;return D}function w(S,b){let D;for(let I=0,G=p.length;I<G;I++){const W=p[I];if(W.cacheKey===b){D=W,++D.usedTimes;break}}return D===void 0&&(D=new Xw(n,b,S,s),p.push(D)),D}function T(S){if(--S.usedTimes===0){const b=p.indexOf(S);p[b]=p[p.length-1],p.pop(),S.destroy()}}function A(S){u.remove(S)}function R(){u.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:y,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:p,dispose:R}}function Zw(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let l=n.get(r);return l===void 0&&(l={},n.set(r,l)),l}function i(r){n.delete(r)}function a(r,l,u){n.get(r)[l]=u}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:s}}function Qw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Dx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ux(){const n=[];let e=0;const t=[],i=[],a=[];function s(){e=0,t.length=0,i.length=0,a.length=0}function r(o,c,f,m,_,g){let d=n[e];return d===void 0?(d={id:o.id,object:o,geometry:c,material:f,groupOrder:m,renderOrder:o.renderOrder,z:_,group:g},n[e]=d):(d.id=o.id,d.object=o,d.geometry=c,d.material=f,d.groupOrder=m,d.renderOrder=o.renderOrder,d.z=_,d.group=g),e++,d}function l(o,c,f,m,_,g){const d=r(o,c,f,m,_,g);f.transmission>0?i.push(d):f.transparent===!0?a.push(d):t.push(d)}function u(o,c,f,m,_,g){const d=r(o,c,f,m,_,g);f.transmission>0?i.unshift(d):f.transparent===!0?a.unshift(d):t.unshift(d)}function h(o,c){t.length>1&&t.sort(o||Qw),i.length>1&&i.sort(c||Dx),a.length>1&&a.sort(c||Dx)}function p(){for(let o=e,c=n.length;o<c;o++){const f=n[o];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:a,init:s,push:l,unshift:u,finish:p,sort:h}}function Kw(){let n=new WeakMap;function e(i,a){const s=n.get(i);let r;return s===void 0?(r=new Ux,n.set(i,[r])):a>=s.length?(r=new Ux,s.push(r)):r=s[a],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Jw(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ye};break;case"SpotLight":t={position:new N,direction:new N,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function $w(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let eC=0;function tC(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function nC(n){const e=new Jw,t=$w(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new N);const a=new N,s=new vt,r=new vt;function l(h){let p=0,o=0,c=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,m=0,_=0,g=0,d=0,x=0,v=0,y=0,w=0,T=0,A=0;h.sort(tC);for(let S=0,b=h.length;S<b;S++){const D=h[S],I=D.color,G=D.intensity,W=D.distance,Y=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)p+=I.r*G,o+=I.g*G,c+=I.b*G;else if(D.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(D.sh.coefficients[O],G);A++}else if(D.isDirectionalLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,F=t.get(D);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.directionalShadow[f]=F,i.directionalShadowMap[f]=Y,i.directionalShadowMatrix[f]=D.shadow.matrix,x++}i.directional[f]=O,f++}else if(D.isSpotLight){const O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(I).multiplyScalar(G),O.distance=W,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[_]=O;const j=D.shadow;if(D.map&&(i.spotLightMap[w]=D.map,w++,j.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[_]=j.matrix,D.castShadow){const F=t.get(D);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=Y,y++}_++}else if(D.isRectAreaLight){const O=e.get(D);O.color.copy(I).multiplyScalar(G),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=O,g++}else if(D.isPointLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){const j=D.shadow,F=t.get(D);F.shadowIntensity=j.intensity,F.shadowBias=j.bias,F.shadowNormalBias=j.normalBias,F.shadowRadius=j.radius,F.shadowMapSize=j.mapSize,F.shadowCameraNear=j.camera.near,F.shadowCameraFar=j.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=D.shadow.matrix,v++}i.point[m]=O,m++}else if(D.isHemisphereLight){const O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(G),O.groundColor.copy(D.groundColor).multiplyScalar(G),i.hemi[d]=O,d++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=o,i.ambient[2]=c;const R=i.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==d||R.numDirectionalShadows!==x||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==w||R.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+w-T,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=A,R.directionalLength=f,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=d,R.numDirectionalShadows=x,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=w,R.numLightProbes=A,i.version=eC++)}function u(h,p){let o=0,c=0,f=0,m=0,_=0;const g=p.matrixWorldInverse;for(let d=0,x=h.length;d<x;d++){const v=h[d];if(v.isDirectionalLight){const y=i.directional[o];y.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(g),o++}else if(v.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){const y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(v.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),m++}else if(v.isPointLight){const y=i.point[c];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),c++}else if(v.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:l,setupView:u,state:i}}function Lx(n){const e=new nC(n),t=[],i=[];function a(p){h.camera=p,t.length=0,i.length=0}function s(p){t.push(p)}function r(p){i.push(p)}function l(){e.setup(t)}function u(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:l,setupLightsView:u,pushLight:s,pushShadow:r}}function iC(n){let e=new WeakMap;function t(a,s=0){const r=e.get(a);let l;return r===void 0?(l=new Lx(n),e.set(a,[l])):s>=r.length?(l=new Lx(n),r.push(l)):l=r[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const aC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sC=`uniform sampler2D shadow_pass;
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
}`;function rC(n,e,t){let i=new Nm;const a=new Te,s=new Te,r=new Ht,l=new yT({depthPacking:d3}),u=new ST,h={},p=t.maxTextureSize,o={[ja]:bn,[bn]:ja,[_i]:_i},c=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:aC,fragmentShader:sC}),f=c.clone();f.defines.HORIZONTAL_PASS=1;const m=new Xt;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new We(m,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jy;let d=this.type;this.render=function(T,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=n.getRenderTarget(),b=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ui),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const G=d!==ji&&this.type===ji,W=d===ji&&this.type!==ji;for(let Y=0,O=T.length;Y<O;Y++){const j=T[Y],F=j.shadow;if(F===void 0){Ie("WebGLShadowMap:",j,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);const $=F.getFrameExtents();if(a.multiply($),s.copy(F.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(s.x=Math.floor(p/$.x),a.x=s.x*$.x,F.mapSize.x=s.x),a.y>p&&(s.y=Math.floor(p/$.y),a.y=s.y*$.y,F.mapSize.y=s.y)),F.map===null||G===!0||W===!0){const be=this.type!==ji?{minFilter:jn,magFilter:jn}:{};F.map!==null&&F.map.dispose(),F.map=new Si(a.x,a.y,be),F.map.texture.name=j.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();const ie=F.getViewportCount();for(let be=0;be<ie;be++){const Xe=F.getViewport(be);r.set(s.x*Xe.x,s.y*Xe.y,s.x*Xe.z,s.y*Xe.w),I.viewport(r),F.updateMatrices(j,be),i=F.getFrustum(),y(A,R,F.camera,j,this.type)}F.isPointLightShadow!==!0&&this.type===ji&&x(F,R),F.needsUpdate=!1}d=this.type,g.needsUpdate=!1,n.setRenderTarget(S,b,D)};function x(T,A){const R=e.update(_);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Si(a.x,a.y)),c.uniforms.shadow_pass.value=T.map.texture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(A,null,R,c,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(A,null,R,f,_,null)}function v(T,A,R,S){let b=null;const D=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)b=D;else if(b=R.isPointLight===!0?u:l,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=b.uuid,G=A.uuid;let W=h[I];W===void 0&&(W={},h[I]=W);let Y=W[G];Y===void 0&&(Y=b.clone(),W[G]=Y,A.addEventListener("dispose",w)),b=Y}if(b.visible=A.visible,b.wireframe=A.wireframe,S===ji?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:o[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=n.properties.get(b);I.light=R}return b}function y(T,A,R,S,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===ji)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const G=e.update(T),W=T.material;if(Array.isArray(W)){const Y=G.groups;for(let O=0,j=Y.length;O<j;O++){const F=Y[O],$=W[F.materialIndex];if($&&$.visible){const ie=v(T,$,S,b);T.onBeforeShadow(n,T,A,R,G,ie,F),n.renderBufferDirect(R,null,G,ie,T,F),T.onAfterShadow(n,T,A,R,G,ie,F)}}}else if(W.visible){const Y=v(T,W,S,b);T.onBeforeShadow(n,T,A,R,G,Y,null),n.renderBufferDirect(R,null,G,Y,T,null),T.onAfterShadow(n,T,A,R,G,Y,null)}}const I=T.children;for(let G=0,W=I.length;G<W;G++)y(I[G],A,R,S,b)}function w(T){T.target.removeEventListener("dispose",w);for(const R in h){const S=h[R],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const oC={[wd]:Cd,[Rd]:Ld,[Dd]:Nd,[Wr]:Ud,[Cd]:wd,[Ld]:Rd,[Nd]:Dd,[Ud]:Wr};function lC(n,e){function t(){let L=!1;const fe=new Ht;let oe=null;const le=new Ht(0,0,0,0);return{setMask:function(ae){oe!==ae&&!L&&(n.colorMask(ae,ae,ae,ae),oe=ae)},setLocked:function(ae){L=ae},setClear:function(ae,J,xe,ze,Et){Et===!0&&(ae*=ze,J*=ze,xe*=ze),fe.set(ae,J,xe,ze),le.equals(fe)===!1&&(n.clearColor(ae,J,xe,ze),le.copy(fe))},reset:function(){L=!1,oe=null,le.set(-1,0,0,0)}}}function i(){let L=!1,fe=!1,oe=null,le=null,ae=null;return{setReversed:function(J){if(fe!==J){const xe=e.get("EXT_clip_control");J?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),fe=J;const ze=ae;ae=null,this.setClear(ze)}},getReversed:function(){return fe},setTest:function(J){J?te(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(J){oe!==J&&!L&&(n.depthMask(J),oe=J)},setFunc:function(J){if(fe&&(J=oC[J]),le!==J){switch(J){case wd:n.depthFunc(n.NEVER);break;case Cd:n.depthFunc(n.ALWAYS);break;case Rd:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case Dd:n.depthFunc(n.EQUAL);break;case Ud:n.depthFunc(n.GEQUAL);break;case Ld:n.depthFunc(n.GREATER);break;case Nd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=J}},setLocked:function(J){L=J},setClear:function(J){ae!==J&&(fe&&(J=1-J),n.clearDepth(J),ae=J)},reset:function(){L=!1,oe=null,le=null,ae=null,fe=!1}}}function a(){let L=!1,fe=null,oe=null,le=null,ae=null,J=null,xe=null,ze=null,Et=null;return{setTest:function(mt){L||(mt?te(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(mt){fe!==mt&&!L&&(n.stencilMask(mt),fe=mt)},setFunc:function(mt,Mi,hi){(oe!==mt||le!==Mi||ae!==hi)&&(n.stencilFunc(mt,Mi,hi),oe=mt,le=Mi,ae=hi)},setOp:function(mt,Mi,hi){(J!==mt||xe!==Mi||ze!==hi)&&(n.stencilOp(mt,Mi,hi),J=mt,xe=Mi,ze=hi)},setLocked:function(mt){L=mt},setClear:function(mt){Et!==mt&&(n.clearStencil(mt),Et=mt)},reset:function(){L=!1,fe=null,oe=null,le=null,ae=null,J=null,xe=null,ze=null,Et=null}}}const s=new t,r=new i,l=new a,u=new WeakMap,h=new WeakMap;let p={},o={},c=new WeakMap,f=[],m=null,_=!1,g=null,d=null,x=null,v=null,y=null,w=null,T=null,A=new ye(0,0,0),R=0,S=!1,b=null,D=null,I=null,G=null,W=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,j=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(F)[1]),O=j>=1):F.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),O=j>=2);let $=null,ie={};const be=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),st=new Ht().fromArray(be),it=new Ht().fromArray(Xe);function ot(L,fe,oe,le){const ae=new Uint8Array(4),J=n.createTexture();n.bindTexture(L,J),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<oe;xe++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(fe+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return J}const K={};K[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),l.setClear(0),te(n.DEPTH_TEST),r.setFunc(Wr),Qe(!1),Ke(Tg),te(n.CULL_FACE),Dt(Ui);function te(L){p[L]!==!0&&(n.enable(L),p[L]=!0)}function ge(L){p[L]!==!1&&(n.disable(L),p[L]=!1)}function He(L,fe){return o[L]!==fe?(n.bindFramebuffer(L,fe),o[L]=fe,L===n.DRAW_FRAMEBUFFER&&(o[n.FRAMEBUFFER]=fe),L===n.FRAMEBUFFER&&(o[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Ee(L,fe){let oe=f,le=!1;if(L){oe=c.get(fe),oe===void 0&&(oe=[],c.set(fe,oe));const ae=L.textures;if(oe.length!==ae.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let J=0,xe=ae.length;J<xe;J++)oe[J]=n.COLOR_ATTACHMENT0+J;oe.length=ae.length,le=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,le=!0);le&&n.drawBuffers(oe)}function Ze(L){return m!==L?(n.useProgram(L),m=L,!0):!1}const on={[ps]:n.FUNC_ADD,[q1]:n.FUNC_SUBTRACT,[Y1]:n.FUNC_REVERSE_SUBTRACT};on[j1]=n.MIN,on[Z1]=n.MAX;const qe={[Q1]:n.ZERO,[K1]:n.ONE,[J1]:n.SRC_COLOR,[Ed]:n.SRC_ALPHA,[a3]:n.SRC_ALPHA_SATURATE,[n3]:n.DST_COLOR,[e3]:n.DST_ALPHA,[$1]:n.ONE_MINUS_SRC_COLOR,[Ad]:n.ONE_MINUS_SRC_ALPHA,[i3]:n.ONE_MINUS_DST_COLOR,[t3]:n.ONE_MINUS_DST_ALPHA,[s3]:n.CONSTANT_COLOR,[r3]:n.ONE_MINUS_CONSTANT_COLOR,[o3]:n.CONSTANT_ALPHA,[l3]:n.ONE_MINUS_CONSTANT_ALPHA};function Dt(L,fe,oe,le,ae,J,xe,ze,Et,mt){if(L===Ui){_===!0&&(ge(n.BLEND),_=!1);return}if(_===!1&&(te(n.BLEND),_=!0),L!==W1){if(L!==g||mt!==S){if((d!==ps||y!==ps)&&(n.blendEquation(n.FUNC_ADD),d=ps,y=ps),mt)switch(L){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ru:n.blendFunc(n.ONE,n.ONE);break;case Eg:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ag:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Pt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ru:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eg:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ag:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",L);break}x=null,v=null,w=null,T=null,A.set(0,0,0),R=0,g=L,S=mt}return}ae=ae||fe,J=J||oe,xe=xe||le,(fe!==d||ae!==y)&&(n.blendEquationSeparate(on[fe],on[ae]),d=fe,y=ae),(oe!==x||le!==v||J!==w||xe!==T)&&(n.blendFuncSeparate(qe[oe],qe[le],qe[J],qe[xe]),x=oe,v=le,w=J,T=xe),(ze.equals(A)===!1||Et!==R)&&(n.blendColor(ze.r,ze.g,ze.b,Et),A.copy(ze),R=Et),g=L,S=!1}function U(L,fe){L.side===_i?ge(n.CULL_FACE):te(n.CULL_FACE);let oe=L.side===bn;fe&&(oe=!oe),Qe(oe),L.blending===Ur&&L.transparent===!1?Dt(Ui):Dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const le=L.stencilWrite;l.setTest(le),le&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ve(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(L){b!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),b=L)}function Ke(L){L!==k1?(te(n.CULL_FACE),L!==D&&(L===Tg?n.cullFace(n.BACK):L===X1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),D=L}function Mt(L){L!==I&&(O&&n.lineWidth(L),I=L)}function ve(L,fe,oe){L?(te(n.POLYGON_OFFSET_FILL),(G!==fe||W!==oe)&&(n.polygonOffset(fe,oe),G=fe,W=oe)):ge(n.POLYGON_OFFSET_FILL)}function Lt(L){L?te(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function we(L){L===void 0&&(L=n.TEXTURE0+Y-1),$!==L&&(n.activeTexture(L),$=L)}function Be(L,fe,oe){oe===void 0&&($===null?oe=n.TEXTURE0+Y-1:oe=$);let le=ie[oe];le===void 0&&(le={type:void 0,texture:void 0},ie[oe]=le),(le.type!==L||le.texture!==fe)&&($!==oe&&(n.activeTexture(oe),$=oe),n.bindTexture(L,fe||K[L]),le.type=L,le.texture=fe)}function C(){const L=ie[$];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Q(){try{n.texSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function ee(){try{n.texSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function q(){try{n.compressedTexSubImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Me(){try{n.compressedTexSubImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function ue(){try{n.texStorage2D(...arguments)}catch(L){L("WebGLState:",L)}}function Ce(){try{n.texStorage3D(...arguments)}catch(L){L("WebGLState:",L)}}function Se(){try{n.texImage2D(...arguments)}catch(L){L("WebGLState:",L)}}function ne(){try{n.texImage3D(...arguments)}catch(L){L("WebGLState:",L)}}function re(L){st.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),st.copy(L))}function Le(L){it.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),it.copy(L))}function De(L,fe){let oe=h.get(fe);oe===void 0&&(oe=new WeakMap,h.set(fe,oe));let le=oe.get(L);le===void 0&&(le=n.getUniformBlockIndex(fe,L.name),oe.set(L,le))}function pe(L,fe){const le=h.get(fe).get(L);u.get(fe)!==le&&(n.uniformBlockBinding(fe,le,L.__bindingPointIndex),u.set(fe,le))}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},$=null,ie={},o={},c=new WeakMap,f=[],m=null,_=!1,g=null,d=null,x=null,v=null,y=null,w=null,T=null,A=new ye(0,0,0),R=0,S=!1,b=null,D=null,I=null,G=null,W=null,st.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),l.reset()}return{buffers:{color:s,depth:r,stencil:l},enable:te,disable:ge,bindFramebuffer:He,drawBuffers:Ee,useProgram:Ze,setBlending:Dt,setMaterial:U,setFlipSided:Qe,setCullFace:Ke,setLineWidth:Mt,setPolygonOffset:ve,setScissorTest:Lt,activeTexture:we,bindTexture:Be,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:Se,texImage3D:ne,updateUBOMapping:De,uniformBlockBinding:pe,texStorage2D:ue,texStorage3D:Ce,texSubImage2D:Q,texSubImage3D:ee,compressedTexSubImage2D:q,compressedTexSubImage3D:Me,scissor:re,viewport:Le,reset:Pe}}function cC(n,e,t,i,a,s,r){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Te,p=new WeakMap;let o;const c=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return f?new OffscreenCanvas(C,M):_l("canvas")}function _(C,M,H){let Q=1;const ee=Be(C);if((ee.width>H||ee.height>H)&&(Q=H/Math.max(ee.width,ee.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const q=Math.floor(Q*ee.width),Me=Math.floor(Q*ee.height);o===void 0&&(o=m(q,Me));const ue=M?m(q,Me):o;return ue.width=q,ue.height=Me,ue.getContext("2d").drawImage(C,0,0,q,Me),Ie("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+q+"x"+Me+")."),ue}else return"data"in C&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function g(C){return C.generateMipmaps}function d(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,M,H,Q,ee=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=M;if(M===n.RED&&(H===n.FLOAT&&(q=n.R32F),H===n.HALF_FLOAT&&(q=n.R16F),H===n.UNSIGNED_BYTE&&(q=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.R8UI),H===n.UNSIGNED_SHORT&&(q=n.R16UI),H===n.UNSIGNED_INT&&(q=n.R32UI),H===n.BYTE&&(q=n.R8I),H===n.SHORT&&(q=n.R16I),H===n.INT&&(q=n.R32I)),M===n.RG&&(H===n.FLOAT&&(q=n.RG32F),H===n.HALF_FLOAT&&(q=n.RG16F),H===n.UNSIGNED_BYTE&&(q=n.RG8)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RG8UI),H===n.UNSIGNED_SHORT&&(q=n.RG16UI),H===n.UNSIGNED_INT&&(q=n.RG32UI),H===n.BYTE&&(q=n.RG8I),H===n.SHORT&&(q=n.RG16I),H===n.INT&&(q=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(q=n.RGB16UI),H===n.UNSIGNED_INT&&(q=n.RGB32UI),H===n.BYTE&&(q=n.RGB8I),H===n.SHORT&&(q=n.RGB16I),H===n.INT&&(q=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),H===n.UNSIGNED_INT&&(q=n.RGBA32UI),H===n.BYTE&&(q=n.RGBA8I),H===n.SHORT&&(q=n.RGBA16I),H===n.INT&&(q=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(q=n.R11F_G11F_B10F)),M===n.RGBA){const Me=ee?Du:at.getTransfer(Q);H===n.FLOAT&&(q=n.RGBA32F),H===n.HALF_FLOAT&&(q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(q=Me===ut?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(C,M){let H;return C?M===null||M===Us||M===ml?H=n.DEPTH24_STENCIL8:M===Ci?H=n.DEPTH32F_STENCIL8:M===pl&&(H=n.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Us||M===ml?H=n.DEPTH_COMPONENT24:M===Ci?H=n.DEPTH_COMPONENT32F:M===pl&&(H=n.DEPTH_COMPONENT16),H}function w(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==jn&&C.minFilter!==Dn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function T(C){const M=C.target;M.removeEventListener("dispose",T),R(M),M.isVideoTexture&&p.delete(M)}function A(C){const M=C.target;M.removeEventListener("dispose",A),b(M)}function R(C){const M=i.get(C);if(M.__webglInit===void 0)return;const H=C.source,Q=c.get(H);if(Q){const ee=Q[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(C),Object.keys(Q).length===0&&c.delete(H)}i.remove(C)}function S(C){const M=i.get(C);n.deleteTexture(M.__webglTexture);const H=C.source,Q=c.get(H);delete Q[M.__cacheKey],r.memory.textures--}function b(C){const M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let ee=0;ee<M.__webglFramebuffer[Q].length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[Q][ee]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=C.textures;for(let Q=0,ee=H.length;Q<ee;Q++){const q=i.get(H[Q]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),r.memory.textures--),i.remove(H[Q])}i.remove(C)}let D=0;function I(){D=0}function G(){const C=D;return C>=a.maxTextures&&Ie("WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+a.maxTextures),D+=1,C}function W(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Y(C,M){const H=i.get(C);if(C.isVideoTexture&&Lt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){const Q=C.image;if(Q===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{K(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function O(C,M){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){K(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function j(C,M){const H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){K(H,C,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function F(C,M){const H=i.get(C);if(C.version>0&&H.__version!==C.version){te(H,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}const $={[Id]:n.REPEAT,[ea]:n.CLAMP_TO_EDGE,[zd]:n.MIRRORED_REPEAT},ie={[jn]:n.NEAREST,[f3]:n.NEAREST_MIPMAP_NEAREST,[nc]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[jf]:n.LINEAR_MIPMAP_NEAREST,[ys]:n.LINEAR_MIPMAP_LINEAR},be={[m3]:n.NEVER,[S3]:n.ALWAYS,[g3]:n.LESS,[fS]:n.LEQUAL,[x3]:n.EQUAL,[y3]:n.GEQUAL,[_3]:n.GREATER,[v3]:n.NOTEQUAL};function Xe(C,M){if(M.type===Ci&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Dn||M.magFilter===jf||M.magFilter===nc||M.magFilter===ys||M.minFilter===Dn||M.minFilter===jf||M.minFilter===nc||M.minFilter===ys)&&Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,$[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,$[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,$[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ie[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ie[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jn||M.minFilter!==nc&&M.minFilter!==ys||M.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function st(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",T));const Q=M.source;let ee=c.get(Q);ee===void 0&&(ee={},c.set(Q,ee));const q=W(M);if(q!==C.__cacheKey){ee[q]===void 0&&(ee[q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ee[q].usedTimes++;const Me=ee[C.__cacheKey];Me!==void 0&&(ee[C.__cacheKey].usedTimes--,Me.usedTimes===0&&S(M)),C.__cacheKey=q,C.__webglTexture=ee[q].texture}return H}function it(C,M,H){return Math.floor(Math.floor(C/H)/M)}function ot(C,M,H,Q){const q=C.updateRanges;if(q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,Q,M.data);else{q.sort((ne,re)=>ne.start-re.start);let Me=0;for(let ne=1;ne<q.length;ne++){const re=q[Me],Le=q[ne],De=re.start+re.count,pe=it(Le.start,M.width,4),Pe=it(re.start,M.width,4);Le.start<=De+1&&pe===Pe&&it(Le.start+Le.count-1,M.width,4)===pe?re.count=Math.max(re.count,Le.start+Le.count-re.start):(++Me,q[Me]=Le)}q.length=Me+1;const ue=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Se=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ne=0,re=q.length;ne<re;ne++){const Le=q[ne],De=Math.floor(Le.start/4),pe=Math.ceil(Le.count/4),Pe=De%M.width,L=Math.floor(De/M.width),fe=pe,oe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Pe,L,fe,oe,H,Q,M.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function K(C,M,H){let Q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=n.TEXTURE_3D);const ee=st(C,M),q=M.source;t.bindTexture(Q,C.__webglTexture,n.TEXTURE0+H);const Me=i.get(q);if(q.version!==Me.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);const ue=at.getPrimaries(at.workingColorSpace),Ce=M.colorSpace===wa?null:at.getPrimaries(M.colorSpace),Se=M.colorSpace===wa||ue===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ne=_(M.image,!1,a.maxTextureSize);ne=we(M,ne);const re=s.convert(M.format,M.colorSpace),Le=s.convert(M.type);let De=v(M.internalFormat,re,Le,M.colorSpace,M.isVideoTexture);Xe(Q,M);let pe;const Pe=M.mipmaps,L=M.isVideoTexture!==!0,fe=Me.__version===void 0||ee===!0,oe=q.dataReady,le=w(M,ne);if(M.isDepthTexture)De=y(M.format===xl,M.type),fe&&(L?t.texStorage2D(n.TEXTURE_2D,1,De,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,De,ne.width,ne.height,0,re,Le,null));else if(M.isDataTexture)if(Pe.length>0){L&&fe&&t.texStorage2D(n.TEXTURE_2D,le,De,Pe[0].width,Pe[0].height);for(let ae=0,J=Pe.length;ae<J;ae++)pe=Pe[ae],L?oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,pe.width,pe.height,re,Le,pe.data):t.texImage2D(n.TEXTURE_2D,ae,De,pe.width,pe.height,0,re,Le,pe.data);M.generateMipmaps=!1}else L?(fe&&t.texStorage2D(n.TEXTURE_2D,le,De,ne.width,ne.height),oe&&ot(M,ne,re,Le)):t.texImage2D(n.TEXTURE_2D,0,De,ne.width,ne.height,0,re,Le,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){L&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,De,Pe[0].width,Pe[0].height,ne.depth);for(let ae=0,J=Pe.length;ae<J;ae++)if(pe=Pe[ae],M.format!==yi)if(re!==null)if(L){if(oe)if(M.layerUpdates.size>0){const xe=cx(pe.width,pe.height,M.format,M.type);for(const ze of M.layerUpdates){const Et=pe.data.subarray(ze*xe/pe.data.BYTES_PER_ELEMENT,(ze+1)*xe/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ze,pe.width,pe.height,1,re,Et)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,ne.depth,re,pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,De,pe.width,pe.height,ne.depth,0,pe.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?oe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,ne.depth,re,Le,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,De,pe.width,pe.height,ne.depth,0,re,Le,pe.data)}else{L&&fe&&t.texStorage2D(n.TEXTURE_2D,le,De,Pe[0].width,Pe[0].height);for(let ae=0,J=Pe.length;ae<J;ae++)pe=Pe[ae],M.format!==yi?re!==null?L?oe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,pe.width,pe.height,re,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,De,pe.width,pe.height,0,pe.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,pe.width,pe.height,re,Le,pe.data):t.texImage2D(n.TEXTURE_2D,ae,De,pe.width,pe.height,0,re,Le,pe.data)}else if(M.isDataArrayTexture)if(L){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,De,ne.width,ne.height,ne.depth),oe)if(M.layerUpdates.size>0){const ae=cx(ne.width,ne.height,M.format,M.type);for(const J of M.layerUpdates){const xe=ne.data.subarray(J*ae/ne.data.BYTES_PER_ELEMENT,(J+1)*ae/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,ne.width,ne.height,1,re,Le,xe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,re,Le,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,ne.width,ne.height,ne.depth,0,re,Le,ne.data);else if(M.isData3DTexture)L?(fe&&t.texStorage3D(n.TEXTURE_3D,le,De,ne.width,ne.height,ne.depth),oe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,re,Le,ne.data)):t.texImage3D(n.TEXTURE_3D,0,De,ne.width,ne.height,ne.depth,0,re,Le,ne.data);else if(M.isFramebufferTexture){if(fe)if(L)t.texStorage2D(n.TEXTURE_2D,le,De,ne.width,ne.height);else{let ae=ne.width,J=ne.height;for(let xe=0;xe<le;xe++)t.texImage2D(n.TEXTURE_2D,xe,De,ae,J,0,re,Le,null),ae>>=1,J>>=1}}else if(Pe.length>0){if(L&&fe){const ae=Be(Pe[0]);t.texStorage2D(n.TEXTURE_2D,le,De,ae.width,ae.height)}for(let ae=0,J=Pe.length;ae<J;ae++)pe=Pe[ae],L?oe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,re,Le,pe):t.texImage2D(n.TEXTURE_2D,ae,De,re,Le,pe);M.generateMipmaps=!1}else if(L){if(fe){const ae=Be(ne);t.texStorage2D(n.TEXTURE_2D,le,De,ae.width,ae.height)}oe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,Le,ne)}else t.texImage2D(n.TEXTURE_2D,0,De,re,Le,ne);g(M)&&d(Q),Me.__version=q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function te(C,M,H){if(M.image.length!==6)return;const Q=st(C,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const q=i.get(ee);if(ee.version!==q.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);const Me=at.getPrimaries(at.workingColorSpace),ue=M.colorSpace===wa?null:at.getPrimaries(M.colorSpace),Ce=M.colorSpace===wa||Me===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Se=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,re=[];for(let J=0;J<6;J++)!Se&&!ne?re[J]=_(M.image[J],!0,a.maxCubemapSize):re[J]=ne?M.image[J].image:M.image[J],re[J]=we(M,re[J]);const Le=re[0],De=s.convert(M.format,M.colorSpace),pe=s.convert(M.type),Pe=v(M.internalFormat,De,pe,M.colorSpace),L=M.isVideoTexture!==!0,fe=q.__version===void 0||Q===!0,oe=ee.dataReady;let le=w(M,Le);Xe(n.TEXTURE_CUBE_MAP,M);let ae;if(Se){L&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,Pe,Le.width,Le.height);for(let J=0;J<6;J++){ae=re[J].mipmaps;for(let xe=0;xe<ae.length;xe++){const ze=ae[xe];M.format!==yi?De!==null?L?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,0,0,ze.width,ze.height,De,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,Pe,ze.width,ze.height,0,ze.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,0,0,ze.width,ze.height,De,pe,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe,Pe,ze.width,ze.height,0,De,pe,ze.data)}}}else{if(ae=M.mipmaps,L&&fe){ae.length>0&&le++;const J=Be(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,Pe,J.width,J.height)}for(let J=0;J<6;J++)if(ne){L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,re[J].width,re[J].height,De,pe,re[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Pe,re[J].width,re[J].height,0,De,pe,re[J].data);for(let xe=0;xe<ae.length;xe++){const Et=ae[xe].image[J].image;L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,0,0,Et.width,Et.height,De,pe,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,Pe,Et.width,Et.height,0,De,pe,Et.data)}}else{L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,De,pe,re[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Pe,De,pe,re[J]);for(let xe=0;xe<ae.length;xe++){const ze=ae[xe];L?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,0,0,De,pe,ze.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,xe+1,Pe,De,pe,ze.image[J])}}}g(M)&&d(n.TEXTURE_CUBE_MAP),q.__version=ee.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ge(C,M,H,Q,ee,q){const Me=s.convert(H.format,H.colorSpace),ue=s.convert(H.type),Ce=v(H.internalFormat,Me,ue,H.colorSpace),Se=i.get(M),ne=i.get(H);if(ne.__renderTarget=M,!Se.__hasExternalTextures){const re=Math.max(1,M.width>>q),Le=Math.max(1,M.height>>q);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,q,Ce,re,Le,M.depth,0,Me,ue,null):t.texImage2D(ee,q,Ce,re,Le,0,Me,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ve(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ee,ne.__webglTexture,0,Mt(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ee,ne.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(C,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){const Q=M.depthTexture,ee=Q&&Q.isDepthTexture?Q.type:null,q=y(M.stencilBuffer,ee),Me=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Mt(M);ve(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,q,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,C)}else{const Q=M.textures;for(let ee=0;ee<Q.length;ee++){const q=Q[ee],Me=s.convert(q.format,q.colorSpace),ue=s.convert(q.type),Ce=v(q.internalFormat,Me,ue,q.colorSpace),Se=Mt(M);H&&ve(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se,Ce,M.width,M.height):ve(M)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se,Ce,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ee(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);const ee=Q.__webglTexture,q=Mt(M);if(M.depthTexture.format===gl)ve(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(M.depthTexture.format===xl)ve(M)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ze(C){const M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",ee)};Q.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=Q}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const Q=C.texture.mipmaps;Q&&Q.length>0?Ee(M.__webglFramebuffer[0],C):Ee(M.__webglFramebuffer,C)}else if(H){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=n.createRenderbuffer(),He(M.__webglDepthbuffer[Q],C,!1);else{const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,q)}}else{const Q=C.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),He(M.__webglDepthbuffer,C,!1);else{const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function on(C,M,H){const Q=i.get(C);M!==void 0&&ge(Q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ze(C)}function qe(C){const M=C.texture,H=i.get(C),Q=i.get(M);C.addEventListener("dispose",A);const ee=C.textures,q=C.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=M.version,r.memory.textures++),q){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<M.mipmaps.length;Ce++)H.__webglFramebuffer[ue][Ce]=n.createFramebuffer()}else H.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<M.mipmaps.length;ue++)H.__webglFramebuffer[ue]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ue=0,Ce=ee.length;ue<Ce;ue++){const Se=i.get(ee[ue]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),r.memory.textures++)}if(C.samples>0&&ve(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){const Ce=ee[ue];H.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);const Se=s.convert(Ce.format,Ce.colorSpace),ne=s.convert(Ce.type),re=v(Ce.internalFormat,Se,ne,Ce.colorSpace,C.isXRRenderTarget===!0),Le=Mt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,re,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),He(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,M);for(let ue=0;ue<6;ue++)if(M.mipmaps&&M.mipmaps.length>0)for(let Ce=0;Ce<M.mipmaps.length;Ce++)ge(H.__webglFramebuffer[ue][Ce],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else ge(H.__webglFramebuffer[ue],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(M)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ue=0,Ce=ee.length;ue<Ce;ue++){const Se=ee[ue],ne=i.get(Se);let re=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ne.__webglTexture),Xe(re,Se),ge(H.__webglFramebuffer,C,Se,n.COLOR_ATTACHMENT0+ue,re,0),g(Se)&&d(re)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ue=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),Xe(ue,M),M.mipmaps&&M.mipmaps.length>0)for(let Ce=0;Ce<M.mipmaps.length;Ce++)ge(H.__webglFramebuffer[Ce],C,M,n.COLOR_ATTACHMENT0,ue,Ce);else ge(H.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,ue,0);g(M)&&d(ue),t.unbindTexture()}C.depthBuffer&&Ze(C)}function Dt(C){const M=C.textures;for(let H=0,Q=M.length;H<Q;H++){const ee=M[H];if(g(ee)){const q=x(C),Me=i.get(ee).__webglTexture;t.bindTexture(q,Me),d(q),t.unbindTexture()}}}const U=[],Qe=[];function Ke(C){if(C.samples>0){if(ve(C)===!1){const M=C.textures,H=C.width,Q=C.height;let ee=n.COLOR_BUFFER_BIT;const q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(C),ue=M.length>1;if(ue)for(let Se=0;Se<M.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);const Ce=C.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const ne=i.get(M[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,H,Q,0,0,H,Q,ee,n.NEAREST),u===!0&&(U.length=0,Qe.length=0,U.push(n.COLOR_ATTACHMENT0+Se),C.depthBuffer&&C.resolveDepthBuffer===!1&&(U.push(q),Qe.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Qe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,U))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let Se=0;Se<M.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Se]);const ne=i.get(M[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&u){const M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Mt(C){return Math.min(a.maxSamples,C.samples)}function ve(C){const M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Lt(C){const M=r.render.frame;p.get(C)!==M&&(p.set(C,M),C.update())}function we(C,M){const H=C.colorSpace,Q=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==jr&&H!==wa&&(at.getTransfer(H)===ut?(Q!==yi||ee!==Ni)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",H)),M}function Be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=I,this.setTexture2D=Y,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=F,this.rebindTextures=on,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ve}function uC(n,e){function t(i,a=wa){let s;const r=at.getTransfer(a);if(i===Ni)return n.UNSIGNED_BYTE;if(i===Mm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rS)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oS)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===aS)return n.BYTE;if(i===sS)return n.SHORT;if(i===pl)return n.UNSIGNED_SHORT;if(i===bm)return n.INT;if(i===Us)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===Li)return n.HALF_FLOAT;if(i===lS)return n.ALPHA;if(i===cS)return n.RGB;if(i===yi)return n.RGBA;if(i===gl)return n.DEPTH_COMPONENT;if(i===xl)return n.DEPTH_STENCIL;if(i===Em)return n.RED;if(i===Am)return n.RED_INTEGER;if(i===wm)return n.RG;if(i===Cm)return n.RG_INTEGER;if(i===Rm)return n.RGBA_INTEGER;if(i===jc||i===Zc||i===Qc||i===Kc)if(r===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===jc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===jc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Bd||i===Fd||i===Hd||i===Gd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Bd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vd||i===kd||i===Xd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vd||i===kd)return r===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Xd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wd||i===qd||i===Yd||i===jd||i===Zd||i===Qd||i===Kd||i===Jd||i===$d||i===ep||i===tp||i===np||i===ip||i===ap)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jd)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$d)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ep)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tp)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===np)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ip)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ap)return r===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sp||i===rp||i===op)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===sp)return r===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===op)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lp||i===cp||i===up||i===fp)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===lp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===up)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ml?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const fC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hC=`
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

}`;class dC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ES(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new an({vertexShader:fC,fragmentShader:hC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Bs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pC extends ro{constructor(e,t){super();const i=this;let a=null,s=1,r=null,l="local-floor",u=1,h=null,p=null,o=null,c=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new dC,d={},x=t.getContextAttributes();let v=null,y=null;const w=[],T=[],A=new Te;let R=null;const S=new ai;S.viewport=new Ht;const b=new ai;b.viewport=new Ht;const D=[S,b],I=new DT;let G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let te=w[K];return te===void 0&&(te=new mh,w[K]=te),te.getTargetRaySpace()},this.getControllerGrip=function(K){let te=w[K];return te===void 0&&(te=new mh,w[K]=te),te.getGripSpace()},this.getHand=function(K){let te=w[K];return te===void 0&&(te=new mh,w[K]=te),te.getHandSpace()};function Y(K){const te=T.indexOf(K.inputSource);if(te===-1)return;const ge=w[te];ge!==void 0&&(ge.update(K.inputSource,K.frame,h||r),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){a.removeEventListener("select",Y),a.removeEventListener("selectstart",Y),a.removeEventListener("selectend",Y),a.removeEventListener("squeeze",Y),a.removeEventListener("squeezestart",Y),a.removeEventListener("squeezeend",Y),a.removeEventListener("end",O),a.removeEventListener("inputsourceschange",j);for(let K=0;K<w.length;K++){const te=T[K];te!==null&&(T[K]=null,w[K].disconnect(te))}G=null,W=null,g.reset();for(const K in d)delete d[K];e.setRenderTarget(v),f=null,c=null,o=null,a=null,y=null,ot.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,i.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return c!==null?c:f},this.getBinding=function(){return o===null&&_&&(o=new XRWebGLBinding(a,t)),o},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(v=e.getRenderTarget(),a.addEventListener("select",Y),a.addEventListener("selectstart",Y),a.addEventListener("selectend",Y),a.addEventListener("squeeze",Y),a.addEventListener("squeezestart",Y),a.addEventListener("squeezeend",Y),a.addEventListener("end",O),a.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,He=null,Ee=null;x.depth&&(Ee=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=x.stencil?xl:gl,He=x.stencil?ml:Us);const Ze={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:s};o=this.getBinding(),c=o.createProjectionLayer(Ze),a.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),y=new Si(c.textureWidth,c.textureHeight,{format:yi,type:Ni,depthTexture:new TS(c.textureWidth,c.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const ge={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,t,ge),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Si(f.framebufferWidth,f.framebufferHeight,{format:yi,type:Ni,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),h=null,r=await a.requestReferenceSpace(l),ot.setContext(a),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(K){for(let te=0;te<K.removed.length;te++){const ge=K.removed[te],He=T.indexOf(ge);He>=0&&(T[He]=null,w[He].disconnect(ge))}for(let te=0;te<K.added.length;te++){const ge=K.added[te];let He=T.indexOf(ge);if(He===-1){for(let Ze=0;Ze<w.length;Ze++)if(Ze>=T.length){T.push(ge),He=Ze;break}else if(T[Ze]===null){T[Ze]=ge,He=Ze;break}if(He===-1)break}const Ee=w[He];Ee&&Ee.connect(ge)}}const F=new N,$=new N;function ie(K,te,ge){F.setFromMatrixPosition(te.matrixWorld),$.setFromMatrixPosition(ge.matrixWorld);const He=F.distanceTo($),Ee=te.projectionMatrix.elements,Ze=ge.projectionMatrix.elements,on=Ee[14]/(Ee[10]-1),qe=Ee[14]/(Ee[10]+1),Dt=(Ee[9]+1)/Ee[5],U=(Ee[9]-1)/Ee[5],Qe=(Ee[8]-1)/Ee[0],Ke=(Ze[8]+1)/Ze[0],Mt=on*Qe,ve=on*Ke,Lt=He/(-Qe+Ke),we=Lt*-Qe;if(te.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(we),K.translateZ(Lt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ee[10]===-1)K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const Be=on+Lt,C=qe+Lt,M=Mt-we,H=ve+(He-we),Q=Dt*qe/C*Be,ee=U*qe/C*Be;K.projectionMatrix.makePerspective(M,H,Q,ee,Be,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function be(K,te){te===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(te.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let te=K.near,ge=K.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),I.near=b.near=S.near=te,I.far=b.far=S.far=ge,(G!==I.near||W!==I.far)&&(a.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,W=I.far),I.layers.mask=K.layers.mask|6,S.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;const He=K.parent,Ee=I.cameras;be(I,He);for(let Ze=0;Ze<Ee.length;Ze++)be(Ee[Ze],He);Ee.length===2?ie(I,S,b):I.projectionMatrix.copy(S.projectionMatrix),Xe(K,I,He)};function Xe(K,te,ge){ge===null?K.matrix.copy(te.matrixWorld):(K.matrix.copy(ge.matrixWorld),K.matrix.invert(),K.matrix.multiply(te.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(te.projectionMatrix),K.projectionMatrixInverse.copy(te.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=yl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(c===null&&f===null))return u},this.setFoveation=function(K){u=K,c!==null&&(c.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(K){return d[K]};let st=null;function it(K,te){if(p=te.getViewerPose(h||r),m=te,p!==null){const ge=p.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let He=!1;ge.length!==I.cameras.length&&(I.cameras.length=0,He=!0);for(let qe=0;qe<ge.length;qe++){const Dt=ge[qe];let U=null;if(f!==null)U=f.getViewport(Dt);else{const Ke=o.getViewSubImage(c,Dt);U=Ke.viewport,qe===0&&(e.setRenderTargetTextures(y,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(y))}let Qe=D[qe];Qe===void 0&&(Qe=new ai,Qe.layers.enable(qe),Qe.viewport=new Ht,D[qe]=Qe),Qe.matrix.fromArray(Dt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Dt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(U.x,U.y,U.width,U.height),qe===0&&(I.matrix.copy(Qe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),He===!0&&I.cameras.push(Qe)}const Ee=a.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&_){o=i.getBinding();const qe=o.getDepthInformation(ge[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,a.renderState)}if(Ee&&Ee.includes("camera-access")&&_){e.state.unbindTexture(),o=i.getBinding();for(let qe=0;qe<ge.length;qe++){const Dt=ge[qe].camera;if(Dt){let U=d[Dt];U||(U=new ES,d[Dt]=U);const Qe=o.getCameraImage(Dt);U.sourceTexture=Qe}}}}for(let ge=0;ge<w.length;ge++){const He=T[ge],Ee=w[ge];He!==null&&Ee!==void 0&&Ee.update(He,te,h||r)}st&&st(K,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}const ot=new wS;ot.setAnimationLoop(it),this.setAnimationLoop=function(K){st=K},this.dispose=function(){}}}const ls=new Oi,mC=new vt;function gC(n,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,xS(n)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function a(g,d,x,v,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(g,d):d.isMeshToonMaterial?(s(g,d),o(g,d)):d.isMeshPhongMaterial?(s(g,d),p(g,d)):d.isMeshStandardMaterial?(s(g,d),c(g,d),d.isMeshPhysicalMaterial&&f(g,d,y)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),_(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&l(g,d)):d.isPointsMaterial?u(g,d,x,v):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===bn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===bn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);const x=e.get(d),v=x.envMap,y=x.envMapRotation;v&&(g.envMap.value=v,ls.copy(y),ls.x*=-1,ls.y*=-1,ls.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),g.envMapRotation.value.setFromMatrix4(mC.makeRotationFromEuler(ls)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function l(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function u(g,d,x,v){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=v*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function p(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function o(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function c(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function f(g,d,x){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function _(g,d){const x=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function xC(n,e,t,i){let a={},s={},r=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function u(x,v){const y=v.program;i.uniformBlockBinding(x,y)}function h(x,v){let y=a[x.id];y===void 0&&(m(x),y=p(x),a[x.id]=y,x.addEventListener("dispose",g));const w=v.program;i.updateUBOMapping(x,w);const T=e.render.frame;s[x.id]!==T&&(c(x),s[x.id]=T)}function p(x){const v=o();x.__bindingPointIndex=v;const y=n.createBuffer(),w=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,w,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function o(){for(let x=0;x<l;x++)if(r.indexOf(x)===-1)return r.push(x),x;return Pt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(x){const v=a[x.id],y=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,A=y.length;T<A;T++){const R=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,b=R.length;S<b;S++){const D=R[S];if(f(D,T,S,w)===!0){const I=D.__offset,G=Array.isArray(D.value)?D.value:[D.value];let W=0;for(let Y=0;Y<G.length;Y++){const O=G[Y],j=_(O);typeof O=="number"||typeof O=="boolean"?(D.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,I+W,D.__data)):O.isMatrix3?(D.__data[0]=O.elements[0],D.__data[1]=O.elements[1],D.__data[2]=O.elements[2],D.__data[3]=0,D.__data[4]=O.elements[3],D.__data[5]=O.elements[4],D.__data[6]=O.elements[5],D.__data[7]=0,D.__data[8]=O.elements[6],D.__data[9]=O.elements[7],D.__data[10]=O.elements[8],D.__data[11]=0):(O.toArray(D.__data,W),W+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,I,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(x,v,y,w){const T=x.value,A=v+"_"+y;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{const R=w[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(x){const v=x.uniforms;let y=0;const w=16;for(let A=0,R=v.length;A<R;A++){const S=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,D=S.length;b<D;b++){const I=S[b],G=Array.isArray(I.value)?I.value:[I.value];for(let W=0,Y=G.length;W<Y;W++){const O=G[W],j=_(O),F=y%w,$=F%j.boundary,ie=F+$;y+=$,ie!==0&&w-ie<j.storage&&(y+=w-ie),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=j.storage}}}const T=y%w;return T>0&&(y+=w-T),x.__size=y,x.__cache={},this}function _(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Ie("WebGLRenderer: Unsupported uniform value type.",x),v}function g(x){const v=x.target;v.removeEventListener("dispose",g);const y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),n.deleteBuffer(a[v.id]),delete a[v.id],delete s[v.id]}function d(){for(const x in a)n.deleteBuffer(a[x]);r=[],a={},s={}}return{bind:u,update:h,dispose:d}}const _C=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let qi=null;function vC(){return qi===null&&(qi=new bS(_C,32,32,wm,Li),qi.minFilter=Dn,qi.magFilter=Dn,qi.wrapS=ea,qi.wrapT=ea,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}class yC{constructor(e={}){const{canvas:t=b3(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:o=!1,reversedDepthBuffer:c=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const m=new Set([Rm,Cm,Am]),_=new Set([Ni,Us,pl,ml,Mm,Tm]),g=new Uint32Array(4),d=new Int32Array(4);let x=null,v=null;const y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ka,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let A=!1;this._outputColorSpace=ei;let R=0,S=0,b=null,D=-1,I=null;const G=new Ht,W=new Ht;let Y=null;const O=new ye(0);let j=0,F=t.width,$=t.height,ie=1,be=null,Xe=null;const st=new Ht(0,0,F,$),it=new Ht(0,0,F,$);let ot=!1;const K=new Nm;let te=!1,ge=!1;const He=new vt,Ee=new N,Ze=new Ht,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function Dt(){return b===null?ie:1}let U=i;function Qe(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:a,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:o};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ym}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){const z="webgl2";if(U=Qe(z,E),U===null)throw Qe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw E("WebGLRenderer: "+E.message),E}let Ke,Mt,ve,Lt,we,Be,C,M,H,Q,ee,q,Me,ue,Ce,Se,ne,re,Le,De,pe,Pe,L,fe;function oe(){Ke=new C2(U),Ke.init(),Pe=new uC(U,Ke),Mt=new v2(U,Ke,e,Pe),ve=new lC(U,Ke),Mt.reversedDepthBuffer&&c&&ve.buffers.depth.setReversed(!0),Lt=new U2(U),we=new Zw,Be=new cC(U,Ke,ve,we,Mt,Pe,Lt),C=new S2(T),M=new w2(T),H=new PT(U),L=new x2(U,H),Q=new R2(U,H,Lt,L),ee=new N2(U,Q,H,Lt),Le=new L2(U,Mt,Be),Se=new y2(we),q=new jw(T,C,M,Ke,Mt,L,Se),Me=new gC(T,we),ue=new Kw,Ce=new iC(Ke),re=new g2(T,C,M,ve,ee,f,u),ne=new rC(T,ee,Mt),fe=new xC(U,Lt,Mt,ve),De=new _2(U,Ke,Lt),pe=new D2(U,Ke,Lt),Lt.programs=q.programs,T.capabilities=Mt,T.extensions=Ke,T.properties=we,T.renderLists=ue,T.shadowMap=ne,T.state=ve,T.info=Lt}oe();const le=new pC(T,U);this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(E){E!==void 0&&(ie=E,this.setSize(F,$,!1))},this.getSize=function(E){return E.set(F,$)},this.setSize=function(E,z,V=!0){if(le.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}F=E,$=z,t.width=Math.floor(E*ie),t.height=Math.floor(z*ie),V===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(F*ie,$*ie).floor()},this.setDrawingBufferSize=function(E,z,V){F=E,$=z,ie=V,t.width=Math.floor(E*V),t.height=Math.floor(z*V),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(G)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,z,V,k){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,z,V,k),ve.viewport(G.copy(st).multiplyScalar(ie).round())},this.getScissor=function(E){return E.copy(it)},this.setScissor=function(E,z,V,k){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,z,V,k),ve.scissor(W.copy(it).multiplyScalar(ie).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(E){ve.setScissorTest(ot=E)},this.setOpaqueSort=function(E){be=E},this.setTransparentSort=function(E){Xe=E},this.getClearColor=function(E){return E.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,V=!0){let k=0;if(E){let B=!1;if(b!==null){const se=b.texture.format;B=m.has(se)}if(B){const se=b.texture.type,he=_.has(se),_e=re.getClearColor(),me=re.getClearAlpha(),Ue=_e.r,Oe=_e.g,Ae=_e.b;he?(g[0]=Ue,g[1]=Oe,g[2]=Ae,g[3]=me,U.clearBufferuiv(U.COLOR,0,g)):(d[0]=Ue,d[1]=Oe,d[2]=Ae,d[3]=me,U.clearBufferiv(U.COLOR,0,d))}else k|=U.COLOR_BUFFER_BIT}z&&(k|=U.DEPTH_BUFFER_BIT),V&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),re.dispose(),ue.dispose(),Ce.dispose(),we.dispose(),C.dispose(),M.dispose(),ee.dispose(),L.dispose(),fe.dispose(),q.dispose(),le.dispose(),le.removeEventListener("sessionstart",Vm),le.removeEventListener("sessionend",km),es.stop()};function ae(E){E.preventDefault(),Lu("WebGLRenderer: Context Lost."),A=!0}function J(){Lu("WebGLRenderer: Context Restored."),A=!1;const E=Lt.autoReset,z=ne.enabled,V=ne.autoUpdate,k=ne.needsUpdate,B=ne.type;oe(),Lt.autoReset=E,ne.enabled=z,ne.autoUpdate=V,ne.needsUpdate=k,ne.type=B}function xe(E){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ze(E){const z=E.target;z.removeEventListener("dispose",ze),Et(z)}function Et(E){mt(E),we.remove(E)}function mt(E){const z=we.get(E).programs;z!==void 0&&(z.forEach(function(V){q.releaseProgram(V)}),E.isShaderMaterial&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,V,k,B,se){z===null&&(z=on);const he=B.isMesh&&B.matrixWorld.determinant()<0,_e=OS(E,z,V,k,B);ve.setMaterial(k,he);let me=V.index,Ue=1;if(k.wireframe===!0){if(me=Q.getWireframeAttribute(V),me===void 0)return;Ue=2}const Oe=V.drawRange,Ae=V.attributes.position;let Je=Oe.start*Ue,gt=(Oe.start+Oe.count)*Ue;se!==null&&(Je=Math.max(Je,se.start*Ue),gt=Math.min(gt,(se.start+se.count)*Ue)),me!==null?(Je=Math.max(Je,0),gt=Math.min(gt,me.count)):Ae!=null&&(Je=Math.max(Je,0),gt=Math.min(gt,Ae.count));const It=gt-Je;if(It<0||It===1/0)return;L.setup(B,k,_e,V,me);let zt,yt=De;if(me!==null&&(zt=H.get(me),yt=pe,yt.setIndex(zt)),B.isMesh)k.wireframe===!0?(ve.setLineWidth(k.wireframeLinewidth*Dt()),yt.setMode(U.LINES)):yt.setMode(U.TRIANGLES);else if(B.isLine){let Re=k.linewidth;Re===void 0&&(Re=1),ve.setLineWidth(Re*Dt()),B.isLineSegments?yt.setMode(U.LINES):B.isLineLoop?yt.setMode(U.LINE_LOOP):yt.setMode(U.LINE_STRIP)}else B.isPoints?yt.setMode(U.POINTS):B.isSprite&&yt.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)vl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))yt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Re=B._multiDrawStarts,Nt=B._multiDrawCounts,rt=B._multiDrawCount,In=me?H.get(me).bytesPerElement:1,Fs=we.get(k).currentProgram.getUniforms();for(let zn=0;zn<rt;zn++)Fs.setValue(U,"_gl_DrawID",zn),yt.render(Re[zn]/In,Nt[zn])}else if(B.isInstancedMesh)yt.renderInstances(Je,It,B.count);else if(V.isInstancedBufferGeometry){const Re=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Nt=Math.min(V.instanceCount,Re);yt.renderInstances(Je,It,Nt)}else yt.render(Je,It)};function Mi(E,z,V){E.transparent===!0&&E.side===_i&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,Fl(E,z,V),E.side=ja,E.needsUpdate=!0,Fl(E,z,V),E.side=_i):Fl(E,z,V)}this.compile=function(E,z,V=null){V===null&&(V=E),v=Ce.get(V),v.init(z),w.push(v),V.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(v.pushLight(B),B.castShadow&&v.pushShadow(B))}),E!==V&&E.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(v.pushLight(B),B.castShadow&&v.pushShadow(B))}),v.setupLights();const k=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const se=B.material;if(se)if(Array.isArray(se))for(let he=0;he<se.length;he++){const _e=se[he];Mi(_e,V,B),k.add(_e)}else Mi(se,V,B),k.add(se)}),v=w.pop(),k},this.compileAsync=function(E,z,V=null){const k=this.compile(E,z,V);return new Promise(B=>{function se(){if(k.forEach(function(he){we.get(he).currentProgram.isReady()&&k.delete(he)}),k.size===0){B(E);return}setTimeout(se,10)}Ke.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let hi=null;function NS(E){hi&&hi(E)}function Vm(){es.stop()}function km(){es.start()}const es=new wS;es.setAnimationLoop(NS),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(E){hi=E,le.setAnimationLoop(E),E===null?es.stop():es.start()},le.addEventListener("sessionstart",Vm),le.addEventListener("sessionend",km),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),E.isScene===!0&&E.onBeforeRender(T,E,z,b),v=Ce.get(E,w.length),v.init(z),w.push(v),He.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),K.setFromProjectionMatrix(He,Ri,z.reversedDepth),ge=this.localClippingEnabled,te=Se.init(this.clippingPlanes,ge),x=ue.get(E,y.length),x.init(),y.push(x),le.enabled===!0&&le.isPresenting===!0){const se=T.xr.getDepthSensingMesh();se!==null&&cf(se,z,-1/0,T.sortObjects)}cf(E,z,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(be,Xe),qe=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,qe&&re.addToRenderList(x,E),this.info.render.frame++,te===!0&&Se.beginShadows();const V=v.state.shadowsArray;ne.render(V,E,z),te===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=x.opaque,B=x.transmissive;if(v.setupLights(),z.isArrayCamera){const se=z.cameras;if(B.length>0)for(let he=0,_e=se.length;he<_e;he++){const me=se[he];Wm(k,B,E,me)}qe&&re.render(E);for(let he=0,_e=se.length;he<_e;he++){const me=se[he];Xm(x,E,me,me.viewport)}}else B.length>0&&Wm(k,B,E,z),qe&&re.render(E),Xm(x,E,z);b!==null&&S===0&&(Be.updateMultisampleRenderTarget(b),Be.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(T,E,z),L.resetDefaultState(),D=-1,I=null,w.pop(),w.length>0?(v=w[w.length-1],te===!0&&Se.setGlobalState(T.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function cf(E,z,V,k){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)V=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){k&&Ze.setFromMatrixPosition(E.matrixWorld).applyMatrix4(He);const he=ee.update(E),_e=E.material;_e.visible&&x.push(E,he,_e,V,Ze.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){const he=ee.update(E),_e=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ze.copy(E.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Ze.copy(he.boundingSphere.center)),Ze.applyMatrix4(E.matrixWorld).applyMatrix4(He)),Array.isArray(_e)){const me=he.groups;for(let Ue=0,Oe=me.length;Ue<Oe;Ue++){const Ae=me[Ue],Je=_e[Ae.materialIndex];Je&&Je.visible&&x.push(E,he,Je,V,Ze.z,Ae)}}else _e.visible&&x.push(E,he,_e,V,Ze.z,null)}}const se=E.children;for(let he=0,_e=se.length;he<_e;he++)cf(se[he],z,V,k)}function Xm(E,z,V,k){const{opaque:B,transmissive:se,transparent:he}=E;v.setupLightsView(V),te===!0&&Se.setGlobalState(T.clippingPlanes,V),k&&ve.viewport(G.copy(k)),B.length>0&&Bl(B,z,V),se.length>0&&Bl(se,z,V),he.length>0&&Bl(he,z,V),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Wm(E,z,V,k){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[k.id]===void 0&&(v.state.transmissionRenderTarget[k.id]=new Si(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?Li:Ni,minFilter:ys,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const se=v.state.transmissionRenderTarget[k.id],he=k.viewport||G;se.setSize(he.z*T.transmissionResolutionScale,he.w*T.transmissionResolutionScale);const _e=T.getRenderTarget(),me=T.getActiveCubeFace(),Ue=T.getActiveMipmapLevel();T.setRenderTarget(se),T.getClearColor(O),j=T.getClearAlpha(),j<1&&T.setClearColor(16777215,.5),T.clear(),qe&&re.render(V);const Oe=T.toneMapping;T.toneMapping=ka;const Ae=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),v.setupLightsView(k),te===!0&&Se.setGlobalState(T.clippingPlanes,k),Bl(E,V,k),Be.updateMultisampleRenderTarget(se),Be.updateRenderTargetMipmap(se),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let gt=0,It=z.length;gt<It;gt++){const zt=z[gt],{object:yt,geometry:Re,material:Nt,group:rt}=zt;if(Nt.side===_i&&yt.layers.test(k.layers)){const In=Nt.side;Nt.side=bn,Nt.needsUpdate=!0,qm(yt,V,k,Re,Nt,rt),Nt.side=In,Nt.needsUpdate=!0,Je=!0}}Je===!0&&(Be.updateMultisampleRenderTarget(se),Be.updateRenderTargetMipmap(se))}T.setRenderTarget(_e,me,Ue),T.setClearColor(O,j),Ae!==void 0&&(k.viewport=Ae),T.toneMapping=Oe}function Bl(E,z,V){const k=z.isScene===!0?z.overrideMaterial:null;for(let B=0,se=E.length;B<se;B++){const he=E[B],{object:_e,geometry:me,group:Ue}=he;let Oe=he.material;Oe.allowOverride===!0&&k!==null&&(Oe=k),_e.layers.test(V.layers)&&qm(_e,z,V,me,Oe,Ue)}}function qm(E,z,V,k,B,se){E.onBeforeRender(T,z,V,k,B,se),E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(T,z,V,k,E,se),B.transparent===!0&&B.side===_i&&B.forceSinglePass===!1?(B.side=bn,B.needsUpdate=!0,T.renderBufferDirect(V,z,k,B,E,se),B.side=ja,B.needsUpdate=!0,T.renderBufferDirect(V,z,k,B,E,se),B.side=_i):T.renderBufferDirect(V,z,k,B,E,se),E.onAfterRender(T,z,V,k,B,se)}function Fl(E,z,V){z.isScene!==!0&&(z=on);const k=we.get(E),B=v.state.lights,se=v.state.shadowsArray,he=B.state.version,_e=q.getParameters(E,B.state,se,z,V),me=q.getProgramCacheKey(_e);let Ue=k.programs;k.environment=E.isMeshStandardMaterial?z.environment:null,k.fog=z.fog,k.envMap=(E.isMeshStandardMaterial?M:C).get(E.envMap||k.environment),k.envMapRotation=k.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",ze),Ue=new Map,k.programs=Ue);let Oe=Ue.get(me);if(Oe!==void 0){if(k.currentProgram===Oe&&k.lightsStateVersion===he)return jm(E,_e),Oe}else _e.uniforms=q.getUniforms(E),E.onBeforeCompile(_e,T),Oe=q.acquireProgram(_e,me),Ue.set(me,Oe),k.uniforms=_e.uniforms;const Ae=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ae.clippingPlanes=Se.uniform),jm(E,_e),k.needsLights=IS(E),k.lightsStateVersion=he,k.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMap.value=B.state.directionalShadowMap,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotShadowMap.value=B.state.spotShadowMap,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMap.value=B.state.pointShadowMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),k.currentProgram=Oe,k.uniformsList=null,Oe}function Ym(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Jc.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function jm(E,z){const V=we.get(E);V.outputColorSpace=z.outputColorSpace,V.batching=z.batching,V.batchingColor=z.batchingColor,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.instancingMorph=z.instancingMorph,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function OS(E,z,V,k,B){z.isScene!==!0&&(z=on),Be.resetTextureUnits();const se=z.fog,he=k.isMeshStandardMaterial?z.environment:null,_e=b===null?T.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:jr,me=(k.isMeshStandardMaterial?M:C).get(k.envMap||he),Ue=k.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ae=!!V.morphAttributes.position,Je=!!V.morphAttributes.normal,gt=!!V.morphAttributes.color;let It=ka;k.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(It=T.toneMapping);const zt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,yt=zt!==void 0?zt.length:0,Re=we.get(k),Nt=v.state.lights;if(te===!0&&(ge===!0||E!==I)){const gn=E===I&&k.id===D;Se.setState(k,E,gn)}let rt=!1;k.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==Nt.state.version||Re.outputColorSpace!==_e||B.isBatchedMesh&&Re.batching===!1||!B.isBatchedMesh&&Re.batching===!0||B.isBatchedMesh&&Re.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Re.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Re.instancing===!1||!B.isInstancedMesh&&Re.instancing===!0||B.isSkinnedMesh&&Re.skinning===!1||!B.isSkinnedMesh&&Re.skinning===!0||B.isInstancedMesh&&Re.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Re.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Re.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Re.instancingMorph===!1&&B.morphTexture!==null||Re.envMap!==me||k.fog===!0&&Re.fog!==se||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Se.numPlanes||Re.numIntersection!==Se.numIntersection)||Re.vertexAlphas!==Ue||Re.vertexTangents!==Oe||Re.morphTargets!==Ae||Re.morphNormals!==Je||Re.morphColors!==gt||Re.toneMapping!==It||Re.morphTargetsCount!==yt)&&(rt=!0):(rt=!0,Re.__version=k.version);let In=Re.currentProgram;rt===!0&&(In=Fl(k,z,B));let Fs=!1,zn=!1,uo=!1;const Ot=In.getUniforms(),Tn=Re.uniforms;if(ve.useProgram(In.program)&&(Fs=!0,zn=!0,uo=!0),k.id!==D&&(D=k.id,zn=!0),Fs||I!==E){ve.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ot.setValue(U,"projectionMatrix",E.projectionMatrix),Ot.setValue(U,"viewMatrix",E.matrixWorldInverse);const En=Ot.map.cameraPosition;En!==void 0&&En.setValue(U,Ee.setFromMatrixPosition(E.matrixWorld)),Mt.logarithmicDepthBuffer&&Ot.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Ot.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,zn=!0,uo=!0)}if(B.isSkinnedMesh){Ot.setOptional(U,B,"bindMatrix"),Ot.setOptional(U,B,"bindMatrixInverse");const gn=B.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ot.setValue(U,"boneTexture",gn.boneTexture,Be))}B.isBatchedMesh&&(Ot.setOptional(U,B,"batchingTexture"),Ot.setValue(U,"batchingTexture",B._matricesTexture,Be),Ot.setOptional(U,B,"batchingIdTexture"),Ot.setValue(U,"batchingIdTexture",B._indirectTexture,Be),Ot.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&Ot.setValue(U,"batchingColorTexture",B._colorsTexture,Be));const Kn=V.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&Le.update(B,V,In),(zn||Re.receiveShadow!==B.receiveShadow)&&(Re.receiveShadow=B.receiveShadow,Ot.setValue(U,"receiveShadow",B.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Tn.envMap.value=me,Tn.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&z.environment!==null&&(Tn.envMapIntensity.value=z.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=vC()),zn&&(Ot.setValue(U,"toneMappingExposure",T.toneMappingExposure),Re.needsLights&&PS(Tn,uo),se&&k.fog===!0&&Me.refreshFogUniforms(Tn,se),Me.refreshMaterialUniforms(Tn,k,ie,$,v.state.transmissionRenderTarget[E.id]),Jc.upload(U,Ym(Re),Tn,Be)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Jc.upload(U,Ym(Re),Tn,Be),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Ot.setValue(U,"center",B.center),Ot.setValue(U,"modelViewMatrix",B.modelViewMatrix),Ot.setValue(U,"normalMatrix",B.normalMatrix),Ot.setValue(U,"modelMatrix",B.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const gn=k.uniformsGroups;for(let En=0,uf=gn.length;En<uf;En++){const ts=gn[En];fe.update(ts,In),fe.bind(ts,In)}}return In}function PS(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function IS(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,z,V){const k=we.get(E);k.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),we.get(E.texture).__webglTexture=z,we.get(E.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:V,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const V=we.get(E);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0};const zS=U.createFramebuffer();this.setRenderTarget=function(E,z=0,V=0){b=E,R=z,S=V;let k=!0,B=null,se=!1,he=!1;if(E){const me=we.get(E);if(me.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(U.FRAMEBUFFER,null),k=!1;else if(me.__webglFramebuffer===void 0)Be.setupRenderTarget(E);else if(me.__hasExternalTextures)Be.rebindTextures(E,we.get(E.texture).__webglTexture,we.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ae=E.depthTexture;if(me.__boundDepthTexture!==Ae){if(Ae!==null&&we.has(Ae)&&(E.width!==Ae.image.width||E.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(he=!0);const Oe=we.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[z])?B=Oe[z][V]:B=Oe[z],se=!0):E.samples>0&&Be.useMultisampledRTT(E)===!1?B=we.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[V]:B=Oe,G.copy(E.viewport),W.copy(E.scissor),Y=E.scissorTest}else G.copy(st).multiplyScalar(ie).floor(),W.copy(it).multiplyScalar(ie).floor(),Y=ot;if(V!==0&&(B=zS),ve.bindFramebuffer(U.FRAMEBUFFER,B)&&k&&ve.drawBuffers(E,B),ve.viewport(G),ve.scissor(W),ve.setScissorTest(Y),se){const me=we.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,me.__webglTexture,V)}else if(he){const me=z;for(let Ue=0;Ue<E.textures.length;Ue++){const Oe=we.get(E.textures[Ue]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ue,Oe.__webglTexture,V,me)}}else if(E!==null&&V!==0){const me=we.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,V)}D=-1},this.readRenderTargetPixels=function(E,z,V,k,B,se,he,_e=0){if(!(E&&E.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(me=me[he]),me){ve.bindFramebuffer(U.FRAMEBUFFER,me);try{const Ue=E.textures[_e],Oe=Ue.format,Ae=Ue.type;if(!Mt.textureFormatReadable(Oe)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Ae)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-k&&V>=0&&V<=E.height-B&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e),U.readPixels(z,V,k,B,Pe.convert(Oe),Pe.convert(Ae),se))}finally{const Ue=b!==null?we.get(b).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(E,z,V,k,B,se,he,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=we.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&he!==void 0&&(me=me[he]),me)if(z>=0&&z<=E.width-k&&V>=0&&V<=E.height-B){ve.bindFramebuffer(U.FRAMEBUFFER,me);const Ue=E.textures[_e],Oe=Ue.format,Ae=Ue.type;if(!Mt.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.bufferData(U.PIXEL_PACK_BUFFER,se.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_e),U.readPixels(z,V,k,B,Pe.convert(Oe),Pe.convert(Ae),0);const gt=b!==null?we.get(b).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,gt);const It=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await M3(U,It,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Je),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,se),U.deleteBuffer(Je),U.deleteSync(It),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,V=0){const k=Math.pow(2,-V),B=Math.floor(E.image.width*k),se=Math.floor(E.image.height*k),he=z!==null?z.x:0,_e=z!==null?z.y:0;Be.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,he,_e,B,se),ve.unbindTexture()};const BS=U.createFramebuffer(),FS=U.createFramebuffer();this.copyTextureToTexture=function(E,z,V=null,k=null,B=0,se=null){se===null&&(B!==0?(vl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=B,B=0):se=0);let he,_e,me,Ue,Oe,Ae,Je,gt,It;const zt=E.isCompressedTexture?E.mipmaps[se]:E.image;if(V!==null)he=V.max.x-V.min.x,_e=V.max.y-V.min.y,me=V.isBox3?V.max.z-V.min.z:1,Ue=V.min.x,Oe=V.min.y,Ae=V.isBox3?V.min.z:0;else{const Kn=Math.pow(2,-B);he=Math.floor(zt.width*Kn),_e=Math.floor(zt.height*Kn),E.isDataArrayTexture?me=zt.depth:E.isData3DTexture?me=Math.floor(zt.depth*Kn):me=1,Ue=0,Oe=0,Ae=0}k!==null?(Je=k.x,gt=k.y,It=k.z):(Je=0,gt=0,It=0);const yt=Pe.convert(z.format),Re=Pe.convert(z.type);let Nt;z.isData3DTexture?(Be.setTexture3D(z,0),Nt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Be.setTexture2DArray(z,0),Nt=U.TEXTURE_2D_ARRAY):(Be.setTexture2D(z,0),Nt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const rt=U.getParameter(U.UNPACK_ROW_LENGTH),In=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Fs=U.getParameter(U.UNPACK_SKIP_PIXELS),zn=U.getParameter(U.UNPACK_SKIP_ROWS),uo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,zt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,zt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ue),U.pixelStorei(U.UNPACK_SKIP_ROWS,Oe),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ae);const Ot=E.isDataArrayTexture||E.isData3DTexture,Tn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const Kn=we.get(E),gn=we.get(z),En=we.get(Kn.__renderTarget),uf=we.get(gn.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,En.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,uf.__webglFramebuffer);for(let ts=0;ts<me;ts++)Ot&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(E).__webglTexture,B,Ae+ts),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,we.get(z).__webglTexture,se,It+ts)),U.blitFramebuffer(Ue,Oe,he,_e,Je,gt,he,_e,U.DEPTH_BUFFER_BIT,U.NEAREST);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||we.has(E)){const Kn=we.get(E),gn=we.get(z);ve.bindFramebuffer(U.READ_FRAMEBUFFER,BS),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,FS);for(let En=0;En<me;En++)Ot?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Kn.__webglTexture,B,Ae+En):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Kn.__webglTexture,B),Tn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gn.__webglTexture,se,It+En):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gn.__webglTexture,se),B!==0?U.blitFramebuffer(Ue,Oe,he,_e,Je,gt,he,_e,U.COLOR_BUFFER_BIT,U.NEAREST):Tn?U.copyTexSubImage3D(Nt,se,Je,gt,It+En,Ue,Oe,he,_e):U.copyTexSubImage2D(Nt,se,Je,gt,Ue,Oe,he,_e);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Tn?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Nt,se,Je,gt,It,he,_e,me,yt,Re,zt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Nt,se,Je,gt,It,he,_e,me,yt,zt.data):U.texSubImage3D(Nt,se,Je,gt,It,he,_e,me,yt,Re,zt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,se,Je,gt,he,_e,yt,Re,zt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,se,Je,gt,zt.width,zt.height,yt,zt.data):U.texSubImage2D(U.TEXTURE_2D,se,Je,gt,he,_e,yt,Re,zt);U.pixelStorei(U.UNPACK_ROW_LENGTH,rt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,In),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fs),U.pixelStorei(U.UNPACK_SKIP_ROWS,zn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,uo),se===0&&z.generateMipmaps&&U.generateMipmap(Nt),ve.unbindTexture()},this.initRenderTarget=function(E){we.get(E).__webglFramebuffer===void 0&&Be.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Be.setTextureCube(E,0):E.isData3DTexture?Be.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Be.setTexture2DArray(E,0):Be.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){R=0,S=0,b=null,ve.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}const SC=`
varying vec3 vWorldPosition;
void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,bC=`
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 bottomColor;
uniform sampler2D skyTexture;
uniform float useTexture;
varying vec3 vWorldPosition;
void main() {
  float h = normalize(vWorldPosition).y * 0.5 + 0.5;
  vec3 sky = mix(bottomColor, horizonColor, smoothstep(0.0, 0.5, h));
  sky = mix(sky, topColor, smoothstep(0.5, 1.0, h));
  
  if (useTexture > 0.5) {
    // Simple spherical mapping
    vec3 dir = normalize(vWorldPosition);
    float u = 0.5 + atan(dir.z, dir.x) / (2.0 * 3.14159);
    float v = 0.5 - asin(dir.y) / 3.14159;
    vec4 texColor = texture2D(skyTexture, vec2(u, v));
    sky = mix(sky, texColor.rgb, 0.8); // Blend texture with procedural base
  }
  
  gl_FragColor = vec4(sky, 1.0);
}
`;class MC{constructor(e){P(this,"mesh");P(this,"uniforms");P(this,"time",0);P(this,"externalPhase",.5);P(this,"blendStrength",.6);P(this,"moodStrength",0);P(this,"moodTop",new ye(2250120));P(this,"moodHorizon",new ye(16761446));P(this,"moodBottom",new ye(1116956));P(this,"textureLoader",new ET);const t=new rf(400,32,15);this.uniforms={topColor:{value:new ye(2250120)},horizonColor:{value:new ye(16761446)},bottomColor:{value:new ye(1116956)},skyTexture:{value:null},useTexture:{value:0}};const i=new an({uniforms:this.uniforms,vertexShader:SC,fragmentShader:bC,side:bn});this.mesh=new We(t,i),e.add(this.mesh)}update(e){this.time+=e*.02;const t=(Math.sin(this.time)+1)/2,i=St.lerp(t,this.externalPhase,this.blendStrength),a=1-i,s=new ye().setHSL(.55-i*.18,.6,.7),r=new ye().setHSL(.08+a*.4,.5,.6),l=new ye().setHSL(.6,.4,.1+i*.2);this.moodStrength>.001&&(s.lerp(this.moodTop,this.moodStrength),r.lerp(this.moodHorizon,this.moodStrength),l.lerp(this.moodBottom,this.moodStrength),this.moodStrength=St.lerp(this.moodStrength,0,e*.6)),this.uniforms.topColor.value.copy(s),this.uniforms.horizonColor.value.copy(r),this.uniforms.bottomColor.value.copy(l)}setCyclePhase(e){this.externalPhase=St.clamp(e,0,1)}setBlend(e){this.blendStrength=St.clamp(e,0,1)}setMoodColors(e,t,i,a=.8){this.moodTop.set(e),this.moodHorizon.set(t),this.moodBottom.set(i),this.moodStrength=a}setTexture(e,t=!1){if(t){const i=document.createElement("video");i.src=e,i.loop=!0,i.muted=!0,i.crossOrigin="anonymous",i.play();const a=new xT(i);this.uniforms.skyTexture.value=a,this.uniforms.useTexture.value=1,console.log("[SkyDome] 🎥 Applied video skybox:",e)}else this.textureLoader.load(e,i=>{this.uniforms.skyTexture.value=i,this.uniforms.useTexture.value=1,console.log("[SkyDome] 🖼️ Applied image skybox:",e)},void 0,i=>{console.warn("[SkyDome] Failed to load skybox:",i),this.uniforms.useTexture.value=0})}}class Nx{constructor(e){P(this,"group",new Un);P(this,"interactables",[]);e.add(this.group),this.spawnMonoliths(),this.spawnRuin(),this.spawnBridges()}spawnMonoliths(){const e=new Za(.8,.8,6,8);for(let t=0;t<25;t++){const i=new hn({color:2697021,emissive:45823,emissiveIntensity:.2,roughness:.4}),a=new We(e,i);a.castShadow=!0,a.position.set((Math.random()-.5)*160,3,(Math.random()-.5)*160),a.rotation.y=Math.random()*Math.PI,this.group.add(a),t%2===0&&this.interactables.push(a)}}spawnRuin(){const e=new Un,t=new We(new ha(8,.5,8),new hn({color:4868682,roughness:.8}));t.castShadow=t.receiveShadow=!0,e.add(t);for(let i=0;i<6;i++){const a=new We(new Za(.4,.5,4,6),new hn({color:14540253,roughness:.7})),s=i/6*Math.PI*2;a.position.set(Math.cos(s)*3,2,Math.sin(s)*3),a.castShadow=a.receiveShadow=!0,e.add(a)}e.position.set(20,.2,-40),this.group.add(e)}spawnBridges(){const e=new ha(.4,.3,4),t=new hn({color:3092271});for(let i=0;i<15;i++){const a=new We(e,t);a.castShadow=a.receiveShadow=!0,a.position.set((Math.random()-.5)*120,.2,(Math.random()-.5)*120),a.rotation.y=Math.random()*Math.PI,this.group.add(a)}}update(e){this.group.children.forEach((t,i)=>{t instanceof We&&(t.rotation.y+=e*.05*(i%2?-1:1))})}}class TC{constructor(e){P(this,"sun");P(this,"hemi");P(this,"time",0);P(this,"externalPhase",.5);P(this,"coherence",1);P(this,"moodSun",new ye(16770244));P(this,"moodHemi",new ye(8965358));P(this,"moodStrength",0);P(this,"extraIntensity",1);this.sun=new RT(16770244,1.4),this.sun.position.set(60,80,20),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.top=120,this.sun.shadow.camera.bottom=-120,this.sun.shadow.camera.left=-120,this.sun.shadow.camera.right=120,e.add(this.sun),this.hemi=new AT(8965358,5596723,.6),e.add(this.hemi)}update(e){this.time+=e*.05;const t=(Math.sin(this.time)+1)/2,i=St.lerp(t,this.externalPhase,.6),a=180;this.sun.position.x=Math.cos(i*Math.PI*2)*a,this.sun.position.y=Math.sin(i*Math.PI*2)*a*.6+50,this.sun.position.z=Math.sin(this.time*.5)*60;const s=St.clamp(i*1.6,.2,1.6)*St.lerp(.7,1.2,this.coherence)*this.extraIntensity;this.sun.intensity=s,this.hemi.intensity=.3+s*.3;const r=new ye().setHSL(.08+(1-i)*.08,.7,.8),l=new ye(8965358);this.moodStrength>.001&&(r.lerp(this.moodSun,this.moodStrength),l.lerp(this.moodHemi,this.moodStrength),this.moodStrength=St.lerp(this.moodStrength,0,e*.5),this.extraIntensity=St.lerp(this.extraIntensity,1,e*.5)),this.sun.color.copy(r),this.hemi.color.copy(l)}setCyclePhase(e){this.externalPhase=St.clamp(e,0,1)}setCoherence(e){this.coherence=St.clamp(e,0,1)}setMoodLighting(e){this.moodSun.set(e.sunColor),this.moodHemi.set(e.hemiColor),this.extraIntensity=e.intensity??1,this.moodStrength=1}}class EC{constructor(e){P(this,"mesh");P(this,"material");P(this,"time",0);P(this,"targetColor",new ye(3832789));P(this,"currentColor",new ye(3832789));const t=new Bs(120,120,64,64);t.rotateX(-Math.PI/2),this.material=new an({uniforms:{uTime:{value:0},uColor:{value:new ye(3832789)}},transparent:!0,vertexShader:`
        uniform float uTime;
        varying float vElevation;
        void main() {
          vec3 pos = position;
          float wave = sin(pos.x * 0.15 + uTime * 2.0) * 0.2;
          wave += cos(pos.y * 0.1 + uTime * 1.5) * 0.15;
          pos.y += wave;
          vElevation = wave;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColor;
        varying float vElevation;
        void main() {
          float alpha = 0.5 + vElevation * 2.0;
          gl_FragColor = vec4(uColor, clamp(alpha, 0.3, 0.8));
        }
      `}),this.mesh=new We(t,this.material),this.mesh.position.set(0,.05,-20),e.add(this.mesh)}update(e){this.time+=e,this.material.uniforms.uTime.value=this.time,this.currentColor.lerp(this.targetColor,e*.5),this.material.uniforms.uColor.value.copy(this.currentColor)}setResonance(e){const t=St.clamp(e,0,1);this.targetColor.setHSL(.55-t*.2,.7,.5+t*.2)}setMoodColor(e){this.targetColor.set(e)}}class Ox{constructor(e){P(this,"trunks");P(this,"crowns");this.trunks=new Jg(new Za(.15,.3,2,5),new hn({color:6044958,roughness:.9}),60),this.crowns=new Jg(new Qr(2.5,4,6),new hn({color:1866810,roughness:.6,flatShading:!0}),60);const t=new kt;for(let i=0;i<60;i++){const a=(Math.random()-.5)*150,s=(Math.random()-.5)*150,r=1;t.position.set(a,r,s),t.rotation.y=Math.random()*Math.PI*2,t.updateMatrix(),this.trunks.setMatrixAt(i,t.matrix),t.position.y=r+3,t.scale.setScalar(.6+Math.random()*.4),t.updateMatrix(),this.crowns.setMatrixAt(i,t.matrix)}this.crowns.castShadow=!0,this.crowns.receiveShadow=!0,e.add(this.trunks),e.add(this.crowns)}update(e){this.crowns.rotation.y+=e*.02}}class AC{constructor(e){P(this,"particles");P(this,"time",0);P(this,"material");const t=new Xt,i=500,a=new Float32Array(i*3);for(let s=0;s<i;s++)a[s*3+0]=(Math.random()-.5)*200,a[s*3+1]=Math.random()*30+5,a[s*3+2]=(Math.random()-.5)*200;t.setAttribute("position",new Nn(a,3)),this.material=new sf({color:16775126,size:.6,transparent:!0,opacity:.5,depthWrite:!1}),this.particles=new Om(t,this.material),e.add(this.particles)}update(e){this.time+=e*.2;const t=this.particles.geometry.attributes.position;for(let i=0;i<t.count;i++){const a=t.getY(i)+Math.sin(this.time+i*.1)*.01;t.setY(i,a)}t.needsUpdate=!0}setEnergy(e){const t=St.clamp(e,0,1);this.material.opacity=.3+t*.5,this.material.color.setHSL(.12+t*.15,.5,.8)}setMood(e){switch(e){case"storm":this.material.color.set(7196927);break;case"dawn":this.material.color.set(16757575);break;case"night":this.material.color.set(9207295);break;default:this.material.color.set(16775126)}}}class gp{constructor(e){P(this,"keys",new Set);P(this,"justPressed",new Set);P(this,"pointerLocked",!1);P(this,"mouseDelta",{x:0,y:0});P(this,"mouseButtons",0);P(this,"handleKeyDown",e=>{this.keys.add(e.code),this.justPressed.add(e.code)});P(this,"handleKeyUp",e=>this.keys.delete(e.code));window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseButtons=0}),e.addEventListener("click",()=>e.requestPointerLock()),e.addEventListener("mousedown",t=>{this.mouseButtons|=1<<t.button}),e.addEventListener("mouseup",t=>{this.mouseButtons&=~(1<<t.button)}),document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===e}),window.addEventListener("mousemove",t=>{this.pointerLocked&&(this.mouseDelta.x+=t.movementX,this.mouseDelta.y+=t.movementY)})}isKeyPressed(e){return this.keys.has(e)}isMouseDown(e){return(this.mouseButtons&1<<e)!==0}movementVector(){return{x:(this.keys.has("KeyD")?1:0)-(this.keys.has("KeyA")?1:0),z:(this.keys.has("KeyW")?1:0)-(this.keys.has("KeyS")?1:0),y:(this.keys.has("Space")?1:0)-(this.keys.has("ShiftLeft")?1:0)}}consumeMouseDelta(){const e={...this.mouseDelta};return this.mouseDelta.x=0,this.mouseDelta.y=0,e}consumePress(e){return this.justPressed.has(e)?(this.justPressed.delete(e),!0):!1}endFrame(){this.justPressed.clear()}dispose(){window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp)}update(){}}class Hm{constructor(e){P(this,"mesh");const t=new Bs(200,200,120,120),i=t.attributes.position;for(let r=0;r<i.count;r++){const l=i.getX(r),u=i.getY(r);i.setZ(r,Hm.getHeightAt(l,u))}t.computeVertexNormals();const a=new hn({color:2635288,roughness:.9,metalness:.05,flatShading:!0,side:_i});this.mesh=new We(t,a),this.mesh.rotation.x=-Math.PI/2,this.mesh.receiveShadow=!0,e.add(this.mesh);const s=new NT(200,50,736082,736082);s.position.y=.1,e.add(s)}static getHeightAt(e,t){return Math.sin(e*.08)*1.5+Math.cos(t*.1)*1.5+Math.sin((e+t)*.05)*.8}}class LS{constructor(){P(this,"listeners",new Map)}emit(e,t){const i=this.listeners.get(e);i&&i.forEach(a=>a(t))}on(e,t){return this.listeners.has(e)||this.listeners.set(e,new Set),this.listeners.get(e).add(t),()=>this.listeners.get(e).delete(t)}off(e,t){const i=this.listeners.get(e);i&&(i.delete(t),i.size===0&&this.listeners.delete(e))}}const de=new LS,Nr=Object.freeze(Object.defineProperty({__proto__:null,EventBus:LS,eventBus:de},Symbol.toStringTag,{value:"Module"}));class wC{constructor(){P(this,"active",!1);P(this,"cooldown",0);P(this,"COOLDOWN_TIME",1);P(this,"FOCUS_COST",25)}trigger(e){return this.cooldown>0?0:e<this.FOCUS_COST?(console.log("[Resonance] Not enough focus"),0):(this.active=!0,this.cooldown=this.COOLDOWN_TIME,de.emit("player:focus",{active:!0,intensity:1}),console.log("[Resonance] 🔮 Pulse triggered!"),this.FOCUS_COST)}update(e){this.cooldown>0&&(this.cooldown-=e),this.active&&this.cooldown<this.COOLDOWN_TIME-.5&&(this.active=!1,de.emit("player:focus",{active:!1,intensity:0}))}}class CC{constructor(){P(this,"group");P(this,"head");P(this,"torso");P(this,"leftHand");P(this,"rightHand");P(this,"leftLeg");P(this,"rightLeg");P(this,"cape");P(this,"time",0);P(this,"state","idle");P(this,"moveSpeed",0);this.group=new Un;const e=new hn({color:8964351,roughness:.2,metalness:.8,emissive:17544,emissiveIntensity:.2}),t=new hn({color:1118481,roughness:.8});this.head=new We(new bl(.25,1),e),this.head.position.y=1.6,this.group.add(this.head),this.torso=new We(new Za(.1,.2,.6,6),e),this.torso.position.y=1.1,this.group.add(this.torso),this.leftHand=new We(new Ml(.1),e),this.leftHand.position.set(-.4,1.1,0),this.group.add(this.leftHand),this.rightHand=new We(new Ml(.1),e),this.rightHand.position.set(.4,1.1,0),this.group.add(this.rightHand),this.leftLeg=new We(new Qr(.1,.4,4),t),this.leftLeg.position.set(-.2,.4,0),this.leftLeg.rotation.x=Math.PI,this.group.add(this.leftLeg),this.rightLeg=new We(new Qr(.1,.4,4),t),this.rightLeg.position.set(.2,.4,0),this.rightLeg.rotation.x=Math.PI,this.group.add(this.rightLeg);const i=new Xt,a=new Float32Array(30*3);i.setAttribute("position",new Nn(a,3)),this.cape=new Om(i,new sf({color:65535,size:.05,transparent:!0,opacity:.6})),this.group.add(this.cape)}get object(){return this.group}setState(e,t){this.state=e,this.moveSpeed=t}update(e){this.time+=e;const t=this.time,i=Math.sin(t*2)*.05;if(this.torso.position.y=1.1+i,this.head.position.y=1.6+i*.8,this.state==="walk"||this.state==="run"){const s=this.state==="run"?15:8,r=this.state==="run"?.3:.2;this.leftLeg.position.z=Math.sin(t*s)*r,this.leftLeg.position.y=.4+Math.max(0,Math.cos(t*s))*.1,this.rightLeg.position.z=Math.sin(t*s+Math.PI)*r,this.rightLeg.position.y=.4+Math.max(0,Math.cos(t*s+Math.PI))*.1,this.leftHand.position.z=Math.sin(t*s+Math.PI)*r,this.rightHand.position.z=Math.sin(t*s)*r,this.group.rotation.z=Math.sin(t*s)*.02}else this.leftLeg.position.z=St.lerp(this.leftLeg.position.z,0,e*5),this.rightLeg.position.z=St.lerp(this.rightLeg.position.z,0,e*5),this.leftHand.position.z=St.lerp(this.leftHand.position.z,0,e*5),this.rightHand.position.z=St.lerp(this.rightHand.position.z,0,e*5),this.group.rotation.z=St.lerp(this.group.rotation.z,0,e*5);const a=this.cape.geometry.attributes.position;for(let s=0;s<30;s++)a.setXYZ(s,(Math.random()-.5)*.2,1+(Math.random()-.5)*.5-s*.02,-.2-s*.05-this.moveSpeed*.05);a.needsUpdate=!0}}var fr={};/*!
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */(function(n){(function(){var e=function(){this.init()};e.prototype={init:function(){var o=this||t;return o._counter=1e3,o._html5AudioPool=[],o.html5PoolSize=10,o._codecs={},o._howls=[],o._muted=!1,o._volume=1,o._canPlayEvent="canplaythrough",o._navigator=typeof window<"u"&&window.navigator?window.navigator:null,o.masterGain=null,o.noAudio=!1,o.usingWebAudio=!0,o.autoSuspend=!0,o.ctx=null,o.autoUnlock=!0,o._setup(),o},volume:function(o){var c=this||t;if(o=parseFloat(o),c.ctx||p(),typeof o<"u"&&o>=0&&o<=1){if(c._volume=o,c._muted)return c;c.usingWebAudio&&c.masterGain.gain.setValueAtTime(o,t.ctx.currentTime);for(var f=0;f<c._howls.length;f++)if(!c._howls[f]._webAudio)for(var m=c._howls[f]._getSoundIds(),_=0;_<m.length;_++){var g=c._howls[f]._soundById(m[_]);g&&g._node&&(g._node.volume=g._volume*o)}return c}return c._volume},mute:function(o){var c=this||t;c.ctx||p(),c._muted=o,c.usingWebAudio&&c.masterGain.gain.setValueAtTime(o?0:c._volume,t.ctx.currentTime);for(var f=0;f<c._howls.length;f++)if(!c._howls[f]._webAudio)for(var m=c._howls[f]._getSoundIds(),_=0;_<m.length;_++){var g=c._howls[f]._soundById(m[_]);g&&g._node&&(g._node.muted=o?!0:g._muted)}return c},stop:function(){for(var o=this||t,c=0;c<o._howls.length;c++)o._howls[c].stop();return o},unload:function(){for(var o=this||t,c=o._howls.length-1;c>=0;c--)o._howls[c].unload();return o.usingWebAudio&&o.ctx&&typeof o.ctx.close<"u"&&(o.ctx.close(),o.ctx=null,p()),o},codecs:function(o){return(this||t)._codecs[o.replace(/^x-/,"")]},_setup:function(){var o=this||t;if(o.state=o.ctx&&o.ctx.state||"suspended",o._autoSuspend(),!o.usingWebAudio)if(typeof Audio<"u")try{var c=new Audio;typeof c.oncanplaythrough>"u"&&(o._canPlayEvent="canplay")}catch{o.noAudio=!0}else o.noAudio=!0;try{var c=new Audio;c.muted&&(o.noAudio=!0)}catch{}return o.noAudio||o._setupCodecs(),o},_setupCodecs:function(){var o=this||t,c=null;try{c=typeof Audio<"u"?new Audio:null}catch{return o}if(!c||typeof c.canPlayType!="function")return o;var f=c.canPlayType("audio/mpeg;").replace(/^no$/,""),m=o._navigator?o._navigator.userAgent:"",_=m.match(/OPR\/(\d+)/g),g=_&&parseInt(_[0].split("/")[1],10)<33,d=m.indexOf("Safari")!==-1&&m.indexOf("Chrome")===-1,x=m.match(/Version\/(.*?) /),v=d&&x&&parseInt(x[1],10)<15;return o._codecs={mp3:!!(!g&&(f||c.canPlayType("audio/mp3;").replace(/^no$/,""))),mpeg:!!f,opus:!!c.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/,""),ogg:!!c.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),oga:!!c.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/,""),wav:!!(c.canPlayType('audio/wav; codecs="1"')||c.canPlayType("audio/wav")).replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;").replace(/^no$/,""),caf:!!c.canPlayType("audio/x-caf;").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;")||c.canPlayType("audio/m4a;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),m4b:!!(c.canPlayType("audio/x-m4b;")||c.canPlayType("audio/m4b;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;")||c.canPlayType("audio/mp4;")||c.canPlayType("audio/aac;")).replace(/^no$/,""),weba:!!(!v&&c.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),webm:!!(!v&&c.canPlayType('audio/webm; codecs="vorbis"').replace(/^no$/,"")),dolby:!!c.canPlayType('audio/mp4; codecs="ec-3"').replace(/^no$/,""),flac:!!(c.canPlayType("audio/x-flac;")||c.canPlayType("audio/flac;")).replace(/^no$/,"")},o},_unlockAudio:function(){var o=this||t;if(!(o._audioUnlocked||!o.ctx)){o._audioUnlocked=!1,o.autoUnlock=!1,!o._mobileUnloaded&&o.ctx.sampleRate!==44100&&(o._mobileUnloaded=!0,o.unload()),o._scratchBuffer=o.ctx.createBuffer(1,1,22050);var c=function(f){for(;o._html5AudioPool.length<o.html5PoolSize;)try{var m=new Audio;m._unlocked=!0,o._releaseHtml5Audio(m)}catch{o.noAudio=!0;break}for(var _=0;_<o._howls.length;_++)if(!o._howls[_]._webAudio)for(var g=o._howls[_]._getSoundIds(),d=0;d<g.length;d++){var x=o._howls[_]._soundById(g[d]);x&&x._node&&!x._node._unlocked&&(x._node._unlocked=!0,x._node.load())}o._autoResume();var v=o.ctx.createBufferSource();v.buffer=o._scratchBuffer,v.connect(o.ctx.destination),typeof v.start>"u"?v.noteOn(0):v.start(0),typeof o.ctx.resume=="function"&&o.ctx.resume(),v.onended=function(){v.disconnect(0),o._audioUnlocked=!0,document.removeEventListener("touchstart",c,!0),document.removeEventListener("touchend",c,!0),document.removeEventListener("click",c,!0),document.removeEventListener("keydown",c,!0);for(var y=0;y<o._howls.length;y++)o._howls[y]._emit("unlock")}};return document.addEventListener("touchstart",c,!0),document.addEventListener("touchend",c,!0),document.addEventListener("click",c,!0),document.addEventListener("keydown",c,!0),o}},_obtainHtml5Audio:function(){var o=this||t;if(o._html5AudioPool.length)return o._html5AudioPool.pop();var c=new Audio().play();return c&&typeof Promise<"u"&&(c instanceof Promise||typeof c.then=="function")&&c.catch(function(){console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")}),new Audio},_releaseHtml5Audio:function(o){var c=this||t;return o._unlocked&&c._html5AudioPool.push(o),c},_autoSuspend:function(){var o=this;if(!(!o.autoSuspend||!o.ctx||typeof o.ctx.suspend>"u"||!t.usingWebAudio)){for(var c=0;c<o._howls.length;c++)if(o._howls[c]._webAudio){for(var f=0;f<o._howls[c]._sounds.length;f++)if(!o._howls[c]._sounds[f]._paused)return o}return o._suspendTimer&&clearTimeout(o._suspendTimer),o._suspendTimer=setTimeout(function(){if(o.autoSuspend){o._suspendTimer=null,o.state="suspending";var m=function(){o.state="suspended",o._resumeAfterSuspend&&(delete o._resumeAfterSuspend,o._autoResume())};o.ctx.suspend().then(m,m)}},3e4),o}},_autoResume:function(){var o=this;if(!(!o.ctx||typeof o.ctx.resume>"u"||!t.usingWebAudio))return o.state==="running"&&o.ctx.state!=="interrupted"&&o._suspendTimer?(clearTimeout(o._suspendTimer),o._suspendTimer=null):o.state==="suspended"||o.state==="running"&&o.ctx.state==="interrupted"?(o.ctx.resume().then(function(){o.state="running";for(var c=0;c<o._howls.length;c++)o._howls[c]._emit("resume")}),o._suspendTimer&&(clearTimeout(o._suspendTimer),o._suspendTimer=null)):o.state==="suspending"&&(o._resumeAfterSuspend=!0),o}};var t=new e,i=function(o){var c=this;if(!o.src||o.src.length===0){console.error("An array of source files must be passed with any new Howl.");return}c.init(o)};i.prototype={init:function(o){var c=this;return t.ctx||p(),c._autoplay=o.autoplay||!1,c._format=typeof o.format!="string"?o.format:[o.format],c._html5=o.html5||!1,c._muted=o.mute||!1,c._loop=o.loop||!1,c._pool=o.pool||5,c._preload=typeof o.preload=="boolean"||o.preload==="metadata"?o.preload:!0,c._rate=o.rate||1,c._sprite=o.sprite||{},c._src=typeof o.src!="string"?o.src:[o.src],c._volume=o.volume!==void 0?o.volume:1,c._xhr={method:o.xhr&&o.xhr.method?o.xhr.method:"GET",headers:o.xhr&&o.xhr.headers?o.xhr.headers:null,withCredentials:o.xhr&&o.xhr.withCredentials?o.xhr.withCredentials:!1},c._duration=0,c._state="unloaded",c._sounds=[],c._endTimers={},c._queue=[],c._playLock=!1,c._onend=o.onend?[{fn:o.onend}]:[],c._onfade=o.onfade?[{fn:o.onfade}]:[],c._onload=o.onload?[{fn:o.onload}]:[],c._onloaderror=o.onloaderror?[{fn:o.onloaderror}]:[],c._onplayerror=o.onplayerror?[{fn:o.onplayerror}]:[],c._onpause=o.onpause?[{fn:o.onpause}]:[],c._onplay=o.onplay?[{fn:o.onplay}]:[],c._onstop=o.onstop?[{fn:o.onstop}]:[],c._onmute=o.onmute?[{fn:o.onmute}]:[],c._onvolume=o.onvolume?[{fn:o.onvolume}]:[],c._onrate=o.onrate?[{fn:o.onrate}]:[],c._onseek=o.onseek?[{fn:o.onseek}]:[],c._onunlock=o.onunlock?[{fn:o.onunlock}]:[],c._onresume=[],c._webAudio=t.usingWebAudio&&!c._html5,typeof t.ctx<"u"&&t.ctx&&t.autoUnlock&&t._unlockAudio(),t._howls.push(c),c._autoplay&&c._queue.push({event:"play",action:function(){c.play()}}),c._preload&&c._preload!=="none"&&c.load(),c},load:function(){var o=this,c=null;if(t.noAudio){o._emit("loaderror",null,"No audio support.");return}typeof o._src=="string"&&(o._src=[o._src]);for(var f=0;f<o._src.length;f++){var m,_;if(o._format&&o._format[f])m=o._format[f];else{if(_=o._src[f],typeof _!="string"){o._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");continue}m=/^data:audio\/([^;,]+);/i.exec(_),m||(m=/\.([^.]+)$/.exec(_.split("?",1)[0])),m&&(m=m[1].toLowerCase())}if(m||console.warn('No file extension was found. Consider using the "format" property or specify an extension.'),m&&t.codecs(m)){c=o._src[f];break}}if(!c){o._emit("loaderror",null,"No codec support for selected audio sources.");return}return o._src=c,o._state="loading",window.location.protocol==="https:"&&c.slice(0,5)==="http:"&&(o._html5=!0,o._webAudio=!1),new a(o),o._webAudio&&r(o),o},play:function(o,c){var f=this,m=null;if(typeof o=="number")m=o,o=null;else{if(typeof o=="string"&&f._state==="loaded"&&!f._sprite[o])return null;if(typeof o>"u"&&(o="__default",!f._playLock)){for(var _=0,g=0;g<f._sounds.length;g++)f._sounds[g]._paused&&!f._sounds[g]._ended&&(_++,m=f._sounds[g]._id);_===1?o=null:m=null}}var d=m?f._soundById(m):f._inactiveSound();if(!d)return null;if(m&&!o&&(o=d._sprite||"__default"),f._state!=="loaded"){d._sprite=o,d._ended=!1;var x=d._id;return f._queue.push({event:"play",action:function(){f.play(x)}}),x}if(m&&!d._paused)return c||f._loadQueue("play"),d._id;f._webAudio&&t._autoResume();var v=Math.max(0,d._seek>0?d._seek:f._sprite[o][0]/1e3),y=Math.max(0,(f._sprite[o][0]+f._sprite[o][1])/1e3-v),w=y*1e3/Math.abs(d._rate),T=f._sprite[o][0]/1e3,A=(f._sprite[o][0]+f._sprite[o][1])/1e3;d._sprite=o,d._ended=!1;var R=function(){d._paused=!1,d._seek=v,d._start=T,d._stop=A,d._loop=!!(d._loop||f._sprite[o][2])};if(v>=A){f._ended(d);return}var S=d._node;if(f._webAudio){var b=function(){f._playLock=!1,R(),f._refreshBuffer(d);var W=d._muted||f._muted?0:d._volume;S.gain.setValueAtTime(W,t.ctx.currentTime),d._playStart=t.ctx.currentTime,typeof S.bufferSource.start>"u"?d._loop?S.bufferSource.noteGrainOn(0,v,86400):S.bufferSource.noteGrainOn(0,v,y):d._loop?S.bufferSource.start(0,v,86400):S.bufferSource.start(0,v,y),w!==1/0&&(f._endTimers[d._id]=setTimeout(f._ended.bind(f,d),w)),c||setTimeout(function(){f._emit("play",d._id),f._loadQueue()},0)};t.state==="running"&&t.ctx.state!=="interrupted"?b():(f._playLock=!0,f.once("resume",b),f._clearTimer(d._id))}else{var D=function(){S.currentTime=v,S.muted=d._muted||f._muted||t._muted||S.muted,S.volume=d._volume*t.volume(),S.playbackRate=d._rate;try{var W=S.play();if(W&&typeof Promise<"u"&&(W instanceof Promise||typeof W.then=="function")?(f._playLock=!0,R(),W.then(function(){f._playLock=!1,S._unlocked=!0,c?f._loadQueue():f._emit("play",d._id)}).catch(function(){f._playLock=!1,f._emit("playerror",d._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction."),d._ended=!0,d._paused=!0})):c||(f._playLock=!1,R(),f._emit("play",d._id)),S.playbackRate=d._rate,S.paused){f._emit("playerror",d._id,"Playback was unable to start. This is most commonly an issue on mobile devices and Chrome where playback was not within a user interaction.");return}o!=="__default"||d._loop?f._endTimers[d._id]=setTimeout(f._ended.bind(f,d),w):(f._endTimers[d._id]=function(){f._ended(d),S.removeEventListener("ended",f._endTimers[d._id],!1)},S.addEventListener("ended",f._endTimers[d._id],!1))}catch(Y){f._emit("playerror",d._id,Y)}};S.src==="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"&&(S.src=f._src,S.load());var I=window&&window.ejecta||!S.readyState&&t._navigator.isCocoonJS;if(S.readyState>=3||I)D();else{f._playLock=!0,f._state="loading";var G=function(){f._state="loaded",D(),S.removeEventListener(t._canPlayEvent,G,!1)};S.addEventListener(t._canPlayEvent,G,!1),f._clearTimer(d._id)}}return d._id},pause:function(o){var c=this;if(c._state!=="loaded"||c._playLock)return c._queue.push({event:"pause",action:function(){c.pause(o)}}),c;for(var f=c._getSoundIds(o),m=0;m<f.length;m++){c._clearTimer(f[m]);var _=c._soundById(f[m]);if(_&&!_._paused&&(_._seek=c.seek(f[m]),_._rateSeek=0,_._paused=!0,c._stopFade(f[m]),_._node))if(c._webAudio){if(!_._node.bufferSource)continue;typeof _._node.bufferSource.stop>"u"?_._node.bufferSource.noteOff(0):_._node.bufferSource.stop(0),c._cleanBuffer(_._node)}else(!isNaN(_._node.duration)||_._node.duration===1/0)&&_._node.pause();arguments[1]||c._emit("pause",_?_._id:null)}return c},stop:function(o,c){var f=this;if(f._state!=="loaded"||f._playLock)return f._queue.push({event:"stop",action:function(){f.stop(o)}}),f;for(var m=f._getSoundIds(o),_=0;_<m.length;_++){f._clearTimer(m[_]);var g=f._soundById(m[_]);g&&(g._seek=g._start||0,g._rateSeek=0,g._paused=!0,g._ended=!0,f._stopFade(m[_]),g._node&&(f._webAudio?g._node.bufferSource&&(typeof g._node.bufferSource.stop>"u"?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0),f._cleanBuffer(g._node)):(!isNaN(g._node.duration)||g._node.duration===1/0)&&(g._node.currentTime=g._start||0,g._node.pause(),g._node.duration===1/0&&f._clearSound(g._node))),c||f._emit("stop",g._id))}return f},mute:function(o,c){var f=this;if(f._state!=="loaded"||f._playLock)return f._queue.push({event:"mute",action:function(){f.mute(o,c)}}),f;if(typeof c>"u")if(typeof o=="boolean")f._muted=o;else return f._muted;for(var m=f._getSoundIds(c),_=0;_<m.length;_++){var g=f._soundById(m[_]);g&&(g._muted=o,g._interval&&f._stopFade(g._id),f._webAudio&&g._node?g._node.gain.setValueAtTime(o?0:g._volume,t.ctx.currentTime):g._node&&(g._node.muted=t._muted?!0:o),f._emit("mute",g._id))}return f},volume:function(){var o=this,c=arguments,f,m;if(c.length===0)return o._volume;if(c.length===1||c.length===2&&typeof c[1]>"u"){var _=o._getSoundIds(),g=_.indexOf(c[0]);g>=0?m=parseInt(c[0],10):f=parseFloat(c[0])}else c.length>=2&&(f=parseFloat(c[0]),m=parseInt(c[1],10));var d;if(typeof f<"u"&&f>=0&&f<=1){if(o._state!=="loaded"||o._playLock)return o._queue.push({event:"volume",action:function(){o.volume.apply(o,c)}}),o;typeof m>"u"&&(o._volume=f),m=o._getSoundIds(m);for(var x=0;x<m.length;x++)d=o._soundById(m[x]),d&&(d._volume=f,c[2]||o._stopFade(m[x]),o._webAudio&&d._node&&!d._muted?d._node.gain.setValueAtTime(f,t.ctx.currentTime):d._node&&!d._muted&&(d._node.volume=f*t.volume()),o._emit("volume",d._id))}else return d=m?o._soundById(m):o._sounds[0],d?d._volume:0;return o},fade:function(o,c,f,m){var _=this;if(_._state!=="loaded"||_._playLock)return _._queue.push({event:"fade",action:function(){_.fade(o,c,f,m)}}),_;o=Math.min(Math.max(0,parseFloat(o)),1),c=Math.min(Math.max(0,parseFloat(c)),1),f=parseFloat(f),_.volume(o,m);for(var g=_._getSoundIds(m),d=0;d<g.length;d++){var x=_._soundById(g[d]);if(x){if(m||_._stopFade(g[d]),_._webAudio&&!x._muted){var v=t.ctx.currentTime,y=v+f/1e3;x._volume=o,x._node.gain.setValueAtTime(o,v),x._node.gain.linearRampToValueAtTime(c,y)}_._startFadeInterval(x,o,c,f,g[d],typeof m>"u")}}return _},_startFadeInterval:function(o,c,f,m,_,g){var d=this,x=c,v=f-c,y=Math.abs(v/.01),w=Math.max(4,y>0?m/y:m),T=Date.now();o._fadeTo=f,o._interval=setInterval(function(){var A=(Date.now()-T)/m;T=Date.now(),x+=v*A,x=Math.round(x*100)/100,v<0?x=Math.max(f,x):x=Math.min(f,x),d._webAudio?o._volume=x:d.volume(x,o._id,!0),g&&(d._volume=x),(f<c&&x<=f||f>c&&x>=f)&&(clearInterval(o._interval),o._interval=null,o._fadeTo=null,d.volume(f,o._id),d._emit("fade",o._id))},w)},_stopFade:function(o){var c=this,f=c._soundById(o);return f&&f._interval&&(c._webAudio&&f._node.gain.cancelScheduledValues(t.ctx.currentTime),clearInterval(f._interval),f._interval=null,c.volume(f._fadeTo,o),f._fadeTo=null,c._emit("fade",o)),c},loop:function(){var o=this,c=arguments,f,m,_;if(c.length===0)return o._loop;if(c.length===1)if(typeof c[0]=="boolean")f=c[0],o._loop=f;else return _=o._soundById(parseInt(c[0],10)),_?_._loop:!1;else c.length===2&&(f=c[0],m=parseInt(c[1],10));for(var g=o._getSoundIds(m),d=0;d<g.length;d++)_=o._soundById(g[d]),_&&(_._loop=f,o._webAudio&&_._node&&_._node.bufferSource&&(_._node.bufferSource.loop=f,f&&(_._node.bufferSource.loopStart=_._start||0,_._node.bufferSource.loopEnd=_._stop,o.playing(g[d])&&(o.pause(g[d],!0),o.play(g[d],!0)))));return o},rate:function(){var o=this,c=arguments,f,m;if(c.length===0)m=o._sounds[0]._id;else if(c.length===1){var _=o._getSoundIds(),g=_.indexOf(c[0]);g>=0?m=parseInt(c[0],10):f=parseFloat(c[0])}else c.length===2&&(f=parseFloat(c[0]),m=parseInt(c[1],10));var d;if(typeof f=="number"){if(o._state!=="loaded"||o._playLock)return o._queue.push({event:"rate",action:function(){o.rate.apply(o,c)}}),o;typeof m>"u"&&(o._rate=f),m=o._getSoundIds(m);for(var x=0;x<m.length;x++)if(d=o._soundById(m[x]),d){o.playing(m[x])&&(d._rateSeek=o.seek(m[x]),d._playStart=o._webAudio?t.ctx.currentTime:d._playStart),d._rate=f,o._webAudio&&d._node&&d._node.bufferSource?d._node.bufferSource.playbackRate.setValueAtTime(f,t.ctx.currentTime):d._node&&(d._node.playbackRate=f);var v=o.seek(m[x]),y=(o._sprite[d._sprite][0]+o._sprite[d._sprite][1])/1e3-v,w=y*1e3/Math.abs(d._rate);(o._endTimers[m[x]]||!d._paused)&&(o._clearTimer(m[x]),o._endTimers[m[x]]=setTimeout(o._ended.bind(o,d),w)),o._emit("rate",d._id)}}else return d=o._soundById(m),d?d._rate:o._rate;return o},seek:function(){var o=this,c=arguments,f,m;if(c.length===0)o._sounds.length&&(m=o._sounds[0]._id);else if(c.length===1){var _=o._getSoundIds(),g=_.indexOf(c[0]);g>=0?m=parseInt(c[0],10):o._sounds.length&&(m=o._sounds[0]._id,f=parseFloat(c[0]))}else c.length===2&&(f=parseFloat(c[0]),m=parseInt(c[1],10));if(typeof m>"u")return 0;if(typeof f=="number"&&(o._state!=="loaded"||o._playLock))return o._queue.push({event:"seek",action:function(){o.seek.apply(o,c)}}),o;var d=o._soundById(m);if(d)if(typeof f=="number"&&f>=0){var x=o.playing(m);x&&o.pause(m,!0),d._seek=f,d._ended=!1,o._clearTimer(m),!o._webAudio&&d._node&&!isNaN(d._node.duration)&&(d._node.currentTime=f);var v=function(){x&&o.play(m,!0),o._emit("seek",m)};if(x&&!o._webAudio){var y=function(){o._playLock?setTimeout(y,0):v()};setTimeout(y,0)}else v()}else if(o._webAudio){var w=o.playing(m)?t.ctx.currentTime-d._playStart:0,T=d._rateSeek?d._rateSeek-d._seek:0;return d._seek+(T+w*Math.abs(d._rate))}else return d._node.currentTime;return o},playing:function(o){var c=this;if(typeof o=="number"){var f=c._soundById(o);return f?!f._paused:!1}for(var m=0;m<c._sounds.length;m++)if(!c._sounds[m]._paused)return!0;return!1},duration:function(o){var c=this,f=c._duration,m=c._soundById(o);return m&&(f=c._sprite[m._sprite][1]/1e3),f},state:function(){return this._state},unload:function(){for(var o=this,c=o._sounds,f=0;f<c.length;f++)c[f]._paused||o.stop(c[f]._id),o._webAudio||(o._clearSound(c[f]._node),c[f]._node.removeEventListener("error",c[f]._errorFn,!1),c[f]._node.removeEventListener(t._canPlayEvent,c[f]._loadFn,!1),c[f]._node.removeEventListener("ended",c[f]._endFn,!1),t._releaseHtml5Audio(c[f]._node)),delete c[f]._node,o._clearTimer(c[f]._id);var m=t._howls.indexOf(o);m>=0&&t._howls.splice(m,1);var _=!0;for(f=0;f<t._howls.length;f++)if(t._howls[f]._src===o._src||o._src.indexOf(t._howls[f]._src)>=0){_=!1;break}return s&&_&&delete s[o._src],t.noAudio=!1,o._state="unloaded",o._sounds=[],o=null,null},on:function(o,c,f,m){var _=this,g=_["_on"+o];return typeof c=="function"&&g.push(m?{id:f,fn:c,once:m}:{id:f,fn:c}),_},off:function(o,c,f){var m=this,_=m["_on"+o],g=0;if(typeof c=="number"&&(f=c,c=null),c||f)for(g=0;g<_.length;g++){var d=f===_[g].id;if(c===_[g].fn&&d||!c&&d){_.splice(g,1);break}}else if(o)m["_on"+o]=[];else{var x=Object.keys(m);for(g=0;g<x.length;g++)x[g].indexOf("_on")===0&&Array.isArray(m[x[g]])&&(m[x[g]]=[])}return m},once:function(o,c,f){var m=this;return m.on(o,c,f,1),m},_emit:function(o,c,f){for(var m=this,_=m["_on"+o],g=_.length-1;g>=0;g--)(!_[g].id||_[g].id===c||o==="load")&&(setTimeout((function(d){d.call(this,c,f)}).bind(m,_[g].fn),0),_[g].once&&m.off(o,_[g].fn,_[g].id));return m._loadQueue(o),m},_loadQueue:function(o){var c=this;if(c._queue.length>0){var f=c._queue[0];f.event===o&&(c._queue.shift(),c._loadQueue()),o||f.action()}return c},_ended:function(o){var c=this,f=o._sprite;if(!c._webAudio&&o._node&&!o._node.paused&&!o._node.ended&&o._node.currentTime<o._stop)return setTimeout(c._ended.bind(c,o),100),c;var m=!!(o._loop||c._sprite[f][2]);if(c._emit("end",o._id),!c._webAudio&&m&&c.stop(o._id,!0).play(o._id),c._webAudio&&m){c._emit("play",o._id),o._seek=o._start||0,o._rateSeek=0,o._playStart=t.ctx.currentTime;var _=(o._stop-o._start)*1e3/Math.abs(o._rate);c._endTimers[o._id]=setTimeout(c._ended.bind(c,o),_)}return c._webAudio&&!m&&(o._paused=!0,o._ended=!0,o._seek=o._start||0,o._rateSeek=0,c._clearTimer(o._id),c._cleanBuffer(o._node),t._autoSuspend()),!c._webAudio&&!m&&c.stop(o._id,!0),c},_clearTimer:function(o){var c=this;if(c._endTimers[o]){if(typeof c._endTimers[o]!="function")clearTimeout(c._endTimers[o]);else{var f=c._soundById(o);f&&f._node&&f._node.removeEventListener("ended",c._endTimers[o],!1)}delete c._endTimers[o]}return c},_soundById:function(o){for(var c=this,f=0;f<c._sounds.length;f++)if(o===c._sounds[f]._id)return c._sounds[f];return null},_inactiveSound:function(){var o=this;o._drain();for(var c=0;c<o._sounds.length;c++)if(o._sounds[c]._ended)return o._sounds[c].reset();return new a(o)},_drain:function(){var o=this,c=o._pool,f=0,m=0;if(!(o._sounds.length<c)){for(m=0;m<o._sounds.length;m++)o._sounds[m]._ended&&f++;for(m=o._sounds.length-1;m>=0;m--){if(f<=c)return;o._sounds[m]._ended&&(o._webAudio&&o._sounds[m]._node&&o._sounds[m]._node.disconnect(0),o._sounds.splice(m,1),f--)}}},_getSoundIds:function(o){var c=this;if(typeof o>"u"){for(var f=[],m=0;m<c._sounds.length;m++)f.push(c._sounds[m]._id);return f}else return[o]},_refreshBuffer:function(o){var c=this;return o._node.bufferSource=t.ctx.createBufferSource(),o._node.bufferSource.buffer=s[c._src],o._panner?o._node.bufferSource.connect(o._panner):o._node.bufferSource.connect(o._node),o._node.bufferSource.loop=o._loop,o._loop&&(o._node.bufferSource.loopStart=o._start||0,o._node.bufferSource.loopEnd=o._stop||0),o._node.bufferSource.playbackRate.setValueAtTime(o._rate,t.ctx.currentTime),c},_cleanBuffer:function(o){var c=this,f=t._navigator&&t._navigator.vendor.indexOf("Apple")>=0;if(!o.bufferSource)return c;if(t._scratchBuffer&&o.bufferSource&&(o.bufferSource.onended=null,o.bufferSource.disconnect(0),f))try{o.bufferSource.buffer=t._scratchBuffer}catch{}return o.bufferSource=null,c},_clearSound:function(o){var c=/MSIE |Trident\//.test(t._navigator&&t._navigator.userAgent);c||(o.src="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")}};var a=function(o){this._parent=o,this.init()};a.prototype={init:function(){var o=this,c=o._parent;return o._muted=c._muted,o._loop=c._loop,o._volume=c._volume,o._rate=c._rate,o._seek=0,o._paused=!0,o._ended=!0,o._sprite="__default",o._id=++t._counter,c._sounds.push(o),o.create(),o},create:function(){var o=this,c=o._parent,f=t._muted||o._muted||o._parent._muted?0:o._volume;return c._webAudio?(o._node=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),o._node.gain.setValueAtTime(f,t.ctx.currentTime),o._node.paused=!0,o._node.connect(t.masterGain)):t.noAudio||(o._node=t._obtainHtml5Audio(),o._errorFn=o._errorListener.bind(o),o._node.addEventListener("error",o._errorFn,!1),o._loadFn=o._loadListener.bind(o),o._node.addEventListener(t._canPlayEvent,o._loadFn,!1),o._endFn=o._endListener.bind(o),o._node.addEventListener("ended",o._endFn,!1),o._node.src=c._src,o._node.preload=c._preload===!0?"auto":c._preload,o._node.volume=f*t.volume(),o._node.load()),o},reset:function(){var o=this,c=o._parent;return o._muted=c._muted,o._loop=c._loop,o._volume=c._volume,o._rate=c._rate,o._seek=0,o._rateSeek=0,o._paused=!0,o._ended=!0,o._sprite="__default",o._id=++t._counter,o},_errorListener:function(){var o=this;o._parent._emit("loaderror",o._id,o._node.error?o._node.error.code:0),o._node.removeEventListener("error",o._errorFn,!1)},_loadListener:function(){var o=this,c=o._parent;c._duration=Math.ceil(o._node.duration*10)/10,Object.keys(c._sprite).length===0&&(c._sprite={__default:[0,c._duration*1e3]}),c._state!=="loaded"&&(c._state="loaded",c._emit("load"),c._loadQueue()),o._node.removeEventListener(t._canPlayEvent,o._loadFn,!1)},_endListener:function(){var o=this,c=o._parent;c._duration===1/0&&(c._duration=Math.ceil(o._node.duration*10)/10,c._sprite.__default[1]===1/0&&(c._sprite.__default[1]=c._duration*1e3),c._ended(o)),o._node.removeEventListener("ended",o._endFn,!1)}};var s={},r=function(o){var c=o._src;if(s[c]){o._duration=s[c].duration,h(o);return}if(/^data:[^;]+;base64,/.test(c)){for(var f=atob(c.split(",")[1]),m=new Uint8Array(f.length),_=0;_<f.length;++_)m[_]=f.charCodeAt(_);u(m.buffer,o)}else{var g=new XMLHttpRequest;g.open(o._xhr.method,c,!0),g.withCredentials=o._xhr.withCredentials,g.responseType="arraybuffer",o._xhr.headers&&Object.keys(o._xhr.headers).forEach(function(d){g.setRequestHeader(d,o._xhr.headers[d])}),g.onload=function(){var d=(g.status+"")[0];if(d!=="0"&&d!=="2"&&d!=="3"){o._emit("loaderror",null,"Failed loading audio file with status: "+g.status+".");return}u(g.response,o)},g.onerror=function(){o._webAudio&&(o._html5=!0,o._webAudio=!1,o._sounds=[],delete s[c],o.load())},l(g)}},l=function(o){try{o.send()}catch{o.onerror()}},u=function(o,c){var f=function(){c._emit("loaderror",null,"Decoding audio data failed.")},m=function(_){_&&c._sounds.length>0?(s[c._src]=_,h(c,_)):f()};typeof Promise<"u"&&t.ctx.decodeAudioData.length===1?t.ctx.decodeAudioData(o).then(m).catch(f):t.ctx.decodeAudioData(o,m,f)},h=function(o,c){c&&!o._duration&&(o._duration=c.duration),Object.keys(o._sprite).length===0&&(o._sprite={__default:[0,o._duration*1e3]}),o._state!=="loaded"&&(o._state="loaded",o._emit("load"),o._loadQueue())},p=function(){if(t.usingWebAudio){try{typeof AudioContext<"u"?t.ctx=new AudioContext:typeof webkitAudioContext<"u"?t.ctx=new webkitAudioContext:t.usingWebAudio=!1}catch{t.usingWebAudio=!1}t.ctx||(t.usingWebAudio=!1);var o=/iP(hone|od|ad)/.test(t._navigator&&t._navigator.platform),c=t._navigator&&t._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),f=c?parseInt(c[1],10):null;if(o&&f&&f<9){var m=/safari/.test(t._navigator&&t._navigator.userAgent.toLowerCase());t._navigator&&!m&&(t.usingWebAudio=!1)}t.usingWebAudio&&(t.masterGain=typeof t.ctx.createGain>"u"?t.ctx.createGainNode():t.ctx.createGain(),t.masterGain.gain.setValueAtTime(t._muted?0:t._volume,t.ctx.currentTime),t.masterGain.connect(t.ctx.destination)),t._setup()}};n.Howler=t,n.Howl=i,typeof fo<"u"?(fo.HowlerGlobal=e,fo.Howler=t,fo.Howl=i,fo.Sound=a):typeof window<"u"&&(window.HowlerGlobal=e,window.Howler=t,window.Howl=i,window.Sound=a)})();/*!
 *  Spatial Plugin - Adds support for stereo and 3D audio where Web Audio is supported.
 *  
 *  howler.js v2.2.4
 *  howlerjs.com
 *
 *  (c) 2013-2020, James Simpson of GoldFire Studios
 *  goldfirestudios.com
 *
 *  MIT License
 */(function(){HowlerGlobal.prototype._pos=[0,0,0],HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0],HowlerGlobal.prototype.stereo=function(t){var i=this;if(!i.ctx||!i.ctx.listener)return i;for(var a=i._howls.length-1;a>=0;a--)i._howls[a].stereo(t);return i},HowlerGlobal.prototype.pos=function(t,i,a){var s=this;if(!s.ctx||!s.ctx.listener)return s;if(i=typeof i!="number"?s._pos[1]:i,a=typeof a!="number"?s._pos[2]:a,typeof t=="number")s._pos=[t,i,a],typeof s.ctx.listener.positionX<"u"?(s.ctx.listener.positionX.setTargetAtTime(s._pos[0],Howler.ctx.currentTime,.1),s.ctx.listener.positionY.setTargetAtTime(s._pos[1],Howler.ctx.currentTime,.1),s.ctx.listener.positionZ.setTargetAtTime(s._pos[2],Howler.ctx.currentTime,.1)):s.ctx.listener.setPosition(s._pos[0],s._pos[1],s._pos[2]);else return s._pos;return s},HowlerGlobal.prototype.orientation=function(t,i,a,s,r,l){var u=this;if(!u.ctx||!u.ctx.listener)return u;var h=u._orientation;if(i=typeof i!="number"?h[1]:i,a=typeof a!="number"?h[2]:a,s=typeof s!="number"?h[3]:s,r=typeof r!="number"?h[4]:r,l=typeof l!="number"?h[5]:l,typeof t=="number")u._orientation=[t,i,a,s,r,l],typeof u.ctx.listener.forwardX<"u"?(u.ctx.listener.forwardX.setTargetAtTime(t,Howler.ctx.currentTime,.1),u.ctx.listener.forwardY.setTargetAtTime(i,Howler.ctx.currentTime,.1),u.ctx.listener.forwardZ.setTargetAtTime(a,Howler.ctx.currentTime,.1),u.ctx.listener.upX.setTargetAtTime(s,Howler.ctx.currentTime,.1),u.ctx.listener.upY.setTargetAtTime(r,Howler.ctx.currentTime,.1),u.ctx.listener.upZ.setTargetAtTime(l,Howler.ctx.currentTime,.1)):u.ctx.listener.setOrientation(t,i,a,s,r,l);else return h;return u},Howl.prototype.init=function(t){return function(i){var a=this;return a._orientation=i.orientation||[1,0,0],a._stereo=i.stereo||null,a._pos=i.pos||null,a._pannerAttr={coneInnerAngle:typeof i.coneInnerAngle<"u"?i.coneInnerAngle:360,coneOuterAngle:typeof i.coneOuterAngle<"u"?i.coneOuterAngle:360,coneOuterGain:typeof i.coneOuterGain<"u"?i.coneOuterGain:0,distanceModel:typeof i.distanceModel<"u"?i.distanceModel:"inverse",maxDistance:typeof i.maxDistance<"u"?i.maxDistance:1e4,panningModel:typeof i.panningModel<"u"?i.panningModel:"HRTF",refDistance:typeof i.refDistance<"u"?i.refDistance:1,rolloffFactor:typeof i.rolloffFactor<"u"?i.rolloffFactor:1},a._onstereo=i.onstereo?[{fn:i.onstereo}]:[],a._onpos=i.onpos?[{fn:i.onpos}]:[],a._onorientation=i.onorientation?[{fn:i.onorientation}]:[],t.call(this,i)}}(Howl.prototype.init),Howl.prototype.stereo=function(t,i){var a=this;if(!a._webAudio)return a;if(a._state!=="loaded")return a._queue.push({event:"stereo",action:function(){a.stereo(t,i)}}),a;var s=typeof Howler.ctx.createStereoPanner>"u"?"spatial":"stereo";if(typeof i>"u")if(typeof t=="number")a._stereo=t,a._pos=[t,0,0];else return a._stereo;for(var r=a._getSoundIds(i),l=0;l<r.length;l++){var u=a._soundById(r[l]);if(u)if(typeof t=="number")u._stereo=t,u._pos=[t,0,0],u._node&&(u._pannerAttr.panningModel="equalpower",(!u._panner||!u._panner.pan)&&e(u,s),s==="spatial"?typeof u._panner.positionX<"u"?(u._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),u._panner.positionY.setValueAtTime(0,Howler.ctx.currentTime),u._panner.positionZ.setValueAtTime(0,Howler.ctx.currentTime)):u._panner.setPosition(t,0,0):u._panner.pan.setValueAtTime(t,Howler.ctx.currentTime)),a._emit("stereo",u._id);else return u._stereo}return a},Howl.prototype.pos=function(t,i,a,s){var r=this;if(!r._webAudio)return r;if(r._state!=="loaded")return r._queue.push({event:"pos",action:function(){r.pos(t,i,a,s)}}),r;if(i=typeof i!="number"?0:i,a=typeof a!="number"?-.5:a,typeof s>"u")if(typeof t=="number")r._pos=[t,i,a];else return r._pos;for(var l=r._getSoundIds(s),u=0;u<l.length;u++){var h=r._soundById(l[u]);if(h)if(typeof t=="number")h._pos=[t,i,a],h._node&&((!h._panner||h._panner.pan)&&e(h,"spatial"),typeof h._panner.positionX<"u"?(h._panner.positionX.setValueAtTime(t,Howler.ctx.currentTime),h._panner.positionY.setValueAtTime(i,Howler.ctx.currentTime),h._panner.positionZ.setValueAtTime(a,Howler.ctx.currentTime)):h._panner.setPosition(t,i,a)),r._emit("pos",h._id);else return h._pos}return r},Howl.prototype.orientation=function(t,i,a,s){var r=this;if(!r._webAudio)return r;if(r._state!=="loaded")return r._queue.push({event:"orientation",action:function(){r.orientation(t,i,a,s)}}),r;if(i=typeof i!="number"?r._orientation[1]:i,a=typeof a!="number"?r._orientation[2]:a,typeof s>"u")if(typeof t=="number")r._orientation=[t,i,a];else return r._orientation;for(var l=r._getSoundIds(s),u=0;u<l.length;u++){var h=r._soundById(l[u]);if(h)if(typeof t=="number")h._orientation=[t,i,a],h._node&&(h._panner||(h._pos||(h._pos=r._pos||[0,0,-.5]),e(h,"spatial")),typeof h._panner.orientationX<"u"?(h._panner.orientationX.setValueAtTime(t,Howler.ctx.currentTime),h._panner.orientationY.setValueAtTime(i,Howler.ctx.currentTime),h._panner.orientationZ.setValueAtTime(a,Howler.ctx.currentTime)):h._panner.setOrientation(t,i,a)),r._emit("orientation",h._id);else return h._orientation}return r},Howl.prototype.pannerAttr=function(){var t=this,i=arguments,a,s,r;if(!t._webAudio)return t;if(i.length===0)return t._pannerAttr;if(i.length===1)if(typeof i[0]=="object")a=i[0],typeof s>"u"&&(a.pannerAttr||(a.pannerAttr={coneInnerAngle:a.coneInnerAngle,coneOuterAngle:a.coneOuterAngle,coneOuterGain:a.coneOuterGain,distanceModel:a.distanceModel,maxDistance:a.maxDistance,refDistance:a.refDistance,rolloffFactor:a.rolloffFactor,panningModel:a.panningModel}),t._pannerAttr={coneInnerAngle:typeof a.pannerAttr.coneInnerAngle<"u"?a.pannerAttr.coneInnerAngle:t._coneInnerAngle,coneOuterAngle:typeof a.pannerAttr.coneOuterAngle<"u"?a.pannerAttr.coneOuterAngle:t._coneOuterAngle,coneOuterGain:typeof a.pannerAttr.coneOuterGain<"u"?a.pannerAttr.coneOuterGain:t._coneOuterGain,distanceModel:typeof a.pannerAttr.distanceModel<"u"?a.pannerAttr.distanceModel:t._distanceModel,maxDistance:typeof a.pannerAttr.maxDistance<"u"?a.pannerAttr.maxDistance:t._maxDistance,refDistance:typeof a.pannerAttr.refDistance<"u"?a.pannerAttr.refDistance:t._refDistance,rolloffFactor:typeof a.pannerAttr.rolloffFactor<"u"?a.pannerAttr.rolloffFactor:t._rolloffFactor,panningModel:typeof a.pannerAttr.panningModel<"u"?a.pannerAttr.panningModel:t._panningModel});else return r=t._soundById(parseInt(i[0],10)),r?r._pannerAttr:t._pannerAttr;else i.length===2&&(a=i[0],s=parseInt(i[1],10));for(var l=t._getSoundIds(s),u=0;u<l.length;u++)if(r=t._soundById(l[u]),r){var h=r._pannerAttr;h={coneInnerAngle:typeof a.coneInnerAngle<"u"?a.coneInnerAngle:h.coneInnerAngle,coneOuterAngle:typeof a.coneOuterAngle<"u"?a.coneOuterAngle:h.coneOuterAngle,coneOuterGain:typeof a.coneOuterGain<"u"?a.coneOuterGain:h.coneOuterGain,distanceModel:typeof a.distanceModel<"u"?a.distanceModel:h.distanceModel,maxDistance:typeof a.maxDistance<"u"?a.maxDistance:h.maxDistance,refDistance:typeof a.refDistance<"u"?a.refDistance:h.refDistance,rolloffFactor:typeof a.rolloffFactor<"u"?a.rolloffFactor:h.rolloffFactor,panningModel:typeof a.panningModel<"u"?a.panningModel:h.panningModel};var p=r._panner;p||(r._pos||(r._pos=t._pos||[0,0,-.5]),e(r,"spatial"),p=r._panner),p.coneInnerAngle=h.coneInnerAngle,p.coneOuterAngle=h.coneOuterAngle,p.coneOuterGain=h.coneOuterGain,p.distanceModel=h.distanceModel,p.maxDistance=h.maxDistance,p.refDistance=h.refDistance,p.rolloffFactor=h.rolloffFactor,p.panningModel=h.panningModel}return t},Sound.prototype.init=function(t){return function(){var i=this,a=i._parent;i._orientation=a._orientation,i._stereo=a._stereo,i._pos=a._pos,i._pannerAttr=a._pannerAttr,t.call(this),i._stereo?a.stereo(i._stereo):i._pos&&a.pos(i._pos[0],i._pos[1],i._pos[2],i._id)}}(Sound.prototype.init),Sound.prototype.reset=function(t){return function(){var i=this,a=i._parent;return i._orientation=a._orientation,i._stereo=a._stereo,i._pos=a._pos,i._pannerAttr=a._pannerAttr,i._stereo?a.stereo(i._stereo):i._pos?a.pos(i._pos[0],i._pos[1],i._pos[2],i._id):i._panner&&(i._panner.disconnect(0),i._panner=void 0,a._refreshBuffer(i)),t.call(this)}}(Sound.prototype.reset);var e=function(t,i){i=i||"spatial",i==="spatial"?(t._panner=Howler.ctx.createPanner(),t._panner.coneInnerAngle=t._pannerAttr.coneInnerAngle,t._panner.coneOuterAngle=t._pannerAttr.coneOuterAngle,t._panner.coneOuterGain=t._pannerAttr.coneOuterGain,t._panner.distanceModel=t._pannerAttr.distanceModel,t._panner.maxDistance=t._pannerAttr.maxDistance,t._panner.refDistance=t._pannerAttr.refDistance,t._panner.rolloffFactor=t._pannerAttr.rolloffFactor,t._panner.panningModel=t._pannerAttr.panningModel,typeof t._panner.positionX<"u"?(t._panner.positionX.setValueAtTime(t._pos[0],Howler.ctx.currentTime),t._panner.positionY.setValueAtTime(t._pos[1],Howler.ctx.currentTime),t._panner.positionZ.setValueAtTime(t._pos[2],Howler.ctx.currentTime)):t._panner.setPosition(t._pos[0],t._pos[1],t._pos[2]),typeof t._panner.orientationX<"u"?(t._panner.orientationX.setValueAtTime(t._orientation[0],Howler.ctx.currentTime),t._panner.orientationY.setValueAtTime(t._orientation[1],Howler.ctx.currentTime),t._panner.orientationZ.setValueAtTime(t._orientation[2],Howler.ctx.currentTime)):t._panner.setOrientation(t._orientation[0],t._orientation[1],t._orientation[2])):(t._panner=Howler.ctx.createStereoPanner(),t._panner.pan.setValueAtTime(t._stereo,Howler.ctx.currentTime)),t._panner.connect(t._node),t._paused||t._parent.pause(t._id,!0).play(t._id,!0)}})()})(fr);const xs=class xs{constructor(){P(this,"sounds",new Map);P(this,"activeBgm",null);P(this,"activeAmbience",null);P(this,"currentBgmId",null);P(this,"listenerPos",new N);P(this,"listenerDir",new N);P(this,"listenerUp",new N);fr.Howler.volume(.5)}static getInstance(){return xs.instance||(xs.instance=new xs),xs.instance}load(e,t){if(this.sounds.has(e))return;const i=new fr.Howl({src:t.src,loop:t.loop??!1,volume:t.volume??1,html5:!t.spatial});this.sounds.set(e,i)}playSfx(e,t,i=1){const a=this.sounds.get(e);if(!a)return;const s=a.play();a.volume(i,s),t&&(a.pos(t.x,t.y,t.z,s),a.pannerAttr({panningModel:"HRTF",refDistance:5,rolloffFactor:1,distanceModel:"exponential"},s))}playBgm(e,t=2e3){if(this.currentBgmId===e)return;const i=this.sounds.get(e);if(i){if(this.activeBgm){const a=this.activeBgm;a.fade(a.volume(),0,t),setTimeout(()=>a.stop(),t)}this.activeBgm=i,this.currentBgmId=e,i.volume(0),i.play(),i.fade(0,.4,t)}}playAmbience(e,t=3e3){const i=this.sounds.get(e);if(!(!i||this.activeAmbience===i)){if(this.activeAmbience){const a=this.activeAmbience;a.fade(a.volume(),0,t),setTimeout(()=>a.stop(),t)}this.activeAmbience=i,i.volume(0),i.play(),i.fade(0,.3,t)}}updateListener(e,t){this.listenerPos.copy(e),this.listenerDir.set(0,0,-1).applyQuaternion(t),this.listenerUp.set(0,1,0).applyQuaternion(t),fr.Howler.pos(this.listenerPos.x,this.listenerPos.y,this.listenerPos.z),fr.Howler.orientation(this.listenerDir.x,this.listenerDir.y,this.listenerDir.z,this.listenerUp.x,this.listenerUp.y,this.listenerUp.z)}setMasterVolume(e){fr.Howler.volume(Math.max(0,Math.min(1,e)))}};P(xs,"instance");let xp=xs;const vn=xp.getInstance();class Px{constructor(e){P(this,"object");P(this,"velocity",new N);P(this,"desired",new N);P(this,"stamina",100);P(this,"maxStamina",100);P(this,"focus",100);P(this,"maxFocus",100);P(this,"resonance");P(this,"animator");P(this,"walkSpeed",8);P(this,"runSpeed",16);P(this,"jumpForce",15);P(this,"gravity",-30);P(this,"isGrounded",!1);P(this,"stepTimer",0);P(this,"scene");this.scene=e,this.resonance=new wC,this.animator=new CC,this.object=new Un,this.object.add(this.animator.object),this.object.traverse(t=>{t instanceof We&&(t.castShadow=!0,t.receiveShadow=!0)}),this.object.position.set(0,1.5,10),this.scene.add(this.object)}update(e,t,i,a){const s=t.y<0&&this.stamina>0&&(t.x!==0||t.z!==0),r=t.y>0&&this.stamina>20&&this.isGrounded,l=a?a.isMouseDown(2)||a.isKeyPressed("KeyF"):!1;if(a&&a.consumePress("KeyQ")){const f=this.resonance.trigger(this.focus);f>0&&(this.focus-=f,vn.playSfx("sfx_resonance",this.object.position))}this.resonance.update(e),!s&&!r?this.stamina=Math.min(this.stamina+e*15,this.maxStamina):s&&(this.stamina=Math.max(0,this.stamina-e*25)),l&&this.focus>0?this.focus=Math.max(0,this.focus-e*30):this.focus=Math.min(this.focus+e*10,this.maxFocus);const u=s?this.runSpeed:this.walkSpeed,h=t.x!==0||t.z!==0,p=new N(Math.sin(i),0,Math.cos(i)),o=new N().crossVectors(p,new N(0,1,0)).normalize();this.desired.set(0,0,0),this.desired.addScaledVector(p,-t.z),this.desired.addScaledVector(o,t.x),this.desired.lengthSq()>0?(this.desired.normalize(),this.velocity.x=St.lerp(this.velocity.x,this.desired.x*u,e*6),this.velocity.z=St.lerp(this.velocity.z,this.desired.z*u,e*6)):(this.velocity.x=St.lerp(this.velocity.x,0,e*5),this.velocity.z=St.lerp(this.velocity.z,0,e*5)),this.velocity.y+=this.gravity*e;const c=Hm.getHeightAt(this.object.position.x,this.object.position.z);if(this.object.position.y<=c+1.4&&this.velocity.y<=0?(this.velocity.y=0,this.object.position.y=c+1.4,this.isGrounded=!0,r&&(this.velocity.y=this.jumpForce,this.stamina-=20,this.isGrounded=!1)):this.isGrounded=!1,this.object.position.addScaledVector(this.velocity,e),this.isGrounded?h?(this.animator.setState(s?"run":"walk",u),this.stepTimer+=e*(s?1.5:1),this.stepTimer>.4&&(this.stepTimer=0,vn.playSfx("sfx_footstep",this.object.position,.2+Math.random()*.1))):(this.animator.setState("idle",0),this.stepTimer=0):this.animator.setState("jump",u),this.animator.update(e),this.velocity.lengthSq()>.1){const f=this.object.position.clone().add(new N(this.velocity.x,0,this.velocity.z));this.object.lookAt(f)}aa(async()=>{const{eventBus:f}=await Promise.resolve().then(()=>Nr);return{eventBus:f}},void 0).then(({eventBus:f})=>{f.emit("player:stats",{stamina:this.stamina,focus:this.focus,maxStamina:this.maxStamina,maxFocus:this.maxFocus}),l&&this.focus>0&&f.emit("player:focus",{active:!0,intensity:this.focus/this.maxFocus})})}addFocus(e){this.focus=Math.min(this.focus+e,this.maxFocus)}}class Ix{constructor(e,t){P(this,"yaw",Math.PI);P(this,"pitch",-.3);P(this,"distance",14);P(this,"target",new N);P(this,"camera");P(this,"player");this.camera=e,this.player=t}update(e,t){const i=t.consumeMouseDelta(),a=.002;this.yaw-=i.x*a,this.pitch=St.clamp(this.pitch-i.y*a,-1.2,.2);const s=new N(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)).multiplyScalar(this.distance);this.target.copy(this.player.object.position);const r=this.target.clone().add(s);this.camera.position.lerp(r,1-Math.pow(.001,e)),this.camera.lookAt(this.target)}getYaw(){return this.yaw}}class zx{constructor(){P(this,"raycaster",new LT);P(this,"targets",new Map);P(this,"currentPrompt",null)}addTarget(e,t){this.targets.set(e.uuid,{...t,object:e})}removeTarget(e){this.targets.delete(e.uuid)}update(e,t){this.raycaster.setFromCamera(new Te(0,0),t);const i=Array.from(this.targets.values()).map(s=>s.object),a=this.raycaster.intersectObjects(i,!1);if(a.length>0){const s=a[0].object,r=this.targets.get(s.uuid);if(r&&a[0].distance<5){this.currentPrompt!==r.prompt&&(this.currentPrompt=r.prompt,aa(async()=>{const{eventBus:l}=await Promise.resolve().then(()=>Nr);return{eventBus:l}},void 0).then(({eventBus:l})=>{l.emit("interaction:prompt",{text:r.prompt})})),e.consumePress("KeyE")&&(r.onActivate(),aa(async()=>{const{eventBus:l}=await Promise.resolve().then(()=>Nr);return{eventBus:l}},void 0).then(({eventBus:l})=>{l.emit("interaction:clear",void 0)}),this.currentPrompt=null);return}}this.currentPrompt&&(aa(async()=>{const{eventBus:s}=await Promise.resolve().then(()=>Nr);return{eventBus:s}},void 0).then(({eventBus:s})=>{s.emit("interaction:clear",void 0)}),this.currentPrompt=null)}}class RC{static async load(e){try{const i=await fetch(`http://localhost:5001/api/game/quest/definition/${e}`);if(!i.ok)throw new Error(`Failed to fetch quest: ${i.statusText}`);return await i.json()}catch(t){throw console.error(`Failed to load quest: ${e}`,t),t}}}const _s=class _s{constructor(){P(this,"baseUrl","/api/game");P(this,"initialized",!1);P(this,"playerId",null);P(this,"socket",null);P(this,"socketConnected",!1);P(this,"lastPositionBroadcast",0);P(this,"minBroadcastInterval",100);P(this,"worldStatePoll",null)}static getInstance(){return _s.instance||(_s.instance=new _s),_s.instance}async initialize(){if(!this.initialized){console.log("[WorldStateService] Initializing connection to Consciousness Backend...");try{await this.ensurePlayerIdentity(),this.initialized=!0,console.log("[WorldStateService] Core services ready."),await this.refreshWorldState(),await this.syncPlayerQuests()}catch(e){console.error("[WorldStateService] Failed to initialize:",e),this.initialized=!1}}}connectSocket(e){if(this.socket&&this.socketConnected||!this.playerId)return;console.log(`[WorldStateService] Connecting realtime channel -> ${e}`);const t=e.includes("?")?`${e}&playerId=${this.playerId}`:`${e}?playerId=${this.playerId}`;this.socket=new WebSocket(t),this.socket.onopen=()=>{console.log("[WorldStateService] Realtime channel connected."),this.socketConnected=!0},this.socket.onclose=()=>{console.warn("[WorldStateService] Realtime channel disconnected."),this.socketConnected=!1,this.socket=null},this.socket.onerror=i=>{console.error("[WorldStateService] Realtime error:",i)},this.socket.onmessage=i=>{try{const a=JSON.parse(i.data);this.handleSocketMessage(a)}catch{console.warn("[WorldStateService] Failed to parse realtime payload:",i.data)}}}sendPlayerPosition(e){if(!this.socketConnected||!this.socket)return;const t=performance.now();t-this.lastPositionBroadcast<this.minBroadcastInterval||(this.socket.send(JSON.stringify({type:"player:move",payload:{x:e.x,y:e.y,z:e.z}})),this.lastPositionBroadcast=t)}handleSocketMessage(e){const t=e;switch(t.type){case"world:update":de.emit("world:update",t.payload),de.emit("spiral:memory",t.payload.memory),t.payload.consciousness&&de.emit("consciousness:update",t.payload.consciousness);break;case"quest:update":de.emit("quest:update",t.payload.state);break;case"quests:unlocked":de.emit("quests:unlocked",t.payload);break;case"quests:locked":de.emit("quests:locked",t.payload);break;case"player:joined":de.emit("player:joined",t.payload);break;case"player:moved":de.emit("player:moved",t.payload);break;case"player:left":de.emit("player:left",t.payload);break;case"player:identity":de.emit("player:identity",t.payload);break;case"sigil:dna":de.emit("sigil:dna",t.payload);break;case"spiral:memory":de.emit("spiral:memory",t.payload);break;case"consciousness:update":de.emit("consciousness:update",t.payload);break;case"ambient:event":de.emit("ambient:event",t.payload);break;case"ambient:event:resolved":de.emit("ambient:event:resolved",t.payload);break;case"world:scar_added":de.emit("world:scar_added",t.payload);break;default:console.warn("[WorldStateService] Unknown message type:",t.type)}}async saveQuestState(e){this.initialized||console.warn("[WorldStateService] Offline: quest state will be queued later.");const t={questId:e.id,state:e,timestamp:Date.now()};try{const i=await fetch(`${this.baseUrl}/quest/save`,{method:"POST",headers:{"Content-Type":"application/json","X-Player-Id":this.playerId??""},body:JSON.stringify(t)});if(!i.ok)throw new Error(`HTTP error! status: ${i.status}`);return console.log(`[WorldStateService] Quest '${e.id}' progress saved.`),this.syncPlayerQuests(),{success:!0}}catch(i){return console.error("[WorldStateService] Error saving quest state:",i),{success:!1,error:i.message}}}async getWorldState(){try{const e=await fetch(`${this.baseUrl}/world/state`,{headers:{"X-Player-Id":this.playerId??""}});if(!e.ok)throw new Error(`HTTP error! status: ${e.status}`);return{success:!0,data:await e.json()}}catch(e){return console.error("[WorldStateService] Error fetching world state:",e),{success:!1,error:e.message}}}async refreshWorldState(){const e=await this.getWorldState();e.success&&e.data&&(de.emit("world:update",e.data),de.emit("spiral:memory",e.data.memory),e.data.consciousness&&de.emit("consciousness:update",e.data.consciousness))}async syncPlayerQuests(){if(this.playerId)try{const e=await fetch(`${this.baseUrl}/player/quests`,{headers:{"X-Player-Id":this.playerId}});if(!e.ok)throw new Error(`HTTP error! status: ${e.status}`);const t=await e.json();de.emit("player:quests",t)}catch(e){console.error("[WorldStateService] Error syncing player quests:",e)}}async claimAmbientEvent(e){if(this.playerId)try{const t=await fetch(`${this.baseUrl}/ambient/claim`,{method:"POST",headers:{"Content-Type":"application/json","X-Player-Id":this.playerId},body:JSON.stringify({eventId:e})});if(!t.ok)throw new Error(`HTTP error! status: ${t.status}`);const i=await t.json();de.emit("ambient:reward",{instanceId:i.instanceId,title:i.title,reward:i.reward})}catch(t){console.error("[WorldStateService] Error claiming ambient event:",t)}}startWorldStatePolling(e=15e3){typeof window>"u"||this.worldStatePoll===null&&(this.worldStatePoll=window.setInterval(()=>{this.refreshWorldState()},e))}stopWorldStatePolling(){typeof window>"u"||this.worldStatePoll!==null&&(window.clearInterval(this.worldStatePoll),this.worldStatePoll=null)}async fetchNpcDialogue(e){try{const t=await fetch(`${this.baseUrl}/npc/${e}/dialogue`,{headers:{"X-Player-Id":this.playerId??""}});if(!t.ok)throw new Error(`HTTP error! status: ${t.status}`);return await t.json()}catch(t){return console.error("[WorldStateService] Error fetching NPC dialogue:",t),null}}async ensurePlayerIdentity(){if(this.playerId)return;if(typeof window<"u"){const i=localStorage.getItem("aion:playerId");if(i){this.playerId=i;return}}const t=await(await fetch(`${this.baseUrl}/player/bootstrap`,{method:"POST"})).json();this.playerId=t.playerId,typeof window<"u"&&localStorage.setItem("aion:playerId",this.playerId)}};P(_s,"instance");let Iu=_s;const gs=Iu.getInstance();class DC{constructor(){P(this,"state",null);P(this,"availableQuests",new Set(["tutorial","attunement_basic"]));P(this,"serverSnapshots",new Map);de.on("quests:unlocked",({quests:e})=>{e.forEach(t=>{this.availableQuests.add(t),console.log(`[QuestSystem] ✨ Quest unlocked: ${t}`)})}),de.on("quests:locked",({quests:e})=>{e.forEach(t=>{this.availableQuests.delete(t),console.log(`[QuestSystem] 🔒 Quest locked: ${t}`)})}),de.on("consciousness:update",e=>{this.updateConsciousnessObjectives(e)}),de.on("dialogue:action",e=>{console.log(`[QuestSystem] 🗣️ Dialogue action: ${e}`),this.advance(e)}),de.on("player:quests",({quests:e})=>{this.syncFromServer(e)}),de.on("player:moved",({position:e})=>{this.checkLocationObjectives(e)})}async load(e){try{this.state=await RC.load(e),this.applyServerSnapshot(e),this.broadcast()}catch(t){console.error(`[QuestSystem] Failed to load quest ${e}`,t)}}advance(e){if(!this.state)return;const t=this.state.objectives.find(i=>i.target===e);!t||t.required===void 0||(typeof t.current!="number"&&(t.current=0),!(t.current>=t.required)&&(t.current+=1,this.broadcast()))}updateConsciousnessObjectives(e){if(!this.state)return;let t=!1;this.state.objectives.forEach(i=>{if(i.consciousnessGoal){const a=this.getMetricValue(e,i.consciousnessGoal);i.consciousnessGoal.currentValue=a,a>=i.consciousnessGoal.threshold&&console.log(`[QuestSystem] 🎯 Consciousness objective "${i.id}" complete!`),t=!0}}),t&&this.broadcast()}getMetricValue(e,t){var i,a,s;switch(t.type){case"hologram":return((i=e.hologram)==null?void 0:i.fidelity)??0;case"sigil":return((a=e.sigilDNA)==null?void 0:a.integration)??0;case"memory":return((s=e.spiralMemory)==null?void 0:s.coherence)??0;case"kairos":return e.kairos.coherence??0;default:return 0}}checkLocationObjectives(e){this.state&&this.state.objectives.forEach(t=>{if(t.type==="movement"&&t.target){let i=!1;t.target==="north"&&e.z<-50&&(i=!0),t.target==="south"&&e.z>50&&(i=!0),t.target==="east"&&e.x>50&&(i=!0),t.target==="west"&&e.x<-50&&(i=!0),t.target==="monolith_valley"&&Math.abs(e.x)<20&&Math.abs(e.z)<20&&(i=!0),i&&this.advance(t.target)}})}broadcast(){if(!this.state)return;const e=JSON.parse(JSON.stringify(this.state));de.emit("quest:update",e),gs.saveQuestState(e)}getAvailableQuests(){return Array.from(this.availableQuests)}syncFromServer(e){let t=!1;e.forEach(i=>{var a;this.serverSnapshots.set(i.questId,i),i.status!=="locked"&&this.availableQuests.add(i.questId),((a=this.state)==null?void 0:a.id)===i.questId&&(t=this.applyServerSnapshot(i.questId)||t)}),t&&this.broadcast()}applyServerSnapshot(e){const t=this.serverSnapshots.get(e);return!t||!this.state||this.state.id!==e?!1:(Array.isArray(t.objectives)&&t.objectives.length>0&&t.objectives.forEach(i=>{var s;const a=(s=this.state)==null?void 0:s.objectives.find(r=>r.id===i.id);a&&(a.current=i.current??a.current??0,i.required!==void 0&&(a.required=i.required),i.target&&(a.target=i.target))}),t.completedAt&&(this.state.completedAt=new Date(t.completedAt).getTime()),!0)}}const wh=new DC;class Dc{constructor(e,t,i={}){P(this,"mesh");P(this,"dialogueId");P(this,"time",0);P(this,"pathRadius",12);P(this,"origin",new N(-8,1.3,-15));this.dialogueId=t;const a=new hn({color:i.bodyColor??4951693,roughness:.5}),s=new We(new Za(.6,.8,2.5,6),a);s.castShadow=!0;const r=new hn({color:i.headColor??16249044}),l=new We(new rf(.6,16,16),r);l.position.y=1.7,this.mesh=new Un,this.mesh.add(s),this.mesh.add(l),i.position&&this.origin.copy(i.position),this.mesh.position.copy(this.origin),this.pathRadius=i.orbitRadius??this.pathRadius,e.add(this.mesh)}update(e){if(this.pathRadius<=.01)return;this.time+=e*.5;const t=this.time;this.mesh.position.x=this.origin.x+Math.cos(t)*this.pathRadius,this.mesh.position.z=this.origin.z+Math.sin(t)*this.pathRadius,this.mesh.position.y=Math.sin(t*2)*.2+1.3,this.mesh.rotation.y=Math.PI+t}}class Bx{constructor(e,t){P(this,"mesh");P(this,"doorMesh");P(this,"isOpen",!1);P(this,"locked",!1);P(this,"lockedMessage","The gate hums shut.");this.mesh=new Un,this.mesh.position.copy(t);const i=new ha(2.2,3.2,.4),a=new hn({color:3355443}),s=new We(i,a);s.position.y=1.6,s.castShadow=!0,s.receiveShadow=!0,this.mesh.add(s);const r=new ha(2,3,.2),l=new hn({color:9127187});this.doorMesh=new We(r,l),this.doorMesh.position.set(0,1.5,0),this.doorMesh.castShadow=!0,this.doorMesh.receiveShadow=!0;const u=new Un;u.position.set(1,0,0),this.doorMesh.position.x=-1,u.add(this.doorMesh),u.position.set(1,0,.1),this.mesh.add(u),this.doorMesh=u,e.add(this.mesh)}toggle(){this.locked||(this.isOpen=!this.isOpen,this.isOpen?this.doorMesh.rotation.y=Math.PI/2:this.doorMesh.rotation.y=0)}get prompt(){return this.locked?this.lockedMessage:this.isOpen?"Close Door [E]":"Open Door [E]"}setLocked(e,t){this.locked=e,t&&(this.lockedMessage=t),e&&(this.isOpen=!1,this.doorMesh.rotation.y=0)}isLocked(){return this.locked}}class UC{constructor(e,t){P(this,"mesh");P(this,"time",0);P(this,"initialY");const i=new Qr(.3,.6,4),a=new hn({color:16766720,emissive:16755200,emissiveIntensity:.5,metalness:1,roughness:.2});this.mesh=new We(i,a),this.mesh.position.copy(t),this.initialY=t.y,this.mesh.castShadow=!0,e.add(this.mesh)}update(e){this.time+=e,this.mesh.rotation.y+=e,this.mesh.position.y=this.initialY+Math.sin(this.time*2)*.1}collect(){this.mesh.parent&&this.mesh.parent.remove(this.mesh)}}class Fx{constructor(e,t,i,a){P(this,"phase",.5);P(this,"targetPhase",.5);P(this,"coherence",1);P(this,"unsubWorld");P(this,"unsubSpiral");P(this,"unsubConsciousness");P(this,"lighting");P(this,"sky");P(this,"water");P(this,"ambience");this.lighting=e,this.sky=t,this.water=i,this.ambience=a,this.unsubWorld=de.on("world:update",s=>this.handleWorldUpdate(s)),this.unsubSpiral=de.on("spiral:memory",s=>this.handleSpiralMemory(s)),this.unsubConsciousness=de.on("consciousness:update",s=>this.handleConsciousness(s))}handleWorldUpdate(e){const t=e.cycle%24/24;this.targetPhase=t,this.coherence=e.memory.coherence,this.applyResonance(e.memory.coherence)}handleSpiralMemory(e){this.coherence=e.coherence,this.applyResonance(e.coherence)}handleConsciousness(e){var i;const t=e.kairos.phase==="inhale"?.1:.6;this.targetPhase=t,this.coherence=e.kairos.coherence,this.applyResonance(e.kairos.coherence),(i=e.hologram)!=null&&i.mood&&this.ambience.setMood(e.hologram.mood)}applyResonance(e){const t=St.clamp(e,0,1);this.water.setResonance(t),this.ambience.setEnergy(t)}update(e){this.phase=St.lerp(this.phase,this.targetPhase,e*.5),this.lighting.setCyclePhase(this.phase),this.lighting.setCoherence(this.coherence),this.sky.setCyclePhase(this.phase)}dispose(){var e,t,i;(e=this.unsubWorld)==null||e.call(this),(t=this.unsubSpiral)==null||t.call(this),(i=this.unsubConsciousness)==null||i.call(this)}}class LC{constructor(e,t){P(this,"scene");P(this,"spawnedMeshes",new Map);P(this,"interactor");this.scene=e,this.interactor=t}async spawn(e,t,i=new N(0,0,-5)){if(this.spawnedMeshes.has(e))return;console.log(`[HologramSpawner] 🧊 Spawning asset: ${t}`);let a=null;if(t.startsWith("procedural://")){const s=parseInt(t.split("/").pop()||"0");a=this.createProceduralMesh(s)}else{const{assetLibrary:s}=await aa(async()=>{const{assetLibrary:r}=await import("./AssetLibrary-BkxEHtCn.js");return{assetLibrary:r}},[]);a=await s.loadAsset(t)}if(a){const r=new Ja().setFromObject(a).getSize(new N),u=2/Math.max(r.x,r.y,r.z);a.scale.setScalar(u),a.position.copy(i),a.traverse(c=>{if(c.isMesh){const f=c;f.material=new hn({color:65535,emissive:17578,emissiveIntensity:.5,transparent:!0,opacity:.8,wireframe:!1,roughness:.2,metalness:.9})}}),this.scene.add(a),this.spawnedMeshes.set(e,a),this.interactor&&a.userData.interactionPrompt&&this.interactor.addTarget(a,{prompt:a.userData.interactionPrompt,onActivate:()=>{console.log(`[Hologram] Interacted with ${e}`),aa(async()=>{const{eventBus:c}=await Promise.resolve().then(()=>Nr);return{eventBus:c}},void 0).then(({eventBus:c})=>{c.emit("ambient:event",{id:`interact_${e}`,title:"Artifact Resonance",description:a.userData.interactionEffect||"The object hums with energy.",instanceId:`interact_${e}_${Date.now()}`,expiresAt:Date.now()+3e3})})}}),a.scale.setScalar(0);const h=u;let p=0;const o=()=>{if(p>=1)return;p+=.02;const c=St.lerp(0,h,-Math.pow(2,-10*p)+1);a.scale.setScalar(c),requestAnimationFrame(o)};o()}else console.warn(`[HologramSpawner] Failed to load asset ${t}`)}clear(){this.spawnedMeshes.forEach(e=>{this.scene.remove(e)}),this.spawnedMeshes.clear()}createProceduralMesh(e){const t=new Un,i=()=>{const c=Math.sin(e++)*1e4;return c-Math.floor(c)},a=Math.floor(i()*3);let s;a===0?s=new bl(1,0):a===1?s=new Ml(1,0):s=new Im(1,0);const r=new ye().setHSL(i(),.8,.5),l=new hn({color:r,emissive:r,emissiveIntensity:.5+i()*.5,roughness:.2,metalness:.8,wireframe:i()>.8}),u=new We(s,l),h=new bl(.5,1),p=new oo({color:16777215,wireframe:!0}),o=new We(h,p);return u.add(o),t.add(u),t}}const Hx={SOLAR_BLOOM:{sky:{top:16773569,horizon:16751202,bottom:4465169,intensity:.9},lighting:{sunColor:16761208,hemiColor:16767144,intensity:1.2},water:16752747,fog:{color:16764841,density:.0045},ambience:"dawn"},ABYSSAL_GLITCH:{sky:{top:2241365,horizon:1118515,bottom:328202,intensity:.9},lighting:{sunColor:5595647,hemiColor:3420774,intensity:.6},water:1844544,fog:{color:725025,density:.01},ambience:"night"},AURORA_CRADLE:{sky:{top:13238248,horizon:8050687,bottom:1707823,intensity:.85},lighting:{sunColor:13760511,hemiColor:9043945,intensity:1.3},water:8317183,fog:{color:7262719,density:.0035},ambience:"storm"},CRYSTAL_STILLNESS:{sky:{top:8964351,horizon:15916711,bottom:1707823,intensity:.6},lighting:{sunColor:16311746,hemiColor:10145500,intensity:1},water:3832789,fog:{color:12572927,density:.003},ambience:"serene"}};class Gx{constructor(e,t,i,a,s,r){P(this,"unsubscribe");P(this,"scene");P(this,"sky");P(this,"lighting");P(this,"water");P(this,"ambience");P(this,"spawner");P(this,"lastSnapshot",null);this.scene=e,this.sky=t,this.lighting=i,this.water=a,this.ambience=s,this.spawner=new LC(e,r),this.unsubscribe=de.on("consciousness:update",l=>{this.lastSnapshot=l,this.applySnapshot(l)}),de.on("visual:profile:update",l=>{console.log("[HologramFX] 🎨 Visual profile update received:",l.regionId),this.loadVisualProfile(l.regionId)}),de.on("player:focus",({active:l,intensity:u})=>{l?this.scene.fog instanceof $o&&(this.scene.fog.color.setHex(11141375),this.scene.fog.density=.02*u):this.lastSnapshot&&this.applySnapshot(this.lastSnapshot)}),this.loadVisualProfile("sanctuary_hub")}renderScar(e,t,i){const a=new N(e.x,e.y,e.z),s=new Bs(.5*i,.5*i);let r=16777215;switch(t){case"chrome_bleed":r=65535;break;case"abyssal_burn":r=2228224;break;case"sigil_etch":r=16766720;break}const l=new oo({color:r,side:_i,transparent:!0,opacity:.8,blending:Ru}),u=new We(s,l);u.position.copy(a),u.lookAt(new N(0,10,0)),this.scene.add(u),this.spawnImpactParticles(a,r)}spawnImpactParticles(e,t){const a=new Xt,s=[];for(let p=0;p<5;p++)s.push(e.x+(Math.random()-.5)*.5,e.y+(Math.random()-.5)*.5,e.z+(Math.random()-.5)*.5);a.setAttribute("position",new pt(s,3));const r=new sf({color:t,size:.1,transparent:!0}),l=new Om(a,r);this.scene.add(l);let u=1;const h=()=>{u-=.02,r.opacity=u,u>0?requestAnimationFrame(h):(this.scene.remove(l),a.dispose(),r.dispose())};h()}dispose(){var e;(e=this.unsubscribe)==null||e.call(this)}async loadVisualProfile(e){var t,i,a;try{const s=await fetch(`/api/game/visual-profile/${e}`);if(!s.ok)return;const r=await s.json();(t=r.assets)!=null&&t.skybox?this.sky.setTexture(r.assets.skybox.url,!1):(i=r.assets)!=null&&i.video_skybox&&this.sky.setTexture(r.assets.video_skybox.url,!0),(a=r.assets)!=null&&a.mesh&&this.spawner.spawn(r.assets.mesh.id,r.assets.mesh.url),r.ambientPalette}catch(s){console.warn("[HologramFX] Failed to load visual profile:",s)}}applySnapshot(e){var a;const t=((a=e.hologram)==null?void 0:a.mode)??"CRYSTAL_STILLNESS",i=Hx[t]??Hx.CRYSTAL_STILLNESS;this.sky.setMoodColors(i.sky.top,i.sky.horizon,i.sky.bottom,i.sky.intensity),this.lighting.setMoodLighting(i.lighting),this.water.setMoodColor(i.water),this.ambience.setMood(i.ambience),this.scene.fog?this.scene.fog instanceof $o&&(this.scene.fog.color.set(i.fog.color),this.scene.fog.density=St.lerp(this.scene.fog.density,i.fog.density,.6)):this.scene.fog=new $o(i.fog.color,i.fog.density)}}class Vx extends Un{constructor(t,i){super();P(this,"mesh");P(this,"targetPosition");P(this,"playerId");this.playerId=t,this.position.set(i.x,i.y,i.z),this.targetPosition=this.position.clone();const a=new Pm(.5,1.6,4,8),s=new hn({color:65535,roughness:.3,metalness:.5,transparent:!0,opacity:.8});this.mesh=new We(a,s),this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.position.y=.8,this.add(this.mesh)}updatePosition(t){this.targetPosition.set(t.x,t.y,t.z)}update(t){const i=Math.min(t*10,1);this.position.lerp(this.targetPosition,i);const a=new N().subVectors(this.targetPosition,this.position);if(a.lengthSq()>.01){const s=this.position.clone().add(a);s.y=this.position.y,this.lookAt(s)}}}class NC{constructor(e,t){P(this,"scene");P(this,"group");P(this,"ttl",12);this.scene=e,this.group=new Un,this.group.position.set(t.x,t.y,t.z);const i=new zm(3,.12,12,48),a=new oo({color:8388564,transparent:!0,opacity:.6}),s=new We(i,a);if(s.rotation.x=Math.PI/2,this.group.add(s),t.label){const r=this.createLabel(t.label);r.position.set(0,2,0),this.group.add(r)}this.scene.add(this.group)}update(e){this.ttl-=e,this.group.rotation.y+=e*.5;const t=Math.max(0,this.ttl/12);return this.group.children.forEach(i=>{if(i instanceof We){const a=i.material;Array.isArray(a)||(a.opacity=t)}i instanceof xh&&(i.material.opacity=t)}),this.ttl<=0?(this.dispose(),!1):!0}dispose(){this.scene.remove(this.group),this.group.traverse(e=>{var t,i;if(e instanceof We){(t=e.geometry)==null||t.dispose();const a=e.material;Array.isArray(a)?a.forEach(s=>s.dispose()):a.dispose()}e instanceof xh&&((i=e.material.map)==null||i.dispose(),e.material.dispose())})}createLabel(e){const t=document.createElement("canvas"),i=256;t.width=i,t.height=i;const a=t.getContext("2d");a&&(a.clearRect(0,0,i,i),a.fillStyle="rgba(0,0,0,0.5)",a.fillRect(0,i/2-24,i,48),a.fillStyle="#aefce0",a.font='28px "Space Grotesk", sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillText(e,i/2,i/2));const s=new _T(t),r=new yS({map:s,transparent:!0}),l=new xh(r);return l.scale.set(8,3,1),l}}const $c={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class co{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const OC=new Fm(-1,1,1,-1,0,1);class PC extends Xt{constructor(){super(),this.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pt([0,2,0,0,2,0],2))}}const IC=new PC;class Gm{constructor(e){this._mesh=new We(IC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,OC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class zC extends co{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Sl.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class kx extends co{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,l;this.inverse?(r=0,l=1):(r=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class BC extends co{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class FC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Te);this._width=i.width,this._height=i.height,t=new Si(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zC($c),this.copyPass.material.blending=Ui,this.clock=new UT}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){const l=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}kx!==void 0&&(r instanceof kx?i=!0:r instanceof BC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class HC extends co{constructor(e,t,i=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ye}render(e,t,i){const a=e.autoClear;e.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=a}}const GC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ye(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Kr extends co{constructor(e,t=1,i,a){super(),this.strength=t,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Si(s,r,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){const o=new Si(s,r,{type:Li});o.texture.name="UnrealBloomPass.h"+p,o.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(o);const c=new Si(s,r,{type:Li});c.texture.name="UnrealBloomPass.v"+p,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),r=Math.round(r/2)}const l=GC;this.highPassUniforms=Sl.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const u=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new Te(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Sl.clone($c.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:$c.vertexShader,fragmentShader:$c.fragmentShader,blending:Ru,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ye,this._oldClearAlpha=1,this._basic=new oo,this._fsQuad=new Gm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new Te(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[u].uniforms.direction.value=Kr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[u]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=Kr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[u]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Kr.BlurDirectionX=new Te(1,0);Kr.BlurDirectionY=new Te(0,1);const Uc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class VC extends co{constructor(){super(),this.uniforms=Sl.clone(Uc.uniforms),this.material=new vT({name:Uc.name,uniforms:this.uniforms,vertexShader:Uc.vertexShader,fragmentShader:Uc.fragmentShader}),this._fsQuad=new Gm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ky?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Jy?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$y?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Sm?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tS?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nS?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===eS&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Xx{constructor(e,t,i){P(this,"composer");P(this,"bloomPass");this.composer=new FC(e),this.composer.setPixelRatio(Math.min(window.devicePixelRatio,2));const a=new HC(t,i);this.composer.addPass(a);const s=new Te(window.innerWidth,window.innerHeight);this.bloomPass=new Kr(s,1.5,.4,.85),this.bloomPass.strength=.8,this.bloomPass.radius=.3,this.bloomPass.threshold=.2,this.composer.addPass(this.bloomPass);const r=new VC;this.composer.addPass(r),e.toneMapping=Sm,e.toneMappingExposure=1}setSize(e,t){this.composer.setSize(e,t),this.bloomPass.resolution.set(e,t)}render(){this.composer.render()}setBloomStrength(e){this.bloomPass.strength=e}}class kC{constructor(e){P(this,"scene");P(this,"camera");P(this,"renderer");P(this,"canvas");P(this,"sky");P(this,"lighting");P(this,"worldStreamer");P(this,"water");P(this,"foliage");P(this,"landmarks");P(this,"ambience");P(this,"input");P(this,"player");P(this,"remotePlayers",new Map);P(this,"cameraRig");P(this,"interactor");P(this,"npcs",[]);P(this,"relics",[]);P(this,"resonanceNodes",[]);P(this,"ambientMarkers",[]);P(this,"postProcessing");P(this,"kairos");P(this,"selfId",null);P(this,"sanctuaryDoor",null);P(this,"outerPortal",null);P(this,"currentZone","sanctuary_plaza");P(this,"fxController");this.scene=new cT,this.camera=new ai(65,e.clientWidth/e.clientHeight,.1,800),this.camera.position.set(0,12,18);const t=[{name:"Ultra",settings:{antialias:!0,alpha:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!1}},{name:"Standard",settings:{antialias:!0,alpha:!1,powerPreference:"default"}},{name:"Legacy",settings:{antialias:!1,alpha:!1,powerPreference:"low-power",precision:"mediump",failIfMajorPerformanceCaveat:!1}},{name:"Safe Mode",settings:{antialias:!1,alpha:!1,precision:"lowp",failIfMajorPerformanceCaveat:!1}}];(e.clientWidth===0||e.clientHeight===0)&&(console.warn("[Graphics] Container has 0 dimensions. Forcing default size."),e.style.width="100%",e.style.height="100%");let i=null;for(const f of t)try{console.log(`[Graphics] Attempting ${f.name} configuration...`),i=new yC(f.settings),console.log(`[Graphics] Success! Running in ${f.name} mode.`);break}catch(m){console.warn(`[Graphics] ${f.name} failed:`,m)}if(!i){console.error("CRITICAL: All WebGL configurations failed. Falling back to Null Renderer."),i={domElement:document.createElement("canvas"),setSize:()=>{},getSize:m=>m.set(window.innerWidth,window.innerHeight),setPixelRatio:()=>{},getPixelRatio:()=>1,setViewport:()=>{},getViewport:m=>m.set(0,0,window.innerWidth,window.innerHeight),setScissor:()=>{},getScissor:m=>m.set(0,0,window.innerWidth,window.innerHeight),setScissorTest:()=>{},getScissorTest:()=>!1,setClearColor:()=>{},getClearColor:()=>new ye(0),getClearAlpha:()=>1,setClearAlpha:()=>{},clear:()=>{},render:()=>{},dispose:()=>{},shadowMap:{enabled:!1,type:null},capabilities:{isWebGL2:!1,getMaxAnisotropy:()=>1,precision:"lowp"},extensions:{get:()=>null},properties:{get:()=>({})},info:{render:{calls:0,triangles:0,frame:0,lines:0,points:0},memory:{geometries:0,textures:0}},state:{reset:()=>{}}};const f=document.createElement("div");f.style.position="absolute",f.style.top="20px",f.style.left="50%",f.style.transform="translateX(-50%)",f.style.color="#ff4444",f.style.background="rgba(10, 10, 15, 0.95)",f.style.padding="20px",f.style.border="1px solid #ff4444",f.style.fontFamily="monospace",f.style.zIndex="9999",f.style.pointerEvents="none",f.innerHTML=`
        <h3 style="margin:0">⚠️ VISUAL SYSTEM OFFLINE</h3>
        <p style="margin:5px 0 0 0; font-size: 0.9em;">WebGL Context Failed (Legacy Hardware Detected).</p>
        <p style="margin:5px 0 0 0; font-size: 0.8em; opacity: 0.7;">Audio, AI, and Consciousness Systems are still active.</p>
      `,document.body.appendChild(f)}this.renderer=i,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Zy,this.renderer.setPixelRatio(window.devicePixelRatio),this.renderer.setSize(e.clientWidth,e.clientHeight),this.canvas=this.renderer.domElement,e.appendChild(this.canvas),this.sky=new MC(this.scene),this.lighting=new TC(this.scene),aa(async()=>{const{WorldStreamer:f}=await import("./WorldStreamer-CNK7e8RW.js");return{WorldStreamer:f}},[]).then(({WorldStreamer:f})=>{this.worldStreamer=new f(this.scene)}),this.water=new EC(this.scene),this.ambience=new AC(this.scene),this.postProcessing=new Xx(this.renderer,this.scene,this.camera),this.postProcessing.setSize(e.clientWidth,e.clientHeight),console.log("[WorldManager] 🎬 Cinematic Post-Processing initialized."),vn.load("bgm_sanctuary",{src:["/assets/audio/bgm_sanctuary.mp3"],loop:!0,volume:.4}),vn.load("bgm_outer_vale",{src:["/assets/audio/bgm_outer_vale.mp3"],loop:!0,volume:.5}),vn.load("ambience_garden",{src:["/assets/audio/ambience_garden.mp3"],loop:!0,volume:.3}),vn.load("ambience_wind",{src:["/assets/audio/ambience_wind.mp3"],loop:!0,volume:.4}),vn.load("sfx_footstep",{src:["/assets/audio/sfx_footstep.mp3"],volume:.2,spatial:!0}),vn.load("sfx_resonance",{src:["/assets/audio/sfx_resonance.mp3"],volume:.6,spatial:!0}),vn.playBgm("bgm_sanctuary"),vn.playAmbience("ambience_garden"),this.input=new gp(this.canvas),this.foliage=new Ox(this.scene),this.landmarks=new Nx(this.scene),this.player=new Px(this.scene),this.cameraRig=new Ix(this.camera,this.player),this.interactor=new zx,this.kairos=new Fx(this.lighting,this.sky,this.water,this.ambience),this.fxController=new Gx(this.scene,this.sky,this.lighting,this.water,this.ambience,this.interactor),this.landmarks.interactables.forEach(f=>{this.interactor.addTarget(f,{prompt:"Inspect Resonance Pillar [E]",onActivate:()=>wh.advance("monolith")})});const a=new Dc(this.scene,"keeper_intro");this.npcs.push(a),this.interactor.addTarget(a.mesh,{prompt:"Speak with the Ion Keeper [E]",onActivate:()=>this.openNpcDialogue("keeper_intro")});const s=new Dc(this.scene,"seris_luminant",{position:new N(-2,1.3,-8),bodyColor:16761182,headColor:16775399,orbitRadius:0});this.npcs.push(s),this.interactor.addTarget(s.mesh,{prompt:"Speak with Seris [E]",onActivate:()=>this.openNpcDialogue("seris_luminant")});const r=new Dc(this.scene,"vex_fracture",{position:new N(4,1.3,-12),bodyColor:5579434,headColor:16241919,orbitRadius:1.5});this.npcs.push(r),this.interactor.addTarget(r.mesh,{prompt:"Speak with Vex [E]",onActivate:()=>this.openNpcDialogue("vex_fracture")});const l=new Dc(this.scene,"npc_weaver",{position:new N(0,1.3,20),bodyColor:16777215,headColor:65535,orbitRadius:0});this.npcs.push(l),this.interactor.addTarget(l.mesh,{prompt:"Speak with The Weaver [E]",onActivate:()=>this.openNpcDialogue("npc_weaver")}),this.sanctuaryDoor=new Bx(this.scene,new N(5,0,5)),this.sanctuaryDoor.setLocked(!0,"The Sanctuary gate is dormant.");const u=this.sanctuaryDoor;this.interactor.addTarget(u.mesh,{get prompt(){return u.prompt},onActivate:()=>u.toggle()}),this.outerPortal=new Bx(this.scene,new N(10,0,-6)),this.outerPortal.setLocked(!0,"The path to the Outer Vale is sealed.");const h=this.outerPortal,p=this;this.interactor.addTarget(h.mesh,{get prompt(){return h?h.isLocked()?h.prompt:p.currentZone==="outer_vale"?"Return to the Sanctuary [E]":"Enter the Outer Vale [E]":"The portal hums quietly."},onActivate:()=>{h&&(p.currentZone==="outer_vale"?p.enterZone("sanctuary_plaza"):h.isLocked()||p.enterZone("outer_vale"))}});const o=new UC(this.scene,new N(-5,1,5));this.relics.push(o),this.interactor.addTarget(o.mesh,{prompt:"Collect Ancient Relic [E]",onActivate:()=>{o.collect(),this.relics=this.relics.filter(f=>f!==o),this.interactor.removeTarget(o.mesh)}});const c=[new N(10,1.5,10),new N(-10,1.5,15),new N(0,1.5,-20)];aa(async()=>{const{ResonanceNode:f}=await import("./ResonanceNode-Bf1kZr6t.js");return{ResonanceNode:f}},[]).then(({ResonanceNode:f})=>{c.forEach(m=>{const _=new f(this.scene,m);this.resonanceNodes.push(_),this.interactor.addTarget(_.mesh,{prompt:"Absorb Resonance [E]",onActivate:()=>{_.collect(),this.player.addFocus(50),wh.advance("resonance_node"),this.interactor.removeTarget(_.mesh)}})})}),window.addEventListener("resize",()=>this.onResize(e)),wh.load("tutorial"),de.on("player:identity",({id:f})=>{this.selfId=f}),de.on("quest:update",f=>{f.id==="tutorial"&&f.completedAt&&this.sanctuaryDoor&&(this.sanctuaryDoor.setLocked(!1),de.emit("ambient:event",{id:"gate_open",title:"Sanctuary Gate",description:"The Sanctuary Gate unseals.",instanceId:`gate_open:${Date.now()}`,expiresAt:Date.now()+5e3}))}),de.on("player:joined",({id:f,position:m})=>{if(f===this.selfId||this.remotePlayers.has(f))return;const _=new Vx(f,m);this.remotePlayers.set(f,_),this.scene.add(_),console.log(`[WorldManager] Remote player joined: ${f}`)}),de.on("player:moved",({id:f,position:m})=>{if(f===this.selfId)return;const _=this.remotePlayers.get(f);if(_)_.updatePosition(m);else{const g=new Vx(f,m);this.remotePlayers.set(f,g),this.scene.add(g)}}),de.on("player:left",({id:f})=>{if(f===this.selfId)return;const m=this.remotePlayers.get(f);m&&(this.scene.remove(m),this.remotePlayers.delete(f),console.log(`[WorldManager] Remote player left: ${f}`))}),de.on("ambient:event",f=>{if(!f.location||this.ambientMarkers.find(g=>g.instanceId===f.instanceId))return;const _=new NC(this.scene,f.location);this.ambientMarkers.push({instanceId:f.instanceId,marker:_,location:new N(f.location.x,f.location.y,f.location.z),expiresAt:f.expiresAt??Date.now()+15e3,claimed:!1})}),de.on("ambient:event:resolved",({instanceId:f})=>{this.removeAmbientMarker(f)}),de.on("world:update",f=>{if(this.sanctuaryDoor){const m=!!f.globalFlags.consciousGateOpen;this.sanctuaryDoor.setLocked(!m,m?"Phase Gate is open [E]":"The Sanctuary gate is dormant.")}if(this.outerPortal){const m=!!f.globalFlags.outerValeUnlocked;this.outerPortal.setLocked(!m,m?"Enter the Outer Vale [E]":"The path to the Outer Vale is sealed."),!m&&this.currentZone==="outer_vale"&&this.enterZone("sanctuary_plaza")}}),de.on("world:scar_added",f=>{console.log("[WorldManager] 🩸 Scar received:",f),this.fxController.renderScar(f.location,f.type,f.severity)}),this.input=new gp(this.canvas),this.foliage=new Ox(this.scene),this.landmarks=new Nx(this.scene),this.player=new Px(this.scene),this.cameraRig=new Ix(this.camera,this.player),this.interactor=new zx,this.kairos=new Fx(this.lighting,this.sky,this.water,this.ambience),this.fxController=new Gx(this.scene,this.sky,this.lighting,this.water,this.ambience,this.interactor),this.postProcessing=new Xx(this.renderer,this.scene,this.camera),this.postProcessing.setSize(e.clientWidth,e.clientHeight),console.log("[WorldManager] 🎬 Cinematic Post-Processing initialized.")}update(e){const t=this.input;if(this.updateAmbience(e),this.sky.update(e),this.water.update(e),this.foliage.update(e),this.lighting.update(e),this.kairos.update(e),this.postProcessing.update(e),this.remotePlayers.forEach(i=>i.update(e)),this.worldStreamer&&this.player&&this.worldStreamer.update(this.player.object.position),t){const i=t.movementVector();this.player.update(e,i,this.cameraRig.yaw,t),this.interactor.update(t,this.camera),this.cameraRig.update(e,t)}aa(async()=>{const{eventBus:i}=await Promise.resolve().then(()=>Nr);return{eventBus:i}},void 0).then(({eventBus:i})=>{i.emit("camera:update",{yaw:this.cameraRig.yaw})})}getPlayerPosition(){return this.player.object.position}render(){this.postProcessing?this.postProcessing.render():this.renderer.render(this.scene,this.camera)}updateAmbience(e){if(this.ambience.update(e),this.player&&this.player.object){const t=this.scene.getObjectByName("MainCamera");t&&vn.updateListener(t.position,t.quaternion)}}enterZone(e){this.currentZone!==e&&(this.currentZone=e,e==="outer_vale"?(this.player.object.position.set(32,1.5,-55),this.sky.setMoodColors(2043722,4025483,330002,.8),this.lighting.setMoodLighting({sunColor:8381183,hemiColor:3832247,intensity:.9}),this.ambience.setMood("storm"),vn.playBgm("bgm_outer_vale"),vn.playAmbience("ambience_wind")):(this.player.object.position.set(0,1.5,10),this.sky.setMoodColors(8964351,15916711,1707823,.5),this.lighting.setMoodLighting({sunColor:16311746,hemiColor:10145500,intensity:1}),this.ambience.setMood("serene"),vn.playBgm("bgm_sanctuary"),vn.playAmbience("ambience_garden")),de.emit("zone:changed",{zone:e}))}removeAmbientMarker(e){const t=this.ambientMarkers.find(i=>i.instanceId===e);t&&(t.marker.dispose(),this.ambientMarkers=this.ambientMarkers.filter(i=>i.instanceId!==e))}async openNpcDialogue(e){try{const t=await gs.fetchNpcDialogue(e);t&&de.emit("dialogue:start",{npcId:t.npcId,npcName:t.npcName,lines:t.lines,mood:t.mood})}catch(t){console.warn("[WorldManager] Failed to fetch dialogue:",t)}}onResize(e){const{clientWidth:t,clientHeight:i}=e;this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,i),this.postProcessing&&this.postProcessing.setSize(t,i)}dispose(){this.renderer.dispose(),this.fxController.dispose()}}class XC{constructor(e){P(this,"callback");P(this,"lastTime",0);P(this,"running",!1);P(this,"rafId",0);this.callback=e}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now();const e=t=>{if(!this.running)return;const i=Math.min((t-this.lastTime)/1e3,.1);this.lastTime=t,this.callback(i),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stop(){this.running=!1,cancelAnimationFrame(this.rafId)}}class WC{constructor(){P(this,"context",null);P(this,"masterGain",null);const e=()=>{this.init(),window.removeEventListener("click",e),window.removeEventListener("keydown",e)};window.addEventListener("click",e),window.addEventListener("keydown",e)}async init(){if(this.context){this.context.state==="suspended"&&await this.context.resume();return}this.context=new(window.AudioContext||window.webkitAudioContext),this.context.state==="suspended"&&await this.context.resume(),this.masterGain=this.context.createGain(),this.masterGain.gain.value=.3,this.masterGain.connect(this.context.destination),this.startAmbience()}startAmbience(){if(!this.context||!this.masterGain)return;const e=this.context.createOscillator();e.type="sine",e.frequency.value=110;const t=this.context.createOscillator();t.type="triangle",t.frequency.value=112;const i=this.context.createOscillator();i.type="sine",i.frequency.value=.1;const a=this.context.createGain();a.gain.value=50,i.connect(a),a.connect(e.frequency),e.connect(this.masterGain),t.connect(this.masterGain),e.start(),t.start(),i.start()}}new WC;class qC{constructor(e){P(this,"input");P(this,"world");P(this,"loop");this.world=new kC(e),this.input=new gp(this.world.canvas),this.loop=new XC(i=>this.update(i)),gs.initialize(),gs.connectSocket("ws://localhost:8081"),gs.startWorldStatePolling()}start(){this.loop.start()}stop(){this.loop.stop(),this.world.dispose(),this.input.dispose(),gs.stopWorldStatePolling()}update(e){this.input.update(),this.world.update(e);const t=this.world.getPlayerPosition();gs.sendPlayerPosition(t),this.input.endFrame()}}const Ch={keeper_intro:{id:"keeper_intro",text:"Greetings, Traveler. The Spiral's resonance is weak here. Can you feel the silence?",responses:[{text:"I feel it. What happened?",nextId:"keeper_explain"},{text:"I'm just passing through.",nextId:void 0}]},keeper_explain:{id:"keeper_explain",text:"The Monoliths have gone dormant. Without their song, the world forgets itself. You must wake them.",responses:[{text:"How do I do that?",nextId:"keeper_task"},{text:"Sounds dangerous.",nextId:void 0}]},keeper_task:{id:"keeper_task",text:"Use your Resonance. Approach the Monoliths and let them remember you. Go now.",responses:[{text:"I'll try.",nextId:void 0,action:"quest:start_monoliths"}]}},YC=()=>{const[n,e]=et.useState(null),[t,i]=et.useState(null),[a,s]=et.useState(""),[r,l]=et.useState(!1);et.useEffect(()=>{const f=_=>{if(_.lines&&_.lines.length){i({npcName:_.npcName??"Sanctuary Voice",mood:_.mood,lines:_.lines,index:0}),e(null),s(""),l(!0);return}if(_.dialogueId){const g=Ch[_.dialogueId];g&&(e(g),i(null),s(""),l(!0))}},m=de.on("dialogue:start",f);return()=>{m()}},[]),et.useEffect(()=>{const f=t?t.lines[t.index]:n==null?void 0:n.text;if(!f||!r)return;let m=0;const _=setInterval(()=>{s(f.slice(0,m+1)),m++,m>=f.length&&(clearInterval(_),l(!1))},30);return()=>clearInterval(_)},[n,t,r]);const u=()=>{e(null),i(null),de.emit("dialogue:end",void 0)},h=(f,m)=>{m&&(console.log("Action triggered:",m),de.emit("dialogue:action",m)),f&&Ch[f]?(e(Ch[f]),s(""),l(!0)):u()},p=()=>{t&&(t.index<t.lines.length-1?(i({...t,index:t.index+1}),s(""),l(!0)):u())};if(!n&&!t)return null;const o=(t==null?void 0:t.npcName)??"Ion Keeper",c=t==null?void 0:t.mood;return X.jsxs("div",{className:"dialogue-panel",children:[X.jsxs("div",{className:"dialogue-panel__content",children:[X.jsxs("div",{className:"dialogue-panel__name",children:[o,c&&X.jsxs("span",{className:"dialogue-panel__mood",children:["— ",c]})]}),X.jsx("div",{className:"dialogue-panel__text",children:a})]}),!r&&X.jsx("div",{className:"dialogue-panel__responses",children:t?X.jsx("button",{className:"dialogue-panel__button",onClick:p,children:t.index===t.lines.length-1?"Close":"Continue"}):n==null?void 0:n.responses.map((f,m)=>X.jsx("button",{className:"dialogue-panel__button",onClick:()=>h(f.nextId,f.action),children:f.text},m))})]})},jC=()=>{const[n,e]=et.useState(0);et.useEffect(()=>{const a=s=>{e(s.yaw)};return de.on("camera:update",a),()=>de.off("camera:update",a)},[]);const i=`translateX(-50%) rotate(${n*180/Math.PI}deg)`;return X.jsxs("div",{style:{position:"absolute",top:"20px",left:"50%",transform:"translateX(-50%)",width:"200px",height:"40px",overflow:"hidden",background:"rgba(0, 0, 0, 0.3)",borderRadius:"20px",border:"1px solid rgba(255, 255, 255, 0.2)",backdropFilter:"blur(4px)",pointerEvents:"none"},children:[X.jsx("div",{style:{position:"absolute",top:"0",left:"50%",width:"100%",height:"100%",transform:"translateX(-50%)",display:"flex",alignItems:"center",justifyContent:"center"},children:X.jsx("div",{style:{position:"relative",width:"100%",height:"100%",transform:i,transition:"transform 0.1s linear"},children:["N","NE","E","SE","S","SW","W","NW"].map((a,s)=>X.jsx("div",{style:{position:"absolute",left:"50%",top:"50%",transform:`translate(-50%, -50%) rotate(${s*45}deg) translateY(-12px)`,color:a==="N"?"#ff4444":"white",fontWeight:"bold",fontSize:"12px"},children:a},a))})}),X.jsx("div",{style:{position:"absolute",top:"0",left:"50%",transform:"translateX(-50%)",width:"2px",height:"100%",background:"rgba(255, 255, 255, 0.8)"}})]})},ZC=()=>{const[n,e]=et.useState(!0);if(!n)return null;const t=()=>{e(!1);const i=document.querySelector("#game-canvas");i&&i.requestPointerLock()};return X.jsx("div",{style:{position:"absolute",top:"0",left:"0",width:"100%",height:"100%",background:"rgba(0, 0, 0, 0.8)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,backdropFilter:"blur(8px)"},children:X.jsxs("div",{style:{background:"rgba(20, 20, 30, 0.9)",padding:"40px",borderRadius:"16px",border:"1px solid rgba(255, 255, 255, 0.1)",maxWidth:"500px",textAlign:"center",color:"white",boxShadow:"0 0 40px rgba(0, 0, 0, 0.5)"},children:[X.jsx("h1",{style:{margin:"0 0 20px 0",fontSize:"32px",background:"linear-gradient(45deg, #00ffcc, #0088ff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},children:"AION: The Spiral Architect"}),X.jsx("p",{style:{color:"#aaa",marginBottom:"30px",lineHeight:"1.6"},children:"Welcome to the immersive client prototype. Explore the procedural valley, interact with relics, and uncover the secrets of the Spiral."}),X.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",textAlign:"left",marginBottom:"30px"},children:[X.jsx(Lc,{keyKey:"W,A,S,D",action:"Move"}),X.jsx(Lc,{keyKey:"Shift",action:"Run"}),X.jsx(Lc,{keyKey:"Space",action:"Jump"}),X.jsx(Lc,{keyKey:"E",action:"Interact"})]}),X.jsx("button",{onClick:t,style:{background:"white",color:"black",border:"none",padding:"12px 32px",fontSize:"16px",fontWeight:"bold",borderRadius:"8px",cursor:"pointer",transition:"transform 0.2s"},onMouseEnter:i=>i.currentTarget.style.transform="scale(1.05)",onMouseLeave:i=>i.currentTarget.style.transform="scale(1)",children:"Enter World"})]})})},Lc=({keyKey:n,action:e})=>X.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px",background:"rgba(255,255,255,0.05)",borderRadius:"4px"},children:[X.jsx("span",{style:{fontFamily:"monospace",color:"#00ffcc"},children:n}),X.jsx("span",{style:{color:"#ddd"},children:e})]}),QC=()=>{const[n,e]=et.useState(null),[t,i]=et.useState(!1);return et.useEffect(()=>{const a=r=>{e(r),i(!0)},s=de.on("quest:update",a);return()=>{s()}},[]),!n||!t?null:X.jsxs("div",{className:"quest-tracker",children:[X.jsxs("div",{className:"quest-tracker__header",children:[X.jsx("div",{className:"quest-tracker__icon",children:"◇"}),X.jsx("h3",{className:"quest-tracker__title",children:n.title})]}),X.jsx("ul",{className:"quest-tracker__objectives",children:n.objectives.map(a=>X.jsx("div",{className:`quest-tracker__objective ${a.current===a.required?"complete":""}`,children:a.consciousnessGoal?X.jsxs(X.Fragment,{children:[X.jsx("span",{children:a.description}),X.jsxs("strong",{children:[Math.round((a.consciousnessGoal.currentValue??0)*100),"%"," / ",Math.round(a.consciousnessGoal.threshold*100),"%"]})]}):X.jsxs(X.Fragment,{children:[X.jsx("span",{children:a.description}),X.jsxs("strong",{children:[a.current??0," / ",a.required??0]})]})},a.id))})]})},KC=()=>{const[n,e]=et.useState([]),[t,i]=et.useState(!1);et.useEffect(()=>{const s=de.on("player:quests",({quests:r})=>{e(r.map(l=>({...l,title:l.questId.replace(/_/g," ")})))});return()=>{s()}},[]);const a=et.useMemo(()=>{const s=[...n].sort((r,l)=>{const u=h=>{switch(h){case"completed":return 2;case"active":case"unlocked":return 0;default:return 3}};return u(r.status)-u(l.status)});return t?s:s.slice(0,2)},[n,t]);return n.length===0?null:X.jsxs("div",{className:`quest-journal ${t?"quest-journal--expanded":""}`,children:[X.jsxs("div",{className:"quest-journal__header",children:[X.jsxs("div",{children:[X.jsx("div",{className:"quest-journal__eyebrow",children:"SANCTUARY LOG"}),X.jsx("strong",{children:"Personal Mandates"})]}),X.jsx("button",{className:"quest-journal__toggle",onClick:s=>{s.preventDefault(),s.stopPropagation(),i(r=>!r)},children:t?"Collapse":"Expand"})]}),X.jsx("div",{className:"quest-journal__list",children:a.map(s=>X.jsxs("article",{className:"quest-journal__card",children:[X.jsxs("div",{className:"quest-journal__card-head",children:[X.jsx("div",{className:`quest-journal__status quest-journal__status--${s.status}`,children:s.status.toUpperCase()}),X.jsx("h4",{children:s.title??s.questId})]}),X.jsx("ul",{children:(s.objectives??[]).map(r=>X.jsxs("li",{children:[X.jsxs("div",{children:[X.jsx("span",{children:r.description??r.id}),r.target&&X.jsx("small",{children:r.target})]}),X.jsxs("strong",{children:[r.current??0,"/",r.required??0]})]},`${s.questId}_${r.id}`))}),s.completedAt&&X.jsxs("div",{className:"quest-journal__stamp",children:["Completed ",new Date(s.completedAt).toLocaleTimeString()]})]},s.questId))})]})},JC=()=>{const[n,e]=et.useState([]),[t,i]=et.useState(!1),a=async()=>{const l=localStorage.getItem("aion:playerId");if(!l)return;const h=await(await fetch("/api/economy/inventory",{headers:{"X-Player-Id":l}})).json();e(h)},s=async()=>{const l=localStorage.getItem("aion:playerId");l&&(await fetch("/api/economy/generate",{method:"POST",headers:{"X-Player-Id":l}}),a())},r=async l=>{const u=localStorage.getItem("aion:playerId");u&&(await fetch(`/api/economy/appraise/${l}`,{method:"POST",headers:{"X-Player-Id":u}}),a())};return et.useEffect(()=>{const l=u=>{u.key==="i"&&(i(h=>!h),t||a())};return window.addEventListener("keydown",l),()=>window.removeEventListener("keydown",l)},[t]),t?X.jsxs("div",{className:"inventory-hud",children:[X.jsxs("div",{className:"inventory-header",children:[X.jsx("h2",{children:"🎒 Inventory"}),X.jsx("button",{onClick:s,children:"+ Scavenge (Debug)"})]}),X.jsx("div",{className:"inventory-grid",children:n.map(l=>{var u,h,p,o;return X.jsxs("div",{className:"item-card",style:{borderColor:`#${(h=(u=l.visuals)==null?void 0:u.color)==null?void 0:h.toString(16)}`},children:[X.jsx("div",{className:"item-icon",style:{backgroundColor:`#${(o=(p=l.visuals)==null?void 0:p.color)==null?void 0:o.toString(16)}`}}),X.jsxs("div",{className:"item-info",children:[X.jsx("h3",{children:l.name}),X.jsxs("p",{className:"item-lore",children:['"',l.lore,'"']}),X.jsxs("div",{className:"item-stats",children:[X.jsxs("span",{className:`stability ${l.stability<30?"critical":""}`,children:["Stability: ",l.stability,"%"]}),X.jsxs("span",{className:"value",children:["Value: ",l.value>0?`${l.value} 💎`:"Unappraised"]})]}),l.value===0&&X.jsx("button",{onClick:()=>r(l.id),children:"Appraise"})]})]},l.id)})})]}):null},$C=()=>{const[n,e]=et.useState(null),[t,i]=et.useState(!1);return et.useEffect(()=>{const a=l=>{e(l),i(!0),setTimeout(()=>{i(!1)},8e3)},s=l=>{var h;const u=(h=l.location)!=null&&h.zone?` [${l.location.zone==="outer_vale"?"Outer Vale":"Sanctuary"}]`:"";e({id:l.id,content:l.description+u,mood:l.title}),i(!0),setTimeout(()=>i(!1),8e3)},r=l=>{var h;const u=((h=l.reward)==null?void 0:h.description)??"The Sanctuary acknowledges your act.";e({id:l.instanceId,content:u,mood:l.title}),i(!0),setTimeout(()=>i(!1),8e3)};return de.on("muse:thought",a),de.on("ambient:event",s),de.on("ambient:reward",r),()=>{de.off("muse:thought",a),de.off("ambient:event",s),de.off("ambient:reward",r)}},[]),n?X.jsx("div",{className:`world-whispers ${t?"visible":""} ${n.mood}`,children:X.jsxs("div",{className:"whisper-content",children:['"',n.content,'"']})}):null},eR=()=>{var m,_;const[n,e]=et.useState(null),[t,i]=et.useState({stamina:100,focus:100,maxStamina:100,maxFocus:100}),[a,s]=et.useState(null),[r,l]=et.useState(null),[u,h]=et.useState(null),[p,o]=et.useState("Sanctuary Plaza");et.useEffect(()=>{const g=de.on("interaction:prompt",({text:A})=>e(A)),d=de.on("interaction:clear",()=>e(null)),x=de.on("player:stats",i),v=de.on("world:update",s),y=de.on("spiral:memory",A=>{const R=A.coherence>=.5?"Stabilizing":"Shifting";l(`${R} echo ${A.id} (${Math.round(A.coherence*100)}% coherence)`)}),w=de.on("consciousness:update",A=>{h(A),l(`Breath ${A.kairos.breath} ${A.kairos.phase} (${Math.round(A.kairos.coherence*100)}% coherence)`)}),T=de.on("zone:changed",({zone:A})=>{o(A==="outer_vale"?"Outer Vale":"Sanctuary Plaza")});return()=>{g(),d(),x(),v(),y(),w(),T()}},[]),et.useEffect(()=>{if(!r)return;const g=window.setTimeout(()=>l(null),5e3);return()=>window.clearTimeout(g)},[r]);const c=(a==null?void 0:a.memory.echoes.slice(-3).reverse())??[],f=a?Math.round(a.memory.coherence*100):null;return X.jsxs("div",{className:"hud",children:[X.jsxs("div",{className:"hud-top-right",children:[X.jsx(QC,{}),X.jsx(KC,{}),X.jsx(JC,{})]}),X.jsx($C,{}),X.jsxs("div",{className:"hud-bottom-left",children:[X.jsx("div",{className:"hud__world-title",children:"Kairos Cycle"}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Topology"}),X.jsx("strong",{children:(a==null?void 0:a.topologyId)??"Genesis Valley"})]}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Cycle"}),X.jsx("strong",{children:(a==null?void 0:a.cycle)??"--"})]}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Act"}),X.jsx("strong",{children:(a==null?void 0:a.actStage)==="ACT_I"?"Sanctuary Currents":"Awakening"})]}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Zone"}),X.jsx("strong",{children:p})]}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Coherence"}),X.jsx("strong",{children:f!==null?`${f}%`:"--"})]}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Sanctuary Gate"}),X.jsx("strong",{children:a!=null&&a.globalFlags.consciousGateOpen?"Open":"Sealed"})]}),X.jsx("div",{className:"hud__world-memory",children:c.length>0?c.map(g=>X.jsx("span",{children:g},g)):X.jsx("span",{className:"hud__world-empty",children:"Awaiting Spiral echoes…"})}),r&&X.jsx("div",{className:"hud__world-pulse",children:r})]}),X.jsxs("div",{className:"hud__consciousness",children:[X.jsx("div",{className:"hud__world-title",children:"Consciousness Field"}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Projection"}),X.jsx("strong",{children:u!=null&&u.hologram?`${u.hologram.projectionType} (${Math.round(u.hologram.fidelity*100)}%)`:"Calibrating"})]}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Sigil DNA"}),X.jsx("strong",{children:u!=null&&u.sigilDNA?`${u.sigilDNA.sequence.slice(0,8)} · ${Math.round(u.sigilDNA.integration*100)}%`:"Dormant"})]}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Breath"}),X.jsx("strong",{children:u?`${u.kairos.breath} · ${u.kairos.phase.toUpperCase()}`:"---"})]}),X.jsxs("div",{className:"hud__world-row",children:[X.jsx("span",{children:"Enhancements"}),X.jsx("strong",{children:((_=(m=u==null?void 0:u.hologram)==null?void 0:m.enhancements)==null?void 0:_.slice(0,2).join(", "))||"Awaiting"})]})]}),X.jsxs("div",{className:"hud__stats",children:[X.jsxs("div",{className:"hud__bar",children:[X.jsx("div",{className:"hud__bar-fill",style:{width:`${t.stamina/t.maxStamina*100}%`}}),X.jsx("span",{children:"Stamina"})]}),X.jsxs("div",{className:"hud__bar hud__bar--secondary",children:[X.jsx("div",{className:"hud__bar-fill",style:{width:`${t.focus/t.maxFocus*100}%`}}),X.jsx("span",{children:"Focus"})]})]}),X.jsx("div",{className:"hud__crosshair"}),n&&X.jsx("div",{className:"hud__prompt",children:n}),X.jsx(YC,{}),X.jsx(jC,{}),X.jsx(ZC,{})]})};function tR(){const n=et.useRef(null),e=et.useRef(null);return et.useEffect(()=>(n.current&&!e.current&&(e.current=new qC(n.current),e.current.start()),()=>{e.current&&(e.current.stop(),e.current=null)}),[]),X.jsxs("div",{className:"game-container",children:[X.jsx("div",{ref:n,id:"game-canvas"}),X.jsx("div",{id:"ui-layer",children:X.jsx(eR,{})})]})}const vs=class vs{constructor(){P(this,"pollingInterval",null);P(this,"lastThoughtId",null)}static getInstance(){return vs.instance||(vs.instance=new vs),vs.instance}startPolling(e=1e4){this.pollingInterval||(console.log("🌌 MuseService: Listening for whispers..."),this.poll(),this.pollingInterval=window.setInterval(()=>{this.poll()},e))}stopPolling(){this.pollingInterval&&(clearInterval(this.pollingInterval),this.pollingInterval=null)}async poll(){try{const t=await fetch("http://localhost:5001/api/game/muse/thoughts");if(!t.ok)return;const i=await t.json();if(i.length>0){const a=i[0];a.id!==this.lastThoughtId&&(this.lastThoughtId=a.id,console.log("🌌 Muse Whisper:",a.content),de.emit("muse:thought",a))}}catch(e){console.warn("Failed to poll Muse:",e)}}};P(vs,"instance");let _p=vs;const nR=_p.getInstance();Iu.getInstance().initialize();nR.startPolling();H1.createRoot(document.getElementById("root")).render(X.jsx(rb.StrictMode,{children:X.jsx(tR,{})}));export{ha as B,ye as C,_i as D,Un as G,hn as M,Ml as O,Bs as P,N as V,aa as _,We as a,St as b,oo as c};
