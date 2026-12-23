(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=globalThis,t=e.ShadowRoot&&(e.ShadyCSS===void 0||e.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,n=Symbol(),r=new WeakMap,i=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==n)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,n=this.t;if(t&&e===void 0){let t=n!==void 0&&n.length===1;t&&(e=r.get(n)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&r.set(n,e))}return e}toString(){return this.cssText}},a=e=>new i(typeof e==`string`?e:e+``,void 0,n),o=(e,...t)=>new i(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,n),s=(n,r)=>{if(t)n.adoptedStyleSheets=r.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let t of r){let r=document.createElement(`style`),i=e.litNonce;i!==void 0&&r.setAttribute(`nonce`,i),r.textContent=t.cssText,n.appendChild(r)}},c=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return a(t)})(e):e,{is:l,defineProperty:u,getOwnPropertyDescriptor:d,getOwnPropertyNames:ee,getOwnPropertySymbols:te,getPrototypeOf:f}=Object,p=globalThis,m=p.trustedTypes,ne=m?m.emptyScript:``,h=p.reactiveElementPolyfillSupport,g=(e,t)=>e,_={toAttribute(e,t){switch(t){case Boolean:e=e?ne:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},re=(e,t)=>!l(e,t),ie={attribute:!0,type:String,converter:_,reflect:!1,useDefault:!1,hasChanged:re};Symbol.metadata??=Symbol(`metadata`),p.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ie){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&u(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ie}static _$Ei(){if(this.hasOwnProperty(g(`elementProperties`)))return;let e=f(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(g(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g(`properties`))){let e=this.properties,t=[...ee(e),...te(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(c(e))}else e!==void 0&&t.push(c(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return s(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?_:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?_:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??re)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:`open`},v[g(`elementProperties`)]=new Map,v[g(`finalized`)]=new Map,h?.({ReactiveElement:v}),(p.reactiveElementVersions??=[]).push(`2.1.2`);var y=globalThis,ae=e=>e,b=y.trustedTypes,oe=b?b.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,se=`$lit$`,x=`lit$${Math.random().toFixed(9).slice(2)}$`,ce=`?`+x,le=`<${ce}>`,S=document,C=()=>S.createComment(``),w=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ue=Array.isArray,de=e=>ue(e)||typeof e?.[Symbol.iterator]==`function`,T=`[ 	
\f\r]`,E=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,et=/-->/g,tt=/>/g,D=RegExp(`>|${T}(?:([^\\s"'>=/]+)(${T}*=${T}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),nt=/'/g,rt=/"/g,it=/^(?:script|style|textarea|title)$/i,at=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),O=at(1),ot=at(2),k=Symbol.for(`lit-noChange`),A=Symbol.for(`lit-nothing`),st=new WeakMap,j=S.createTreeWalker(S,129);function ct(e,t){if(!ue(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return oe===void 0?t:oe.createHTML(t)}var lt=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=E;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===E?c[1]===`!--`?o=et:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=D):(it.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=D):o=tt:o===D?c[0]===`>`?(o=i??E,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?D:c[3]===`"`?rt:nt):o===rt||o===nt?o=D:o===et||o===tt?o=E:(o=D,i=void 0);let d=o===D&&e[t+1].startsWith(`/>`)?` `:``;a+=o===E?n+le:l>=0?(r.push(s),n.slice(0,l)+se+n.slice(l)+x+d):n+x+(l===-2?t:d)}return[ct(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},M=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=lt(t,n);if(this.el=e.createElement(l,r),j.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=j.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(se)){let t=u[o++],n=i.getAttribute(e).split(x),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?dt:r[1]===`?`?en:r[1]===`@`?tn:F}),i.removeAttribute(e)}else e.startsWith(x)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(it.test(i.tagName)){let e=i.textContent.split(x),t=e.length-1;if(t>0){i.textContent=b?b.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],C()),j.nextNode(),c.push({type:2,index:++a});i.append(e[t],C())}}}else if(i.nodeType===8){if(i.data===ce)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(x,e+1))!==-1;)c.push({type:7,index:a}),e+=x.length-1}}a++}}static createElement(e,t){let n=S.createElement(`template`);return n.innerHTML=e,n}};function N(e,t,n=e,r){if(t===k)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=w(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=N(e,i._$AS(e,t.values),i,r)),t}var ut=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??S).importNode(t,!0);j.currentNode=r;let i=j.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new P(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new nn(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=j.nextNode(),a++)}return j.currentNode=S,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},P=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=N(this,e,t),w(e)?e===A||e==null||e===``?(this._$AH!==A&&this._$AR(),this._$AH=A):e!==this._$AH&&e!==k&&this._(e):e._$litType$===void 0?e.nodeType===void 0?de(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==A&&w(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=M.createElement(ct(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new ut(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=st.get(e.strings);return t===void 0&&st.set(e.strings,t=new M(e)),t}k(t){ue(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(C()),this.O(C()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=ae(e).nextSibling;ae(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},F=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=A,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=A}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=N(this,e,t,0),(a=!w(e)||e!==this._$AH&&e!==k)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=N(this,r[n+o],t,o))===k&&(s=this._$AH[o]),a||=!w(s)||s!==this._$AH[o],s===A?e=A:e!==A&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},dt=class extends F{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===A?void 0:e}},en=class extends F{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==A)}},tn=class extends F{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=N(this,e,t,0)??A)===k)return;let n=this._$AH,r=e===A&&n!==A||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==A&&(n===A||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},nn=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){N(this,e)}};(0,y.litHtmlPolyfillSupport)?.(M,P),(y.litHtmlVersions??=[]).push(`3.3.3`);var rn=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new P(t.insertBefore(C(),e),e,void 0,n??{})}return i._$AI(e),i},I=globalThis,L=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=rn(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};L._$litElement$=!0,L.finalized=!0,I.litElementHydrateSupport?.({LitElement:L}),(0,I.litElementPolyfillSupport)?.({LitElement:L}),(I.litElementVersions??=[]).push(`4.2.2`);var R;{let e=R||={};e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`}var z=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},an=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,on=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?an(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,ee=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),te=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new z(`"${e}" plugin is not implemented on ${c}`,R.Unimplemented)},f=t=>{let n,r=(...r)=>{let i=ee().then(i=>{let a=te(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new z(`"${e}.${t}()" is not implemented on ${c}`,R.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},p=f(`addListener`),m=f(`removeListener`),ne=(e,t)=>{let n=p({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await m({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},h=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?ne:p;case`removeListener`:return m;default:return f(t)}}});return r[e]=h,l.set(e,{name:e,proxy:h,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),h},n.Exception=z,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},B=(e=>e.Capacitor=on(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),V=B.registerPlugin,H=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];(n||=[]).push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new B.Exception(e,R.Unimplemented)}unavailable(e=`not available`){return new B.Exception(e,R.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},sn=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),cn=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),ln=class extends H{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=cn(n).trim(),r=cn(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=sn(e.key),n=sn(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};V(`CapacitorCookies`,{web:()=>new ln});var un=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),dn=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},er=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,tr=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=dn(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},nr=class extends H{async request(e){let t=tr(e,e.webFetchExtra),n=er(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{},s,c;switch(a.includes(`application/json`)&&(o=`json`),o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await un(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};V(`CapacitorHttp`,{web:()=>new nr});var rr;{let e=rr||={};e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`}var ir;{let e=ir||={};e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`}var ar=class extends H{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};V(`SystemBars`,{web:()=>new ar});function or(e){let t=[],n={};for(let r of e){let e=r.indexOf(`=`);e>0?n[r.slice(0,e)]=r.slice(e+1):t.push(r)}return{args:t,kv:n}}function sr(e){let t=e.replace(/\r/g,``).trim(),n=t.split(/\s+/),r=n[0]??``;return/^\+\d+$/.test(r)&&n.length>=2?{kind:`ok`,id:Number(r.slice(1)),verb:n[1],...or(n.slice(2))}:/^-\d+$/.test(r)&&n.length>=2&&/^\d+$/.test(n[1])?{kind:`err`,id:Number(r.slice(1)),code:Number(n[1]),name:n[2]??``,args:n.slice(3)}:/^![A-Z]+$/.test(r)?{kind:`event`,name:r.slice(1),...or(n.slice(1))}:{kind:`legacy`,text:t}}function cr(e,t,n=[]){return[`#`+e,t,...n].join(` `)+`
`}var lr={ç:`c`,ğ:`g`,ı:`i`,İ:`i`,ö:`o`,ş:`s`,ü:`u`,Ç:`c`,Ğ:`g`,I:`i`,Ö:`o`,Ş:`s`,Ü:`u`};function ur(e){return e.replace(/[çğıİöşüÇĞIÖŞÜ]/g,e=>lr[e]??e).toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/\s+/g,` `).trim()}var dr=[`isigi ac`,`ac`,`isigi yak`,`yak`,`aydinlan`],ei=[`isigi kapat`,`kapat`,`sondur`],ti=[`kapiyi ac`,`acil susam acil`,`yusuf hoca geldi`];function ni(e){let t=ur(e);return dr.includes(t)?{verb:`LIGHT`,args:[`1`]}:ei.includes(t)?{verb:`LIGHT`,args:[`0`]}:ti.includes(t)?{verb:`LEGACY_DOOR`,args:[]}:null}var ri=class{constructor(e=120){this.max=e,this.buf=``,this.overflow=!1}push(e){let t=[];for(let n of e)if(n===`
`){let e=this.buf.replace(/\r/g,``).trim();!this.overflow&&e&&t.push(e),this.buf=``,this.overflow=!1}else this.overflow||(this.buf+=n,this.buf.length>this.max&&(this.overflow=!0,this.buf=``));return t}},U=class extends Error{constructor(e,t,n=[]){super(`${e} ${t}`),this.code=e,this.name=t,this.args=n}};function ii(e){let t=e.trim().toLowerCase();if(t.length%2!=0||!/^[0-9a-f]*$/.test(t))throw Error(`Geçersiz hex`);let n=new Uint8Array(t.length/2);for(let e=0;e<n.length;e++)n[e]=parseInt(t.slice(e*2,e*2+2),16);return n}function W(e){return Array.from(e,e=>e.toString(16).padStart(2,`0`)).join(``)}async function ai(e,t){let n=await crypto.subtle.importKey(`raw`,e,{name:`HMAC`,hash:`SHA-256`},!1,[`sign`]),r=await crypto.subtle.sign(`HMAC`,n,new TextEncoder().encode(t));return W(new Uint8Array(r))}async function oi(e,t,n){return(await ai(e,`${t}|${n}`)).slice(0,16)}function si(){return W(crypto.getRandomValues(new Uint8Array(16)))}var ci={ç:`c`,ğ:`g`,ı:`i`,ö:`o`,ş:`s`,ü:`u`,Ç:`C`,Ğ:`G`,İ:`I`,Ö:`O`,Ş:`S`,Ü:`U`};function li(e){return e.trim().replace(/[çğıöşüÇĞİÖŞÜ]/g,e=>ci[e]??e).replace(/\s+/g,`_`).replace(/[^A-Za-z0-9_]/g,``).slice(0,10)}var ui={bt:`app`,clap:`clap`,keypad:`keypad`},di=class{constructor(e,t={}){this.transport=e,this.state={connected:!1,connecting:!1,legacy:!1,version:null,light:!1,door:!1,dnd:!1,quiz:{a:6,b:1},lockedUntil:0,lastSeen:0,rttMs:null},this.log=[],this.id=0,this.pending=new Map,this.listeners={},this.key=null,this.buf=new ri,this.hb=null,this.reconnectTimer=null,this.reconnectDelay=2e3,this.manualClose=!1,this.rawId=900,this.o={timeoutMs:2500,heartbeatMs:0,autoReconnect:!1,maxLog:500,...t},e.onData(e=>this.buf.push(e).forEach(e=>this.onLine(e))),e.onClose(()=>this.onClosed())}on(e,t){let n=this.listeners[e]??=[];return n.push(t),()=>n.splice(n.indexOf(t),1)}fire(e,t){this.listeners[e]?.forEach(e=>e(t))}patch(e){this.state={...this.state,...e},this.fire(`state`,this.state)}addLog(e){let t={t:Date.now(),...e};this.log.push(t),this.log.length>this.o.maxLog&&this.log.shift(),this.fire(`log`,t)}setKey(e){this.key=e}get hasKey(){return!!this.key}async connect(){this.manualClose=!1,this.patch({connecting:!0});try{await this.transport.connect(),this.patch({connected:!0});try{let e=null;for(let t=0;t<3&&!e;t++)try{e=await this.request(`HELLO`)}catch(e){if(t===2||!this.state.connected)throw e}e&&e.kind===`ok`&&this.applyStatus(e.kv),this.patch({legacy:!1,version:e&&e.kind===`ok`?e.kv.v??null:null})}catch{this.patch({legacy:!0,version:`1.0`})}this.reconnectDelay=2e3,this.addLog({type:`conn`,detail:`${this.transport.label} bağlandı`}),this.startHeartbeat()}catch(e){throw this.patch({connected:!1}),e}finally{this.patch({connecting:!1})}}async disconnect(){this.manualClose=!0,this.stopHeartbeat(),this.reconnectTimer&&clearTimeout(this.reconnectTimer),await this.transport.disconnect(),this.onClosed()}onClosed(){this.stopHeartbeat();for(let[,e]of this.pending)clearTimeout(e.timer),e.reject(new U(0,`DISCONNECTED`));this.pending.clear(),this.state.connected&&this.addLog({type:`conn`,detail:`Bağlantı koptu`}),this.patch({connected:!1}),this.o.autoReconnect&&!this.manualClose&&(this.reconnectTimer=setTimeout(()=>{this.connect().catch(()=>this.onClosed())},this.reconnectDelay),this.reconnectDelay=Math.min(this.reconnectDelay*2,3e4))}startHeartbeat(){this.stopHeartbeat(),this.o.heartbeatMs&&!this.state.legacy&&(this.hb=setInterval(async()=>{let e=Date.now();try{await this.request(`PING`),this.patch({rttMs:Date.now()-e})}catch{this.patch({rttMs:null})}},this.o.heartbeatMs))}stopHeartbeat(){this.hb&&clearInterval(this.hb),this.hb=null}async sendRaw(e){this.fire(`raw`,{dir:`out`,line:e.trim()}),await this.transport.write(e.endsWith(`
`)?e:e+`
`)}request(e,t=[]){if(!this.state.connected)return Promise.reject(new U(0,`DISCONNECTED`));let n=this.id=this.id%9999+1;return new Promise((r,i)=>{let a=setTimeout(()=>{this.pending.delete(n),i(new U(0,`TIMEOUT`))},this.o.timeoutMs);this.pending.set(n,{resolve:r,reject:i,timer:a}),this.sendRaw(cr(n,e,t)).catch(e=>{clearTimeout(a),this.pending.delete(n),i(new U(0,String(e?.message??e)))})})}onLine(e){this.fire(`raw`,{dir:`in`,line:e}),this.state.lastSeen=Date.now();let t=sr(e);if(t.kind===`ok`||t.kind===`err`){let e=this.pending.get(t.id);if(!e)return;clearTimeout(e.timer),this.pending.delete(t.id),t.kind===`ok`?e.resolve(t):(t.code===429&&this.patch({lockedUntil:Date.now()+Number(t.args[0]??30)*1e3}),e.reject(new U(t.code,t.name,t.args)))}else{if(t.kind===`event`)return this.onEvent(t.name,t.args,t.kv);t.text===`kapi acik`&&this.addLog({type:`door`,on:!0,source:`app`})}}onEvent(e,t,n){let r=t[0]===`1`,i=ui[n.src]??`unknown`;switch(e){case`LIGHT`:this.patch({light:r}),this.addLog({type:`light`,on:r,source:i});break;case`DOOR`:this.patch({door:r}),r&&this.addLog({type:`door`,on:r,source:i});break;case`DND`:this.patch({dnd:r}),this.addLog({type:`dnd`,on:r,source:i});break;case`QUIZ`:t[0]!==`ask`&&this.addLog({type:`quiz`,result:t[0],source:`keypad`,who:n.who});break;case`FUNC`:t[0]===`ana`?this.addLog({type:`func`,detail:`Ana fonksiyon değişti`}):this.addLog({type:`func`,detail:`${n.name??`Biri`} fonksiyonunu değiştirdi`,who:n.name}),t[0]===`ana`&&this.request(`STATUS`).then(e=>e.kind===`ok`&&this.applyStatus(e.kv)).catch(()=>{});break;case`USER`:this.addLog({type:`user`,detail:`${n.name??`Biri`} ${t[0]===`sil`?`silindi`:`eklendi`}`,who:n.name});break;case`LOCK`:this.patch({lockedUntil:Date.now()+Number(t[0])*1e3}),this.addLog({type:`lock`,detail:`${t[0]} sn kilit`});break;case`BOOT`:this.state.connected&&this.request(`STATUS`).then(e=>e.kind===`ok`&&this.applyStatus(e.kv)).catch(()=>{})}this.fire(`event`,{name:e,args:t,kv:n})}applyStatus(e){let t=Number(e.lock??0);this.patch({light:e.light===`1`,door:e.door===`1`,dnd:e.dnd===`1`,quiz:{a:Number(e.a??6),b:Number(e.b??1)},lockedUntil:t>0?Date.now()+t*1e3:0})}async setLight(e){if(this.state.legacy){let t=e===`toggle`?!this.state.light:e;await this.sendRaw(t?`ışığı aç`:`ışığı kapat`),this.patch({light:t});return}let t=await this.request(`LIGHT`,[e===`toggle`?`T`:e?`1`:`0`]);t.kind===`ok`&&this.patch({light:t.args[0]===`1`})}async blind(e,t=[]){this.rawId=this.rawId>=999?900:this.rawId+1,await this.sendRaw(cr(this.rawId,e,t))}async setDnd(e){if(this.state.legacy){await this.blind(`DND`,[+!!e]),this.patch({dnd:e});return}let t=await this.request(`DND`,[e?`1`:`0`]);t.kind===`ok`&&this.patch({dnd:t.args[0]===`1`})}async requestNonce(){let e=await this.request(`NONCE`);if(e.kind!==`ok`||!e.args[0])throw new U(400,`BAD`);return e.args[0]}async sendSigned(e,t){if(!this.key)throw new U(401,`NOKEY`);let n=await oi(this.key,e,t);return this.request(`SIG`,[n,...t.split(` `)])}async openDoor(){if(this.state.legacy){await this.blind(`DOOR`),this.patch({door:!0}),setTimeout(()=>this.patch({door:!1}),1500);return}let e=await this.requestNonce();await this.sendSigned(e,`DOOR`)}async welcome(){if(this.state.legacy){await this.blind(`WELCOME`),this.patch({door:!0,light:!0}),setTimeout(()=>this.patch({door:!1}),1500);return}let e=await this.requestNonce();await this.sendSigned(e,`WELCOME`)}needReply(){if(this.state.legacy)throw new U(426,`UPGRADE`)}okOrThrow(e){if(e.kind===`ok`)return e;throw e.kind===`err`?new U(e.code,e.name):new U(400,`BAD`)}async listUsers(){this.needReply();let e=this.okOrThrow(await this.request(`USERS`)),t=Object.entries(e.kv).filter(([e])=>/^\d+$/.test(e)).map(([e,t])=>({slot:Number(e),name:t.replace(/_/g,` `)})).sort((e,t)=>e.slot-t.slot);return{admin:e.kv.admin===`1`,users:t}}async login(e,t){this.needReply();let n=this.okOrThrow(await this.request(`LOGIN`,[e,t]));return{slot:Number(n.kv.slot),name:(n.kv.name??``).replace(/_/g,` `),admin:n.kv.admin===`1`,a:Number(n.kv.a??0),b:Number(n.kv.b??0)}}async setMyFunction(e,t,n,r){this.needReply();let i=this.okOrThrow(await this.request(`FSET`,[e,t,n,r]));return{a:Number(i.kv.a),b:Number(i.kv.b)}}async changePin(e,t,n){this.needReply(),this.okOrThrow(await this.request(`PINSET`,[e,t,n]))}async setMaster(e,t,n){this.needReply();let r=this.okOrThrow(await this.request(`MSET`,[e,t,n]));this.patch({quiz:{a:Number(r.kv.a),b:Number(r.kv.b)}})}async addUser(e,t,n){this.needReply(),this.okOrThrow(await this.request(`UADD`,[e,li(t),n]))}async removeUser(e,t){this.needReply(),this.okOrThrow(await this.request(`UDEL`,[e,t]))}},ea={nonceTtlMs:1e4,doorOpenMs:1500,quizRange:99},ta=class{constructor(e){this.o=e,this.kind=`sim`,this.label=`Simülatör (demo)`,this.light=!1,this.dnd=!1,this.door=!1,this.quiz={a:6,b:1},this.users=[{name:`Yusuf_Hoca`,pin:`1234`,a:0,b:0},...Array(9).fill(null)],this.doorOpenCount=0,this.blackhole=!1,this.dataCb=()=>{},this.closeCb=()=>{},this.buf=new ri,this.queue=Promise.resolve(),this.nonce=null,this.fails=0,this.lockedUntil=0,this.connected=!1}async connect(){this.connected=!0,this.emit(`!BOOT v=1.1`)}async disconnect(){this.connected=!1}onData(e){this.dataCb=e}onClose(e){this.closeCb=e}async write(e){if(this.connected&&!this.blackhole)for(let t of this.buf.push(e))this.queue=this.queue.then(()=>this.handle(t)).catch(()=>{})}writeLine(e){return this.write(e+`
`)}drop(){this.connected=!1,this.closeCb()}simulateClap(e){this.dnd||(this.emit(`!CLAP n=${e}`),e===2&&this.setLight(!this.light,`clap`))}simulateKeypad(e,t){if(this.emit(`!QUIZ ask x=${e}`),t===null)return this.emit(`!QUIZ timeout`);let n=null;(n=t===this.quiz.a*e+this.quiz.b?`genel`:this.users.find(n=>n&&n.a&&n.a*e+n.b===t)?.name??null)?(this.emit(`!QUIZ ok who=${n}`),this.openDoor(`keypad`)):this.emit(`!QUIZ fail`)}emit(e){if(!this.connected)return;let t=this.o.latencyMs??20;setTimeout(()=>this.dataCb(e+`
`),t)}setLight(e,t){this.light=e,this.emit(`!LIGHT ${+!!e} src=${t}`)}openDoor(e){return!this.door&&(this.door=!0,this.doorOpenCount++,this.emit(`!DOOR 1 src=${e}`),setTimeout(()=>{this.door=!1,this.emit(`!DOOR 0`)},this.o.doorOpenMs??ea.doorOpenMs),!0)}lockRemaining(){return Math.max(0,Math.ceil((this.lockedUntil-Date.now())/1e3))}status(){return`light=${+!!this.light} door=${+!!this.door} dnd=${+!!this.dnd} a=${this.quiz.a} b=${this.quiz.b} lock=${this.lockRemaining()}`}async handle(e){if(!e.startsWith(`#`)){let t=ni(e);t?.verb===`LIGHT`?this.setLight(t.args[0]===`1`,`bt`):t?.verb===`LEGACY_DOOR`&&this.emit(`kapi komutu kapali`);return}let[t,n=``,...r]=e.split(/\s+/),i=t.slice(1),a=e=>this.emit(`+${i} ${e}`),o=(e,t,n=``)=>this.emit(`-${i} ${e} ${t}${n?` `+n:``}`);switch(n){case`HELLO`:return a(`HELLO v=1.1 ${this.status()}`);case`PING`:return a(`PONG`);case`STATUS`:return a(`STATUS ${this.status()}`);case`LIGHT`:{let e=r[0];if(e!==`1`&&e!==`0`&&e!==`T`)return o(400,`BAD`);let t=e===`T`?!this.light:e===`1`;return this.setLight(t,`bt`),a(`LIGHT ${+!!t}`)}case`DND`:return r[0]!==`1`&&r[0]!==`0`?o(400,`BAD`):(this.dnd=r[0]===`1`,this.emit(`!DND ${r[0]} src=bt`),a(`DND ${r[0]}`));case`NONCE`:{let e=W(crypto.getRandomValues(new Uint8Array(8)));return this.nonce={v:e,t:Date.now()},a(`NONCE ${e}`)}case`SIG`:return this.handleSigned(r,a,o);case`USERS`:case`LOGIN`:case`FSET`:case`PINSET`:case`MSET`:case`UADD`:case`UDEL`:return this.handleUsers(n,r,a,o);default:return o(404,`UNKNOWN`)}}badAuth(e){this.fails++;let t=this.fails>=6?300:this.fails===3?30:0;return t&&(this.lockedUntil=Date.now()+t*1e3,this.emit(`!LOCK ${t}`)),e(401,`AUTH`)}signIn(e,t,n){let r=this.lockRemaining();if(r>0)return n(429,`LOCKED`,String(r)),!1;let i=this.users[e];return i?!/^\d{4}$/.test(t)||t!==i.pin?(this.badAuth(n),!1):(this.fails=0,!0):(e===0?n(415,`NOADMIN`):n(414,`NOUSER`),!1)}conflicts(e,t,n,r){for(let i=0;i<=9;i++){let a=e*i+t;if(r&&a===this.quiz.a*i+this.quiz.b)return!0;for(let e=0;e<this.users.length;e++){let t=this.users[e];if(e!==n&&t&&t.a&&a===t.a*i+t.b)return!0}}return!1}handleUsers(e,t,n,r){let i=(e,t,n)=>e!==void 0&&/^\d+$/.test(e)&&Number(e)>=t&&Number(e)<=n?Number(e):null,a=()=>r(400,`BAD`);if(e===`USERS`){let e=this.users.map((e,t)=>e?` ${t}=${e.name}`:``).join(``);return n(`USERS admin=${+!!this.users[0]}${e}`)}if(e===`LOGIN`){let e=i(t[0],0,9);if(t.length!==2||e===null)return a();if(!this.signIn(e,t[1],r))return;let o=this.users[e];return n(`LOGIN slot=${e} name=${o.name} admin=${+(e===0)} a=${o.a} b=${o.b}`)}if(e===`FSET`){let e=i(t[0],0,9),o=i(t[2],1,99),s=i(t[3],0,99);if(t.length!==4||e===null||o===null||s===null)return a();if(!this.signIn(e,t[1],r))return;if(this.conflicts(o,s,e,!0))return r(412,`CONFLICT`);let c=this.users[e];return c.a=o,c.b=s,this.emit(`!FUNC kisi name=${c.name}`),n(`FSET a=${o} b=${s}`)}if(e===`PINSET`){let e=i(t[0],0,9);return t.length!==3||e===null||!/^\d{4}$/.test(t[2])?a():this.signIn(e,t[1],r)?(this.users[e].pin=t[2],n(`PINSET`)):void 0}if(e===`MSET`){let e=i(t[1],1,99),o=i(t[2],0,99);if(t.length!==3||e===null||o===null)return a();if(!this.signIn(0,t[0],r))return;for(let t=0;t<=9;t++)for(let n of this.users)if(n&&n.a&&e*t+o===n.a*t+n.b)return r(412,`CONFLICT`);return this.quiz={a:e,b:o},this.emit(`!FUNC ana`),n(`MSET a=${e} b=${o}`)}if(e===`UADD`){if(t.length!==3||!/^[A-Za-z0-9_]{1,10}$/.test(t[1])||!/^\d{4}$/.test(t[2]))return a();if(!this.signIn(0,t[0],r))return;if(this.users.some(e=>e&&e.name.toLowerCase()===t[1].toLowerCase()))return r(416,`EXISTS`);let e=this.users.findIndex((e,t)=>t>0&&!e);return e<0?r(413,`FULL`):(this.users[e]={name:t[1],pin:t[2],a:0,b:0},this.emit(`!USER ekle name=${t[1]}`),n(`UADD slot=${e}`))}let o=i(t[1],1,9);if(t.length!==2||o===null)return a();if(!this.signIn(0,t[0],r))return;let s=this.users[o];return s?(this.emit(`!USER sil name=${s.name}`),this.users[o]=null,n(`UDEL`)):r(414,`NOUSER`)}async handleSigned(e,t,n){let r=this.lockRemaining();if(r>0)return n(429,`LOCKED`,String(r));let[i,...a]=e,o=this.nonce;if(this.nonce=null,!o||Date.now()-o.t>ea.nonceTtlMs)return n(410,`NONCE`);let s=a.join(` `);if(i!==await oi(this.o.key,o.v,s)){this.fails++;let e=this.fails>=6?300:this.fails===3?30:0;return e&&(this.lockedUntil=Date.now()+e*1e3,this.emit(`!LOCK ${e}`)),n(401,`AUTH`)}this.fails=0;let[c,...l]=a;return c===`DOOR`?this.openDoor(`bt`)?t(`DOOR`):n(409,`BUSY`):c===`WELCOME`?(this.emit(`!WELCOME`),[!0,!1,!0,!1,!0].forEach((e,t)=>setTimeout(()=>this.setLight(e,`welcome`),t*150)),this.openDoor(`welcome`)?t(`WELCOME`):n(409,`BUSY`)):n(404,`UNKNOWN`)}},na=`00001101-0000-1000-8000-00805f9b34fb`,ra=()=>typeof navigator<`u`&&`serial`in navigator,ia=class{constructor(e=9600){this.baudRate=e,this.kind=`web-serial`,this.label=`Web Serial (PC)`,this.port=null,this.reader=null,this.dataCb=()=>{},this.closeCb=()=>{},this.closing=!1}onData(e){this.dataCb=e}onClose(e){this.closeCb=e}async connect(){if(!ra())throw Error(`Bu tarayıcı Web Serial desteklemiyor (masaüstü Chrome/Edge gerekir).`);let e=navigator.serial,t=/Electron/i.test(navigator.userAgent);this.port=await e.requestPort(t?{}:{allowedBluetoothServiceClassIds:[na]}),await this.port.open({baudRate:this.baudRate}),this.closing=!1,this.readLoop()}async readLoop(){let e=new TextDecoder;try{for(;this.port?.readable;){for(this.reader=this.port.readable.getReader();;){let{value:t,done:n}=await this.reader.read();if(n)break;t&&this.dataCb(e.decode(t,{stream:!0}))}this.reader.releaseLock()}}catch{}this.closing||this.closeCb()}async disconnect(){this.closing=!0;try{await this.reader?.cancel()}catch{}try{await this.port?.close()}catch{}this.port=null}async write(e){let t=this.port?.writable?.getWriter();if(!t)throw Error(`Port kapalı`);try{await t.write(new TextEncoder().encode(e))}finally{t.releaseLock()}}},aa=`modulepreload`,oa=function(e,t){return new URL(e,t).href},sa={},G={},ca=function(e){return e.pathname.endsWith(`.css`)},la=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},K=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=oa(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=ca(i);return la(sa,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?G[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:aa,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete G[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(G[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},q=V(`SpeechRecognition`,{web:()=>K(()=>import(`./web-CXlEaFgK.js`).then(e=>new e.SpeechRecognitionWeb),[],import.meta.url)}),ua={bir:1,iki:2,uc:3,dort:4,bes:5,alti:6,yedi:7,sekiz:8,dokuz:9,on:10,onbes:15,yirmi:20,otuz:30,kirk:40,elli:50};function da(e){if(/\byarim saat\b/.test(e))return 30;let t=e.match(/\b(\d+|[a-z]+)\s*(dakika|dk|saat)\b/);if(!t)return null;let n=/^\d+$/.test(t[1])?Number(t[1]):ua[t[1]];return n?t[2]===`saat`?n*60:n:null}function eo(e){let t=ur(e);if(!t)return null;if(/yusuf\s*hoca\w*\s+gel/.test(t))return{kind:`welcome`};let n=/\b(kapat|kapa|sondur|kaldir|bitir|durdur)\w*/.test(t),r=/\b(ac|acik|yak|calistir|baslat)\w*/.test(t);if(/zamanlayici|sayac/.test(t)&&/(iptal|kaldir|durdur|sil)/.test(t))return{kind:`timer-cancel`};if(/rahatsiz|sessiz/.test(t))return{kind:`dnd`,on:!n};if(/isi[gk]|lamba/.test(t)){let e=da(t);if(e&&n)return{kind:`timer`,minutes:Math.min(e,480)};if(n)return{kind:`light`,on:!1};if(r)return{kind:`light`,on:!0}}return/\bkapi/.test(t)&&/\bac\w*/.test(t)&&!n?{kind:`door`}:null}var to=()=>globalThis.SpeechRecognition??globalThis.webkitSpeechRecognition??null,no=()=>B.isNativePlatform(),ro=()=>no()||!!to();async function io(){if(!(await q.available()).available)throw Error(`unsupported`);if((await q.requestPermissions()).speechRecognition!==`granted`)throw Error(`not-allowed`);return(await q.start({language:`tr-TR`,maxResults:1,partialResults:!1,popup:!1})).matches?.[0]??``}function ao(){return no()?io():new Promise((e,t)=>{let n=to();if(!n)return t(Error(`unsupported`));let r=new n;r.lang=`tr-TR`,r.interimResults=!1,r.maxAlternatives=1;let i=``;r.onresult=e=>{i=e.results?.[0]?.[0]?.transcript??``},r.onerror=e=>t(Error(e?.error??`error`)),r.onend=()=>e(i);try{r.start()}catch(e){t(e)}})}var oo=`kapi.settings.v1`,so=`kapi.log.v1`,co=60;function lo(e,t){try{let n=localStorage.getItem(e);return n?{...t,...JSON.parse(n)}:t}catch{return t}}function uo(e){try{let t=localStorage.getItem(e);return t?JSON.parse(t):[]}catch{return[]}}function es(e){let t=document.documentElement,n=e.theme===`acik`||e.theme===`otomatik`&&matchMedia(`(prefers-color-scheme: light)`).matches;t.dataset.theme=n?`acik`:`koyu`,t.style.fontSize=e.bigText?`118%`:``,document.querySelector(`meta[name=theme-color]`)?.setAttribute(`content`,n?`#f4f6fb`:`#0a1020`)}var J=new class extends EventTarget{constructor(...e){super(...e),this.session=null,this.state=null,this.settings=lo(oo,{keyHex:``,haptics:!0,lastBt:null,lastKind:null,schedule:{enabled:!1,on:`08:30`,off:`17:00`},welcome:!1,account:null,theme:`otomatik`,bigText:!1,pcs:Array(14).fill(!1)}),this.log=uo(so).filter(e=>e.t>Date.now()-co*864e5),this.raw=[],this.toasts=[],this.lightOffAt=null,this.timerHandle=null,this.voice={listening:!1,heard:``},this.pendingDoor=!1,this.clapAt=0,this.snoozeUntil=0,this.lastFired=``,this.lastWelcome=0,this.toastId=0,this.unsubs=[],this.users=[],this.adminReady=!0,this.myFn=null}get sim(){return this.session?.transport.kind===`sim`?this.session.transport:null}changed(){this.dispatchEvent(new Event(`change`))}saveSettings(e){this.settings={...this.settings,...e};try{localStorage.setItem(oo,JSON.stringify(this.settings))}catch{}this.session?.setKey(this.keyBytes()),es(this.settings),this.changed()}keyBytes(){try{return this.settings.keyHex.length===32?ii(this.settings.keyHex):null}catch{return null}}ensureKey(){this.settings.keyHex||this.saveSettings({keyHex:si()})}toast(e,t=`info`){if(this.toasts.some(t=>t.text===e))return;let n={id:++this.toastId,text:e,tone:t};this.toasts=[...this.toasts,n],this.changed(),setTimeout(()=>{this.toasts=this.toasts.filter(e=>e.id!==n.id),this.changed()},3200)}buzz(e){if(this.settings.haptics&&`vibrate`in navigator)try{navigator.vibrate(e)}catch{}}async connect(e,t){await this.disconnect(),this.ensureKey();let n;if(e===`sim`)n=new ta({key:this.keyBytes()});else if(e===`web-serial`)n=new ia;else{let{AndroidSppTransport:e}=await K(async()=>{let{AndroidSppTransport:e}=await import(`./android-spp-B6fuZItO.js`);return{AndroidSppTransport:e}},[],import.meta.url);n=new e(t.address,t.name)}let r=new di(n,{heartbeatMs:8e3,autoReconnect:e!==`sim`,timeoutMs:2500});r.setKey(this.keyBytes()),this.session=r,this.unsubs=[r.on(`state`,e=>{this.state=e,e.light||(this.lightOffAt=null),this.changed()}),r.on(`log`,e=>this.onLog(e)),r.on(`raw`,e=>{this.raw=[...this.raw.slice(-199),{...e,t:Date.now()}],this.changed()})],this.state=r.state,this.timerHandle??=setInterval(()=>this.checkTimer(),1e3),this.saveSettings({lastKind:e,lastBt:t??this.settings.lastBt});try{await r.connect(),r.state.legacy?this.toast(`Karttan cevap gelmiyor. Komutlar yine de gönderilir, durum tahmini gösterilir.`,`warn`):this.afterConnect()}catch(e){throw this.toast(e?.message?`Bağlanamadım: ${e.message}`:`Bağlanamadım. Cihaz açık ve yakında mı?`,`warn`),e}}async disconnect(){this.unsubs.forEach(e=>e()),this.unsubs=[];let e=this.session;if(this.session=null,this.state=null,this.lightOffAt=null,this.pendingDoor=!1,e)try{await e.disconnect()}catch{}this.changed()}onLog(e){this.log=[...this.log.slice(-999),e];try{localStorage.setItem(so,JSON.stringify(this.log))}catch{}e.type===`light`&&e.source===`clap`&&(this.clapAt=Date.now()),e.type===`door`&&e.on&&this.buzz([30,60,30]),e.type===`conn`&&e.detail===`Bağlantı koptu`&&this.toast(`Bağlantı koptu, yeniden deniyorum.`,`warn`),this.changed()}clearLog(){this.log=[];try{localStorage.removeItem(so)}catch{}this.changed()}async toggleLight(){if(this.session)try{this.buzz(15),await this.session.setLight(`toggle`)}catch(e){this.fail(e)}}async setLightTimer(e){this.session&&(e==null?(this.lightOffAt=null,this.changed()):(this.state?.light||await this.toggleLight(),this.state?.light&&(this.lightOffAt=Date.now()+e*6e4,this.timerHandle??=setInterval(()=>this.checkTimer(),1e3),this.changed())))}checkTimer(){this.lightOffAt!=null&&Date.now()>=this.lightOffAt&&(this.lightOffAt=null,this.state?.light&&this.session?.setLight(!1).then(()=>this.toast(`Süre doldu, ışık kapatıldı.`,`ok`)).catch(e=>this.fail(e)),this.changed()),this.checkSchedule()}checkSchedule(){let e=this.settings.schedule;if(!e.enabled||!this.session)return;let t=new Date,n=`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`,r=t.toDateString();n===e.on&&this.lastFired!==`on ${r}`&&(this.lastFired=`on ${r}`,this.scene(`ders`)),n===e.off&&this.lastFired!==`off ${r}`&&(this.lastFired=`off ${r}`,this.scene(`bitti`))}snooze(){this.snoozeUntil=Date.now()+36e5,this.changed()}setPc(e,t){let n=[...this.settings.pcs];n[e]=t,this.saveSettings({pcs:n})}setAllPcs(e){this.saveSettings({pcs:this.settings.pcs.map(()=>e)})}saveSchedule(e){this.saveSettings({schedule:{...this.settings.schedule,...e}})}async toggleDnd(e){if(this.session)try{this.buzz(15),await this.session.setDnd(e??!this.state?.dnd)}catch(e){this.fail(e)}}async scene(e){if(this.session)try{e===`ders`?(await this.session.setLight(!0),await this.session.setDnd(!0),this.toast(`Ders modu: ışık açık, alkış kapalı.`,`ok`)):(this.lightOffAt=null,await this.session.setLight(!1),await this.session.setDnd(!1),this.toast(`Ders bitti: ışık kapandı, alkış açık.`,`ok`))}catch(e){this.fail(e)}}get voiceOk(){return ro()}async listen(){if(this.session&&!this.voice.listening){if(!ro())return this.toast(`Bu cihazda sesli komut desteklenmiyor. Chrome kullan.`,`warn`);this.voice={listening:!0,heard:``},this.buzz(20),this.changed();try{let e=await ao();if(this.voice={listening:!1,heard:e},this.changed(),setTimeout(()=>{this.voice.heard===e&&(this.voice={...this.voice,heard:``},this.changed())},4e3),!e)return this.toast(`Bir şey duyamadım, tekrar dene.`,`warn`);let t=eo(e);if(!t)return this.toast(`Anlayamadım: “${e}”`,`warn`);await this.runVoice(t)}catch(e){this.voice={listening:!1,heard:``},this.toast(e?.message===`not-allowed`?`Mikrofon izni gerekli.`:`Sesi alamadım, tekrar dene.`,`warn`),this.changed()}}}async runVoice(e){switch(e.kind){case`light`:return this.session?.setLight(e.on).catch(e=>this.fail(e));case`dnd`:return this.toggleDnd(e.on);case`timer`:return await this.setLightTimer(e.minutes),this.toast(`Işık ${e.minutes} dk sonra kapanacak.`,`ok`);case`timer-cancel`:return this.setLightTimer(null);case`welcome`:return this.welcome();case`door`:this.pendingDoor=!0,this.changed()}}async welcome(e=!1){if(this.session){if(!e&&!this.settings.welcome)return this.toast(`Sesle kapı açma kapalı. Ayarlar'dan açabilirsin.`,`warn`);if(this.state?.dnd)return this.toast(`Rahatsız etme açıkken sesle kapı açılmaz.`,`warn`);if(!e&&Date.now()-this.lastWelcome<6e5)return this.toast(`Az önce açıldı, 10 dakika sonra tekrar dene.`,`warn`);this.lastWelcome=Date.now();try{this.buzz([40,40,40]),await this.session.welcome(),this.toast(`Hoş geldin: kapı ve ışık açıldı.`,`ok`)}catch(e){this.lastWelcome=0,this.fail(e)}}}async openDoor(){if(!this.session)return!1;try{return await this.session.openDoor(),!0}catch(e){return this.fail(e),!1}}async afterConnect(){await this.refreshUsers();let e=this.settings.account;if(e&&this.session)try{let t=await this.session.login(e.slot,e.pin);this.saveSettings({account:{slot:t.slot,name:t.name,admin:t.admin,pin:e.pin}}),this.myFn={a:t.a,b:t.b},this.changed()}catch(e){e instanceof U&&[401,414,415].includes(e.code)&&(this.saveSettings({account:null}),this.myFn=null,this.toast(`Hesap girişin geçersiz oldu, tekrar giriş yap.`,`warn`))}}async refreshUsers(){if(this.session&&!this.state?.legacy)try{let e=await this.session.listUsers();this.users=e.users,this.adminReady=e.admin,this.changed()}catch(e){this.fail(e)}}pinFail(e){if(e instanceof U&&e.code===401)return this.toast(`PIN yanlış.`,`warn`);this.fail(e)}async signIn(e,t){if(this.session)try{let n=await this.session.login(e,t);this.saveSettings({account:{slot:n.slot,name:n.name,admin:n.admin,pin:t}}),this.myFn={a:n.a,b:n.b},this.toast(`Merhaba ${n.name}.`,`ok`),this.changed()}catch(e){this.pinFail(e)}}signOut(){this.saveSettings({account:null}),this.myFn=null,this.changed()}async saveMyFunction(e,t){let n=this.settings.account;if(!this.session||!n)return!1;try{return this.myFn=await this.session.setMyFunction(n.slot,n.pin,e,t),this.toast(`Fonksiyonun kaydedildi.`,`ok`),this.changed(),!0}catch(e){return this.pinFail(e),!1}}async changeMyPin(e){let t=this.settings.account;if(!this.session||!t)return!1;try{return await this.session.changePin(t.slot,t.pin,e),this.saveSettings({account:{...t,pin:e}}),this.toast(`PIN değişti.`,`ok`),!0}catch(e){return this.pinFail(e),!1}}async saveMaster(e,t){let n=this.settings.account;if(!this.session||!n?.admin)return!1;try{return await this.session.setMaster(n.pin,e,t),this.toast(`Ana fonksiyon değişti.`,`ok`),!0}catch(e){return this.pinFail(e),!1}}async addUser(e,t){let n=this.settings.account;if(!this.session||!n?.admin)return!1;try{return await this.session.addUser(n.pin,e,t),this.toast(`Kişi eklendi. Kendi fonksiyonunu girişten sonra o belirleyecek.`,`ok`),await this.refreshUsers(),!0}catch(e){return this.pinFail(e),!1}}async removeUser(e){let t=this.settings.account;if(this.session&&t?.admin)try{await this.session.removeUser(t.pin,e),this.toast(`Kişi silindi.`,`ok`),await this.refreshUsers()}catch(e){this.pinFail(e)}}fail(e){let t=e instanceof U?e.code:-1,n={0:`Cihaz cevap vermedi. Bluetooth menzilinde misin?`,400:`Cihaz komutu anlamadı.`,401:`İmza tutmadı. Bu telefonun anahtarı cihazdakiyle aynı değil (Ayarlar).`,404:`Cihaz bu komutu bilmiyor. Firmware güncel mi?`,409:`Kapı zaten açık.`,410:`Güvenlik kodunun süresi doldu, tekrar dene.`,412:`Bu fonksiyon başka birininkiyle ya da ana fonksiyonla aynı sonucu veriyor. Başka bir fonksiyon dene.`,413:`Kişi listesi dolu (Yusuf Hoca dahil en fazla 10 kişi).`,414:`Böyle bir kişi yok.`,415:`Yönetici hesabı kurulmamış. Arduino'ya USB ile "ADMIN 1234" gönder (1234 yerine istediğin 4 haneli PIN).`,416:`Bu isimde biri zaten var.`,426:`Hesaplar ve kapı için karttan cevap gelmeli. Bluetooth bağlantısını kontrol et.`,429:`Çok fazla hatalı deneme. Kilit süresi bitince tekrar dene.`},r=String(e?.message??e);if(r.includes(`BAGLANTI_KOPTU`)||r.includes(`DISCONNECTED`)||r.includes(`Failed to send`))return this.toast(`Bluetooth bağlantısı koptu, yeniden bağlanılıyor…`,`warn`);if(t===401&&!this.session?.hasKey)return this.toast(`Önce Ayarlar'dan cihaz anahtarını gir.`,`warn`);this.toast(n[t]??`Beklenmeyen hata: ${String(e?.message??e)}`,`warn`),this.buzz([80,40,80])}};es(J.settings),matchMedia(`(prefers-color-scheme: light)`).addEventListener?.(`change`,()=>es(J.settings));var Y=class extends L{constructor(...e){super(...e),this.onChange=()=>this.requestUpdate()}connectedCallback(){super.connectedCallback(),J.addEventListener(`change`,this.onChange)}disconnectedCallback(){J.removeEventListener(`change`,this.onChange),super.disconnectedCallback()}},X=o`
  :host { display: block; color: var(--metin); font-family: var(--yazi); }
  * { box-sizing: border-box; }
  button { font: inherit; color: inherit; cursor: pointer; }
  button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--odak); outline-offset: 2px; }
  .math { font-family: var(--matematik); font-style: italic; font-feature-settings: 'lnum'; }
  .muted { color: var(--soluk); }
  .btn {
    border: 1px solid var(--cizgi); background: var(--yuzey-2); border-radius: 10px;
    padding: 10px 14px; font-weight: 550; min-height: 44px;
  }
  .btn:hover { border-color: var(--cizgi-guclu); }
  .btn.primary { background: var(--mercan); color: #1d0a08; border-color: transparent; font-weight: 650; }
  .btn.danger { color: var(--alarm); }
  .btn[disabled] { opacity: .45; cursor: not-allowed; }
  h2 { font-size: 1.35rem; font-weight: 650; letter-spacing: -0.01em; margin: 0 0 4px; }
  h3 { font-size: 1rem; font-weight: 620; margin: 0 0 8px; }
  p { margin: 0; line-height: 1.5; }
  @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; } }
`;function ts(e,t,n,r=0){if(!t||n<r)return!1;let i=null,a=0;for(let t of e)t.type!==`conn`&&(a=Math.max(a,t.t),t.type===`light`&&(i=t.on?t.t:null));return i!=null&&n-i>27e5&&n-a>27e5}var Z=(e,t)=>`${e===1?``:e===-1?`−`:e}x ${t<0?`−`:`+`} ${Math.abs(t)}`;function Q(e){let t={app:`Telefondan`,clap:`Alkışla`,keypad:`Tuş takımından`,unknown:``}[e.source??`unknown`];switch(e.type){case`light`:return`${t} ışık ${e.on?`açıldı`:`kapandı`}`.trim();case`door`:return`${t} kapı açıldı`.trim();case`quiz`:return e.result===`ok`?e.who&&e.who!==`genel`?`${e.who.replace(/_/g,` `)} odaya girdi`:`Biri ana fonksiyonla odaya girdi`:e.result===`fail`?`Tuş takımında yanlış cevap`:`Tuş takımında süre doldu`;case`func`:case`user`:return(e.detail??``).replace(/_/g,` `);case`dnd`:return`${t} rahatsız etme ${e.on?`açıldı`:`kapandı`}`.trim();case`lock`:return`Hatalı denemeler: ${e.detail}`;default:return e.detail??``}}var ns=e=>new Date(e).toLocaleTimeString(`tr-TR`,{hour:`2-digit`,minute:`2-digit`}),rs=class extends Y{static{this.properties={now:{state:!0}}}constructor(){super(),this.tick=null,this.tapDoor=()=>{let e=this.doorBlocked();if(e)return J.toast(e,`warn`);J.state?.door||(J.buzz(20),J.openDoor())},this.now=Date.now()}connectedCallback(){super.connectedCallback(),this.tick=setInterval(()=>this.now=Date.now(),1e3)}disconnectedCallback(){this.tick&&clearInterval(this.tick),super.disconnectedCallback()}lockLeft(){return Math.max(0,Math.ceil(((J.state?.lockedUntil??0)-this.now)/1e3))}doorBlocked(){let e=J.state;return e?.connected?!e.legacy&&!J.settings.keyHex?`Ayarlar'dan anahtar ekle`:this.lockLeft()?`${this.lockLeft()} sn bekle`:null:`Bağlı değil`}lightSince(){if(!J.state?.light)return null;for(let e=J.log.length-1;e>=0;e--){let t=J.log[e];if(t.type===`light`)return t.on?t.t:null}return null}today(){let e=new Date;e.setHours(0,0,0,0);let t=J.log.filter(t=>t.t>=e.getTime()),n=t.filter(e=>e.type===`door`&&e.on).length,r=t.filter(e=>e.type===`light`),i=0,a=null;for(let e of r)e.on&&a==null&&(a=e.t),!e.on&&a!=null&&(i+=e.t-a,a=null);a!=null&&J.state?.light&&(i+=this.now-a);let o=Array.from({length:24},(e,n)=>t.filter(e=>e.type!==`conn`&&new Date(e.t).getHours()===n).length);return{doors:n,ms:i,turns:r.filter(e=>e.on).length,hours:o}}dur(e){let t=Math.round(e/6e4);return t<60?`${t} dk`:`${Math.floor(t/60)} sa ${t%60} dk`}mmss(e){let t=Math.max(0,Math.ceil(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}led(e,t,n,r=``){return O`<div class="led ${e?`on`:``}" style="--c:${t}"><i></i><span>${n}</span>${r?O`<small>${r}</small>`:``}</div>`}render(){let e=J.state,t=e?.quiz??{a:6,b:1},n=!!e?.connected,r=!!e?.door,i=!!e?.light,a=this.lockLeft(),o=!!J.settings.keyHex,s=this.doorBlocked(),c=J.log.filter(e=>e.type!==`conn`).slice(-4).reverse(),l=c[0];J.settings.schedule;let u=this.lightSince(),d=u!=null&&this.now-u>36e5;return O`
      <section class="leds" aria-label="Anlık durum">
        ${this.led(n,`var(--tamam)`,`Bağlantı`,n?e.rttMs==null?`Hazır`:`${e.rttMs} ms`:`Yok`)}
        ${this.led(i,`var(--isik)`,`Işık`,i?`Açık`:`Kapalı`)}
        ${this.led(r,`var(--tamam)`,`Kapı`,r?`Açık`:`Kilitli`)}
        ${this.led(o&&!a,a?`var(--alarm)`:`var(--tamam)`,a?`Kilit`:`Anahtar`,a?`${a} sn`:o?`Tamam`:`Yok`)}
      </section>

      ${ts(J.log,i,this.now,J.snoozeUntil)?O`
        <div class="empty-hint" role="status">
          <span>Oda boş olabilir, ışık uzun süredir açık.</span>
          <div><button class="btn primary" @click=${()=>J.toggleLight()}>Işığı kapat</button><button class="btn" @click=${()=>J.snooze()}>1 saat sonra sor</button></div>
        </div>`:``}

      <div class="grid">
        <button class="tile light ${i?`on`:``}" ?disabled=${!n} role="switch" aria-checked=${i?`true`:`false`}
          @click=${()=>{J.buzz(15),J.toggleLight()}}>
          ${this.now-J.clapAt<1100?O`<i class="clap"></i><span class="clap-tag">Alkış</span>`:``}
          <svg class="bulb" viewBox="0 0 24 24" aria-hidden="true"><g class="rays"><path d="M2.5 9H1M21.5 9H23M4.6 2.6 3.5 1.5M19.4 2.6l1.1-1.1M12 .2V-1"/></g><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></svg>
          <strong>Işık</strong>
          <span class="state">${i?`Açık`:`Kapalı`}</span>
          <span class="hint">${i?d?`1 saatten uzun açık · kapatmak için dokun`:`Kapatmak için dokun`:`Açmak için dokun`}</span>
        </button>

        <button class="tile door ${r?`open`:``} ${s&&!r?`blocked`:``}" aria-disabled=${s&&!r?`true`:`false`} @click=${this.tapDoor}>
          ${r?O`<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="100"/></svg>`:``}
          <svg class="doorsvg ${r?`open`:``}" viewBox="0 0 24 24" aria-hidden="true">
            <rect class="gap" x="5" y="3" width="14" height="18" rx="1"/>
            <path d="M3 21h18"/>
            <g class="leaf"><rect x="5" y="3" width="14" height="18" rx="1"/><circle cx="16.5" cy="12.5" r=".9"/></g>
          </svg>
          <strong>Kapı</strong>
          <span class="state">${r?`Açık`:`Kilitli`}</span>
          <span class="hint">${r?`Birazdan kilitlenir`:s??`Açmak için dokun`}</span>
        </button>
      </div>

      <section class="scenes" aria-label="Hazır modlar">
        <button class="scene" ?disabled=${!n} @click=${()=>J.scene(`ders`)}><b>Ders başladı</b><span>Işık açık, alkış kapalı</span></button>
        <button class="scene" ?disabled=${!n} @click=${()=>J.scene(`bitti`)}><b>Ders bitti</b><span>Işık kapalı, alkış açık</span></button>
        <button class="scene wide" ?disabled=${!n||!!s} @click=${()=>J.welcome(!0)}><b>Yusuf hoca geldi</b><span>${s??`Kapı açılır, ışık iki kez yanıp söner`}</span></button>
      </section>

      ${(()=>{let e=this.today(),t=Math.max(1,...e.hours),n=new Date(this.now).getHours();return O`
      <section class="today" aria-label="Bugün">
        <div><b>${e.doors}</b><span>kapı açıldı</span></div>
        <div><b>${e.turns}</b><span>kez ışık yandı</span></div>
        <div><b>${this.dur(e.ms)}</b><span>ışık açık kaldı</span></div>
        <div class="bars" aria-hidden="true">${e.hours.map((e,r)=>O`<i class=${r===n?`now`:``} style="height:${e?6+e/t*26:3}px; opacity:${e?1:.35}"></i>`)}<small>Bugün, saat saat</small></div>
      </section>`})()}

      ${J.pendingDoor?O`
        <div class="sheet" role="alertdialog" aria-label="Kapıyı aç">
          <p><strong>Kapı açılsın mı?</strong><br><span class="muted small">Sesle gelen kapı komutları onay ister.</span></p>
          <div class="row"><button class="btn primary" @click=${()=>{J.pendingDoor=!1,J.changed(),this.tapDoor()}}>Aç</button><button class="btn" @click=${()=>{J.pendingDoor=!1,J.changed()}}>Vazgeç</button></div>
        </div>`:``}

      ${l?O`<p class="last">Son işlem: ${Q(l).toLowerCase()} · ${ns(l.t)}</p>`:``}

      <section class="card fn">
        <div class="fn-head">
          <span class="label">Ana fonksiyon</span>
        </div>
        <p class="math big">f(x) = ${Z(t.a,t.b)}</p>
        <p class="muted small">Herkes bilir. Kendi fonksiyonun ve ana fonksiyonu değiştirmek için Hesap sekmesine bak.</p>
      </section>

      <div class="say-bubble ${J.voice.listening||J.voice.heard?`show`:``}" aria-live="polite">
        ${J.voice.listening?`Dinliyorum…`:J.voice.heard?O`“${J.voice.heard}”`:``}
      </div>
      <button class="fab ${J.voice.listening?`on`:``}" ?disabled=${!n} @click=${()=>J.listen()} aria-label="Sesli komut ver" title="Sesli komut">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/></svg>
      </button>

      <section class="recent">
        <h3>Son olaylar</h3>
        ${c.length?O`<ul>${c.map(e=>O`<li class=${e.type}><i></i><span>${Q(e)}</span><time>${ns(e.t)}</time></li>`)}</ul>`:O`<p class="muted">Henüz olay yok.</p>`}
      </section>
    `}static{this.styles=[X,o`
    :host { display: grid; gap: 16px; padding-bottom: 24px; }

    /* anlık durum ışıkları */
    .leds { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 20px; padding: 14px 6px; }
    .led { display: grid; justify-items: center; gap: 2px; text-align: center; min-width: 0; }
    .led i { width: 12px; height: 12px; border-radius: 50%; background: #2a313c; transition: background .3s, box-shadow .3s; margin-bottom: 4px; }
    .led.on i { background: var(--c); box-shadow: 0 0 0 3px color-mix(in srgb, var(--c) 22%, transparent), 0 0 14px var(--c); }
    .led span { font-size: .8rem; color: var(--soluk); }
    .led small { font-size: .78rem; color: var(--metin); font-variant-numeric: tabular-nums; white-space: nowrap; }

    /* ışık ve kapı */
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .tile {
      display: grid; justify-items: center; align-content: center; gap: 2px; text-align: center; min-height: 210px; padding: 20px 12px;
      background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 24px; transition: border-color .3s, box-shadow .3s, background .3s;
    }
    .empty-hint { display: grid; gap: 10px; padding: 14px 16px; border: 1px solid color-mix(in srgb, var(--isik) 50%, var(--cizgi)); background: color-mix(in srgb, var(--isik) 9%, var(--yuzey)); border-radius: 18px; }
    .empty-hint div { display: flex; gap: 8px; flex-wrap: wrap; }
    .tile svg { overflow: visible; }
    .bulb .rays { opacity: 0; stroke-width: 1.6; transition: opacity .35s; }
    .light.on .bulb .rays { opacity: 1; animation: isin 2.4s ease-in-out infinite alternate; }
    @keyframes isin { from { opacity: .45; } to { opacity: 1; } }
    .light.on .bulb path:not(:first-child) { fill: color-mix(in srgb, var(--isik) 28%, transparent); transition: fill .35s; }
    .doorsvg .gap { fill: transparent; transition: fill .4s; }
    .doorsvg.open .gap { fill: color-mix(in srgb, var(--tamam) 30%, transparent); }
    .doorsvg .leaf { transform-box: fill-box; transform-origin: left center; transition: transform .45s cubic-bezier(.3,.8,.3,1); fill: var(--yuzey-2); }
    .doorsvg .leaf circle { fill: currentColor; stroke: none; }
    .doorsvg.open .leaf { transform: skewY(-9deg) scaleX(.2); }
    .light { overflow: hidden; }
    .clap { position: absolute; left: 50%; top: 38%; width: 40px; height: 40px; margin: -20px 0 0 -20px; border-radius: 50%; border: 2px solid var(--mercan); animation: dalga 1.1s ease-out forwards; pointer-events: none; }
    @keyframes dalga { from { transform: scale(.5); opacity: .9; } to { transform: scale(5); opacity: 0; } }
    .clap-tag { position: absolute; top: 10px; left: 12px; font-size: .72rem; font-weight: 650; color: var(--mercan); }
    .tile { cursor: pointer; position: relative; }
    .ring { position: absolute; top: 12px; right: 12px; width: 26px; height: 26px; fill: none; stroke: var(--tamam); stroke-width: 9; stroke-linecap: round; transform: rotate(-90deg); margin: 0; }
    .ring circle { stroke-dasharray: 100; animation: bosal 1.5s linear forwards; }
    @keyframes bosal { from { stroke-dashoffset: 0; } to { stroke-dashoffset: 100; } }
    .tile:hover:not([disabled]) { border-color: var(--cizgi-guclu); }
    .tile:active:not([disabled]) { transform: scale(.975); transition: transform .08s; }
    .tile svg { width: 56px; height: 56px; fill: none; stroke: var(--soluk); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; margin-bottom: 10px; transition: stroke .3s, filter .3s; }
    .tile strong { font-size: 1.1rem; }
    .tile .state { font-size: 1.5rem; font-weight: 650; color: var(--soluk); transition: color .3s; }
    .tile .hint { font-size: .82rem; color: var(--soluk); margin-top: 6px; }
    .tile[disabled] { opacity: .5; }

    .light.on { border-color: color-mix(in srgb, var(--isik) 55%, var(--cizgi)); background: radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, var(--isik) 16%, var(--yuzey)), var(--yuzey)); box-shadow: 0 0 36px color-mix(in srgb, var(--isik) 18%, transparent); }
    .light.on svg { stroke: var(--isik); filter: drop-shadow(0 0 10px var(--isik)); }
    .light.on .state { color: var(--isik); }

    .door.open { border-color: color-mix(in srgb, var(--tamam) 55%, var(--cizgi)); background: radial-gradient(120% 90% at 50% 0%, color-mix(in srgb, var(--tamam) 15%, var(--yuzey)), var(--yuzey)); box-shadow: 0 0 36px color-mix(in srgb, var(--tamam) 16%, transparent); }
    .door.open svg { stroke: var(--tamam); filter: drop-shadow(0 0 10px var(--tamam)); }
    .door.open .state { color: var(--tamam); }
    .door.blocked { opacity: .65; }

    .times { display: flex; gap: 10px; }
    .times label { flex: 1; display: grid; gap: 6px; color: var(--soluk); font-size: .85rem; }
    .times input { min-height: 46px; border-radius: 12px; border: 1px solid var(--cizgi-guclu); background: var(--gece); color: var(--metin); font: 600 1.05rem var(--yazi); padding: 0 12px; }
    .scenes { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .scene.wide { grid-column: 1 / -1; border-color: color-mix(in srgb, var(--mercan) 40%, var(--cizgi)); }
    .scene { text-align: left; display: grid; gap: 2px; padding: 14px 16px; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 18px; transition: border-color .2s; }
    .scene:hover:not([disabled]) { border-color: var(--mercan); }
    .scene[disabled] { opacity: .45; }
    .scene b { font-size: 1rem; }
    .scene span { color: var(--soluk); font-size: .8rem; }
    .dnd.on { border-color: color-mix(in srgb, var(--mercan) 60%, var(--cizgi)); background: linear-gradient(135deg, color-mix(in srgb, var(--mercan) 10%, var(--yuzey)), var(--yuzey)); }
    .dnd-row { display: flex; justify-content: space-between; align-items: center; gap: 14px; }
    .sw input { appearance: none; width: 52px; height: 30px; border-radius: 999px; background: var(--cizgi-guclu); position: relative; transition: background .2s; cursor: pointer; margin: 0; }
    .sw input::after { content: ''; position: absolute; top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 50%; background: var(--metin); transition: transform .2s; }
    .sw input:checked { background: var(--mercan); }
    .sw input:checked::after { transform: translateX(22px); background: #1d0a08; }
    .sw input[disabled] { opacity: .4; cursor: not-allowed; }
    .mic-row { display: flex; align-items: center; gap: 16px; margin-top: 8px; }
    .mic { width: 64px; height: 64px; flex: none; border-radius: 50%; border: 1px solid var(--cizgi-guclu); background: var(--yuzey-2); display: grid; place-items: center; transition: background .2s; }
    .mic svg { width: 28px; height: 28px; fill: none; stroke: var(--metin); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    .mic.on { background: var(--mercan); border-color: transparent; animation: dinle 1.1s ease-in-out infinite alternate; }
    .mic.on svg { stroke: #1d0a08; }
    .mic[disabled] { opacity: .45; }
    @keyframes dinle { to { box-shadow: 0 0 0 10px color-mix(in srgb, var(--mercan) 18%, transparent); } }
    .fab { position: fixed; right: 18px; bottom: calc(18px + env(safe-area-inset-bottom)); width: 62px; height: 62px; border-radius: 50%; border: none; z-index: 4; display: grid; place-items: center; background: var(--mercan); box-shadow: 0 12px 30px color-mix(in srgb, var(--mercan) 38%, transparent); transition: transform .15s; }
    .fab:active:not([disabled]) { transform: scale(.94); }
    .fab svg { width: 26px; height: 26px; fill: none; stroke: #1d0a08; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .fab[disabled] { opacity: .4; box-shadow: none; }
    .fab.on { animation: dinle 1.1s ease-in-out infinite alternate; }
    .say-bubble { position: fixed; right: 18px; bottom: calc(92px + env(safe-area-inset-bottom)); max-width: min(70vw, 300px); background: var(--yuzey-2); border: 1px solid var(--cizgi-guclu); border-radius: 16px 16px 4px 16px; padding: 10px 14px; font-size: .95rem; font-weight: 540; color: var(--metin); opacity: 0; transform: translateY(6px); pointer-events: none; transition: opacity .2s, transform .2s; z-index: 4; }
    .say-bubble.show { opacity: 1; transform: none; }
    .say { font-size: 1.1rem; font-weight: 560; margin-bottom: 4px; }
    .sheet { position: fixed; left: 16px; right: 90px; bottom: calc(18px + env(safe-area-inset-bottom)); max-width: 520px; margin: 0 auto; background: var(--yuzey-2); border: 1px solid var(--mercan); border-radius: 20px; padding: 18px; display: grid; gap: 12px; z-index: 5; box-shadow: 0 20px 50px #0009; }
    .timer .chips { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
    .chip { border: 1px solid var(--cizgi-guclu); background: var(--yuzey-2); border-radius: 999px; padding: 0 16px; min-height: 42px; font-weight: 560; transition: background .2s, border-color .2s; }
    .chip:hover:not([disabled]) { border-color: var(--mercan); }
    .chip[disabled] { opacity: .45; cursor: not-allowed; }
    .count { font-size: 1.15rem; margin-top: 6px; }
    .count .math { font-style: normal; font-size: 1.9rem; font-weight: 600; color: var(--isik); margin-right: 6px; font-variant-numeric: tabular-nums; }

    .today { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--cizgi); border-radius: 20px; background: var(--yuzey); }
    .today div { display: grid; gap: 2px; padding: 16px 10px; text-align: center; }
    .today div + div { border-left: 1px solid var(--cizgi); }
    .today .bars { grid-column: 1 / -1; border-left: none; border-top: 1px solid var(--cizgi); display: flex; align-items: flex-end; gap: 3px; height: 70px; padding: 12px 14px 22px; position: relative; text-align: left; }
    .bars i { flex: 1; background: var(--cizgi-guclu); border-radius: 2px; }
    .bars i.now { background: var(--mercan); }
    .bars small { position: absolute; left: 14px; bottom: 5px; color: var(--soluk); font-size: .72rem; }
    .today b { font-size: 1.35rem; font-weight: 650; font-variant-numeric: tabular-nums; }
    .today span { color: var(--soluk); font-size: .8rem; }

    .last { color: var(--soluk); font-size: .9rem; margin: -4px 2px 0; }

    .card { background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 20px; padding: 18px; display: grid; gap: 4px; }
    .label { color: var(--soluk); font-size: .9rem; }
    .fn-head { display: flex; justify-content: space-between; align-items: center; }
    .link { background: none; border: none; color: var(--metin); font-weight: 600; padding: 6px 0; min-height: 36px; }
    .link[disabled] { color: var(--soluk); cursor: not-allowed; }
    .big { font-size: 2rem; margin: 6px 0 0; }
    .edit { display: flex; align-items: center; gap: 8px; font-size: 1.5rem; margin: 8px 0 4px; flex-wrap: wrap; }
    .edit input { width: 84px; min-height: 48px; font: 600 1.3rem var(--yazi); text-align: center; border-radius: 10px; border: 1px solid var(--cizgi-guclu); background: var(--gece); color: var(--metin); }
    .edit input::-webkit-inner-spin-button { -webkit-appearance: none; }
    .edit input { -moz-appearance: textfield; }
    .row { display: flex; gap: 8px; margin-top: 10px; }
    .small { font-size: .85rem; }

    .recent h3 { color: var(--soluk); font-weight: 560; font-size: .9rem; margin: 6px 0 2px; }
    .recent ul { list-style: none; margin: 0; padding: 0; }
    .recent li { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--cizgi); }
    .recent li i { width: 8px; height: 8px; border-radius: 50%; background: var(--cizgi-guclu); flex: none; }
    .recent li.light i { background: var(--isik); }
    .recent li.door i { background: var(--tamam); }
    .recent li.lock i, .recent li.quiz i { background: var(--alarm); }
    .recent li span { flex: 1; }
    .recent time { color: var(--soluk); font-variant-numeric: tabular-nums; }
  `]}};customElements.define(`kontrol-view`,rs);var is=[[`all`,`Hepsi`],[`door`,`Kapı`],[`light`,`Işık`]],as=class extends Y{static{this.properties={filter:{state:!0},confirming:{state:!0}}}constructor(){super(),this.filter=`all`,this.confirming=!1}exportCsv(){let e=[[`zaman`,`olay`],...J.log.filter(e=>e.type!==`conn`).map(e=>[new Date(e.t).toLocaleString(`tr-TR`),Q(e)])].map(e=>e.map(e=>`"${String(e).replace(/"/g,`""`)}"`).join(`;`)).join(`
`),t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([`﻿`+e],{type:`text/csv`})),t.download=`kapi-gecmisi-${new Date().toISOString().slice(0,10)}.csv`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}render(){let e=J.log.filter(e=>e.type!==`conn`&&(this.filter===`all`||e.type===this.filter)).slice().reverse(),t=new Map;for(let n of e){let e=new Date(n.t).toLocaleDateString(`tr-TR`,{weekday:`long`,day:`numeric`,month:`long`});(t.get(e)??t.set(e,[]).get(e)).push(n)}return O`
      <div class="head">
        <h2>Geçmiş</h2>
        <div class="seg" role="group" aria-label="Süz">
          ${is.map(([e,t])=>O`<button aria-pressed=${this.filter===e} @click=${()=>this.filter=e}>${t}</button>`)}
        </div>
      </div>

      ${e.length===0?O`<p class="empty muted">Kayıt yok.</p>`:[...t].map(([e,t])=>O`
            <h3>${e}</h3>
            <ul>${t.map(e=>O`<li><span>${Q(e)}</span><time>${ns(e.t)}</time></li>`)}</ul>`)}

      <div class="actions">
        <button class="btn" ?disabled=${!e.length} @click=${this.exportCsv}>Excel'e aktar (CSV)</button>
        ${this.confirming?O`<button class="btn danger" @click=${()=>{J.clearLog(),this.confirming=!1}}>Evet, geçmişi sil</button>
                 <button class="btn" @click=${()=>this.confirming=!1}>Vazgeç</button>`:O`<button class="btn" ?disabled=${!J.log.length} @click=${()=>this.confirming=!0}>Geçmişi sil</button>`}
      </div>
      <p class="muted small">Kayıtlar yalnızca bu cihazda tutulur, 60 gün sonra silinir.</p>
    `}static{this.styles=[X,o`
    :host { padding-bottom: 24px; }
    .head { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 8px; }
    .seg { display: inline-flex; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 999px; padding: 3px; }
    .seg button { border: none; background: none; padding: 6px 14px; border-radius: 999px; color: var(--soluk); min-height: 34px; }
    .seg button[aria-pressed='true'] { background: var(--mercan); color: #1d0a08; font-weight: 650; }
    h3 { color: var(--soluk); font-weight: 560; font-size: .9rem; margin: 18px 0 2px; }
    ul { list-style: none; margin: 6px 0 0; padding: 0 16px; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 20px; }
    li { display: flex; justify-content: space-between; gap: 12px; padding: 13px 0; border-bottom: 1px solid var(--cizgi); }
    li:last-child { border-bottom: none; }
    time { color: var(--soluk); font-variant-numeric: tabular-nums; }
    .empty { padding: 40px 0; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; margin: 22px 0 10px; }
    .small { font-size: .85rem; }
  `]}};customElements.define(`defter-view`,as);var os=class extends Y{static{this.properties={now:{state:!0}}}constructor(){super(),this.tick=null,this.now=Date.now()}connectedCallback(){super.connectedCallback(),this.tick=setInterval(()=>this.now=Date.now(),1e3)}disconnectedCallback(){this.tick&&clearInterval(this.tick),super.disconnectedCallback()}mmss(e){let t=Math.max(0,Math.ceil(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}render(){let e=J.state,t=!!e?.connected,n=t,r=J.settings.schedule;return O`
      <h2>Otomasyon</h2>
      <section class="card dnd ${e?.dnd?`on`:``}">
        <div class="dnd-row">
          <div><span class="label">Rahatsız etme</span><p class="muted small">${n?`Açıkken alkış ışığı değiştirmez, oda sessiz kalır.`:`Arduino kodu güncellenince çalışır.`}</p></div>
          <label class="sw"><input type="checkbox" role="switch" ?disabled=${!n} .checked=${!!e?.dnd} @change=${e=>J.toggleDnd(e.target.checked)} aria-label="Rahatsız etme modu" /></label>
        </div>
      </section>

      <section class="card schedule">
        <div class="dnd-row">
          <div><span class="label">Ders saatleri</span>
            <p class="muted small">${r.enabled?`${r.on}'de ışık açılır, ${r.off}'de kapanır.`:`Açılış ve kapanış saatini ayarla. Uygulama açık olmalı.`}</p></div>
          <label class="sw"><input type="checkbox" role="switch" aria-label="Ders saatleri" ?disabled=${!t} .checked=${r.enabled} @change=${e=>J.saveSchedule({enabled:e.target.checked})} /></label>
        </div>
        ${r.enabled?O`<div class="times">
          <label>Açılış<input type="time" .value=${r.on} @change=${e=>J.saveSchedule({on:e.target.value})} /></label>
          <label>Kapanış<input type="time" .value=${r.off} @change=${e=>J.saveSchedule({off:e.target.value})} /></label>
        </div>`:``}
      </section>

      <section class="card timer">
        <div class="fn-head">
          <span class="label">Işık zamanlayıcı</span>
          ${J.lightOffAt?O`<button class="link" @click=${()=>J.setLightTimer(null)}>İptal</button>`:``}
        </div>
        ${J.lightOffAt?O`<p class="count"><span class="math">${this.mmss(J.lightOffAt-this.now)}</span> sonra ışık kapanır</p>`:O`<div class="chips">${[[15,`15 dk`],[30,`30 dk`],[60,`1 saat`],[120,`2 saat`]].map(([e,n])=>O`<button class="chip" ?disabled=${!t} @click=${()=>J.setLightTimer(e)}>${n}</button>`)}</div>
                 <p class="muted small">Süre dolunca ışık kendiliğinden kapanır. Uygulama açık kalmalı.</p>`}
      </section>
    `}static{this.styles=[X,o`
    :host { display: grid; gap: 14px; padding-bottom: 24px; }
    h2 { margin: 0 2px; }
    .times { display: flex; gap: 10px; }
    .times label { flex: 1; display: grid; gap: 6px; color: var(--soluk); font-size: .85rem; }
    .times input { min-height: 46px; border-radius: 12px; border: 1px solid var(--cizgi-guclu); background: var(--gece); color: var(--metin); font: 600 1.05rem var(--yazi); padding: 0 12px; }
    .dnd.on { border-color: color-mix(in srgb, var(--mercan) 60%, var(--cizgi)); background: linear-gradient(135deg, color-mix(in srgb, var(--mercan) 10%, var(--yuzey)), var(--yuzey)); }
    .dnd-row { display: flex; justify-content: space-between; align-items: center; gap: 14px; }
    .sw input { appearance: none; width: 52px; height: 30px; border-radius: 999px; background: var(--cizgi-guclu); position: relative; transition: background .2s; cursor: pointer; margin: 0; }
    .sw input::after { content: ''; position: absolute; top: 3px; left: 3px; width: 24px; height: 24px; border-radius: 50%; background: var(--metin); transition: transform .2s; }
    .sw input:checked { background: var(--mercan); }
    .sw input:checked::after { transform: translateX(22px); background: #1d0a08; }
    .sw input[disabled] { opacity: .4; cursor: not-allowed; }
    .timer .chips { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 8px; }
    .chip { border: 1px solid var(--cizgi-guclu); background: var(--yuzey-2); border-radius: 999px; padding: 0 16px; min-height: 42px; font-weight: 560; transition: background .2s, border-color .2s; }
    .chip:hover:not([disabled]) { border-color: var(--mercan); }
    .chip[disabled] { opacity: .45; cursor: not-allowed; }
    .count { font-size: 1.15rem; margin-top: 6px; }
    .count .math { font-style: normal; font-size: 1.9rem; font-weight: 600; color: var(--isik); margin-right: 6px; font-variant-numeric: tabular-nums; }
    .card { background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 20px; padding: 18px; display: grid; gap: 4px; }
    .label { color: var(--soluk); font-size: .9rem; }
    .fn-head { display: flex; justify-content: space-between; align-items: center; }
    .link { background: none; border: none; color: var(--metin); font-weight: 600; padding: 6px 0; min-height: 36px; }
    .link[disabled] { color: var(--soluk); cursor: not-allowed; }
    .small { font-size: .85rem; }
  `]}};customElements.define(`otomasyon-view`,os);var ss=14,cs=class extends Y{render(){let e=J.state,t=!!e?.light,n=!!e?.door,r=Array.from({length:ss},(e,t)=>!!J.settings.pcs[t]);return O`
      <div class="head"><h2>Oda</h2><span class="muted">${r.filter(Boolean).length} / ${ss} bilgisayar açık</span></div>

      <section class="room ${t?`lit`:``}" aria-label="Oda planı">
        <div class="grid">
          ${r.map((e,t)=>O`
            <button class="pc ${e?`on`:``}" aria-pressed=${e?`true`:`false`} aria-label="Bilgisayar ${t+1} ${e?`açık`:`kapalı`}" @click=${()=>{J.buzz(10),J.setPc(t,!e)}}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/></svg>
              <span>${t+1}</span>
            </button>`)}
        </div>
        <div class="door ${n?`open`:``}"><i></i>${n?`Kapı açık`:`Kapı`}</div>
        <div class="tag"><i class="${t?`y`:``}"></i>${t?`Işık açık`:`Işık kapalı`}</div>
      </section>

      <div class="actions">
        <button class="btn" @click=${()=>J.setAllPcs(!0)}>Hepsi açık</button>
        <button class="btn" @click=${()=>J.setAllPcs(!1)}>Hepsi kapalı</button>
      </div>
      <p class="muted small">Bilgisayarlara dokunarak açık/kapalı işaretle. Kuzgun ya da kamera bağlanınca bu durum kendiliğinden gelecek.</p>

      <section class="card cam">
        <div class="cam-view" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 8a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM16 10l5-3v10l-5-3"/></svg></div>
        <div><strong>Oda kamerası</strong><p class="muted small">Yakında. Bağlanınca canlı görüntü burada olacak, bilgisayarların açık olup olmadığı da buradan anlaşılacak.</p></div>
      </section>
    `}static{this.styles=[X,o`
    :host { display: grid; gap: 14px; padding-bottom: 24px; }
    .head { display: flex; justify-content: space-between; align-items: baseline; }
    h2 { margin: 0 2px; }
    .room { position: relative; border: 1.5px solid var(--cizgi-guclu); border-radius: 22px; padding: 22px 14px 44px; background: var(--yuzey); transition: background .4s, box-shadow .4s, border-color .4s; }
    .room.lit { background: radial-gradient(110% 80% at 50% 0%, color-mix(in srgb, var(--isik) 14%, var(--yuzey)), var(--yuzey)); border-color: color-mix(in srgb, var(--isik) 45%, var(--cizgi-guclu)); box-shadow: 0 0 40px color-mix(in srgb, var(--isik) 12%, transparent); }
    .grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
    .pc { display: grid; justify-items: center; gap: 2px; padding: 10px 0 8px; background: var(--yuzey-2); border: 1px solid var(--cizgi); border-radius: 12px; color: var(--soluk); min-height: 56px; transition: border-color .2s, color .2s, background .2s; }
    .pc svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
    .pc span { font-size: .75rem; font-variant-numeric: tabular-nums; }
    .pc.on { color: var(--tamam); border-color: color-mix(in srgb, var(--tamam) 55%, var(--cizgi)); background: color-mix(in srgb, var(--tamam) 10%, var(--yuzey-2)); }
    .pc.on svg rect { fill: color-mix(in srgb, var(--tamam) 30%, transparent); }
    .door { position: absolute; left: 50%; bottom: -1.5px; transform: translateX(-50%); display: flex; align-items: center; gap: 8px; font-size: .8rem; color: var(--soluk); background: var(--gece); border: 1.5px solid var(--cizgi-guclu); border-radius: 12px 12px 0 0; border-bottom: none; padding: 6px 14px; }
    .door i { width: 8px; height: 8px; border-radius: 50%; background: var(--cizgi-guclu); }
    .door.open { color: var(--tamam); border-color: var(--tamam); }
    .door.open i { background: var(--tamam); box-shadow: 0 0 8px var(--tamam); }
    .tag { position: absolute; top: 8px; right: 14px; display: flex; align-items: center; gap: 6px; font-size: .75rem; color: var(--soluk); }
    .tag i { width: 7px; height: 7px; border-radius: 50%; background: var(--cizgi-guclu); }
    .tag i.y { background: var(--isik); box-shadow: 0 0 8px var(--isik); }
    .grid { margin-top: 10px; }
    .actions { display: flex; gap: 8px; }
    .small { font-size: .85rem; }
    .card { background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 20px; padding: 18px; display: flex; gap: 14px; align-items: center; }
    .cam-view { width: 64px; height: 64px; flex: none; border-radius: 14px; border: 1px dashed var(--cizgi-guclu); display: grid; place-items: center; }
    .cam-view svg { width: 28px; height: 28px; fill: none; stroke: var(--soluk); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
  `]}};customElements.define(`oda-view`,cs);var $=e=>/^\d{4}$/.test(e),ls=(e,t)=>Number.isInteger(e)&&Number.isInteger(t)&&e>=1&&e<=99&&t>=0&&t<=99,us=class extends Y{static{this.properties={slot:{state:!0},pin:{state:!0},editMine:{state:!0},a:{state:!0},b:{state:!0},editMaster:{state:!0},ma:{state:!0},mb:{state:!0},newPin:{state:!0},newName:{state:!0},newUserPin:{state:!0},confirmDel:{state:!0}}}constructor(){super(),this.asked=!1,this.num=e=>t=>e(Number(t.target.value)),this.slot=``,this.pin=``,this.editMine=!1,this.a=3,this.b=5,this.editMaster=!1,this.ma=6,this.mb=1,this.newPin=``,this.newName=``,this.newUserPin=``,this.confirmDel=null}async login(){if(!this.slot)return J.toast(`Önce adını seç.`,`warn`);if(!$(this.pin))return J.toast(`PIN 4 haneli olmalı.`,`warn`);await J.signIn(Number(this.slot),this.pin),this.pin=``}async saveMine(){if(!ls(this.a,this.b))return J.toast(`a 1 ile 99, b 0 ile 99 arasında tam sayı olmalı.`,`warn`);await J.saveMyFunction(this.a,this.b)&&(this.editMine=!1)}async saveMaster(){if(!ls(this.ma,this.mb))return J.toast(`a 1 ile 99, b 0 ile 99 arasında tam sayı olmalı.`,`warn`);await J.saveMaster(this.ma,this.mb)&&(this.editMaster=!1)}async changePin(){if(!$(this.newPin))return J.toast(`Yeni PIN 4 haneli olmalı.`,`warn`);await J.changeMyPin(this.newPin)&&(this.newPin=``)}async addUser(){if(!this.newName.trim())return J.toast(`Bir isim yaz.`,`warn`);if(!$(this.newUserPin))return J.toast(`PIN 4 haneli olmalı.`,`warn`);await J.addUser(this.newName,this.newUserPin)&&(this.newName=``,this.newUserPin=``)}table(e,t){return O`<div class="tbl" aria-label="Örnek cevaplar">${[0,1,2,3,4,5,6,7,8,9].map(n=>O`<span><small>f(${n})</small><b>${e*n+t}</b></span>`)}</div>`}editor(e,t,n,r,i,a){return O`
      <div class="edit">
        <span class="math">f(x) =</span>
        <input type="number" inputmode="numeric" aria-label="a" .value=${String(e)} @input=${this.num(n)} />
        <span class="math">x +</span>
        <input type="number" inputmode="numeric" aria-label="b" .value=${String(t)} @input=${this.num(r)} />
      </div>
      <p class="muted small">Kapıda f(x) sorusu çıkınca bu fonksiyonla hesapladığın sayıyı gireceksin. Örnek sonuçlar:</p>
      ${ls(e,t)?this.table(e,t):O`<p class="warn small">a 1–99, b 0–99 arası tam sayı olmalı.</p>`}
      <div class="row"><button class="btn primary" @click=${i}>Kaydet</button>${a?O`<button class="btn" @click=${a}>Vazgeç</button>`:``}</div>`}render(){let e=J.state;if(!e?.connected)return O`<h2>Hesap</h2><p class="muted">Giriş yapmak için önce Bluetooth'a bağlan.</p>`;if(e.legacy)return O`<h2>Hesap</h2><p class="muted">Hesaplar için karttan cevap gelmesi gerekir. Bluetooth modülünü ve kabloları kontrol edip tekrar bağlan.</p>`;!this.asked&&J.users.length===0&&(this.asked=!0,queueMicrotask(()=>J.refreshUsers()));let t=J.settings.account,n=e.quiz;if(!t)return O`
        <h2>Hesap</h2>
        ${J.adminReady?O`
        <section>
          <h3>Giriş yap</h3>
          <p class="muted">Adını seç ve PIN'ini gir. Hesabı Yusuf Hoca açar; PIN'ini ilk girişten sonra değiştirebilirsin.</p>
          <label>Kişi
            <select .value=${this.slot} @change=${e=>this.slot=e.target.value}>
              <option value="">Seç…</option>
              ${J.users.map(e=>O`<option value=${e.slot} ?selected=${String(e.slot)===this.slot}>${e.name}</option>`)}
            </select></label>
          <label>PIN
            <input type="password" inputmode="numeric" maxlength="4" autocomplete="off" .value=${this.pin}
              @input=${e=>this.pin=e.target.value.replace(/\D/g,``)}
              @keydown=${e=>e.key===`Enter`&&this.login()} /></label>
          <button class="btn primary" @click=${()=>this.login()}>Giriş yap</button>
        </section>`:O`<section><h3>Yönetici hesabı kurulmamış</h3>
          <p class="muted">Yusuf Hoca'nın hesabı bir kez Arduino'ya USB ile kurulur: Arduino IDE'de Seri Monitör'ü aç (9600, “Yeni satır”), <code>ADMIN 1234</code> yaz ve gönder. 1234 yerine istediğin 4 haneli PIN'i yaz. “ADMIN kaydedildi” görünce buraya dön.</p>
          <button class="btn" @click=${()=>J.refreshUsers()}>Yeniden kontrol et</button></section>`}
        <section>
          <h3>Ana fonksiyon</h3>
          <p class="math big">f(x) = ${Z(n.a,n.b)}</p>
          <p class="muted small">Herkes bilir. Kapıdaki soruyu bununla çözen herkes girer, ama kim girdiği bilinmez.</p>
        </section>`;let r=J.myFn??{a:0,b:0},i=r.a>0,a=this.editMine||!i;return O`
      <h2>Hesap</h2>
      <section class="who">
        <div><strong>${t.name}</strong>${t.admin?O` <span class="badge">Yönetici</span>`:``}</div>
        <button class="btn" @click=${()=>J.signOut()}>Çıkış yap</button>
      </section>

      <section>
        <div class="head"><h3>Fonksiyonum</h3>
          ${i&&!this.editMine?O`<button class="link" @click=${()=>{this.a=r.a,this.b=r.b,this.editMine=!0}}>Değiştir</button>`:``}</div>
        ${a?O`${i?``:O`<p class="muted">Henüz fonksiyonun yok. Kapıdan girmek için kendi fonksiyonunu belirle. Başkaları göremez.</p>`}
              ${this.editor(this.a,this.b,e=>this.a=e,e=>this.b=e,()=>this.saveMine(),i?()=>this.editMine=!1:null)}`:O`<p class="math big">f(x) = ${Z(r.a,r.b)}</p>
              <p class="muted small">Yalnızca sen görürsün. Kapıda f(x) çıkınca bununla hesapla; uygulama senin girdiğini anlar.</p>`}
      </section>

      <section>
        <div class="head"><h3>Ana fonksiyon</h3>
          ${t.admin&&!this.editMaster?O`<button class="link" @click=${()=>{this.ma=n.a,this.mb=n.b,this.editMaster=!0}}>Değiştir</button>`:``}</div>
        ${this.editMaster?this.editor(this.ma,this.mb,e=>this.ma=e,e=>this.mb=e,()=>this.saveMaster(),()=>this.editMaster=!1):O`<p class="math big">f(x) = ${Z(n.a,n.b)}</p>
              <p class="muted small">Herkes bilir. ${t.admin?`Yalnızca sen değiştirebilirsin.`:`Yalnızca Yusuf Hoca değiştirebilir.`}</p>`}
      </section>

      <section>
        <h3>PIN değiştir</h3>
        <div class="row">
          <input type="password" inputmode="numeric" maxlength="4" aria-label="Yeni PIN" placeholder="Yeni PIN (4 hane)" autocomplete="off" .value=${this.newPin}
            @input=${e=>this.newPin=e.target.value.replace(/\D/g,``)} />
          <button class="btn" ?disabled=${!$(this.newPin)} @click=${()=>this.changePin()}>Kaydet</button>
        </div>
      </section>

      ${t.admin?O`
        <section>
          <h3>Kişiler</h3>
          <ul class="people">
            ${J.users.filter(e=>e.slot>0).map(e=>O`<li><span>${e.name}</span>
              ${this.confirmDel===e.slot?O`<span class="row"><button class="btn danger" @click=${async()=>{await J.removeUser(e.slot),this.confirmDel=null}}>Evet, sil</button><button class="btn" @click=${()=>this.confirmDel=null}>Vazgeç</button></span>`:O`<button class="btn" @click=${()=>this.confirmDel=e.slot}>Sil</button>`}</li>`)}
            ${J.users.length<=1?O`<li class="muted">Henüz kimse eklenmedi.</li>`:``}
          </ul>
          <h3>Kişi ekle</h3>
          <div class="row">
            <input aria-label="İsim" placeholder="İsim (en fazla 10 harf)" maxlength="12" .value=${this.newName}
              @input=${e=>this.newName=e.target.value} />
            <input type="password" inputmode="numeric" maxlength="4" aria-label="Başlangıç PIN'i" placeholder="PIN (4 hane)" autocomplete="off" .value=${this.newUserPin}
              @input=${e=>this.newUserPin=e.target.value.replace(/\D/g,``)} />
            <button class="btn primary" @click=${()=>this.addUser()}>Ekle</button>
          </div>
          <p class="muted small">Kişiye adını ve PIN'ini ver. Girince kendi fonksiyonunu o belirler. Adlar kartta Türkçe karakter olmadan saklanır.</p>
        </section>`:``}
    `}static{this.styles=[X,o`
    :host { display: grid; gap: 12px; padding-bottom: 24px; }
    section { padding: 18px; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 20px; display: grid; gap: 10px; }
    .who { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
    .badge { font-size: .72rem; font-weight: 650; color: #1d0a08; background: var(--mercan); border-radius: 999px; padding: 2px 8px; vertical-align: middle; }
    .head { display: flex; justify-content: space-between; align-items: center; }
    .head h3 { margin: 0; }
    .link { background: none; border: none; color: var(--mercan); font-weight: 600; padding: 8px 0; }
    .big { font-size: 1.6rem; margin: 0; }
    .small { font-size: .85rem; }
    .warn { color: var(--isik); }
    .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    label { display: grid; gap: 6px; font-size: .9rem; color: var(--soluk); }
    select, input { min-height: 44px; padding: 0 12px; border-radius: 10px; border: 1px solid var(--cizgi); background: var(--gece); color: var(--metin); font: inherit; min-width: 0; }
    .row input { flex: 1; min-width: 110px; }
    .edit { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 1.15rem; }
    .edit input { width: 76px; text-align: center; font-family: var(--matematik); font-size: 1.1rem; }
    .tbl { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
    .tbl span { display: grid; justify-items: center; background: var(--gece); border: 1px solid var(--cizgi); border-radius: 10px; padding: 6px 2px; }
    .tbl small { color: var(--soluk); font-size: .72rem; }
    .tbl b { font-variant-numeric: tabular-nums; }
    .people { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
    .people li { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 8px 12px; background: var(--gece); border: 1px solid var(--cizgi); border-radius: 12px; }
    code { font-family: ui-monospace, monospace; background: var(--gece); padding: 2px 6px; border-radius: 6px; }
  `]}};customElements.define(`hesap-view`,us);var ds=class extends Y{static{this.properties={showKey:{state:!0},draft:{state:!0},confirmNew:{state:!0},cmd:{state:!0}}}constructor(){super(),this.showKey=!1,this.draft=``,this.confirmNew=!1,this.cmd=``}keyLine(){return`KEY ${J.settings.keyHex}`}saveDraft(){let e=this.draft.trim().toLowerCase().replace(/[^0-9a-f]/g,``);if(e.length!==32)return J.toast(`Anahtar 32 karakter olmalı (0-9, a-f).`,`warn`);J.saveSettings({keyHex:e}),this.draft=``,J.toast(`Anahtar kaydedildi.`,`ok`)}async copy(e,t){try{await navigator.clipboard.writeText(e),J.toast(`${t} kopyalandı.`,`ok`)}catch{J.toast(`Kopyalanamadı; elle seç.`,`warn`)}}async sendCmd(){this.cmd.trim()&&J.session&&(await J.session.sendRaw(this.cmd.trim()),this.cmd=``)}render(){let e=J.settings,t=J.state,n=e.keyHex;return O`
      <h2>Ayarlar</h2>

      <section>
        <h3>Cihaz anahtarı</h3>
        <p class="muted">Kapıyı yalnızca bu anahtarı bilen telefon açabilir. Anahtarı Arduino'ya bir kez göndermen gerekir: kartı USB ile bilgisayara tak, Arduino IDE'de Seri Monitör'ü aç (9600, “Yeni satır”), kopyaladığın satırı yapıştırıp gönder. “KEY kaydedildi” yazmalı.</p>
        ${n?O`<div class="key"><code>${this.showKey?n:n.slice(0,4)+`•`.repeat(24)+n.slice(-4)}</code>
              <button class="btn" @click=${()=>this.showKey=!this.showKey}>${this.showKey?`Gizle`:`Göster`}</button></div>
              <div class="row">
                <button class="btn" @click=${()=>this.copy(this.keyLine(),`Arduino satırı`)}>Arduino için satırı kopyala</button>
                ${this.confirmNew?O`<button class="btn danger" @click=${()=>{J.saveSettings({keyHex:si()}),this.confirmNew=!1,this.showKey=!0}}>Evet, yeni anahtar üret</button>
                         <button class="btn" @click=${()=>this.confirmNew=!1}>Vazgeç</button>
                         <p class="muted small">Yeni anahtardan sonra Arduino'ya yeni KEY satırını göndermen gerekir; eski telefonlar kapıyı açamaz.</p>`:O`<button class="btn" @click=${()=>this.confirmNew=!0}>Yeni anahtar üret</button>`}
              </div>`:O`<button class="btn primary" @click=${()=>{J.ensureKey(),this.showKey=!0}}>Anahtar üret</button>`}
        <div class="row">
          <input aria-label="Anahtarı yapıştır" placeholder="Başka telefondan anahtar yapıştır (32 karakter)" .value=${this.draft}
            @input=${e=>this.draft=e.target.value} />
          <button class="btn" ?disabled=${!this.draft} @click=${this.saveDraft}>Kaydet</button>
        </div>
      </section>

      <section>
        <h3>Titreşim</h3>
        <label class="toggle"><input type="checkbox" .checked=${e.haptics} @change=${e=>J.saveSettings({haptics:e.target.checked})} /> Dokununca titreşsin</label>
      </section>

      <section>
        <h3>Görünüm</h3>
        <div class="seg" role="group" aria-label="Tema">
          ${[`otomatik`,`koyu`,`acik`].map(e=>O`<button aria-pressed=${J.settings.theme===e} @click=${()=>J.saveSettings({theme:e})}>${{otomatik:`Otomatik`,koyu:`Koyu`,acik:`Açık`}[e]}</button>`)}
        </div>
        <label class="toggle"><input type="checkbox" .checked=${J.settings.bigText} @change=${e=>J.saveSettings({bigText:e.target.checked})} /> Büyük yazı</label>
      </section>

      <section>
        <h3>Sesle kapı</h3>
        <p class="muted small">Mikrofon “yusuf hoca geldi” dediğini duyunca kapı, ışık ve buzzer kendiliğinden çalışır. Onay istemez. Açmadan önce okulla konuş.</p>
        <label class="toggle"><input type="checkbox" .checked=${J.settings.welcome} @change=${e=>J.saveSettings({welcome:e.target.checked})} /> Sesle karşılamayı aç</label>
      </section>

${J.sim?O`      <section>
        <h3>Demo testleri</h3>
        <p class="muted">Sanal odada gerçek bir olayı taklit eder.</p>
        <div class="row">
          <button class="btn" @click=${()=>J.sim.simulateClap(2)}>Alkış</button>
          <button class="btn" @click=${()=>{let e=J.sim.quiz;J.sim.simulateKeypad(3,e.a*3+e.b)}}>Tuş takımı: doğru</button>
          <button class="btn" @click=${()=>{let e=J.sim.quiz;J.sim.simulateKeypad(3,e.a*3+e.b+1)}}>Tuş takımı: yanlış</button>
        </div>
      </section>`:``}

      <section>
        <h3>Bağlantı</h3>
        <p>${t?.connected?O`${J.session?.transport.label} · firmware ${t.version??`?`}${t.rttMs==null?``:O` · ${t.rttMs} ms`}`:`Bağlı değil`}</p>
        ${t?.legacy?O`<p class="warn">Karttan cevap gelmiyor: komutlar yine de gönderilir ama canlı durum tahmindir. HC-05'in RXD ucunu (Arduino pin 12) kontrol et.</p>`:``}
        <button class="btn" @click=${()=>J.disconnect()}>Bağlantıyı kes</button>
      </section>

      <details>
        <summary>Geliştirici konsolu</summary>
        <div class="console" role="log">
          ${J.raw.slice(-60).map(e=>O`<div class=${e.dir}>${e.dir===`in`?`←`:`→`} ${e.line}</div>`)}
        </div>
        <div class="row">
          <input aria-label="Ham komut" placeholder="#1 STATUS" .value=${this.cmd}
            @input=${e=>this.cmd=e.target.value}
            @keydown=${e=>e.key===`Enter`&&this.sendCmd()} />
          <button class="btn" ?disabled=${!t?.connected} @click=${this.sendCmd}>Gönder</button>
        </div>
      </details>

      <p class="muted small about">Fonksiyonlu Kapı 1.3 — Czal Software</p>
    `}static{this.styles=[X,o`
    :host { padding-bottom: 24px; }
    section { padding: 18px; margin-bottom: 12px; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 20px; display: grid; gap: 10px; }
    .key { display: flex; gap: 8px; align-items: center; }
    code { font-family: ui-monospace, monospace; font-size: .9em; background: var(--yuzey); padding: 6px 8px; border-radius: 6px; word-break: break-all; }
    .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    input:not([type]) { flex: 1; min-width: 200px; min-height: 44px; padding: 0 12px; border-radius: 10px; border: 1px solid var(--cizgi); background: var(--yuzey); color: var(--metin); font: inherit; }
    .toggle { display: flex; gap: 10px; align-items: center; min-height: 40px; }
    .toggle input { width: 20px; height: 20px; accent-color: var(--metin); }
    .warn { color: var(--isik); }
    .small { font-size: .85rem; }
    .seg { display: flex; gap: 4px; background: var(--gece); border: 1px solid var(--cizgi); border-radius: 999px; padding: 3px; }
    .seg button { flex: 1; border: none; background: none; border-radius: 999px; min-height: 38px; color: var(--soluk); font-weight: 560; }
    .seg button[aria-pressed='true'] { background: var(--mercan); color: #1d0a08; font-weight: 650; }
    details { padding: 14px 18px; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 20px; }
    .toggle { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; }
    .toggle input { appearance: none; width: 48px; height: 28px; border-radius: 999px; background: var(--cizgi-guclu); position: relative; flex: none; order: 2; transition: background .2s; cursor: pointer; }
    .toggle input::after { content: ''; position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 50%; background: var(--metin); transition: transform .2s; }
    .toggle input:checked { background: var(--mercan); }
    .toggle input:checked::after { transform: translateX(20px); background: #1d0a08; }
    summary { cursor: pointer; color: var(--soluk); }
    .console { margin: 10px 0; max-height: 220px; overflow: auto; background: #090c10; border-radius: 8px; padding: 10px; font: 12px/1.6 ui-monospace, monospace; }
    .console .in { color: #9fd6b0; } .console .out { color: #a9b8ff; }
    .about { margin-top: 18px; }
  `]}};customElements.define(`ayarlar-view`,ds);var ec=ot`<path d="M22.500 9 18 10.600C17 12.800 15 15 12 17l-9.500 4L6 14.500C7 10 9.500 6 13.500 5.200 16.500 4.800 19 6.500 20.200 8z"/><circle cx="16.200" cy="8.300" r=".9" fill="var(--gece)" stroke="none"/>`,tc=(e=``)=>O`<svg class="kus ${e}" viewBox="0 0 24 24" aria-hidden="true">${ec}</svg>`,nc=[[`kontrol`,`Kontrol`,`M3 10 12 3l9 7v10H3zM9 20v-6h6v6`],[`oda`,`Oda`,`M3 4h18v16H3zM3 14h7M14 20v-6`],[`otomasyon`,`Otomasyon`,`M13 3 4 14h7l-1 7 9-11h-7z`],[`defter`,`Geçmiş`,`M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z`],[`hesap`,`Hesap`,`M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0`],[`ayarlar`,`Ayarlar`,`M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2`]],rc=class extends Y{static{this.properties={tab:{state:!0},devices:{state:!0},scanning:{state:!0},busy:{state:!0}}}constructor(){super(),this.native=B.isNativePlatform(),this.tab=`kontrol`,this.devices=[],this.scanning=!1,this.busy=!1}async go(e,t){this.busy=!0;try{await J.connect(e,t),this.tab=`kontrol`}catch{}finally{this.busy=!1}}async scan(){this.scanning=!0;try{let{scanDevices:e}=await K(async()=>{let{scanDevices:e}=await import(`./android-spp-B6fuZItO.js`);return{scanDevices:e}},[],import.meta.url);this.devices=await e(),this.devices.length||J.toast(`Cihaz bulunamadı. HC-05 açık ve yakında mı?`,`warn`)}catch(e){J.toast(/izin/i.test(String(e?.message))?String(e.message):`Tarama olmadı: ${e?.message??e}. Telefonda Bluetooth ve konum açık olsun, uygulamaya "Yakındaki cihazlar" iznini ver.`,`warn`)}finally{this.scanning=!1}}connectScreen(){let e=J.settings.lastBt;return O`
      <main class="connect">
        <div class="brand">
          ${tc(`buyuk`)}
          <h1>Robotik Odası</h1>
          <p class="muted">Bağlanmak için bir yol seç.</p>
        </div>

        <div class="options">
          ${this.native?O`
            <section class="opt">
              <h3>Bluetooth</h3>
              
              ${e?O`<button class="btn primary" ?disabled=${this.busy} @click=${()=>this.go(`android-spp`,e)}>${e.name} cihazına bağlan</button>`:``}
              <button class="btn" ?disabled=${this.scanning} @click=${this.scan}>${this.scanning?`Aranıyor…`:`Cihazları ara`}</button>
              ${this.devices.map(e=>O`<button class="dev" ?disabled=${this.busy} @click=${()=>this.go(`android-spp`,e)}><strong>${e.name}</strong><span class="muted">${e.address}</span></button>`)}
            </section>`:``}
          ${!this.native&&ra()?O`
            <section class="opt">
              <h3>Bilgisayardan</h3>
              <p class="muted">USB kablo veya bilgisayarla eşleşmiş Bluetooth.</p>
              <button class="btn primary" ?disabled=${this.busy} @click=${()=>this.go(`web-serial`)}>Port seç</button>
            </section>`:``}
          <section class="opt">
            <h3>Demo</h3>
            <p class="muted">Donanım olmadan dene.</p>
            <button class="btn" ?disabled=${this.busy} @click=${()=>this.go(`sim`)}>Demo odayı aç</button>
          </section>
        </div>
      </main>`}status(){let e=J.state,t=J.session?.transport.kind,n=e.connecting?`Bağlanıyor`:e.connected?t===`sim`?`Demo oda`:`Bağlı`:`Bağlantı yok`;return O`<span class="status ${e.connected?`on`:e.connecting?`wait`:`off`}"><i></i>${n}</span>`}view(){switch(this.tab){case`kontrol`:return O`<kontrol-view></kontrol-view>`;case`oda`:return O`<oda-view></oda-view>`;case`otomasyon`:return O`<otomasyon-view></otomasyon-view>`;case`defter`:return O`<defter-view></defter-view>`;case`hesap`:return O`<hesap-view></hesap-view>`;case`ayarlar`:return O`<ayarlar-view></ayarlar-view>`}}render(){let e=O`<div class="toasts" role="status">${J.toasts.map(e=>O`<div class="toast ${e.tone}">${e.text}</div>`)}</div>`;return J.session?O`
      <header>
        <div class="marka">${tc()}<div><strong>Robotik Odası</strong><small>Kuzgun</small></div></div>
        ${this.status()}
      </header>
      <nav aria-label="Bölümler">
        ${nc.map(([e,t,n])=>O`
          <button aria-current=${this.tab===e?`page`:`false`} @click=${()=>this.tab=e}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${n}/></svg>${t}
          </button>`)}
      </nav>
      <main>${this.view()}</main>
      ${e}
    `:O`${this.connectScreen()}${e}`}static{this.styles=[X,o`
    :host { display: flex; flex-direction: column; min-height: 100dvh; max-width: 640px; margin: 0 auto; }
    header { display: flex; justify-content: space-between; align-items: center; padding: calc(16px + env(safe-area-inset-top)) 18px 12px; }
    .marka { display: flex; align-items: center; gap: 10px; }
    .marka div { display: grid; line-height: 1.1; }
    .marka strong { font-size: 1.08rem; letter-spacing: -.01em; }
    .marka small { color: var(--mercan); font-size: .74rem; font-weight: 600; letter-spacing: .04em; }
    .kus { width: 30px; height: 30px; fill: var(--mercan); stroke: var(--mercan); stroke-width: 1; stroke-linejoin: round; flex: none; }
    .kus.buyuk { width: 56px; height: 56px; margin-bottom: 14px; filter: drop-shadow(0 0 18px color-mix(in srgb, var(--mercan) 45%, transparent)); }
    .status { display: inline-flex; gap: 8px; align-items: center; font-size: .86rem; color: var(--soluk); background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 999px; padding: 6px 12px; }
    .status i { width: 8px; height: 8px; border-radius: 50%; background: var(--alarm); }
    .status.on i { background: var(--tamam); box-shadow: 0 0 8px var(--tamam); }
    .status.wait i { background: var(--isik); animation: nabiz 1s infinite alternate; }
    @keyframes nabiz { to { opacity: .3; } }
    main { flex: 1; padding: 14px 18px 40px; }
    nav { display: flex; gap: 4px; margin: 0 18px; padding: 4px; background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 999px; }
    nav button { flex: 1; background: none; border: none; display: flex; justify-content: center; align-items: center; gap: 7px; font-size: .92rem; font-weight: 560; padding: 0 10px; color: var(--soluk); min-height: 42px; border-radius: 999px; transition: background .2s, color .2s; }
    nav button:hover { color: var(--metin); }
    nav button[aria-current='page'] { color: #1d0a08; background: var(--mercan); font-weight: 650; }
    nav button { min-width: 0; padding: 0 4px; gap: 5px; font-size: .84rem; }
    @media (max-width: 460px) { nav svg { display: none; } nav button { font-size: 12px; padding: 0 1px; } }
    nav svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linejoin: round; stroke-linecap: round; }
    .connect { padding: calc(48px + env(safe-area-inset-top)) 20px 40px; display: grid; gap: 32px; align-content: start; }
        .brand h1 { font-size: clamp(2rem, 8vw, 2.8rem); line-height: 1.05; letter-spacing: -0.025em; margin: 0 0 6px; font-weight: 700; }
    .options { display: grid; gap: 14px; }
    .opt { background: var(--yuzey); border: 1px solid var(--cizgi); border-radius: 18px; padding: 18px; display: grid; gap: 10px; }
    .dev { display: flex; justify-content: space-between; align-items: center; text-align: left; background: var(--yuzey-2); border: 1px solid var(--cizgi); border-radius: 10px; padding: 12px; min-height: 52px; }
    .toasts { position: fixed; left: 0; right: 0; bottom: calc(96px + env(safe-area-inset-bottom)); display: grid; justify-items: center; gap: 6px; pointer-events: none; padding: 0 16px; }
    .toast { background: var(--metin); color: var(--gece); padding: 10px 14px; border-radius: 10px; font-weight: 560; max-width: 520px; animation: gel .25s ease-out; }
    .toast.warn { background: #ffd9d9; color: #3b0d0e; }
    .toast.ok { background: #d6f5e3; color: #0d2b1a; }
    @keyframes gel { from { transform: translateY(8px); opacity: 0; } }
  `]}};if(customElements.define(`kapi-app`,rc),/^https?:$/.test(location.protocol)&&!window.Capacitor?.isNativePlatform?.()){let e=document.createElement(`link`);e.rel=`manifest`,e.href=`manifest.webmanifest`,document.head.appendChild(e),`serviceWorker`in navigator&&navigator.serviceWorker.register(`sw.js`).catch(()=>{})}export{H as n,V as r,K as t};